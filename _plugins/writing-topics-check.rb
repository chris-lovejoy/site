# frozen_string_literal: true

# Warn when a post has no category, or an unknown one, in _data/writing_topics.yml

Jekyll::Hooks.register :site, :post_read do |site|
  data = site.data['writing_topics']
  next unless data

  known = data['topics'].map { |topic| topic['slug'] }

  site.posts.docs.each do |post|
    key = post.url.delete_prefix('/').delete_suffix('/')
    topics = data['posts'][key]

    if topics.nil?
      Jekyll.logger.warn 'Writing topics:', "add \"#{key}\" to _data/writing_topics.yml"
    elsif topics.empty? || topics.size > 2 || (topics - known).any?
      Jekyll.logger.warn 'Writing topics:', "\"#{key}\" needs one or two known categories"
    end
  end
end
