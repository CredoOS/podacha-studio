const dimensions = {
  ...Object.fromEntries(['veloce','volna','gran','mys'].flatMap(id=>['','2'].map(n=>[id+n+'.webp',[1440,960]]))),
  'priliv.webp':[1440,960],
  'oberton.jpg': [1440, 960],
  'goods0.webp': [768, 512],
  'goods1.webp': [768, 512],
  'goods2.webp': [768, 512],
  'goods3.webp': [768, 512],
  'goodsd0.webp': [768, 512],
  'goodsd1.webp': [768, 512],
  'goodsd2.webp': [768, 512],
  'goodsd3.webp': [768, 512],
  'hod0.webp': [724, 1086],
  'hod1.webp': [724, 1086],
  'khrust-cover.webp': [960, 804],
  'khrust-detail.webp': [473, 460],
  'khrust.webp': [1122, 1402],
  'mezhdu-cover.webp': [960, 804],
  'mezhdu-detail.webp': [543, 511],
  'mezhdu.webp': [1122, 1402],
  'orb-poster.webp': [506, 900],
  'orb.webp': [900, 1600],
  'oshchup-cover.webp': [960, 804],
  'oshchup-detail.webp': [669, 488],
  'oshchup.webp': [1122, 1402],
  'polden-cover.webp': [960, 804],
  'polden-detail.webp': [543, 520],
  'polden.webp': [1122, 1402],
  'red.webp': [1536, 1024],
  'shag-cover.webp': [960, 804],
  'shag-detail.webp': [560, 397],
  'shag.webp': [1122, 1402],
  'sloy-cover.webp': [960, 804],
  'sloy-detail.webp': [880, 241],
  'sloy.webp': [1122, 1402],
  'soda-poster.webp': [960, 540],
  'soda.webp': [1600, 900],
  'tempo-poster.webp': [960, 540],
  'tempo.webp': [1600, 900],
  'tishe-cover.webp': [960, 804],
  'tishe-detail.webp': [543, 343],
  'tishe.webp': [1122, 1402],
  'web0.webp': [768, 512],
  'web1.webp': [768, 512],
  'web2.webp': [768, 512],
  'web3.webp': [768, 512],
  'webd0.webp': [768, 512],
  'webd1.webp': [768, 512],
  'webd2.webp': [768, 512],
  'webd3.webp': [768, 512],
  'bereg0.jpg': [1392, 783],
  'bereg1.jpg': [1392, 783],
  'bereg2.jpg': [1392, 783],
  'bereg3.jpg': [1392, 783],
  'kvartal0.jpg': [1392, 783],
  'kvartal1.jpg': [1392, 783],
  'kvartal2.jpg': [1392, 783],
  'kvartal3.jpg': [1392, 783],
  'sloy0.jpg': [1392, 783],
  'sloy1.jpg': [1392, 783],
  'sloy2.jpg': [1392, 783],
  'sloy3.jpg': [1392, 783],
}
const $ = (q) => document.querySelector(q),
  all = (q) => [...document.querySelectorAll(q)],
  get = (id) => works.find((w) => w.id === id),
  img = (file, alt = '', lazy = false) =>
    '<img width="' +
    dimensions[file][0] +
    '" height="' +
    dimensions[file][1] +
    '" ' +
    (lazy ? 'loading="lazy" decoding="async" ' : '') +
    'src="/assets/' +
    file +
    '" alt="' +
    alt +
    '">',
  motion = !matchMedia('(prefers-reduced-motion: reduce)').matches
const header = $('header'),
  modal = $('#case'),
  brief = $('#brief'),
  article = $('article'),
  grid = $('#grid')
let gallery = false,
  cursor = 0,
  previous = 0,
  mode = -1,
  expanded = false,
  selected,
  slide = 0,
  heroIndex = 0,
  lastFocus,
  closingProject = false
function menu(open) {
  header.classList.toggle('show', open)
  $('#menu').setAttribute('aria-expanded', open)
}
header.addEventListener('focusin', () => header.classList.remove('away'))
document.addEventListener(
  'pointerdown',
  (e) => {
    if (!header.contains(e.target)) menu(false)
  },
  { passive: true },
)
header.addEventListener('focusout', (e) => {
  if (e.relatedTarget && !header.contains(e.relatedTarget)) menu(false)
})
$('#menu').onclick = (e) => {
  const open = !header.classList.contains('show')
  menu(open)
  if (open && e.detail === 0) $('nav a').focus({ preventScroll: true })
}
addEventListener(
  'scroll',
  () => {
    let y = scrollY
    if (Math.abs(y - previous) < 9) return
    header.classList.toggle('away', y > previous && y > 180 && !header.classList.contains('show'))
    previous = y
  },
  { passive: true },
)
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && header.classList.contains('show')) {
    menu(false)
    $('#menu').focus()
  }
})

