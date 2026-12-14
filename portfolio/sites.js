window.SiteShowcase = (() => {
  const button = (label, view, className = '') =>
    `<button type="button" class="${className}" data-site-view="${view}">${label}</button>`
  const image = (name, alt, className = '') =>
    `<img class="${className}" src="/assets/${name}.webp" width="768" height="512" alt="${alt}" decoding="async">`
  const arrow = '<span class="ss-arrow" aria-hidden="true"></span>'
  const rubles = new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  })

  const dunes = {
    name: 'Дюны',
    theme: 'dunes',
    navigation: ['Отель', 'Номер', 'Терраса', 'Поездка'],
    screens: [
      {
        title: 'На берегу Балтики',
        intro: 'Камерный отель среди дюн. Пройдите по песчаной тропе к воде и дождитесь заката на террасе.',
        image: 'web0',
        alt: 'Отель среди песчаных дюн на закате',
        label: 'Балтийское побережье',
        next: 'Посмотреть номер',
        target: 1,
      },
      {
        title: 'Утро с видом на море',
        intro: 'Панорамное окно выходит на дюны. В номере двуспальная кровать и кресло у окна.',
        image: 'web3',
        alt: 'Спальня с панорамным окном на дюны и море',
        label: 'Панорамный номер · до двух гостей',
        next: 'Рассчитать поездку',
        target: 3,
      },
      {
        title: 'Последний свет',
        intro: 'Открытая терраса смотрит на запад. Здесь можно встретить закат под шум волн.',
        image: 'webd0',
        alt: 'Открытая терраса отеля с креслами и видом на закат',
        label: 'Терраса · вид на море',
        next: 'Рассчитать поездку',
        target: 3,
      },
    ],
    render(index) {
      if (index === 3)
        return `<div class="ds-plan">
        <div class="ds-room">${image('web3', 'Вид из номера на Балтийское море')}
          <div><small>Панорамный номер</small><h3 tabindex="-1">У моря</h3></div>
        </div>
        <div class="ds-stay"></div>
      </div>`
      const screen = this.screens[index]
      return `<div class="ds-photo">${image(screen.image, screen.alt)}</div>
        <div class="ds-caption"><div><small>${screen.label}</small>
          <h3 tabindex="-1">${screen.title}</h3><p>${screen.intro}</p></div>
          ${button(screen.next + arrow, screen.target, 'ds-primary')}
        </div>`
    },
  }

  const forma = {
    name: 'Форма',
    theme: 'forma',
    navigation: ['Коллекция', 'Материалы', 'Размеры'],
    render(index, material = 0) {
      if (index === 1) {
        const materials = [
          ['Букле', 'Молочный оттенок. Петли разной высоты делают поверхность рельефной и рассеивают свет.'],
          ['Орех', 'Тёплый коричневый оттенок. Волокна дерева подчёркивают изгиб опоры.'],
        ]
        return `<div class="fm-product fm-materials" data-material="${material}">
          <div class="fm-image">${image('webd1', 'Стык обивки из букле и основания из ореха')}</div>
          <div class="fm-info"><small>Кресло 01</small><h3 tabindex="-1">Материалы</h3>
            <div class="fm-swatches" role="group" aria-label="Рассмотреть материал">
              ${materials.map(([name], i) => `<button type="button" data-site-material="${i}" aria-pressed="${i === material}"><span class="fm-swatch fm-swatch-${i}" aria-hidden="true"></span>${name}</button>`).join('')}
            </div>
            <p class="fm-description" aria-live="polite">${materials[material][1]}</p>
          </div></div>`
      }
      if (index === 2) {
        return `<div class="fm-product fm-dimensions">
          <div class="fm-image">${image('web1', 'Кресло 01 в интерьере, вид сбоку')}</div>
          <div class="fm-info"><small>Кресло 01</small><h3 tabindex="-1">Размеры</h3>
            <dl class="fm-specs"><div><dt>Ширина</dt><dd>76 см</dd></div><div><dt>Глубина</dt><dd>84 см</dd></div>
              <div><dt>Высота</dt><dd>73 см</dd></div><div><dt>Высота сиденья</dt><dd>40 см</dd></div></dl>
            <p class="fm-note">Габариты концептуальной модели.</p>
          </div></div>`
      }
      return `<div class="fm-product fm-hero">
        <div class="fm-info"><small>Мебельная мастерская</small><h3 tabindex="-1">Кресло 01</h3>
          <p>Низкая посадка, плавный изгиб ореховой опоры и объёмная обивка из молочного букле.</p>
          ${button('Рассмотреть материалы' + arrow, 1, 'fm-link')}
          ${button('Проверить размеры' + arrow, 2, 'fm-link')}
        </div>
        <div class="fm-image">${image('web1', 'Кресло с обивкой из молочного букле и основанием из ореха')}</div>
      </div>`
    },
  }

  const kontur = {
    name: 'Контур',
    theme: 'kontur',
    navigation: ['Проект', 'О бюро'],
    views: [
      {
        title: 'Фасад',
        image: 'web2',
        alt: 'Угол кирпичного жилого корпуса с балконами',
        text: 'Глубокие оконные проёмы и лоджии создают тень на кирпичном фасаде.',
      },
      {
        title: 'Двор',
        image: 'webd2',
        alt: 'Двор с деревьями и скамьёй между кирпичными корпусами',
        text: 'Дорожки связывают входы в корпуса. Скамьи под деревьями оставляют место для короткой остановки.',
      },
      {
        title: 'Макет',
        image: 'webd3',
        alt: 'Масштабный макет квартала на столе архитектурного бюро',
        text: 'Макет показывает высоту корпусов и позволяет оценить пропорции двора до детализации фасадов.',
      },
    ],
    render(index, perspective = 0) {
      if (index === 1) {
        return `<div class="kn-bureau"><div><small>Архитектурное бюро</small><h3 tabindex="-1">О бюро</h3>
          <p>Проектируем жилые здания и дворы. В начале работы изучаем, как человек подходит к дому, где он останавливается и что видит из окна.</p>
          ${button('Смотреть проект' + arrow, 0, 'kn-return')}</div>
          ${image('webd3', 'Рабочий стол бюро с макетом квартала')}
        </div>`
      }
      const view = this.views[perspective]
      return `<div class="kn-lead"><small>Жилая архитектура / Концепция</small><h3 tabindex="-1">Дом вокруг двора</h3></div>
        <div class="kn-gallery">
          <div class="kn-photo">${image(view.image, view.alt)}</div>
          <div class="kn-index"><div class="kn-options" role="group" aria-label="Ракурс проекта">
            ${this.views.map(({ title }, i) => `<button type="button" data-site-perspective="${i}" aria-pressed="${perspective === i}"><span>${title}</span>${arrow}</button>`).join('')}
          </div><p aria-live="polite">${view.text}</p></div>
        </div>`
    },
  }

  const sites = { web0: dunes, web1: forma, web2: kontur }

  function render(id) {
    const site = sites[id]
    if (!site) return ''
    return `<section class="ss-site ss-${site.theme}" aria-label="Прототип сайта «${site.name}»">
      <div class="ss-header">
        ${button(site.name, 0, 'ss-wordmark')}
        <div class="ss-nav" role="group" aria-label="Разделы сайта">
          ${site.navigation.map((label, index) => button(label, index)).join('')}
        </div>
      </div>
      <div class="ss-screen">${site.render(0)}</div>
    </section>`
  }

  function mount(article, id) {
    const site = sites[id]
    const root = site && article.querySelector('.ss-' + site.theme)
    if (!root || root.dataset.mounted) return
    root.dataset.mounted = 'true'
    const screen = root.querySelector('.ss-screen')
    const navigation = [...root.querySelectorAll('.ss-nav button')]
    const setupStay = site === dunes ? stayPicker() : null
    let view = 0
    let material = 0
    let perspective = 0
    function updateNavigation() {
      navigation.forEach((item, index) => item.setAttribute('aria-pressed', index === view))
    }
    updateNavigation()

    root.addEventListener('click', (event) => {
      const control = event.target.closest('button')
      if (!control) return
      if (control.hasAttribute('data-site-view')) {
        const next = Number(control.dataset.siteView)
        if (next === view) return
        const fromScreen = screen.contains(control)
        view = next
        updateNavigation()
        screen.innerHTML = site.render(view, site === forma ? material : perspective)
        if (setupStay && view === 3) setupStay(screen.querySelector('.ds-stay'))
        const heading = screen.querySelector('h3')
        heading.focus({ preventScroll: true })
        const scrollContainer = article.closest('dialog')
        const barBottom = scrollContainer?.querySelector('.bar')?.getBoundingClientRect().bottom ?? 0
        const rootTop = root.getBoundingClientRect().top
        if (fromScreen && scrollContainer && rootTop < barBottom) {
          scrollContainer.scrollTop += rootTop - barBottom
        }
      } else if (control.hasAttribute('data-site-material')) {
        material = Number(control.dataset.siteMaterial)
        screen.innerHTML = site.render(view, material)
        screen.querySelector(`[data-site-material="${material}"]`).focus({ preventScroll: true })
      } else if (control.hasAttribute('data-site-perspective')) {
        perspective = Number(control.dataset.sitePerspective)
        screen.innerHTML = site.render(view, perspective)
        screen.querySelector(`[data-site-perspective="${perspective}"]`).focus({ preventScroll: true })
      }
    })
  }

  function stayPicker() {
    const now = new Date()
    const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
    const day = 86400000
    const fmt = (date, options) => new Date(date).toLocaleDateString('ru-RU', { timeZone: 'UTC', ...options })
    const short = (date) => fmt(date, { day: 'numeric', month: 'short' }).replace('.', '')
    const long = (date) => fmt(date, { day: 'numeric', month: 'long', year: 'numeric' })
    const monthStart = (date, skip = 0) => {
      const dt = new Date(date)
      return Date.UTC(dt.getUTCFullYear(), dt.getUTCMonth() + skip, 1)
    }
    let arrival = today + ((5 - new Date(today).getUTCDay() + 7) % 7 || 7) * day
    let departure = arrival + 2 * day
    let guests = 2,
      choosing = '',
      month = monthStart(arrival)
    const plural = new Intl.PluralRules('ru')
    const dateField = (key, title, dt) =>
      `<button data-period="${key}" aria-label="${title}, ${long(dt)}" aria-expanded="${key === choosing}"><small>${title}</small><span>${short(dt)}</span></button>`
    function calendar() {
      if (!choosing) return ''
      const min = choosing === 'in' ? today : arrival + day
      const next = monthStart(month, 1)
      let cells = ''
      for (let d = month; d < next; d += day) {
        const date = new Date(d)
        const offset = d === month ? 'style="grid-column:' + (((date.getUTCDay() + 6) % 7) + 1) + '"' : ''
        const active = d === arrival || d === departure
        cells += `<button ${offset} data-day="${d}" aria-label="${long(d)}" class="${active ? 'ds-picked' : d > arrival && d < departure ? 'ds-between' : ''}" ${d < min ? 'disabled' : ''}>${date.getUTCDate()}</button>`
      }
      return `<div class="ds-calendar" role="group" aria-label="Выберите дату ${choosing === 'in' ? 'заезда' : 'выезда'}">
        <div class="ds-month"><button data-turn="-1" aria-label="Предыдущий месяц" ${month <= monthStart(min) ? 'disabled' : ''}>‹</button><span aria-live="polite">${fmt(month, { month: 'long', year: 'numeric' }).replace(' г.', '')}</span><button data-turn="1" aria-label="Следующий месяц">›</button></div>
        <div class="ds-days">${['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map((x) => '<span>' + x + '</span>').join('')}${cells}</div></div>`
    }
    function draw(root, focus) {
      const nights = (departure - arrival) / day
      const unit = { one: 'ночь', few: 'ночи', many: 'ночей' }[plural.select(nights)]
      root.innerHTML = `<div class="ds-range">${dateField('in', 'Заезд', arrival)}${dateField('out', 'Выезд', departure)}</div>
       ${calendar()}
       <div class="ds-people"><span>Гости</span><button data-step="-1" aria-label="Уменьшить число гостей" ${guests === 1 ? 'disabled' : ''}>−</button><span aria-live="polite">${guests}</span><button data-step="1" aria-label="Увеличить число гостей" ${guests === 2 ? 'disabled' : ''}>+</button></div>
       <output class="ds-total" aria-live="polite"><small>${nights} ${unit} · ${guests === 2 ? '2 гостя' : '1 гость'}</small><strong>${rubles.format(nights * 12000)}</strong></output>
       <p class="ds-note">${rubles.format(12000)} за номер в сутки · Демо</p>`
      if (focus) root.querySelector(focus)?.focus({ preventScroll: true })
    }
    return (root) => {
      choosing = ''
      draw(root)
      root.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && choosing) {
          e.preventDefault()
          e.stopPropagation()
          const key = choosing
          choosing = ''
          draw(root, '[data-period="' + key + '"]')
        }
      })
      root.onclick = (e) => {
        const btn = e.target.closest('button')
        if (!btn || btn.disabled) return
        let focus
        const d = btn.dataset
        if (d.period) {
          choosing = choosing === d.period ? '' : d.period
          month = monthStart(choosing === 'in' ? arrival : departure)
          focus = '[data-period="' + d.period + '"]'
        } else if (d.turn) {
          month = monthStart(month, +d.turn)
          focus = '[data-turn="' + d.turn + '"]:not(:disabled), .ds-days button:not(:disabled)'
        } else if (d.day) {
          if (choosing === 'in') {
            arrival = Number(d.day)
            if (departure <= arrival) departure = arrival + day
            choosing = 'out'
            month = monthStart(arrival + day)
          } else {
            departure = Number(d.day)
            choosing = ''
          }
          focus = '[data-period="out"]'
        } else if (d.step) {
          guests = Math.min(2, Math.max(1, guests + Number(d.step)))
          focus = '[data-step]:not(:disabled)'
        }
        draw(root, focus)
      }
    }
  }

  return { render, mount }
})()
