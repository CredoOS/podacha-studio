// The pencil and the trace share the same coordinates, including on mobile.
;(() => {
  const title = document.querySelector('.hero h1 i')
  const contact = document.querySelector('#contacts .pill')
  if (!title || !contact || !window.ResizeObserver) return
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('aria-hidden', 'true')
  svg.id = 'studio-pencil'
  svg.style.cssText = 'position:fixed;left:0;top:0;width:184px;height:24px;pointer-events:none;z-index:4;overflow:visible;transform-origin:0 12px;will-change:transform;visibility:hidden'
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
    </defs>
    <g id="pen-body" transform="translate(0 12)">
      <path d="M0 0L32 -7H39V7H32Z" fill="url(#cedar)"/>
      <path d="M0 0L9 -2Q7 0 9 2Z" fill="#aa170c"/>
      <path d="M32 -7H170Q176 -7 176 0T170 7H32Q25 4 31 3Q22 0 31 -3Q25 -4 32 -7" fill="url(#lacquer)"/>
      <path fill="url(#band)" d="M155 -7h3v14h-3zM160 -7h1v14h-1z"/>
      <path d="M34 -4H153" stroke="#ffb38f" stroke-width=".6"/>
      <text x="99" y="1.7" fill="#fff1ba" style="font:600 5px Arial,sans-serif;letter-spacing:2px">ПОДАЧА</text>
    </g>`
  const nib = document.createElement('div')
  nib.style.cssText='position:fixed;left:0;top:0;width:186px;height:24px;pointer-events:none;z-index:4;transform-origin:0 12px;will-change:transform;contain:strict;visibility:hidden'
  nib.setAttribute('aria-hidden','true')
  svg.style.cssText='display:block;width:100%;height:100%'
  // The illustration never changes. Isolate SVG layout from the moving layer.
  svg.setAttribute('width','186')
  svg.setAttribute('height','24')
  const graphic=new Image(186,24)
  graphic.alt=''
  graphic.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg))
  nib.id='pencil-tip'
  nib.append(graphic)
  document.body.append(nib)
  const ink = document.createElement('div')
  ink.id = 'studio-ink'
  ink.setAttribute('aria-hidden','true')
  ink.innerHTML = `
    <svg class="stroke" height="32"><path pathLength="1"/><path pathLength="1"/></svg>
    <div class="thread"></div>
    <svg class="circle" height="120"><path pathLength="1"/></svg>`
  ink.style.visibility='hidden'
  document.body.append(ink)
  const [start,back,ring]=ink.querySelectorAll('path')
  const rail=ink.querySelector('.thread')
  const clamp = n => Math.min(1,Math.max(0,n))
  const ease = n => n*n*(3-2*n)
  const box = el => {
    const r=el.getBoundingClientRect()
    return {x:r.left,y:r.top+scrollY,w:r.width,h:r.height}
  }
  let frame=0,dirty=true,tick=0,begin=0,geometry,previous=-1
  function path(el,d,width){
    el.setAttribute('d',d)
    el.setAttribute('stroke-width',width)
  }
  function measure(){
    const range=document.createRange()
    range.selectNodeContents(title)
    const a=box(range),c=box(contact),p=box(document.querySelector('.copy p'))
    const x=a.x,w=Math.min(a.w,document.querySelector('.copy').clientWidth)
    const size=Math.min(1.16,Math.max(.52,w/377)),gutter=Math.max(7,x*.46)
    const y=Math.min(p.y-10,a.y+a.h+3),r=x+w*.98,lift=Math.min(12,w*.024)
    const end=c.y+c.h/2,l=c.x-Math.min(11,c.x*.42),right=c.x+c.w+11,h=c.h/2+9
    const max=Math.max(1,document.documentElement.scrollHeight-innerHeight)
    const first=Math.min(innerHeight*.23,y*.49),last=Math.max(first+1,Math.min(max-95,end-innerHeight*.55))
    geometry={x,w,size,gutter,y,r,lift,end,first,last,span:Math.min(190,Math.max(1,max-last))}
    start.parentNode.style.top=(y-16)+'px'
    path(start,`M${x+2} 16 Q${x+w*.43} ${16-lift*1.6} ${r} ${16-lift*.45}`,2.6*size)
    path(back,`M${r} ${16-lift*.45} C${r+w*.11} 18 ${gutter} 12 ${gutter} 31`,1.8*size)
    ring.parentNode.style.top=(end-60)+'px'
    path(ring,`M${gutter} 60 C${gutter} ${63+h} ${l+39} ${60+h} ${l+75} ${60+h}
      C${right-72} ${60+h} ${right+3} ${64+h} ${right} 59
      C${right-2} ${54-h} ${right-62} ${57-h} ${l+83} ${60-h}
      Q${l-4} ${61-h} ${l} 63 Q${l+1} ${60+h*.79} ${l+28} ${60+h*.94}`,2*size+.55)
    Object.assign(rail.style,{left:(gutter-.5)+'px',top:(y+15)+'px',height:(end-y-15)+'px'})
    dirty=false
    previous=-1
  }
  // All geometry is cached. Between the two short strokes only compositor transforms change.
  function draw(now){
    frame=0
    const s=Math.max(0,scrollY)
    if(dirty)measure()
    if(!begin)begin=now
    const {x,w,size,gutter,y,r,lift,end,first,last,span}=geometry
    const reduced=motion.matches
    const t=reduced||s>0?1:ease(clamp((now-begin)/950))
    if(t===1)begin=-10000
    const turn=ease(clamp(s/first)),progress=clamp((s-first)/(last-first))
    const finish=ease(clamp((s-last)/span))
    if(previous<0)ink.style.visibility='visible'
    if(previous<0 || tick!==t)start.style.strokeDashoffset=1-t
    if(previous<0 || s<first || previous<first){back.style.strokeDashoffset=reduced?1:1-turn;back.style.visibility=turn&&!reduced?'visible':'hidden'}
    if(previous<0 || s>=last || previous>=last){ring.style.strokeDashoffset=reduced?0:1-finish;ring.style.visibility=finish||reduced?'visible':'hidden'}
    previous=s;tick=t
    if(reduced) {
      rail.style.transform='scaleY(0)'
      nib.style.visibility='hidden'
      return
    }
    rail.style.transform='scaleY('+progress+')'
    let px=gutter,py=y+15+(end-y-15)*progress
    if(turn<1){
      const a=1-turn
      px=turn? a*a*a*r+3*a*a*turn*(r+w*.11)+(3*a*turn*turn+turn**3)*gutter :
        (1-t)**2*(x+2)+2*(1-t)*t*(x+w*.43)+t*t*r
      py=y+(turn? -(a**3)*lift*.45+6*a*a*turn-12*a*turn*turn+15*turn**3 :
        -3.2*t*(1-t)*lift-t*t*lift*.45)
    }
    const scale=size*(1-.37*turn),angle=-57-33*turn+Math.sin(py/80)*1.25*turn
    nib.style.visibility=finish>=.14?'hidden':'visible'
    nib.style.opacity=clamp(1-finish*7)
    nib.style.transform=`translate3d(${px}px,${py-s-12}px,0) rotate(${angle}deg) scale(${scale})`
    if(t<1)request()
  }
  function request(){if(!frame)frame=requestAnimationFrame(draw)}
  function resize(){dirty=true;request()}
  const observer=new ResizeObserver(resize)
  document.querySelectorAll('main section,footer,body').forEach(el=>observer.observe(el))
  // Mobile address bars resize the viewport during a swipe. Re-measure once it settles.
  let resizeTimer
  addEventListener('resize',()=>{
    clearTimeout(resizeTimer)
    resizeTimer=setTimeout(resize,160)
  },{passive:true})
  addEventListener('scroll',()=>{if(!motion.matches)request()},{passive:true})
  motion.addEventListener('change',resize)
  document.fonts.ready.then(resize)
  request()
})()
