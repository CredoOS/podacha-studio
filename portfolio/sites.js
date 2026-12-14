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
      if (index === 3) {
        return `<div class="ds-plan"><div class="ds-plan-copy">
          <small>Панорамный номер</small><h3 tabindex="-1">Спланировать поездку</h3>
          <p>Ориентировочная стоимость по тарифу прототипа. Номер рассчитан на двух гостей.</p>
          ${image('web3', 'Панорамный номер с видом на море')}
        </div><form class="ds-calculator" data-site-calculator>
          <div class="ds-dates">
            <label>Заезд<input type="date" name="checkin" required></label>
            <label>Выезд<input type="date" name="checkout" required></label>
          </div>
          <label>Гости<select name="guests"><option value="1">Один гость</option><option value="2" selected>Два гостя</option></select></label>
          <p class="ds-rate">${rubles.format(12000)} за ночь</p>
          <button type="submit" class="ds-primary">Рассчитать стоимость</button>
          <output class="ds-total" role="status">Укажите даты поездки.</output>
        </form></div>`
      }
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

    root.addEventListener('input', (event) => {
      const form = event.target.closest('[data-site-calculator]')
      if (form) form.querySelector('output').textContent = 'Рассчитайте стоимость для выбранных дат.'
    })

    root.addEventListener('submit', (event) => {
      if (!event.target.matches('[data-site-calculator]')) return
      event.preventDefault()
      const form = event.target
      const { checkin, checkout, guests } = form.elements
      const output = form.querySelector('output')
      const nights = Math.round((checkout.valueAsNumber - checkin.valueAsNumber) / 86400000)
      if (!(nights > 0)) {
        output.textContent = 'Укажите дату выезда позже даты заезда.'
        checkout.focus()
        return
      }
      const count = new Intl.PluralRules('ru').select(nights)
      const unit = { one: 'ночь', few: 'ночи', many: 'ночей', other: 'ночей' }[count]
      output.textContent = `${nights} ${unit}, ${guests.value === '1' ? '1 гость' : '2 гостя'} · ${rubles.format(nights * 12000)}`
    })
  }

  return { render, mount }
})()