const landing = verticals.findIndex((v) => location.pathname === '/services/' + v[0] + '/')
const projectFromPath = (path) => get(path.match(/^\/projects\/([a-z0-9-]+)\/?$/)?.[1])
const projectFromHash = (hash) => get(hash.match(/^#p\/([a-z0-9-]+)\/?$/)?.[1])
const activeProject = () => projectFromHash(location.hash) || projectFromPath(location.pathname)
const directlyOpened = Boolean(projectFromPath(location.pathname))
const portfolioPath = directlyOpened ? '/' : location.pathname + location.search
const picks =
  landing < 0
    ? ['red', 'veloce', 'priliv', 'mys']
    : [...new Set([verticals[landing][4], ...collection(landing).map((w) => w.id)])]
mode = landing
const projectPath = (w) => '/projects/' + w.id + '/'
const linkTo = (w) => location.origin + projectPath(w)
const headline = (w) => (w.id === 'oberton' ? 'Живая афиша и айдентика' : categoryName(w, landing))
// One count per document for each step, and per placement / card for CTR.
const campaignTag = new URLSearchParams(location.search).get('utm_source')?.toLowerCase()
const acquisition = (() => {
  const known = ['telegram', 'instagram', 'vk', 'mail', 'maps', 'search', 'outdoor']
  if (campaignTag)
    return known.includes(campaignTag)
      ? campaignTag
      : { tg: 'telegram', ig: 'instagram', email: 'mail', yandex_maps: 'maps' }[campaignTag] || 'other'
  if (!document.referrer) return 'direct'
  try {
    const host = new URL(document.referrer).hostname
    if (host === location.hostname) return 'direct'
    for (const [key, domains] of Object.entries({
      telegram: ['t.me', 'telegram.org'],
      instagram: ['instagram.com'],
      vk: ['vk.com', 'vk.ru'],
      mail: ['mail.ru', 'mail.google.com'],
      search: ['google.com', 'google.ru', 'ya.ru', 'yandex.ru', 'bing.com'],
    })) {
      if (domains.some((domain) => host === domain || host.endsWith('.' + domain))) return key
    }
  } catch {}
  return 'other'
})()
const entryPoint = activeProject()?.id || verticals[landing]?.[0] || 'home'
const deviceSize = innerWidth < 768 ? 'small' : 'large'
const testing = new URLSearchParams(location.search).get('check') === '1'
const counted = new Set()
function counter(
  action,
  { service = 'general', project = 'none', channel = 'none', placement = 'page' } = {},
) {
  if (location.hostname !== 'podacha-design.onrender.com' || typeof fetch !== 'function') return
  if (
    testing
      ? action !== 'probe'
      : navigator.webdriver || navigator.globalPrivacyControl || navigator.doNotTrack === '1'
  )
    return
  try {
    if (localStorage.getItem('podacha-pause') === '1') return
  } catch {}
  const key = action + (action.startsWith('cta_') ? placement : action.startsWith('card_') ? project : '')
  if (counted.has(key)) return
  counted.add(key)
  fetch('https://podacha-steps.onrender.com/v1', {
    method: 'POST',
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    keepalive: true,
    body: JSON.stringify([action, acquisition, entryPoint, service, project, channel, placement, deviceSize]),
  }).catch(() => {})
}
const placeOf = (node) =>
  node.id === 'similar'
    ? 'case_top'
    : node.id === 'order'
      ? 'case_end'
      : node.closest('header')
        ? 'header'
        : node.closest('footer')
          ? 'footer'
          : node.closest('.hero-links')
            ? 'hero'
            : node.closest('#film')
              ? 'film'
              : node.closest('#compare')
                ? 'campaign'
                : node.closest('#offers')
                  ? 'service'
                  : node.closest('#brief')
                    ? 'brief'
                    : 'portfolio'
const ctas = '[data-ask],#order,#similar,a.direct'
function measureNode(node, kind) {
  if (node.matches('.card,.tide[data-id]')) {
    const w = get(node.dataset.id)
    if (w)
      counter('card_' + kind, {
        project: w.id,
        service: verticals[w.c][0],
        placement: 'portfolio',
      })
  } else if (node.id === 'filters') counter('catalog')
  else counter('cta_' + kind, { placement: placeOf(node) })
}
function setupCounters() {
  counter(testing ? 'probe' : 'visit')
  let remaining = 10000,
    started,
    timer
  function visibility() {
    if (document.hidden) {
      clearTimeout(timer)
      if (started) remaining -= performance.now() - started
      started = 0
    } else {
      started = performance.now()
      timer = setTimeout(() => counter('engaged'), remaining)
    }
  }
  document.addEventListener('visibilitychange', visibility)
  visibility()
  if (window.IntersectionObserver) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const item of entries) {
          if (
            item.intersectionRatio >= 0.35 &&
            !document.hidden &&
            !brief.open &&
            (!modal.open || modal.contains(item.target))
          )
            measureNode(item.target, 'seen')
        }
      },
      { threshold: 0.35 },
    )
    function refresh() {
      observer.disconnect()
      all(ctas + ',.card,.tide[data-id],#filters').forEach((node) => observer.observe(node))
    }
    refresh()
    for (const n of [grid, $('#rail'), article]) new MutationObserver(refresh).observe(n, { childList: true })
    for (const n of [brief, modal]) n.addEventListener('close', refresh)
    document.addEventListener('visibilitychange', refresh)
  }
  document.addEventListener(
    'click',
    (e) => {
      const node = e.target.closest(ctas + ',.card,.tide[data-id]')
      if (node) {
        measureNode(node, 'seen')
        measureNode(node, 'click')
      }
      if (e.target.closest('a[href*=".pdf"]')) counter('pdf')
      if (e.target.closest('[data-copy]')) counter('copy', { ...source, placement: 'brief' })
    },
    true,
  )
  document.addEventListener(
    'playing',
    (e) => {
      if (e.target.tagName === 'VIDEO') counter('video')
    },
    true,
  )
  window.addEventListener('error', () => counter('error'))
}

function track(name, data = {}) {
  const payload = { event: name, ...data }
  // No user identifiers, free text, URLs or draft content.
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push(payload)
  const action = {
    portfolio_filter: 'filter',
    portfolio_project: 'project',
    estimate_open: 'estimate',
    contact_click: 'contact',
  }[name]
  if (action) counter(action, data)
}

