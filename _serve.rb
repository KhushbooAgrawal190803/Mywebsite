#!/usr/bin/env ruby
# Tiny static file server that reads files into memory (no sendfile).
# Usage: ruby _serve.rb [port]

require 'webrick'

port = (ARGV[0] || 5174).to_i
root = File.expand_path(File.dirname(__FILE__))

MIME = {
  '.html' => 'text/html; charset=utf-8',
  '.css'  => 'text/css; charset=utf-8',
  '.js'   => 'application/javascript; charset=utf-8',
  '.json' => 'application/json; charset=utf-8',
  '.svg'  => 'image/svg+xml',
  '.png'  => 'image/png',
  '.jpg'  => 'image/jpeg',
  '.jpeg' => 'image/jpeg',
  '.gif'  => 'image/gif',
  '.webp' => 'image/webp',
  '.ico'  => 'image/x-icon',
  '.pdf'  => 'application/pdf',
  '.woff2'=> 'font/woff2',
  '.woff' => 'font/woff',
  '.ttf'  => 'font/ttf',
  '.txt'  => 'text/plain; charset=utf-8',
  '.md'   => 'text/markdown; charset=utf-8',
}

server = WEBrick::HTTPServer.new(
  Port: port,
  DocumentRoot: root,
  AccessLog: [[$stderr, WEBrick::AccessLog::COMMON_LOG_FORMAT]],
  Logger: WEBrick::Log.new($stderr, WEBrick::Log::INFO)
)

server.mount_proc '/' do |req, res|
  path = req.path == '/' ? '/index.html' : req.path
  safe = File.join(root, path)
  safe = File.join(root, 'index.html') if File.directory?(safe)

  if File.file?(safe) && safe.start_with?(root)
    ext = File.extname(safe).downcase
    res['Content-Type'] = MIME[ext] || 'application/octet-stream'
    res['Cache-Control'] = 'no-store'
    res.body = File.binread(safe)  # read into memory, no sendfile
  else
    res.status = 404
    res['Content-Type'] = 'text/html; charset=utf-8'
    res.body = "<h1>404</h1><p>#{path}</p>"
  end
end

trap('INT')  { server.shutdown }
trap('TERM') { server.shutdown }
puts "Serving #{root} at http://localhost:#{port}"
server.start
