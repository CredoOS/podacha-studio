// Обертон. One set of harmonics drives the printed curves and the synthesizer.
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
    { name: 'Глубина', index: 2, level: 0.4, note: 110, phase: 0.51 },
    { name: 'Стекло', index: 3, level: 0.54, note: 164.81, phase: 1.75 },
    { name: 'Пульс', index: 5, level: 0.29, note: 130.81, phase: 3.2 },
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
   <div class="ot-presets" role="group" aria-label="Концерт">${themes.map((v, i) => `<button data-tone="${i}" aria-pressed="${i === 0}"><span>0${i + 1}</span> ${v.name}<span class="ot-blip"></span></button>`).join('')}</div>
   <button type="button" class="ot-sound"><span class="ot-icons" aria-hidden="true"></span><span>Послушать фрагмент</span></button><span class="ot-message" role="status"></span>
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
  let context = null,
    active = null,
    generation = 0,
    frame,
    lastTime = 0
  function stop() {
    generation++
    cancelAnimationFrame(frame)
    const now = active
    if (!now) return
    active = null
    const { bus, voices, button, root, tone } = now
    bus.gain.cancelScheduledValues(context.currentTime)
    bus.gain.setTargetAtTime(0, context.currentTime, 0.015)
    voices.forEach((v) => {
      try {
        v.stop(context.currentTime + 0.09)
      } catch {}
    })
    button.classList.remove('playing')
    button.lastElementChild.textContent = 'Послушать фрагмент'
    if (root.isConnected) trace(root.querySelector('.ot-plakat canvas'), tone)
  }
  async function listen(root, tone) {
    const button = root.querySelector('.ot-sound')
    const seq = ++generation
    try {
      const Audio = window.AudioContext || window.webkitAudioContext
      if (!context) context = new Audio()
      await context.resume()
      if (seq !== generation || !root.isConnected || document.hidden) return
      const bus = context.createGain()
      bus.gain.value = 0.102
      bus.connect(context.destination)
      const shape = themes[tone],
        start = context.currentTime + 0.02,
        voices = []
      active = { bus, voices, button, root, tone }
      const notes = [
        [0, 7, 12, 16, 19, 14, 7, 12],
        [12, 19, 23, 26, 19, 14, 11, 7],
        [0, 12, 7, 10, 0, 15, 12, 7],
      ][tone]
      notes.forEach((note, i) => {
        const at = start + i * [0.53, 0.42, 0.35][tone]
        const freq = shape.note * 2 ** (note / 12)
        ;[
          [1, 0.68],
          [shape.index, shape.level],
          [shape.index + 1, 0.1],
        ].forEach(([h, level]) => {
          const src = context.createOscillator(),
            envelope = context.createGain()
          src.frequency.value = freq * h
          envelope.gain.setValueAtTime(0, at)
          envelope.gain.linearRampToValueAtTime(level, at + [0.16, 0.018, 0.036][tone])
          envelope.gain.exponentialRampToValueAtTime(0.0001, at + [2.36, 1.84, 1.06][tone])
          src.connect(envelope).connect(bus)
          src.start(at)
          src.stop(at + [2.4, 1.9, 1.1][tone])
          voices.push(src)
        })
      })
      button.classList.add('playing')
      button.lastElementChild.textContent = 'Остановить звук'
      voices.at(-1).onended = () => {
        if (generation === seq) stop()
      }
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const sheet = root.querySelector('.ot-plakat canvas')
        function animate(t) {
          if (generation !== seq) return
          if (t - lastTime > 48) {
            trace(sheet, tone, Math.sin((context.currentTime - start) * shape.index * 0.75) * 0.76)
            lastTime = t
          }
          frame = requestAnimationFrame(animate)
        }
        frame = requestAnimationFrame(animate)
      }
    } catch {
      stop()
      root.querySelector('.ot-message').textContent = 'Звук недоступен. Рисунок можно менять без звука.'
    }
  }
  function mount(root) {
    let tone = 0
    function select(index) {
      const restart = !!active
      stop()
      tone = index
      root.querySelectorAll('canvas').forEach((canvas) => trace(canvas, tone))
      root.querySelectorAll('[data-track]').forEach((x) => (x.textContent = index + 1))
      root.querySelectorAll('.ot-track-name').forEach((x) => (x.textContent = themes[index].name))
      root.querySelector('.ot-date').textContent = 19 + index + ' / 09　20:00'
      root.querySelectorAll('[data-tone]').forEach((x, i) => x.setAttribute('aria-pressed', i === tone))
      root.querySelector('.ot-message').textContent = ''
      if (restart) listen(root, tone)
    }
    root.querySelectorAll('[data-tone]').forEach((x, i) => (x.onclick = () => select(i)))
    root.querySelector('.ot-sound').onclick = () => (active ? stop() : listen(root, tone))
    select(0)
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
