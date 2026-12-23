/**
 * Search, topic filters and sorting for the Writing page.
 * The current view is kept in the address, e.g. ?topic=medicine&sort=popular&q=notes
 */

const SNIPPET_BEFORE = 60;
const SNIPPET_LENGTH = 170;

const fold = (text) => text.toLowerCase().replace(/[‘’]/g, '\'');

function readState() {
  const params = new URLSearchParams(location.search);
  return {
    query: params.get('q') || '',
    topics: new Set((params.get('topic') || '').split(',').filter(Boolean)),
    sort: params.get('sort') === 'popular' ? 'popular' : 'recent'
  };
}

function writeState({ query, topics, sort }) {
  const params = new URLSearchParams();
  if (topics.size) params.set('topic', [...topics].join(','));
  if (sort !== 'recent') params.set('sort', sort);
  if (query.trim()) params.set('q', query.trim());
  const search = params.toString().replace(/%2C/g, ',');
  history.replaceState(
    null,
    '',
    location.pathname + (search ? `?${search}` : '') + location.hash
  );
}

/** The text around the first matching word, with that word highlighted. */
function snippet(text, words) {
  const folded = fold(text);
  const hits = words
    .map((word) => ({ word, at: folded.indexOf(word) }))
    .filter(({ at }) => at >= 0)
    .sort((a, b) => a.at - b.at);
  if (!hits.length) return null;

  const { word, at } = hits[0];
  let start = Math.max(0, at - SNIPPET_BEFORE);
  if (start > 0) start = Math.min(at, text.indexOf(' ', start) + 1);
  let end = Math.min(text.length, start + SNIPPET_LENGTH);
  if (end < text.length) {
    end = Math.max(at + word.length, text.lastIndexOf(' ', end));
  }

  const p = document.createElement('p');
  p.className = 'snippet';
  const mark = document.createElement('mark');
  mark.textContent = text.slice(at, at + word.length);
  p.append(
    (start > 0 ? '…' : '') + text.slice(start, at),
    mark,
    text.slice(at + word.length, end) + (end < text.length ? '…' : '')
  );
  return p;
}

export function initWritingList() {
  const controls = document.getElementById('writing-controls');
  const list = document.getElementById('archives');
  if (!controls || !list) return;

  const input = document.getElementById('writing-search-input');
  const status = document.getElementById('writing-status');
  const topicButtons = [...controls.querySelectorAll('[data-topic]')];
  const sortButtons = [...controls.querySelectorAll('[data-sort]')];

  const posts = [...list.querySelectorAll('li')].map((el, order) => {
    const link = el.querySelector('a');
    return {
      el,
      order,
      year: el.dataset.year,
      topics: el.dataset.topics.split(' '),
      rank: Number(el.dataset.rank),
      path: link.pathname,
      title: fold(`${link.textContent} ${el.querySelector('.book')?.textContent || ''}`),
      body: '',
      foldedBody: ''
    };
  });

  const state = readState();
  const known = new Set(topicButtons.map((button) => button.dataset.topic));
  state.topics.forEach((topic) => known.has(topic) || state.topics.delete(topic));
  input.value = state.query;

  // The full text is about 700 KB, so it is only fetched when someone searches.
  let index = 'idle';
  function loadIndex() {
    if (index !== 'idle') return;
    index = 'loading';
    fetch(controls.dataset.index)
      .then((response) => {
        if (!response.ok) throw new Error(response.status);
        return response.json();
      })
      .then((entries) => {
        const byPath = new Map(entries.map((entry) => [entry.url, entry]));
        posts.forEach((post) => {
          post.body = byPath.get(post.path)?.content || '';
          post.foldedBody = fold(post.body);
        });
        index = 'ready';
      })
      .catch(() => {
        index = 'failed';
      })
      .finally(render);
  }

  function group(items) {
    const nodes = [];
    let year;
    let ul;
    items.forEach((post) => {
      if (!ul || (state.sort === 'recent' && post.year !== year)) {
        year = post.year;
        if (state.sort === 'recent') {
          const heading = document.createElement('time');
          heading.className = 'year lead d-block';
          heading.textContent = year;
          nodes.push(heading);
        }
        ul = document.createElement('ul');
        ul.className = 'list-unstyled';
        nodes.push(ul);
      }
      ul.append(post.el);
    });
    return nodes;
  }

  function render() {
    const words = fold(state.query).split(/\s+/).filter(Boolean);
    const matches = posts.filter((post) =>
      words.every((word) => post.title.includes(word) || post.foldedBody.includes(word))
    );
    const shown = matches.filter((post) => !state.topics.size || post.topics.some((topic) => state.topics.has(topic)));
    if (state.sort === 'popular') {
      shown.sort((a, b) => a.rank - b.rank || a.order - b.order);
    }

    shown.forEach((post) => {
      post.el.querySelector('.snippet')?.remove();
      const extra = words.length ? snippet(post.body, words) : null;
      if (extra) post.el.append(extra);
    });

    list.classList.toggle('ranked', state.sort === 'popular');
    list.replaceChildren(...group(shown));

    topicButtons.forEach((button) => {
      const { topic } = button.dataset;
      const on = topic ? state.topics.has(topic) : !state.topics.size;
      button.setAttribute('aria-pressed', on);
      // counts follow the search, so a button never promises more than it shows
      button.querySelector('span').textContent = topic
        ? matches.filter((post) => post.topics.includes(topic)).length
        : matches.length;
    });
    sortButtons.forEach((button) => {
      button.setAttribute('aria-pressed', button.dataset.sort === state.sort);
    });

    const count = `${shown.length} ${shown.length === 1 ? 'post' : 'posts'}`;
    if (words.length && index === 'loading') status.textContent = 'Searching…';
    else if (words.length && index === 'failed') status.textContent = `${count} (titles only)`;
    else if (!shown.length) status.textContent = 'Nothing matches. Try fewer words or another topic.';
    else status.textContent = words.length || state.topics.size ? count : '';
  }

  function update() {
    writeState(state);
    render();
  }

  input.addEventListener('focus', loadIndex, { once: true });
  input.addEventListener('input', () => {
    state.query = input.value;
    loadIndex();
    update();
  });
  topicButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const { topic } = button.dataset;
      if (!topic) state.topics.clear();
      else if (!state.topics.delete(topic)) state.topics.add(topic);
      update();
    });
  });
  sortButtons.forEach((button) => {
    button.addEventListener('click', () => {
      state.sort = button.dataset.sort;
      update();
    });
  });

  controls.hidden = false;
  if (state.query) loadIndex();
  render();
}
