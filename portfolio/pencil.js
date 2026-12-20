// The pencil and the trace share the same coordinates, including on mobile.
;(() => {
  const title = document.querySelector('.hero h1 i')
  const contact = document.querySelector('#contacts .pill')
  if (!title || !contact || !window.ResizeObserver) return
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('aria-hidden', 'true')
  svg.id = 'studio-pencil'
  svg.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:4;overflow:hidden'
  svg.innerHTML = `
    <style>@media print {#studio-pencil{display:none}}</style>
    <defs>
      <linearGradient id="cedar" x2="0" y2="1">
        <stop stop-color="#b67745"/><stop offset=".36" stop-color="#ffe4ae"/>
        <stop offset=".66" stop-color="#eec28d"/><stop offset="1" stop-color="#92532e"/>
      </linearGradient>
      <linearGradient id="lacquer" x2="0" y2="1">
        <stop stop-color="#a91611"/><stop offset=".22" stop-color="#ff6353"/>
        <stop offset=".26" stop-color="#e93423"/><stop offset=".68" stop-color="#cf1d12"/>
        <stop offset=".72" stop-color="#a50e08"/><stop offset="1" stop-color="#730f0c"/>
      </linearGradient>
      <linearGradient id="band" x2="0" y2="1">
        <stop stop-color="#674930"/><stop offset=".3" stop-color="#fff5c9"/>
        <stop offset=".52" stop-color="#edc47c"/><stop offset="1" stop-color="#654126"/>
      </linearGradient>
      <clipPath id="paper-edge"><rect width="100%" /></clipPath>
    </defs>
    <g fill="none" stroke="#d62e22" stroke-linecap="round" stroke-linejoin="round">
      <path id="lead-start"/><path id="lead-return"/>
      <path id="lead-margin" clip-path="url(#paper-edge)" opacity=".72"/>
      <path id="lead-contact"/>
    </g>
    <g id="pen-body" style="filter:drop-shadow(3px 5px 3px #37110038)">
      <path d="M0 0L32 -7H39V7H32Z" fill="url(#cedar)"/>
      <path d="M0 0L9 -2Q7 0 9 2Z" fill="#aa170c"/>
      <path d="M32 -7H170Q176 -7 176 0T170 7H32Q25 4 31 3Q22 0 31 -3Q25 -4 32 -7" fill="url(#lacquer)"/>
      <path fill="url(#band)" d="M155 -7h3v14h-3zM160 -7h1v14h-1z"/>
      <path d="M34 -4H153" stroke="#ffb38f" stroke-width=".6"/>
      <text x="99" y="1.7" fill="#fff1ba" style="font:600 5px Arial,sans-serif;letter-spacing:2px">ПОДАЧА</text>
    </g>`
  document.body.append(svg)
  const [start, back, rail, ring] = svg.querySelectorAll('g:first-of-type > path')
  const pen = svg.querySelector('#pen-body')
  const clip = svg.querySelector('rect')
  const clamp = n => Math.min(1, Math.max(0, n))
  const ease = n => n*n*(3-2*n)
  const box = el => {
    const r = el.getBoundingClientRect()
    return {x:r.left, y:r.top + scrollY, w:r.width, h:r.height}
  }
  function setPath(path,d,width) {
    path.setAttribute('d', d)
    path.setAttribute('stroke-width', width)
    path.len = path.getTotalLength()
    path.setAttribute('stroke-dasharray', path.len + ' ' + (path.len + 2))
  }
  function trace(path, t) {
    path.style.visibility = t ? 'visible' : 'hidden'
    path.style.strokeDashoffset = path.len * (1-t)
    return path.getPointAtLength(path.len*t)
  }
  let y, end, size, gutter, first, last, stops, frame, dirty = true
  const birth = performance.now()
  function measure() {
    const range = document.createRange()
    range.selectNodeContents(title)
    const a = box(range), c = box(contact), p = box(document.querySelector('.copy p'))
    const x = a.x, w = Math.min(a.w, document.querySelector('.copy').clientWidth)
    size = Math.min(1.16, Math.max(.52,w/377))
    gutter = Math.max(7,x*.46)
    y = Math.min(p.y-10, a.y+a.h+3)
    const r = x+w*.98, lift = Math.min(12, w*.024)
    setPath(start, `M${x+2} ${y} Q${x+w*.43} ${y-lift*1.6} ${r} ${y-lift*.45}`, 2.6*size)
    setPath(back, `M${r} ${y-lift*.45} C${r+w*.11} ${y+2} ${gutter} ${y-4} ${gutter} ${y+15}`, 1.8*size)
    end = c.y+c.h/2
    const l = c.x-Math.min(11,c.x*.42), right=c.x+c.w+11, h=c.h/2+9
    const corner = 39
    setPath(ring, `M${gutter} ${end}
      C${gutter} ${end+h+3} ${l+corner} ${end+h} ${l+75} ${end+h}
      C${right-72} ${end+h} ${right+3} ${end+h+4} ${right} ${end-1}
      C${right-2} ${end-h-6} ${right-62} ${end-h-3} ${l+83} ${end-h}
      Q${l-4} ${end-h+1} ${l} ${end+3} Q${l+1} ${end+h*.79} ${l+28} ${end+h*.94}`, 2*size+.55)
    stops = [...document.querySelectorAll('main section h2,footer h2')].map(box)
      .filter(b=>b.h && b.y>y+60 && b.y<end-60).map(b=>b.y+b.h*.5)
    let d = `M${gutter} ${y+15}`, prev=y+15
    const k = gutter*.52
    for (const pos of [...stops,end]) {
      const gap=pos-prev
      d+=` C${gutter-k} ${prev+gap*.28} ${gutter+k} ${prev+gap*.7} ${gutter} ${pos}`
      prev=pos
    }
    setPath(rail,d,innerWidth<600?1.15:1.55)
    rail.removeAttribute('stroke-dasharray')
    const max = Math.max(1,document.documentElement.scrollHeight-innerHeight)
    first = Math.min(innerHeight*.23,y*.49)
    last = Math.max(first+1,Math.min(max-95,end-innerHeight*.55))
    dirty=false
  }
  function draw(now) {
    frame=0
    if(dirty) measure()
    const s = Math.max(0,scrollY)
    svg.querySelector('g').setAttribute('transform', 'translate(0 '+(-s)+')')
    const reduced=motion.matches
    const t = reduced ? 1 : ease(clamp((now-birth-120)/1100))
    const turn = ease(clamp(s/first))
    const progress = clamp((s-first)/(last-first))
    const finish = ease(clamp((s-last)/Math.min(190,Math.max(1,document.documentElement.scrollHeight-innerHeight-last))))
    let point=trace(start,turn ? 1 : t)
    const b=trace(back,turn), e=trace(ring,finish)
    const follow=y+15+(end-y-15)*progress
    clip.setAttribute('height',follow)
    rail.style.visibility = progress && !reduced ? 'visible':'hidden'
    if(turn) point=b
    if(progress) point=rail.getPointAtLength(progress*rail.len)
    if(finish) point=e
    const shrink=ease(clamp((turn-.08)/.92))
    const scale=size*(1-.37*shrink)
    const angle=-57-33*shrink+Math.sin(point.y/48)*Math.min(3,gutter*.1)*shrink
    // Point outwards around the contact so the label remains legible.
    const tilt = finish ? -90-110*finish : angle
    const radius = finish ? scale*(1-.38*Math.sin(finish*Math.PI)) : scale
    pen.setAttribute('transform',`translate(${point.x} ${point.y-s}) rotate(${tilt}) scale(${radius})`)
    pen.style.opacity = reduced ? 0 : (1-ease(clamp((finish-.015)*9)))*clamp(t*32)
    if(reduced) {
      trace(back,0)
      trace(ring,1)
    } else if(t<1 && !s) request()
  }
  function request() { if(!frame) frame=requestAnimationFrame(draw) }
  function resize() { dirty=true;request() }
  const observer=new ResizeObserver(resize)
  document.querySelectorAll('main section,footer,body').forEach(el=>observer.observe(el))
  addEventListener('resize',resize)
  addEventListener('scroll',request,{passive:true})
  motion.addEventListener('change',resize)
  document.fonts.ready.then(resize)
  request()
})()