function feature(dir) {
  heroIndex = (heroIndex + dir + picks.length) % picks.length
  const w = get(picks[heroIndex]),
    v = $('.visual'),
    featured = $('#featured')
  if (v.dataset.scene !== w.id) {
    v.innerHTML = img(w.file, details[w.id][0])
    if (motion)
      v.firstElementChild.animate([{ opacity: 0.6 }, { opacity: 1 }], {
        duration: 320,
      })
  }
  v.setAttribute('aria-label', 'Открыть проект ' + w.name)
  v.dataset.scene = w.id
  v.href = featured.href = projectPath(w)
  featured.innerHTML = w.name + ' <span>' + headline(w) + '</span>'
  $('.feature output').textContent = [heroIndex + 1, picks.length]
    .map((n) => String(n).padStart(2, '0'))
    .join(' / ')
}
feature(0)
$('#next').onclick = () => feature(1)
$('#prev').onclick = () => feature(-1)
$('.feature').addEventListener('keydown', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || !['ArrowRight', 'ArrowLeft'].includes(e.key)) return
  e.preventDefault()
  feature(e.key === 'ArrowRight' ? 1 : -1)
})
function swipe(el, cb) {
  let start,
    block = 0
  el.addEventListener(
    'click',
    (e) => {
      if (e.detail && performance.now() < block) {
        e.preventDefault()
        e.stopPropagation()
      }
    },
    true,
  )
  el.addEventListener(
    'touchstart',
    (e) => {
      block = 0
      if (e.touches.length !== 1) {
        start = null
        return
      }
      start = e.touches[0]
    },
    { passive: true },
  )
  el.addEventListener(
    'touchend',
    (e) => {
      if (!start) return
      const end = [...e.changedTouches].find((touch) => touch.identifier === start.identifier)
      if (!end) return
      const dx = end.clientX - start.clientX
      const dy = end.clientY - start.clientY
      start = null
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)) {
        block = performance.now() + 400
        cb(dx < 0 ? 1 : -1)
      }
    },
    { passive: true },
  )
  el.addEventListener('touchcancel', () => (start = null), { passive: true })
}
swipe($('.visual'), feature)
function launchLink(w) {
  return `<a href="${w.url}" target="_blank" rel="noopener noreferrer" class="demo-link" aria-label="Открыть сайт ${w.name} в новой вкладке">Открыть сайт <b class="arrow"></b></a>`
}
function card(w) {
  if(w.id==='priliv') return Tide.markup()
  if(w.url) return `<div class="card launch" data-id="${w.id}"><a href="${projectPath(w)}"><span class="picture">${img(w.file,w.sub,true)}</span><h3>${w.name}</h3><span class="what">${details[w.id][1]}</span></a>${launchLink(w)}</div>`

  const type = w.c === 6 ? 'video ' + w.id : w.c === 3 ? 'deck' : w.old ? 'legacy' : ''
  const tag = { 3: 'PDF / 4 слайда', 6: 'Смотреть / 0:10' }[w.c]
  const desc = details[w.id]
  const shot = w.id === 'oberton' ? '<img loading="lazy" decoding="async" width="960" height="640" alt="Три афиши фестиваля «Обертон»" src="/assets/posters.webp">' : ''
  return (
    '<a class="card" data-id="' +
    w.id +
    '" href="' +
    projectPath(w) +
    '"><span class="picture ' +
    type +
    '">' +
    (w.id === 'oberton'
      ? ''
      : img(w.id === 'red' ? 'hod0.webp' : type === 'legacy' ? w.id + '.webp' : w.file, desc[0], true)) +
    shot +
    (tag ? '<span class="stamp">' + tag + '</span>' : '') +
    '</span><h3>' +
    w.name +
    (mode === -1 ? '<span>' + categoryName(w) + '</span>' : '') +
    '</h3><span class="what">' +
    desc[1] +
    '</span></a>'
  )
}
const filterNames = [
  'Все',
  'Айдентика',
  'Упаковка',
  'Сайты',
  'Презентации',
  'Реклама',
  'Карточки товаров',
  'Видео',
  'Предметы',
]
$('#filters').innerHTML = [-1, 0, 1, 2, 5, 3, 4, 6, 7]
  .map(
    (i) =>
      '<button data-c="' +
      i +
      '" aria-label="' +
      (i === -1 ? 'Все работы' : i === 7 ? 'Предметы и предметные визуалы' : services[i][0]) +
      '">' +
      filterNames[i + 1] +
      '</button>',
  )
  .join('')

function displayRail(list) {
  let rail = $('#rail')
  rail.innerHTML =
    '<div class="space">' +
    list.map((w) => '<a href="' + projectPath(w) + '" class="panel"></a>').join('') +
    '</div><div class="caption"><a id="current"></a><div class="ctrl"><button aria-label="Назад по галерее">←</button><output></output><button aria-label="Вперёд по галерее">→</button></div></div>'
  const panels = all('.panel')
  function turn(delta) {
    const moveFocus = panels.includes(document.activeElement)
    cursor = (cursor + delta + list.length) % list.length
    const current = list[cursor]
    panels.forEach((el, j) => {
      let d = j - cursor
      if (d > list.length / 2) d -= list.length
      if (d < -list.length / 2) d += list.length
      if (Math.abs(d) <= 1 && !el.firstChild) {
        const work = list[j]
        el.innerHTML = img(work.file, work.name)
      }
      el.tabIndex = d === 0 ? 0 : -1
      el.inert = Math.abs(d) > 1
      el.setAttribute('aria-label', list[j].name + ' — ' + categoryName(list[j], mode))
      if (d === 0) el.setAttribute('aria-current', 'true')
      else el.removeAttribute('aria-current')
      el.style.setProperty('--shift', Math.sign(d))
      el.style.opacity = Math.abs(d) > 1 ? 0 : d ? 0.52 : 1
      el.style.zIndex = d === 0 ? 2 : 1
      el.style.setProperty('--depth', d === 0 ? 1 : 0.8)
    })
    if (moveFocus) panels[cursor].focus({ preventScroll: true })
    $('#current').href = projectPath(current)
    $('#current').innerHTML = current.name + ' <span>' + categoryName(current, mode) + '</span>'
    $('#rail output').textContent = cursor + 1 + ' / ' + list.length
  }
  turn(0)
  swipe($('.space'), turn)
  all('#rail button').forEach((b, i) => (b.onclick = () => turn(i ? 1 : -1)))
  rail.onkeydown = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || !['ArrowRight', 'ArrowLeft'].includes(e.key))
      return
    e.preventDefault()
    turn(e.key === 'ArrowRight' ? 1 : -1)
  }
}
// Keep the initial mobile download close to the visible area. The grid already
// reserves each image's aspect ratio, so loading covers cannot move the controls.
const coverObserver = new IntersectionObserver((entries, observer) => {
  for (const {target, isIntersecting} of entries) if (isIntersecting && target.isConnected) {
    observer.unobserve(target)
    target.src = target.dataset.cover
    target.removeAttribute('data-cover')
  }
}, {rootMargin:'700px 0px'})
function draw() {
  coverObserver.disconnect()
  all('#filters button').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.c === mode))
  const list = collection(mode)
  const n = list.length
  $('.concept').textContent =
    mode === -1
      ? 'Авторские концепции · ' + n
      : services[mode][0] + ' · ' + n + (n > 4 ? ' концепций' : n === 1 ? ' концепция' : ' концепции')
  $('#estimate').dataset.ask = mode < 0 ? '' : services[mode][0]
  $('.estimate p').textContent =
    mode < 0
      ? 'Пришлите ссылку или фото продукта. Подскажем, с чего начать, сколько это стоит и когда будет готово.'
      : verticals[mode][3]
  const directCategory = mode >= 0 ? '/services/' + verticals[mode][0] + '/' : '/'
  let link = $('.selection-link')
  if (!link) {
    link = document.createElement('a')
    link.className = 'selection-link'
    $('.estimate>div').append(link)
  }
  link.href = directCategory
  link.hidden = mode < 0 || mode === landing
  link.textContent = mode < 0 ? '' : 'Подробнее об услуге'
  grid.hidden = gallery
  $('#rail').hidden = !gallery
  if (gallery) {
    $('#more').hidden = true
    grid.innerHTML = ''
    Tide.refresh()
    displayRail(list)
    return
  }
  $('#rail').replaceChildren()
  grid.innerHTML = (mode === -1 && !expanded ? list.slice(0, 7) : list).map(card).join('').replaceAll(' src="/assets/', ' data-cover="/assets/')
  grid.querySelectorAll('img[data-cover]').forEach(el=>coverObserver.observe(el))
  Tide.refresh()
  $('#more').hidden = list.length <= 6 || mode !== -1
  $('#more').textContent = expanded ? 'Свернуть каталог' : 'Показать все работы (' + works.length + ')'
}
$('#more').onclick = () => {
  expanded = !expanded
  draw()
  if (!expanded) {
    $('#work').focus({ preventScroll: true })
    $('#work').scrollIntoView()
  } else {
    const nextCard = grid.children[7].querySelector('a') || grid.children[7]
    nextCard.focus({ preventScroll: true })
    nextCard.scrollIntoView({ block: 'start' })
  }
}
const estimates = [
  'Число вариантов знака, носителей и объём руководства по стилю.',
  'Количество форматов упаковки, вкусов и готовность развёрток.',
  'Количество страниц, сложность интерактивных элементов и интеграции.',
  'Число слайдов, работа с текстом и сложность графиков.',
  'Число идей, исходных изображений и адаптаций под площадки.',
  'Число товаров и слайдов, необходимость ретуши и создания новых изображений.',
  'Длительность, сложность анимации, озвучка и количество форматов.',
  'Количество товаров, ракурсов и сцен, сложность материалов.',
]
$('#offers').innerHTML = services
  .map(
    ([name, desc], i) =>
      '<details><summary><small>0' +
      (i + 1) +
      '</small>' +
      name +
      '</summary><p>' +
      desc +
      '</p><p class="cost-factors"><b>Что влияет на стоимость</b> ' +
      estimates[i] +
      '</p><p class="needed"><b>Что прислать для оценки</b> ' +
      verticals[i][5] +
      '</p><div class="actions"><button class="pill" data-ask="' +
      name +
      '">Узнать стоимость</button><button data-filter="' +
      i +
      '">Смотреть примеры →</button></div></details>',
  )
  .join('')
