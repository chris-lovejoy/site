/**
 * Open a few built pages in Chrome at phone and desktop sizes. Fail on script
 * errors, sideways scrolling, missing maths or broken trailing-slash addresses.
 *
 * Usage: node tools/check/browser.mjs [site_dir]
 * Needs Chrome, and playwright-core (npm i --no-save playwright-core).
 */

import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { chromium } from 'playwright-core';

const site = resolve(process.argv[2] ?? '_site');

// `math` marks a page whose equations must render.
const pages = [
  { path: '/' },
  { path: '/writing/' },
  { path: '/startup-equity', math: true }
];
const widths = [390, 1400];

const types = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml'
};

const isFile = (path) =>
  stat(path).then(
    (s) => s.isFile(),
    () => false
  );

// Find files the way GitHub Pages does: /foo is foo.html, /foo/ is foo/index.html.
async function find(path) {
  const file = join(site, path);
  if (path.endsWith('/')) return join(file, 'index.html');
  return (await isFile(file)) ? file : `${file}.html`;
}

const server = createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  const file = await find(decodeURIComponent(pathname));
  if (!(await isFile(file))) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, {
    'Content-Type': types[extname(file)] ?? 'application/octet-stream'
  });
  res.end(await readFile(file));
});
await new Promise((done) => server.listen(0, '127.0.0.1', done));
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch({ channel: 'chrome' });

async function open(width) {
  const page = await browser.newPage({ viewport: { width, height: 850 } });
  // Only load our own files and the CDN the theme uses, so analytics, comments
  // and embeds can't make this fail.
  await page.route('**/*', (route) => {
    const url = route.request().url();
    return url.startsWith(base) || url.startsWith('https://cdn.jsdelivr.net/')
      ? route.continue()
      : route.abort();
  });
  return page;
}

async function check({ path, math }, width) {
  const problems = [];
  const page = await open(width);
  page.on('pageerror', (e) => problems.push(`script error: ${e.message}`));
  try {
    const response = await page.goto(base + path, { waitUntil: 'load' });
    if (response.status() !== 200) {
      problems.push(`returned ${response.status()}`);
    }
    if (math) {
      await page
        .waitForSelector('mjx-container', { timeout: 20_000 })
        .catch(() => problems.push('equations did not render'));
    }
    await page.waitForTimeout(1000);
    const extra = await page.evaluate(() => {
      const { scrollWidth, clientWidth } = document.documentElement;
      return scrollWidth - clientWidth;
    });
    if (extra > 1) problems.push(`scrolls sideways by ${extra}px`);
  } catch (e) {
    problems.push(e.message);
  } finally {
    await page.close();
  }
  return problems;
}

async function checkTrailingSlash(path) {
  const page = await open(widths[0]);
  try {
    await page.goto(`${base}${path}/`);
    await page.waitForURL(base + path, { timeout: 10_000 });
    return [];
  } catch {
    return [`${path}/ does not lead to ${path}`];
  } finally {
    await page.close();
  }
}

let failed = false;

// One retry, in case the CDN has a bad moment.
async function report(name, run) {
  let problems = await run();
  if (problems.length) problems = await run();
  console.log(`${problems.length ? 'FAIL' : 'ok  '} ${name}`);
  for (const problem of problems) console.log(`     ${problem}`);
  if (problems.length) failed = true;
}

for (const page of pages) {
  for (const width of widths) {
    await report(`${page.path} at ${width}px`, () => check(page, width));
  }
}
await report('trailing slash', () => checkTrailingSlash('/startup-equity'));

await browser.close();
server.close();
process.exitCode = failed ? 1 : 0;
