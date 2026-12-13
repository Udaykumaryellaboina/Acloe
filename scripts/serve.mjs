import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'

const port = Number(process.env.PORT || 4173)
const demoPath = new URL('../shop-demo.html', import.meta.url)

createServer(async (request, response) => {
  if (request.method !== 'GET' || request.url !== '/shop-demo.html') {
    response.writeHead(404)
    response.end('Not found')
    return
  }

  try {
    const html = await readFile(demoPath)
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
    response.end(html)
  } catch (error) {
    console.error('Unable to read shop-demo.html:', error)
    response.writeHead(500)
    response.end('Unable to load checkout demo')
  }
}).listen(port, '127.0.0.1')
