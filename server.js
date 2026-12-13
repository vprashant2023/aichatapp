import { createReadStream, statSync } from 'node:fs'
import { createServer } from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const distDirectory = path.join(path.dirname(fileURLToPath(import.meta.url)), 'dist')
const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
}

const server = createServer((request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end()
    return
  }

  let pathname
  try {
    pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname)
  } catch {
    response.writeHead(400).end('Bad request')
    return
  }

  const requestedPath = path.resolve(distDirectory, `.${pathname}`)
  const relativePath = path.relative(distDirectory, requestedPath)
  if (relativePath.startsWith('..') || path.isAbsolute(relativePath)) {
    response.writeHead(400).end('Bad request')
    return
  }

  let filePath = requestedPath
  try {
    if (!statSync(filePath).isFile()) filePath = path.join(distDirectory, 'index.html')
  } catch {
    if (path.extname(pathname)) {
      response.writeHead(404).end('Not found')
      return
    }
    filePath = path.join(distDirectory, 'index.html')
  }

  response.setHeader('Content-Type', contentTypes[path.extname(filePath)] ?? 'application/octet-stream')
  if (request.method === 'HEAD') {
    response.end()
    return
  }
  createReadStream(filePath).pipe(response)
})

const port = Number(process.env.PORT) || 8080
server.listen(port, '0.0.0.0', () => {
  console.log(`App listening on port ${port}`)
})