draw()
const transcript = {
  sloy: [
    'Офис, который меняется Модульные перегородки для команд,  которым нужны разные форматы работы. ',
    'Три сценария Встреча за общим столом, работа в  небольшой группе и тихая зона для  одного человека. ',
    'Один офис, два режима Совместная работа и встреча за перегородкой. Оранжевым показана подвижная перегородка.',
    'Что нужно для планировки 01 План этажа Отметьте окна, колонны, двери и проходы, которые должны остаться свободны. 02 Команда Сколько людей бывает в офисе одновременно? Сколько мест нужно в зале? 03 Режим работы Когда важна тишина? Как часто отделы собираются для совместной работы?',
  ],
  bereg: [
    'Между дюнами и морем Камерный отель на Балтике. Вариант для  выездной встречи команды. ',
    'Утро без спешки У каждого номера своё окно на  побережье. Оставьте первый час  свободным для прогулки и завтрака. ',
    'Время вместе Предлагаем начать с рабочей встречи в  общей гостиной. После обеда — маршрут  по дюнам и ужин на террасе. ',
    'Соберём план выезда 01 Даты Когда приедет команда и сколько ночей проведёт в отеле? 02 Номера Сколько человек едет? Кому понадобится отдельный номер? 03 Программа Когда нужен зал для встреч? В какие часы оставить время для прогулки?',
  ],
  kvartal: [
    'Дом вокруг двора Архитектурная концепция городского  квартала с камерным внутренним  пространством. ',
    'Фасад в деталях Кирпичная кладка, оконный профиль и стекло в тени.',
    'Со стороны двора Под кронами деревьев оставили места  для коротких встреч. Дорожки ведут от  входных групп к общей площадке. ',
    'Вопросы к встрече 01 Высота Где понизить этажность, чтобы во двор попадало больше света? 02 Маршруты Как развести пути пешеходов и подъезд машин к входным группам? 03 Двор Где сохранить деревья и разместить тихие места для отдыха?',
  ],
}
function flip(n) {
  slide = (n + 4) % 4
  $('#sheet').innerHTML = img(selected.id + slide + '.jpg', selected.name + ', слайд ' + (slide + 1))
  const copy = transcript[selected.id][slide].replace(/\s+/g, ' ').trim()
  const titles = {
    sloy: ['Офис, который меняется', 'Три сценария', 'Один офис, два режима', 'Что нужно для планировки'],
    bereg: ['Между дюнами и морем', 'Утро без спешки', 'Время вместе', 'Соберём план выезда'],
    kvartal: ['Дом вокруг двора', 'Фасад в деталях', 'Со стороны двора', 'Вопросы к встрече'],
  }
  const title = titles[selected.id][slide]
  const body = copy
    .slice(title.length)
    .trim()
    .replace(/ (0[23] )/g, '<br><br>$1')
  $('#transcript').innerHTML = '<strong>' + title + '</strong>' + body
  $('#page').textContent = slide + 1 + ' / 4'
}
function pause() {
  Oberton.stop()
  all('video').forEach((v) => v.pause())
}
const chapterIO = new IntersectionObserver(
  (entries) => {
    for (const e of entries)
      if (e.isIntersecting) {
        e.target.animate(
          [
            { clipPath: 'inset(0 0 30% 0)', opacity: 0.4 },
            { clipPath: 'inset(0)', opacity: 1 },
          ],
          { duration: 680, easing: 'cubic-bezier(.15,.83,.3,1)' },
        )
        chapterIO.unobserve(e.target)
      }
  },
  { root: modal, threshold: 0.08 },
)
function film(id, title) {
  return (
    '<video class="caseMovie ' +
    id +
    '" controls playsinline preload="none" poster="/assets/' +
    id +
    '-poster.webp" aria-label="' +
    title +
    '" src="/assets/' +
    id +
    '.mp4"></video>'
  )
}
function filmCase(w) {
  const info = {
    soda: [
      'Капли и металл',
      'Два вкуса в движении',
      'Собрали объёмную модель банки с рельефным ободком и каплями. Для финала оставили синий фон упаковки и два цвета вкусов.',
    ],
    orb: [
      'Пульс',
      'Пластика звука',
      'Холодные блики на кольцах последовательно уходят в тень. В нижней части кадра остаётся графическая шкала, в верхней — название фестиваля.',
    ],
    tempo: [
      'Отсчёт',
      'Финишный титр',
      'Красный цвет поочерёдно работает как акцент и как фон. Текст выходит по буквам, а полосы меняют темп на сильных долях.',
    ],
  }[w.id]
  return (
    film(w.id, w.name) +
    '<small>00:10 / ' +
    (w.id === 'orb' ? '9:16' : '16:9') +
    ' / Стерео</small><h3 class="chapter">' +
    info[0] +
    ' → ' +
    info[1] +
    '</h3><p>' +
    info[2] +
    '</p>' +
    (w.id === 'soda'
      ? '<a class="outline" href="' + projectPath(get('goods0')) + '">Смотреть упаковку Volna →</a>'
      : '')
  )
}
function runCase() {
  return (
    img('red.webp', 'Бегунья в красной ветровке в прыжке') +
    '<div class="duet"><figure class="cut">' +
    img('hod0.webp', 'Портрет в алой ветровке', true) +
    '<figcaption>Портрет</figcaption></figure><figure class="cut">' +
    img('hod1.webp', 'Молния и строчка на рукаве', true) +
    '<figcaption>Фактура ткани</figcaption></figure></div>'
  )
}
function volna() {
  return (
    img('goods0.webp', 'Упаковка лимонада') +
    '<div class="flavours"><span>01 / Апельсин</span><span>02 / Лимон</span></div><h3 class="chapter">От полки к экрану</h3><p>Сначала показываем линейку вместе. Для афиши оставляем один вкус, добавляем брызги и сохраняем крупное вертикальное название.</p><div class="cut">' +
    img('goodsd0.webp', 'Красный апельсин', true) +
    '</div><a class="related" href="/projects/soda/">Смотреть ролик этой серии →</a>'
  )
}
function shops(w) {
  const cam = w.id === 'goods2'
  const product = cam ? 'Компактная камера' : 'Сумка с короткой ручкой'
  const parts = cam
    ? ['Корпус', 'Кольцо объектива', 'Крупный план объектива показывает фактуру металлического кольца.']
    : ['Силуэт', 'Крепление ручки', 'Крупный план показывает край кожи и строчку в месте крепления.']
  return `<div class="retail ${w.id}"><div class="sku">
 <span class="sku-cap">${product}</span><strong>${w.name}</strong>${img(w.file, w.sub)}
 <div class="sku-footer"><b>01</b><span>${parts[0]}</span></div></div>
 <div class="sku sku-detail">${img(w.extra + '.webp', parts[1])}<div class="sku-text"><strong>${parts[1]}</strong><span>${parts[2]}</span></div><div class="sku-footer"><b>02</b><span>Детали</span></div></div></div>
 <h3 class="chapter">Как в каталоге</h3><p>В маленькой карточке важнее всего силуэт. Переключите размер, чтобы сравнить обложку в выдаче и на странице товара.</p>
 <div class="size-switch" role="group" aria-label="Размер обложки"><button aria-pressed="true" data-size="small">В выдаче</button><button aria-pressed="false" data-size="large">В карточке</button></div><div class="sample" data-scale="small" aria-hidden="true"></div>`
}
const pageTitle = directlyOpened ? 'ПОДАЧА — студия дизайна и видео для брендов' : document.title
let projectMode = -1
function following(w, step = 1) {
  const order = collection(projectMode)
  return order[(order.indexOf(w) + order.length + step) % order.length]
}
function related(id) {
  const pair = {
    web0: ['bereg', 'Презентация этого отеля для команд'],
    bereg: ['web0', 'Сайт отеля с расчётом поездки'],
    web2: ['kvartal', 'Презентация этого квартала'],
    kvartal: ['web2', 'Этот квартал на сайте бюро'],
  }[id]
  return pair ? '<a class="related" href="' + projectPath(get(pair[0])) + '">' + pair[1] + ' →</a>' : ''
}
function renderProject(w) {
  chapterIO.disconnect()
  projectMode = history.state?.category ?? -1
  if (!collection(projectMode).includes(w)) projectMode = -1
  selected = w
  pause()
  document.title = w.name + ' · ' + services[w.c][0] + ' — ПОДАЧА'
  modal.setAttribute('aria-label', w.name + ' — ' + services[w.c][0])
  article.dataset.work = w.id
  modal.dataset.kind = w.c
  article.getAnimations().forEach((a) => a.cancel())
  if (motion && modal.open)
    article.animate([{ opacity: 0.18 }, { opacity: 1 }], {
      duration: 480,
      easing: 'cubic-bezier(.16,.88,.25,1)',
    })
  let html = ''
  if(w.url) html = `<div class="launch-case"><div>${launchLink(w)}<span>Демо · ${w.sub}</span></div><a target="_blank" rel="noopener noreferrer" href="${w.url}">${img(w.file,w.name+' — '+w.sub)}</a><h3>${w.second}</h3>${img(w.id+'2.webp',w.second,true)}</div>`
  else if(w.id==='priliv') html=Tide.markup(true)+'<h3 class="chapter">На одной полке</h3>'+img(w.file,'Три вкуса коллекции «Прилив»')
  else if (w.id === 'oberton') html = Oberton.caseBody()
  else if (w.c === 3)
    html =
      '<div id="sheet"></div><div class="actions"><button class="outline" id="left" aria-label="Предыдущий слайд">←</button><output id="page"></output><button class="outline" id="right" aria-label="Следующий слайд">→</button><a class="pill" download href="/assets/' +
      w.id +
      '.pdf">Скачать PDF</a></div><details class="reading"><summary>Текст слайда</summary><p id="transcript" aria-live="polite"></p></details>'
  else if (w.c === 6) html = filmCase(w)
  else if (w.c === 2) html = SiteShowcase.render(w.id)
  else if (['goods2', 'goods3'].includes(w.id)) html = shops(w)
  else if (w.id === 'red') html = runCase()
  else if (w.id === 'goods0') html = volna()
  else if (w.old)
    html =
      '<div class="board">' +
      img(w.id + '.webp', w.old.alt) +
      '</div><details class="enlarge"><summary>Рассмотреть крупнее · ' +
      w.old.caption.split(' / ')[0].toLowerCase() +
      '</summary><div class="detail">' +
      img(w.extra + '.webp', w.old.detailAlt, true) +
      '</div></details>'
  else
    html =
      img(w.file, w.sub) +
      '<h3 class="chapter">Рельеф под боковым светом</h3><p>Сместили завиток к краю плитки, чтобы освободить место для названия. На тёмной бумаге золотые буквы читаются даже при слабом свете.</p>' +
      img(w.extra + '.webp', 'Деталь упаковки')
  article.innerHTML =
    '<small class="dot">Концепция / ' +
    categoryName(w, projectMode) +
    '</small><h2>' +
    ({ web0: 'Сайт отеля', web1: 'Каталог мебели', web2: 'Портфолио бюро' }[w.id] || w.name) +
    '</h2><p class="lead">' +
    w.desc +
    '</p>' +
    html +
    related(w.id) +
    '<div class="case-contact"><h3>Похожая задача?</h3><p>' +
    verticals[w.c][5] +
    '</p><div><button id="order" class="pill">Узнать стоимость <b class="arrow"></b></button><button class="share" type="button">Скопировать ссылку</button></div><output role="status" id="shareStatus"></output></div><div class="actions projectFoot"><a id="prior" href="' +
    projectPath(following(w, -1)) +
    '"><small>← Предыдущая</small><span>' +
    following(w, -1).name +
    '</span></a><a id="following" href="' +
    projectPath(following(w)) +
    '"><small>Следующая →</small><span>' +
    following(w).name +
    '</span></a></div>'
  if (collection(projectMode).length === 2) $('#prior').remove()
  if (w.id === 'oberton') Oberton.mount(article)
  if ($('.retail')) {
    const sample = $('.sample')
    sample.append($('.retail .sku').cloneNode(true))
    all('[data-size]').forEach(
      (button) =>
        (button.onclick = () => {
          sample.dataset.scale = button.dataset.size
          all('[data-size]').forEach((b) => b.setAttribute('aria-pressed', b === button))
        }),
    )
  }
  $('.share').onclick = () => copyToClipboard(linkTo(w), $('#shareStatus'), 'Ссылка скопирована')
  track('portfolio_project', { project: w.id, service: verticals[w.c][0] })
  if (w.c === 3) {
    $('.reading').open = matchMedia('(max-width: 700px)').matches
    flip(0)
    $('#left').onclick = () => flip(slide - 1)
    $('#right').onclick = () => flip(slide + 1)
    swipe($('#sheet'), (n) => flip(slide + n))
  }
  Tide.refresh()
  if (w.c === 2 && !w.url) SiteShowcase.mount(article, w.id)
  $('#order').onclick = $('#similar').onclick = () => ask(categoryName(w, projectMode), w)
  if (!modal.open) modal.showModal()
  if (motion) article.querySelectorAll('.cut,.chapter').forEach((el) => chapterIO.observe(el))
  modal.scrollTop = 0
  modal.querySelector('.bar').focus({ preventScroll: true })
}
function route() {
  closingProject = false
  const w = activeProject()
  if (modal.open && w === selected) return
  if (brief.open) brief.close()
  modal.querySelectorAll('.flight').forEach((el) => el.remove())
  if (w) {
    renderProject(w)
    return
  }
  document.title = pageTitle
  if (modal.open) {
    pause()
    chapterIO.disconnect()
    modal.close()
    article.innerHTML = ''
    Tide.refresh()
    selected = null
    const focus = lastFocus?.isConnected ? lastFocus : $('#work')
    focus.focus({ preventScroll: true })
  }
}
function end() {
  if (closingProject) return
  const depth = history.state?.portfolioProjectDepth
  if (depth > 0) {
    closingProject = true
    history.go(-depth)
    return
  }
  history.replaceState(null, '', portfolioPath + '#work')
  route()
  $('#work').scrollIntoView()
  $('#work').focus({ preventScroll: true })
}
modal.addEventListener('keydown', (e) => {
  if (
    brief.open ||
    e.target.closest('video, audio, input, textarea, select') ||
    e.metaKey ||
    e.altKey ||
    e.ctrlKey ||
    e.shiftKey
  )
    return
  let dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
  if (dir && selected?.c === 3) {
    e.preventDefault()
    flip(slide + dir)
  }
})
modal.oncancel = (e) => {
  e.preventDefault()
  end()
}
$('#close').onclick = end
addEventListener('popstate', route)
addEventListener('hashchange', route)
function closeOnBackdrop(dialog, close) {
  function isBackdrop(e) {
    if (e.target !== dialog) return false
    const bounds = dialog.getBoundingClientRect()
    return (
      e.clientX < bounds.left ||
      e.clientX > bounds.right ||
      e.clientY < bounds.top ||
      e.clientY > bounds.bottom
    )
  }
  let pressedBackdrop = false
  dialog.addEventListener('pointerdown', (e) => (pressedBackdrop = isBackdrop(e)))
  dialog.addEventListener('click', (e) => {
    if (pressedBackdrop && isBackdrop(e)) close()
    pressedBackdrop = false
  })
}
closeOnBackdrop(modal, end)
closeOnBackdrop(brief, () => brief.close())
// Videos have fixed dimensions. Fetch posters only as the film section approaches.
const posters = new IntersectionObserver((entries, observer) => {
  for (const {target, isIntersecting} of entries) if (isIntersecting) {
    target.poster = target.dataset.poster
    observer.unobserve(target)
  }
}, {rootMargin:'750px 0px'})
all('video[data-poster]').forEach(v=>posters.observe(v))
const playbackObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      const v = entry.target
      if (
        !entry.isIntersecting &&
        !v.paused &&
        !v.webkitDisplayingFullscreen &&
        document.pictureInPictureElement !== v &&
        !document.fullscreenElement
      )
        v.pause()
    }
  },
  { threshold: 0 },
)
document.addEventListener(
  'error',
  (e) => {
    const media = e.target
    if (media.tagName !== 'VIDEO' || media.nextElementSibling?.classList.contains('mediaError')) return
    const link = document.createElement('a')
    link.className = 'mediaError'
    link.href = media.src
    link.textContent = 'Не удалось запустить видео. Открыть MP4'
    media.after(link)
  },
  true,
)
document.addEventListener(
  'play',
  (e) => {
    const active = e.target
    if (active.tagName !== 'VIDEO') return
    all('video').forEach((v) => {
      if (v !== active && !v.paused) v.pause()
    })
    playbackObserver.observe(active)
  },
  true,
)
document.addEventListener(
  'pause',
  (e) => {
    if (e.target.tagName === 'VIDEO') playbackObserver.unobserve(e.target)
  },
  true,
)
document.addEventListener('visibilitychange', () => {
  if (document.hidden && !document.pictureInPictureElement) pause()
})
window.addEventListener('pagehide', pause)

