#!/usr/bin/env ruby
#
# Check for changed posts. Commits with [skip-lastmod] in the message are ignored,
# so bulk edits to front matter don't mark every post as updated.

LASTMOD_SKIP = '--invert-grep --fixed-strings --grep="[skip-lastmod]"'

Jekyll::Hooks.register :posts, :post_init do |post|

  commit_num = `git rev-list --count #{ LASTMOD_SKIP } HEAD "#{ post.path }"`

  if commit_num.to_i > 1
    lastmod_date = `git log -1 #{ LASTMOD_SKIP } --pretty="%ad" --date=iso "#{ post.path }"`
    post.data['last_modified_at'] = lastmod_date
  end

end
