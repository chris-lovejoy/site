# frozen_string_literal: true

# Warn when a post's categories don't match _data/writing_topics.yml

Jekyll::Hooks.register :site, :post_read do |site|
  known = (site.data['writing_topics'] || []).map { |topic| topic['name'] }
  next if known.empty?

  site.posts.docs.each do |post|
    categories = post.data['categories'] || []
    unknown = categories - known

    problem =
      if categories.empty? then 'has no category'
      elsif unknown.any? then "has an unknown category: #{unknown.join(', ')}"
      elsif categories.size > 2 then 'has more than two categories'
      end

    Jekyll.logger.warn 'Categories:', "#{post.relative_path} #{problem}" if problem
  end
end