const channel = 'https://t.me/studio_podacha',
  address = 'podacha7@mail.ru'
const mailTo = 'mailto:' + address
const language = [
  'фирменный стиль',
  'дизайн упаковки',
  'сайт',
  'презентацию',
  'рекламную кампанию',
  'карточки товаров',
  'ролик',
  'предметные изображения',
]
let source = {}
function compose(index, project, time = '') {
  const what = index < 0 ? 'обсудить проект' : 'заказать ' + language[index]
  // Draft contains public catalogue information only. The visitor adds their own details in the app.
  return (
    'Здравствуйте! Пишу с сайта студии «ПОДАЧА». Хочу ' +
    what +
    '.' +
    (project ? ' Понравилась работа «' + project.name + '».' : '') +
    (time ? ' ' + time : '') +
    ' Подскажите, пожалуйста, стоимость и сроки.' +
    (campaignTag && ['telegram', 'instagram', 'vk', 'mail', 'maps', 'search', 'outdoor'].includes(acquisition)
      ? '\nПОДАЧА · ' +
        {
          telegram: 'Telegram',
          instagram: 'Instagram',
          vk: 'ВКонтакте',
          mail: 'Почта',
          maps: 'Карты',
          search: 'Поиск',
          outdoor: 'Наружная реклама',
        }[acquisition]
      : '') +
    (project ? '\n' + linkTo(project) : '')
  )
}
function tg(index, project) {
  return channel + '?text=' + encodeURIComponent(compose(index, project))
}
all('a.direct').forEach((node) => (node.href = tg(landing)))
function ask(s = '', project = null) {
  const index = s ? services.findIndex((item) => item[0] === s) : landing >= 0 ? landing : mode
  const picker = $('#need')
  const fixed = !!project || !!s || landing >= 0
  picker.querySelector('input[value="' + index + '"]').checked = true
  const choices = all('#brief [data-time]')
  let time = '', step = fixed ? 1 : 0, previous = step
  const selectTime = value => {
    time = value
    choices.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.time === time)))
  }
  selectTime('')
  choices.forEach(button => button.onclick = () => selectTime(button.dataset.time))
  const renderStep = n => {
    step = n
    const service = Number(picker.querySelector(':checked').value)
    const context = project ? 'По примеру «' + project.name + '»' : services[service]?.[0]
    const count = fixed ? 2 : 3
    const current = step + 1 - Number(fixed)
    $('#step-count').textContent = 'Шаг ' + current + ' из ' + count
    all('#brief .meter i').forEach((el,i) => {
      el.hidden = i >= count
      el.classList.toggle('filled', i < current)
    })
    $('#task').textContent = ['Что нужно сделать?', 'К какому сроку?', 'Куда отправим запрос?'][step]
    $('#hint').textContent = [
      'Выберите одно направление.',
      (context ? context + '. ' : '') + 'Укажите желаемый срок. Точную дату согласуем с вами.',
      (context || 'Обсуждение проекта') + (time ? ' · ' + time : '. Сроки обсудим в переписке.')
    ][step]
    const panels = ['service','time','send']
    panels.forEach((name,i) => { $('#' + name + '-step').hidden = i !== step })
    $('#back-step').hidden = step === 0 || (fixed && step === 1)
    $('#next-step').hidden = step === 2
    $('#skip-step').hidden = step !== 0
    $('#next-step').textContent = step === 0 ? 'Далее' : 'К контактам'
    $('#brief details').open = false
    updateDraft(service, project, time)
    brief.scrollTop = 0
    if (brief.open) {
      $('#task').focus({preventScroll:true})
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches && $('#brief-body').animate)
        $('#brief-body').animate([{opacity:0.45, transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:180,easing:'ease-out'})
    }
  }
  $('#next-step').onclick = () => { previous = step; renderStep(step + 1) }
  $('#skip-step').onclick = () => { previous = 0; selectTime(''); renderStep(2) }
  $('#back-step').onclick = () => renderStep(step === 2 ? previous : 0)
  renderStep(step)
  brief.showModal()
  brief.scrollTop = 0
  track('estimate_open', source)
}
function updateDraft(index, project, time) {
  source = {
    service: index < 0 ? 'general' : verticals[index][0],
    project: project?.id || 'none',
  }
  pause()
  const draft = compose(index, project, time)
  $('#telegram').href = channel + '?text=' + encodeURIComponent(draft)
  $('#email').href =
    mailTo +
    '?subject=' +
    encodeURIComponent('Расчёт проекта · ' + (project?.name || services[index]?.[0] || 'ПОДАЧА')) +
    '&body=' +
    encodeURIComponent(draft)
  $('.explain').textContent = project
    ? 'Ссылку на работу добавили в черновик. Дополните его и отправьте в приложении.'
    : 'Откроется черновик. ' + (index < 0 ? 'Опишите задачу и отправьте сообщение.' : verticals[index][5])
  $('#note').textContent = ''
  $('#draft').dataset.copy = draft
}
async function copyToClipboard(text, status, success) {
  try {
    await navigator.clipboard.writeText(text)
    status.textContent = success
  } catch {
    const field = document.createElement('input')
    field.value = text
    field.readOnly = true
    field.setAttribute('aria-label', 'Выделенный текст для копирования')
    status.replaceChildren('Скопируйте выделенный текст', field)
    field.focus()
    field.select()
  }
}
document.addEventListener('click', (e) => {
  let target = e.target.closest('button,a')
  if (!target) return
  if (target.id !== 'menu') menu(false)
  let d = target.dataset
  if ('ask' in d) ask(d.ask)
  if (d.copy) copyToClipboard(d.copy, $('#note'), 'Скопировано')
  if (target.tagName === 'A') {
    const channelName = target.href.startsWith(channel)
      ? 'telegram'
      : target.protocol === 'mailto:'
        ? 'email'
        : target.protocol === 'tel:'
          ? 'phone'
          : null
    if (channelName)
      track('contact_click', {
        ...(brief.contains(target)
          ? source
          : {
              service: verticals[landing >= 0 ? landing : mode]?.[0] || 'general',
              project: 'none',
            }),
        placement: placeOf(target),
        channel: channelName,
      })
  }

  if ('filter' in d && target.closest('nav')) e.preventDefault()
  if ('c' in d || 'filter' in d) {
    const filter = +(d.c ?? d.filter)
    if (filter !== mode) {
      mode = filter
      track('portfolio_filter', { service: verticals[mode]?.[0] || 'general' })
      if (landing < 0) all('a.direct').forEach((node) => (node.href = tg(mode)))
      expanded = false
      cursor = 0
      draw()
    }
    if ('filter' in d) {
      const filters = $('#filters'),
        active = $('#filters [aria-pressed=true]')
      active.focus({ preventScroll: true })
      filters.scrollLeft +=
        active.getBoundingClientRect().left -
        filters.getBoundingClientRect().left -
        (filters.clientWidth - active.offsetWidth) / 2
      $('#work').scrollIntoView()
    }
  }
  const project =
    target.tagName === 'A' &&
    target.origin === location.origin &&
    (projectFromHash(target.hash) || projectFromPath(target.pathname))
  if (
    project &&
    !target.target &&
    !target.hasAttribute('download') &&
    e.button === 0 &&
    !e.defaultPrevented &&
    !e.ctrlKey &&
    !e.metaKey &&
    !e.shiftKey &&
    !e.altKey
  ) {
    e.preventDefault()
    if (closingProject || project === selected) return
    if (!modal.open) lastFocus = target
    const depth = modal.open ? history.state?.portfolioProjectDepth : 0
    const category = modal.open
      ? projectMode
      : target.closest('#grid,#rail')
        ? mode
        : target.closest('.feature')
          ? landing
          : -1
    history.pushState(
      { portfolioProjectDepth: depth == null ? null : depth + 1, category },
      '',
      projectPath(project),
    )
    const source = target.querySelector('img:last-of-type')
    const rect = source?.getBoundingClientRect()
    route()
    const endImage = article.querySelector(':scope > img,.ss-screen img,#sheet img')
    if (
      motion &&
      source &&
      rect.width &&
      endImage &&
      endImage.src === source.src &&
      source.complete &&
      source.naturalWidth
    ) {
      const to = endImage.getBoundingClientRect()
      if (
        to.width > 0 &&
        to.height > 0 &&
        to.top < innerHeight &&
        Math.abs(to.width / to.height - rect.width / rect.height) < 0.1
      ) {
        const ghost = source.cloneNode()
        ghost.className = 'flight'
        ghost.alt = ''
        ghost.removeAttribute('loading')
        Object.assign(ghost.style, {
          width: to.width + 'px',
          height: to.height + 'px',
          left: to.left + 'px',
          top: to.top + 'px',
        })
        modal.append(ghost)
        const animation = ghost.animate(
          [
            {
              transform:
                'translate(' +
                (rect.x - to.x) +
                'px,' +
                (rect.y - to.y) +
                'px) scale(' +
                rect.width / to.width +
                ',' +
                rect.height / to.height +
                ')',
            },
            { offset: 0.78, opacity: 1 },
            { transform: 'none', opacity: 0 },
          ],
          { duration: 570, easing: 'cubic-bezier(.22,.75,.19,1)' },
        )
        animation.onfinish = animation.oncancel = () => ghost.remove()
      }
    }
  }
})
all('a[href^="#p/"]').forEach((link) => {
  const project = projectFromHash(link.hash)
  if (project) link.href = projectPath(project)
})
route()
for (const id of ['gallery', 'tiles'])
  $('#' + id).onclick = () => {
    if (gallery === (id === 'gallery')) return
    gallery = id === 'gallery'
    $('#gallery').setAttribute('aria-pressed', gallery)
    $('#tiles').setAttribute('aria-pressed', !gallery)
    draw()
  }

