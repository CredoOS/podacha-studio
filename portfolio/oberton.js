// Обертон. Choose a concert to hear its fragment and change the graphic.
const Oberton = (() => {
  const glyphO =
    'M63 -1C103 -1 126 18 126 50C126 82 103 101 63 101C23 101 0 82 0 50C0 18 23 -1 63 -1ZM63 20C45 20 34 31 34 50S45 80 63 80S92 69 92 50S81 20 63 20Z'
  const mark = `<svg class="ot-mark" aria-hidden="true" viewBox="0 -2 807 104" fill="currentColor" fill-rule="evenodd">
 <path d="${glyphO}"/><path transform="translate(132)" d="M0 1H100V22H31V37H70Q110 37 110 68Q110 99 70 99H0ZM31 56V79H62Q79 79 79 67Q79 56 62 56Z"/>
 <path transform="translate(248)" d="M0 1H96V22H31V39H87L82 59H31V78H96V99H0Z"/>
 <path transform="translate(352)" d="M0 1H69Q110 1 110 36Q110 72 69 72H32V99H0ZM32 22V51H62Q78 51 78 36Q78 22 62 22Z"/>
 <path transform="translate(463)" d="M6 1H104V24H68V99H36V24H0Z"/>
 <path transform="translate(560)" d="${glyphO}"/>
 <path transform="translate(692)" d="M0 1H32V38H83V1H115V99H83V61H32V99H0Z"/></svg>`
  const themes = [
    { name: 'Глубина', index: 2, level: 0.4, phase: 0.51 },
    { name: 'Стекло', index: 3, level: 0.54, phase: 1.75 },
    { name: 'Пульс', index: 5, level: 0.29, phase: 3.2 },
  ]
  const tau = 2 * Math.PI
  // Draw parallel sections of a bent torus in an oblique projection.
  function trace(canvas, theme, phase = 0) {
    const c = canvas.getContext('2d')
    if (!c) return
    const side = canvas.width
    c.setTransform(side, 0, 0, side, side / 2, side / 2)
    c.clearRect(-0.51, -0.51, 1.02, 1.02)
    c.rotate(-0.54)
    c.strokeStyle = canvas.dataset.ink || '#fffef3'
    c.lineWidth = 0.00165
    c.lineJoin = 'round'
    const { index: k, level, phase: angle } = themes[theme]
    const count = 114
    for (let i = 0; i < count; i++) {
      const t = (tau * i) / count
      const wave = Math.sin(k * t + angle + phase)
      const R = 0.263 + 0.029 * wave
      const r = 0.145 * (1 + level * 0.9 * Math.cos(k * t + phase + angle))
      const z = 0.101 * wave
      const tilt = 0.4 * Math.cos(k * t + phase + angle)
      const cx = Math.cos(t),
        cy = Math.sin(t)
      c.beginPath()
      for (let j = 0; j <= 96; j++) {
        const a = (tau * j) / 96
        const radius = R + r * Math.cos(a)
        const v = r * Math.sin(a)
        const x = radius * cx + tilt * v * cy
        const y = radius * cy - tilt * v * cx
        c.lineTo(x * 1.04, 0.69 * y + 0.735 * (z + v))
      }
      c.closePath()
      c.stroke()
    }
  }
  const wave = (side = 1000, ink = '') =>
    `<canvas class="ot-wave" width="${side}" height="${side}" data-ink="${ink}"></canvas>`
  const lines = `<span class="ot-code"></span>`
  function record() {
    return `<div class="ot-photo" role="img" aria-label="Обертон. Пластинка в ультрамариновом конверте с белым рисунком из звуковых волн">
    <div class="ot-pair" aria-hidden="true">
     <div class="ot-disc"><div class="ot-press"><div class="ot-label">${mark}${lines}</div></div></div>
     <div class="ot-sleeve">${mark}<div class="ot-meta"><span>ФЕСТИВАЛЬ НОВОЙ МУЗЫКИ</span><span>ЗАПИСЬ № 0<b data-track>1</b></span></div>
      ${wave(1152)}<div class="ot-foot"><span>СТЕРЕО　 33⅓</span>${lines}<span>12″　 LP</span></div>
     </div>
    </div>
   </div>`
  }
  function caseBody() {
    return `<div class="ot-session"><div class="ot-poster" role="img" aria-label="Интерактивная афиша фестиваля новой музыки Обертон">
    <div aria-hidden="true" class="ot-plakat">${mark}<div class="ot-meta"><span>ФЕСТИВАЛЬ НОВОЙ МУЗЫКИ</span><span>19—21 / 09</span></div>
    ${wave(1152)}<div class="ot-legend"><span>0<b data-track>1</b></span><div><span class="ot-track-name">Глубина</span><span>ЗАЛ А　 /　 20:00</span></div>${lines}</div></div></div>
   <div class="ot-mixer"><small>01 / Живая афиша</small><h3>Как выглядит<br>звук?</h3>
   <p>Выберите один из трёх концертов. Его тембр задаёт рисунок на афише, билете и пластинке.</p>
   <div class="ot-presets" role="group" aria-label="Концерт">${themes.map((v, i) => `<button type="button" data-tone="${i}" aria-pressed="${i === 0}"><span>0${i + 1}</span> ${v.name}<span class="ot-blip"></span></button>`).join('')}</div>
   <button type="button" class="ot-sound"><span class="ot-icons" aria-hidden="true"></span><span>Послушать фрагмент</span></button><span class="ot-message" role="status"></span><audio preload="none" hidden></audio>
   </div></div>
   <div class="ot-copy"><small>02 / Тираж</small><h3>Из зала на винил</h3><p>У каждого вечера свой конверт. Линии на обложке повторяют форму звука, а номер концерта связывает запись с билетом.</p></div>
   ${record()}
   <div class="ot-ticket-stage"><div class="ot-ticket" role="img" aria-label="Входной билет с узором выбранного концерта">
    <div class="ot-ticket-print" aria-hidden="true">${mark}${wave(620, '#192edf')}<span class="ot-admit">ФЕСТИВАЛЬ НОВОЙ МУЗЫКИ</span>
    <div class="ot-seat"><span class="ot-track-name">Глубина</span><span class="ot-date">19 / 09　20:00</span></div></div>
    <div class="ot-tear" aria-hidden="true"><div>ЗАЛ А</div><div>0<b data-track>1</b></div>${lines}</div>
   </div></div>
   <div class="ot-copy"><small>03 / Леттеринг</small><h3>В ритме буквы «О»</h3><p>Две широкие «О» задают пропорции остальных букв. Этот ритм остаётся узнаваемым на афише и на маленькой этикетке.</p></div>
   <div class="ot-specimen" role="img" aria-label="Авторское начертание названия Обертон">${mark}</div>`
  }
  let player = null
  const audioPath = (tone) => '/assets/oberton-' + (tone + 1) + '.wav'

  function showState(current, state) {
    current.state = state
    const { audio, button, message, sheet, tone } = current
    const running = state === 'playing' || state === 'loading'
    button.classList.toggle('playing', running)
    button.lastElementChild.textContent = running
      ? 'Пауза'
      : state === 'paused'
        ? 'Продолжить'
        : 'Послушать фрагмент'
    message.textContent = state === 'loading' ? 'Загрузка фрагмента…' : ''

    if (current.frame) {
      cancelAnimationFrame(current.frame)
      current.frame = 0
      if (sheet.isConnected) trace(sheet, tone)
    }
    if (state !== 'playing' || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let lastDraw = 0
    function animate(time) {
      if (time - lastDraw > 48) {
        trace(sheet, tone, Math.sin(audio.currentTime * themes[tone].index * 0.75) * 0.76)
        lastDraw = time
      }
      current.frame = requestAnimationFrame(animate)
    }
    current.frame = requestAnimationFrame(animate)
  }

  function stop() {
    if (!player) return
    player.request++
    player.audio.pause()
    if (player.audio.currentTime > 0) player.audio.currentTime = 0
    showState(player, 'idle')
  }

  function showError(current) {
    current.request++
    current.audio.pause()
    showState(current, 'error')
    const link = document.createElement('a')
    link.href = audioPath(current.tone)
    link.target = '_blank'
    link.rel = 'noopener'
    link.textContent = 'Открыть WAV'
    current.message.append('Не удалось воспроизвести фрагмент. ', link)
  }

  function listen(current, restart = false) {
    const { audio, tone } = current
    const request = ++current.request
    const src = audioPath(tone)
    if (audio.getAttribute('src') !== src || audio.error) {
      audio.src = src
    } else if (restart && audio.currentTime > 0) {
      audio.currentTime = 0
    }

    showState(current, 'loading')
    audio.play()?.then(
      () => {
        if (current === player && request === current.request && current.state === 'loading') {
          showState(current, 'playing')
        }
      },
      () => {
        if (current === player && request === current.request) showError(current)
      },
    )
  }

  function mount(root) {
    stop()
    const current = {
      audio: root.querySelector('audio'),
      button: root.querySelector('.ot-sound'),
      message: root.querySelector('.ot-message'),
      sheet: root.querySelector('.ot-plakat canvas'),
      tone: 0,
      request: 0,
      frame: 0,
      state: 'idle',
    }
    player = current
    const { audio, button } = current

    function drawSelection(index) {
      root.querySelectorAll('canvas').forEach((canvas) => trace(canvas, index))
      root.querySelectorAll('[data-track]').forEach((x) => (x.textContent = index + 1))
      root.querySelectorAll('.ot-track-name').forEach((x) => (x.textContent = themes[index].name))
      root.querySelector('.ot-date').textContent = 19 + index + ' / 09　20:00'
      root.querySelectorAll('[data-tone]').forEach((x, i) => x.setAttribute('aria-pressed', i === index))
    }

    root.querySelectorAll('[data-tone]').forEach((button, index) => {
      button.onclick = () => {
        current.tone = index
        listen(current, true)
        drawSelection(index)
      }
    })
    button.onclick = () => {
      if (current.state === 'loading' || current.state === 'playing') {
        current.request++
        audio.pause()
        showState(current, 'paused')
      } else {
        listen(current)
      }
    }
    audio.addEventListener('playing', () => {
      if (current === player && current.state === 'loading' && !audio.paused) {
        showState(current, 'playing')
      }
    })
    audio.addEventListener('pause', () => {
      if (current === player && current.state === 'playing' && audio.paused && !audio.ended) {
        showState(current, 'paused')
      }
    })
    audio.addEventListener('ended', () => {
      if (current === player && audio.ended) showState(current, 'idle')
    })
    audio.addEventListener('error', () => {
      if (current === player && audio.error && ['loading', 'playing'].includes(current.state)) {
        showError(current)
      }
    })
    drawSelection(0)
  }
  function series() {
    return (
      '<span class="ot-grid" role="img" aria-label="Три афиши фестиваля новой музыки">' +
      themes
        .map(
          (t, i) =>
            '<span class="ot-print" aria-hidden="true">' +
            mark +
            wave(580, i === 1 ? '#1931ec' : '#fffef3') +
            '<span><b>0' +
            (i + 1) +
            '</b>' +
            t.name +
            '</span></span>',
        )
        .join('') +
      '</span>'
    )
  }
  function paintSeries(root) {
    root.querySelectorAll('canvas').forEach((el, i) => trace(el, i))
  }
  return { caseBody, record, trace, mount, stop, series, paintSeries }
})()
