const Tide = (() => {
  const flavours = [
    ['Облепиха','Чёрный чай','#ffbe65','#fa6e24','#451b19','#fff1d2'],
    ['Бергамот','Зелёный чай','#d0df9e','#b9d749','#114035','#fffaca'],
    ['Смородина','Каркаде','#dfbde4','#682858','#ffbdca','#32122a']
  ]
  function markup(full=false) {
    return `<div class="tide" ${full?'':'data-id="priliv"'} role="group" aria-label="Прилив. Коллекция холодного чая">
      <div class="sea"><img alt="Чай с облепихой" loading="lazy" decoding="async" width="720" height="600" src="/assets/tea-start.webp"><canvas hidden width="1200" height="1000" role="img" aria-label="Алюминиевая банка чая «Прилив»"></canvas></div>
      <div class="tide-copy"><div class="tide-meta">ПРИЛИВ &nbsp; / &nbsp; УПАКОВКА</div>
      <div aria-live="polite"><div class="tide-title"></div><div class="tide-kind"></div></div>
      <div class="tide-picker" role="group" aria-label="Выберите вкус">${flavours.map(([title],i)=>`<button type="button" aria-pressed="${!i}">${title}</button>`).join('')}</div>
      ${full?'':'<a class="tide-link" href="/projects/priliv/">О проекте <b class="arrow"></b></a>'}</div>
    </div>`
  }
  // Wrap a flat, continuous illustration around a cylindrical surface.
  function label(i) {
    const [name,tea,,paper,ink,sun]=flavours[i]
    const tex=document.createElement('canvas')
    tex.width=1040; tex.height=800
    const c=tex.getContext('2d',{willReadFrequently:true})
    c.fillStyle=paper;c.fillRect(0,0,1040,800)
    c.translate(520,0)
    function lettering(str,y,sz,width,weight='bold') {
      c.save();c.fillStyle=ink;c.font=weight+' '+sz+'px Arial,sans-serif'
      c.textAlign='center';c.scale(width/c.measureText(str).width,1)
      c.fillText(str,0,y);c.restore()
    }
    lettering('Х О Л О Д Н Ы Й   Ч А Й',72,17,210)
    lettering('ПРИЛИВ',260,198,406,'900')
    c.fillStyle=sun;c.beginPath();c.arc(42,393,76,0,7);c.fill()
    c.strokeStyle=ink;c.lineWidth=4
    for(let n=0;n<40;n++){
      c.beginPath()
      for(let x=-520;x<=520;x+=3){
        const k=x*Math.PI/520
        c.lineTo(x,409+n*5+Math.sin(k*2+n*.073+i)*41+Math.sin(k*4+n*.038)*17)
      }
      c.stroke()
    }
    lettering(name.toUpperCase(),706,37,248)
    lettering(tea.toUpperCase()+'     /     330 МЛ',748,16,207)
    for (const x of [-520,520]) {
      c.save()
      c.translate(x,0)
      lettering('0'+(i+1),243,126,150)
      lettering('П Р И Л И В',315,23,148)
      c.restore()
    }
    return tex
  }
  function draw(canvas,tex,i,turn=0,phase=0) {
    const c=canvas.getContext('2d',{willReadFrequently:true}),[,,,paper,ink]=flavours[i]
    c.save();c.clearRect(0,0,1200,1000)
    c.strokeStyle=ink;c.globalAlpha=.36;c.lineWidth=2.2
    for(let n=0;n<24;n++) {
      c.beginPath()
      for(let x=0;x<=1200;x+=8) {
        const a=x/1200*Math.PI
        c.lineTo(x,509+Math.sin(2*a+.25+i+phase+n*.037)*134+Math.sin(4*a+phase)*54+(n-12)*10*Math.sin(a))
      }
      c.stroke()
    }
    c.globalAlpha=1
    c.save();c.translate(652,913);c.scale(1,.125)
    const shadow=c.createRadialGradient(0,0,0,0,0,335)
    shadow.addColorStop(0,'#2a0c0375');shadow.addColorStop(1,'#37180400')
    c.fillStyle=shadow;c.fillRect(-340,-340,680,680);c.restore()
    c.translate(600,474-40*Math.sin(Math.PI*turn));c.rotate(.127+.17*Math.sin(turn*6.28))
    const gradient=stops=>{const g=c.createLinearGradient(-165,0,165,0);for(const [x,v] of stops)g.addColorStop(x,v);return g}
    const metal=gradient([[0,'#3b3a36'],[.11,'#ddd8d0'],[.22,'#fff'],[.39,'#999'],[.55,'#eee'],[.82,'#4e4e50'],[.96,'#dfdfdc'],[1,'#555']])
    function oval(y,w,h,color){c.fillStyle=color;c.beginPath();c.ellipse(0,y,w,h,0,0,Math.PI*2);c.fill()}
    oval(393,143,18,metal);oval(384,145,20,'#514e46')
    c.save()
    c.beginPath();c.moveTo(-143,-391);c.quadraticCurveTo(-144,-379,-160,-361);c.quadraticCurveTo(-165,-355,-165,-337)
    c.lineTo(-165,350);c.bezierCurveTo(-165,370,-148,388,-143,391)
    c.bezierCurveTo(-85,411,85,411,143,391);c.bezierCurveTo(148,388,165,370,165,350)
    c.lineTo(165,-337);c.quadraticCurveTo(165,-355,160,-361);c.quadraticCurveTo(144,-379,143,-391);c.closePath();c.clip()
    c.fillStyle=paper;c.fillRect(-165,-400,330,820)
    for(let x=-165;x<165;x++){
      const angle=Math.asin((x+.5)/165)
      const u=(520+angle*1040/(Math.PI*2)-turn*1040+1040)%1040
      const curve=Math.cos(angle)*14
      c.drawImage(tex,Math.floor(u),0,1,800,x,-392+curve,1.45,797)
    }
    c.fillStyle=gradient([[0,'#331a114a'],[.08,'#3514001c'],[.26,'#ffffff50'],[.43,'#ffffff0d'],[.61,'#22050009'],[.86,'#11000066'],[.96,'#1100004a'],[1,'#fff4']])
    c.fillRect(-166,-405,332,820)
    const shade=c.createLinearGradient(0,-390,0,405)
    for(const [a,b] of [[0,'#0006'],[.03,'#fff4'],[.06,'#fff0'],[.93,'#0000'],[.99,'#0007'],[1,'#fff8']])shade.addColorStop(a,b)
    c.fillStyle=shade;c.fillRect(-166,-405,332,820);c.restore()
    oval(-391,147,17,metal);oval(-398,147,14,'#efece6');oval(-398,141,12,metal);oval(-397,133,10,'#787874');oval(-397,130,9,'#c6c4bd');oval(-396,38,5,'#868682');oval(-396,25,3,'#e7e5df')
    c.restore()
  }
  const cleanups = new Map()
  function mount(el) {
    if (!el || cleanups.has(el)) return
    const canvas=el.querySelector('canvas'),buttons=[...el.querySelectorAll('button')]
    const textures=[]
    const still=el.querySelector('.sea img')
    let selected=0,frame=0,shown=0
    function pick(i,animate=true) {
      cancelAnimationFrame(frame)
      const old=shown
      selected=i
      const [name,kind,bg]=flavours[i]
      el.style.backgroundColor=bg
      el.querySelector('.tide-title').textContent=name
      el.querySelector('.tide-kind').textContent=kind+'  /  330 мл'
      buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
      if (!animate) return
      textures[old] ||= label(old)
      textures[i] ||= label(i)
      canvas.hidden=false
      still.hidden=true
      canvas.setAttribute('aria-label','Чай «Прилив» — '+name)
      const start=performance.now()
      const duration=animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches?970:0
      function step(now){
        const t=duration?Math.min(1,(now-start)/duration):1
        const u=t*t*(3-2*t)
        shown=u<.5?old:i
        draw(canvas,textures[shown],shown,u,Math.sin(u*Math.PI))
        if(t<1 && el.isConnected) frame=requestAnimationFrame(step)
      }
      frame=requestAnimationFrame(step)
    }
    buttons.forEach((b,i)=>b.onclick=()=>{if(selected!==i)pick(i)})
    pick(0,false)
    cleanups.set(el,()=>cancelAnimationFrame(frame))
  }
  function refresh(){
    for(const [el,stop] of cleanups)if(!el.isConnected){stop();cleanups.delete(el)}
    document.querySelectorAll('.tide').forEach(mount)
  }
  return {markup,refresh}
})()
