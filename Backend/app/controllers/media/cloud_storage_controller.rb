require "json"

class Media::CloudStorageController < ApplicationController
  # Media files are static assets served by the frontend's Firebase Hosting site (Frontend/public/media).
  SIZES = JSON.parse(File.read(Rails.root.join('config/media_sizes.json'))).freeze

  attr_accessor :folder

  def base_url
    ENV.fetch('MEDIA_BASE_URL', 'https://galaxia-js.web.app/media')
  end

  def get_media(path)
    key = "#{@folder}/#{path}"
    url = "#{base_url}/#{key}"
    { url: url,
      size: SIZES[key],
      public_url: url,
      api_url: url }
  end

  def get_texture(texture)
    data = get_media("#{texture.for}/#{texture.filename}")
    data.merge(texture.as_json)
  end
end