const serviceIcons = [
  'M12 2 22 20H2Z M7 11h10 M12 2v18',
  'M12 2 22 7v10l-10 5-10-5V7Z M2 7l10 5 10-5 M12 12v10 M7 4.5l10 5',
  'M3 4h18v16H3Z M3 9h18 M6 6.5h.3 M9 6.5h.3 M11 9v11',
  'M2 4h20v13H2Z M12 17v4 M8 21h8 M6 13l4-4 3 2 5-4',
  'M3 10v5h5l12 5V4L8 10Z M8 10v5 M5 15l2 6h3l-2-6',
  'M7 3h14v15H7Z M3 7v15h14 M10 14l3-4 2 2 3-4 M11 7h.5',
  'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M10 7.5l7 4.5-7 4.5Z',
  'M3 8V3h5 M16 3h5v5 M21 16v5h-5 M8 21H3v-5 M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
  'M3 4h18v13H10l-6 4v-4H3Z M7 9h10 M7 12h6'
]
const serviceNames = [...services.map(([name]) => name), 'Нужна консультация']
serviceNames.forEach((name, i) => {
  const label = document.createElement('label')
  label.innerHTML = `<input type="radio" name="brief-service" value="${i === services.length ? -1 : i}">
    <span><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${serviceIcons[i]}"/>
      <path d="M4 12l5 5L20 6"/></svg></span>`
  label.querySelector('span').append(name)
  $('#need').append(label)
})
const privacyButton = $('#privacy')
try {
  const privacyLabel = () =>
    (privacyButton.textContent =
      localStorage.getItem('podacha-pause') === '1' ? 'Включить статистику' : 'Отключить статистику')
  privacyLabel()
  privacyButton.onclick = () => {
    try {
      if (localStorage.getItem('podacha-pause') === '1') {
        localStorage.removeItem('podacha-pause')
        location.reload()
      } else localStorage.setItem('podacha-pause', '1')
      privacyLabel()
    } catch {
      privacyButton.textContent = 'Настройки браузера запрещают сохранение'
    }
  }
} catch {
  privacyButton.hidden = true
}
setupCounters()
