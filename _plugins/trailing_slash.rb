# Pages here are written as /foo.html, which GitHub Pages serves at /foo but not
# at /foo/. This adds a small /foo/index.html that sends visitors on to /foo, so
# both work. The address without the slash stays the main one.

module TrailingSlash
  class StubPage < Jekyll::Page
    def initialize(site, target)
      @site = site
      @base = site.source
      @dir = target
      @name = 'index.html'
      process(@name)
      href = "#{site.config['baseurl']}#{target}"
      @data = { 'layout' => nil, 'sitemap' => false }
      @content = <<~HTML
        <!DOCTYPE html>
        <html lang="en">
        <head>
        <meta charset="utf-8">
        <title>Redirecting…</title>
        <link rel="canonical" href="#{site.config['url']}#{href}">
        <script>location.replace("#{href}" + location.search + location.hash)</script>
        <meta http-equiv="refresh" content="0; url=#{href}">
        </head>
        <body><a href="#{href}">Continue to the page</a></body>
        </html>
      HTML
    end

    # The stub is finished HTML, so skip Liquid.
    def render_with_liquid?
      false
    end
  end

  class Generator < Jekyll::Generator
    safe true
    priority :lowest # after jekyll-redirect-from has added its pages

    def generate(site)
      docs = site.collections.values.select(&:write?).flat_map(&:docs) + site.pages
      urls = docs.select { |doc| doc.output_ext == '.html' }.map(&:url)
      taken = urls.select { |url| url.end_with?('/') }.map { |url| url.chomp('/') }

      targets = urls.reject { |url| url.end_with?('/', '/404.html') || url =~ %r{/index\.html\z} }
      targets = targets.map { |url| url.sub(/\.html\z/, '') }.uniq - taken
      targets.each { |target| site.pages << StubPage.new(site, target) }
    end
  end
end
