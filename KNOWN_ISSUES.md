# Known Issues

Open issues only, last checked 24 December 2026. Delete an entry once it's fixed.

## 1. `faraday-retry` warning on every build

Jekyll prints:

> To use retry middleware with Faraday v2.0+, install `faraday-retry` gem

Harmless (comes from the `octokit`/`jekyll-gist` dependency chain), but noisy.

**Fix:** add to the `Gemfile`:
```ruby
gem "faraday-retry"
```
then run `bundle install` (requires working Ruby/OpenSSL — see issue 2).

## 2. Local Ruby has broken OpenSSL (dev environment, not the repo)

The chruby Ruby at `~/.rubies/ruby-3.1.2` links against Homebrew's
`openssl@1.1`, which has since been removed. `ruby -e "require 'openssl'"`
fails, so `bundle install` can't fetch anything over HTTPS. Builds still work
because all required gems are already installed.

**Fix (reinstall Ruby against openssl@3):**
```bash
brew install ruby-install            # if not already present
ruby-install ruby 3.1.6 -- --with-openssl-dir="$(brew --prefix openssl@3)"
chruby ruby-3.1.6                    # or update ~/.ruby-version / shell config
gem install bundler
cd ~/Documents/4_WEBSITE && bundle install
```
Any Ruby ≥ 3.1 satisfies the gemspec (`required_ruby_version ~> 3.1`); the CI
workflow uses 3.1, so staying on a 3.1.x locally keeps parity.
