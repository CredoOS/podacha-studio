// Receives only predefined counters. The owner reads them in private Render application logs.
// No database, IP/client identifiers, referrers, URLs, request bodies or contact text in app logs.
const http = require('node:http')
const { works, verticals } = require('./projects.js')
const origin = 'https://podacha-design.onrender.com'
const options = {
  action:
    'visit engaged catalog project estimate contact copy cta_seen cta_click card_seen card_click filter video pdf error probe'.split(
      ' ',
    ),
  source: 'direct telegram instagram vk mail maps search outdoor other'.split(' '),
  entry: ['home', ...verticals.map((v) => v[0]), ...works.map((w) => w.id)],
  service: ['general', ...verticals.map((v) => v[0])],
  project: ['none', ...works.map((w) => w.id)],
  channel: ['none', 'telegram', 'email', 'phone'],
  placement: 'page header hero portfolio service film campaign case_top case_end footer brief'.split(' '),
  screen: ['small', 'large'],
}
const keys = Object.keys(options)
let minute = 0,
  count = 0
http
  .createServer((req, res) => {
    res.setHeader('Cache-Control', 'no-store')
    res.setHeader('X-Content-Type-Options', 'nosniff')
    const finish = (status) => {
      res.writeHead(status)
      res.end()
    }
    if (req.method === 'GET' && req.url === '/') return finish(200)
    if (req.method !== 'POST' || req.url !== '/v1' || req.headers.origin !== origin) return finish(403)
    res.setHeader('Access-Control-Allow-Origin', origin)
    const now = Math.floor(Date.now() / 60000)
    if (now !== minute) {
      minute = now
      count = 0
    }
    if (++count > 1200) return finish(429)
    if (!/^text\/plain(;|$)/i.test(req.headers['content-type'] || '')) return finish(415)
    let body = '',
      bytes = 0
    req.on('data', (chunk) => {
      bytes += chunk.length
      if (bytes <= 512) body += chunk
    })
    req.on('end', () => {
      if (bytes > 512) return finish(413)
      let values
      try {
        values = JSON.parse(body)
      } catch {
        return finish(400)
      }
      if (
        !Array.isArray(values) ||
        values.length !== keys.length ||
        keys.some((k, i) => !options[k].includes(values[i]))
      )
        return finish(400)
      console.log('PODACHA_V1 ' + values.join('|'))
      finish(204)
    })
  })
  .listen(process.env.PORT || 10000, '0.0.0.0')
