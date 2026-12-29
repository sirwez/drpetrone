import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { resolve, join, extname, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

if (!process.argv.includes('--preview')) await import('./build.mjs')
const dist = resolve(fileURLToPath(new URL('../dist/', import.meta.url)))
const port = Number(process.env.PORT || 4173)
const host = process.env.HOST || '127.0.0.1'
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
}

createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(
      new URL(req.url, 'http://localhost').pathname,
    )
    let path = resolve(dist, '.' + pathname)
    if (path !== dist && !path.startsWith(dist + sep)) {
      res.writeHead(403)
      res.end()
      return
    }
    let status = 200
    try {
      const info = await stat(path)
      if (info.isDirectory()) path = join(path, 'index.html')
    } catch {
      status = 404
      path = join(dist, '404.html')
    }
    let bytes
    try {
      bytes = await readFile(path)
    } catch {
      status = 404
      path = join(dist, '404.html')
      bytes = await readFile(path)
    }
    res.writeHead(status, {
      'Content-Type': mime[extname(path)] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    })
    res.end(bytes)
  } catch {
    res.writeHead(400)
    res.end('Requisição inválida')
  }
}).listen(port, host, () =>
  console.log('Preview: http://' + host + ':' + port + '/'),
)
