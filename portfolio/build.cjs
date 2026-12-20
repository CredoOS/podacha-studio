// Generate standalone entry points for the studio's portfolio. Only checked-in text and public media go online.
const { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } = require('node:fs')
const { join } = require('node:path')
const { works, services, verticals, details, collection } = require('./projects.js')
const out = join(__dirname, '..', 'public-release')
const site = 'https://podacha-design.onrender.com'
const html = readFileSync(join(__dirname, 'index.html'), 'utf8')
const urls = []
const esc = (t) => String(t).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
function emit(path, body) {
  const dir = join(out, path)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), body)
  urls.push(site + path)
}
const selected = (path, title, description, cover, body) => {
  const img = site + '/assets/' + cover
  const page = body
    .replace(/<title>.*?<[/]title>/s, '<title>' + esc(title) + '</title>')
    .replace(
      /<meta name="description" content="[^"]*">/,
      '<meta name="description" content="' + esc(description) + '">',
    )
    .replace(
      /<meta property="og:title" content="[^"]*">/,
      '<meta property="og:title" content="' + esc(title) + '">',
    )
    .replace(
      /<meta property="og:description" content="[^"]*">/,
      '<meta property="og:description" content="' + esc(description) + '">',
    )
    .replace(
      /<meta property="og:image" content="[^"]*">/,
      '<meta property="og:image" content="' + esc(img) + '">',
    )
    .replaceAll('"' + site + '/"', '"' + site + path + '"')
  return page
}
function hero(page, w, heading, lead, service) {
  return page
    .replace(/<h1>.*?<[/]h1>\s*<p>.*?<[/]p>/s, '<h1>' + heading + '</h1><p>' + esc(lead) + '</p>')
    .replace(
      /<a class="visual".*?<div class="ctrl">/s,
      `<a class="visual" data-scene="${w.id}" href="/projects/${w.id}/" aria-label="Открыть проект ${esc(w.name)}"><img fetchpriority="high" src="/assets/${w.file}" width="1440" height="960" alt="${esc(details[w.id][0])}"></a>
 <div class="caption"><a href="/projects/${w.id}/" id="featured">${esc(w.name)} <span>${esc(service)}</span></a><div class="ctrl">`,
    )
}
function pageShell(source, service = -1) {
  const grid = collection(service)
  const fallback = grid
    .map(
      (w) =>
        `<a class="card" href="/projects/${w.id}/"><span class="picture"><img src="/assets/${w.file}" alt="${esc(details[w.id][0])}" loading="lazy"></span><h3>${esc(w.name)}</h3><span class="what">${esc(details[w.id][1])}</span></a>`,
    )
    .join('')
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'ПОДАЧА',
    url: site + '/',
    email: 'podacha7@mail.ru',
    telephone: '+79953256695',
    logo: site + '/assets/logo.svg',
    sameAs: ['https://t.me/studio_podacha'],
  }
  return source
    .replace(
      '</head>',
      `<script type="application/ld+json">${JSON.stringify(schema)}</script>
 <noscript><style>button,.modes,.ctrl,.estimate{display:none!important}.direct{display:inline-flex!important}</style></noscript></head>`,
    )
    .replace(
      '<div id="grid"></div>',
      '<div id="grid"><noscript style="display:contents">' + fallback + '</noscript></div>',
    )
    .replace(
      '<div id="offers"></div>',
      '<div id="offers"><noscript>' +
        services
          .map(
            ([name, desc], i) => `<h3><a href="/services/${verticals[i][0]}/">${name}</a></h3><p>${desc}</p>`,
          )
          .join('') +
        '</noscript></div>',
    )
}
mkdirSync(join(out, 'assets'), { recursive: true })
require('node:child_process').execFileSync(process.execPath, [
  join(__dirname, 'generate-audio.cjs'),
  join(out, 'assets'),
])
for (const name of [
  'sites.js',
  'sites.css',
  'projects.js',
  'oberton.js',
  'main.js',
  'pencil.js',
  'tide.js',
  'assets/priliv.webp',
  'assets/posters.webp','assets/tea-start.webp','assets/red-small.webp',
  ...['veloce','volna','gran','mys'].flatMap(id=>['assets/'+id+'.webp','assets/'+id+'2.webp']),
  'style.css',
  'oberton.css',
  'assets/Golos-OFL.txt',
  'assets/oberton.jpg',
]) {
  copyFileSync(join(__dirname, name), join(out, name))
}
for (const w of works) {
  if (!existsSync(join(out, 'assets', w.file))) throw Error('Missing cover for ' + w.name)
}
// Reject duplicates, missing projects and unrelated service covers at build time.
const grouped = verticals.flatMap((v, i) => {
  const items = collection(i)
  if (!items.some((w) => w.id === v[4])) throw Error('Wrong service cover: ' + v[0])
  return items.map((w) => w.id)
})
if (grouped.length !== works.length || new Set(grouped).size !== works.length)
  throw Error('Project category mismatch')
emit('/', pageShell(html).replace('</body>', '<script src="/pencil.js?v=2"></script></body>'))
verticals.forEach(([slug, h1, h2, lead, id], i) => {
  const path = '/services/' + slug + '/'
  const w = works.find((v) => v.id === id)
  const source = hero(
    html.replace('<body id="top">', '<body id="top" class="service-page" data-service="' + slug + '">'),
    w,
    h1 + '<br><i>' + h2 + '<em>.</em></i>',
    lead,
    services[i][0],
  ).replace('01 / 04', '01 / 0' + collection(i).length)
  emit(path, selected(path, h1 + ' ' + h2 + ' — студия ПОДАЧА', lead, w.file, pageShell(source, i)))
})
for (const w of works) {
  const path = '/projects/' + w.id + '/'
  const source = html.replace(
    '</main>',
    `<noscript><h2>${esc(w.name)}</h2><p>${esc(w.desc)}</p><img src="/assets/${w.file}" alt="${esc(details[w.id][0])}"><a href="mailto:podacha7@mail.ru">Обсудить похожий проект</a></noscript></main>`,
  )
  const specific = source.replace('<body id="top">', '<body id="top" data-project="' + w.id + '">')
  emit(
    path,
    selected(path, w.name + ' · ' + details[w.id][1] + ' — ПОДАЧА', w.desc, w.file, pageShell(specific)),
  )
}
writeFileSync(
  join(out, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls.map((u) => '<url><loc>' + esc(u) + '</loc></url>').join('') +
    '</urlset>',
)
writeFileSync(join(out, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: ' + site + '/sitemap.xml\n')
console.log('Portfolio built:', urls.length, 'pages')
