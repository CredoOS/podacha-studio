const $=q=>document.querySelector(q),$$=q=>Array.from(document.querySelectorAll(q));
const motion=matchMedia('(prefers-reduced-motion: reduce)'), hero=$('#start'), stage=$('.stage'), craft=$('#craft'),modal=$('#order');
function menu(on){$('header').classList.toggle('open',on);$('#menu').setAttribute('aria-expanded',on)}
$('#menu').onclick=()=>menu(!$('header').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('header').classList.contains('open')){menu(false);$('#menu').focus()}});
$('#light').onclick=()=>{const off=hero.classList.toggle('dim');$('#light').setAttribute('aria-pressed',!off);$('#light b').textContent=off?'Включить свет':'Свет в студии'};
const services=[
 ['Защитная плёнка','Мастер натягивает прозрачную плёнку на изгиб крыла и выгоняет раствор ракелем. Край плёнки заводит за кромку детали.'],
 ['Полировка','Под направленным светом мастер находит риски на лаке. Сочетание пасты и круга сначала проверяет на небольшом участке.'],
 ['Керамика','Мастер распределяет состав по чистому лаку и располировывает излишки микрофиброй. На покрытии вода собирается в капли и легче скатывается.']
];
let active=-1;
const photos=$$('.stills img'),tabs=$$('.chapters button');
function switchTo(i){
 if(active===i)return;
 active=i;tabs.forEach((b,j)=>{b.setAttribute('aria-pressed',i===j);photos[j].classList.toggle('visible',i===j);photos[j].setAttribute('aria-hidden',i!==j)});
 $('#step').textContent='0'+(i+1)+'   /   03';$('.copy h2').textContent=services[i][0];$('.copy p').textContent=services[i][1];
 if(!motion.matches)$('.copy').animate([{opacity:0,translate:'0 25px',filter:'blur(8px)'},{opacity:1,translate:'0 0',filter:'blur(0px)'}],{duration:640,easing:'cubic-bezier(.16,.85,.23,1)'})
}
switchTo(0);
let pending=false;
function frame(){
 pending=false;
 const distance=craft.offsetHeight-stage.offsetHeight;
 if(distance>5)switchTo(Math.max(0,Math.min(2,Math.floor((scrollY-craft.offsetTop)/distance*3))));
 if(motion.matches)return;
 if(scrollY<=hero.offsetHeight)hero.style.setProperty('--drift',scrollY*.23+'px');
 const edge=$('#end').getBoundingClientRect();
 if(edge.top<innerHeight)$('#end img').style.transform='scale('+(1+.14*Math.max(0,edge.top/innerHeight))+')';
}
function schedule(){if(!pending){pending=true;requestAnimationFrame(frame)}}
tabs.forEach((b,i)=>b.onclick=()=>{
 const d=craft.offsetHeight-stage.offsetHeight;
 if(d>5)scrollTo({top:craft.offsetTop+d*(i+.48)/3,behavior:'smooth'});else switchTo(i)
});
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);frame();
$('#range').oninput=e=>{$('.compare').style.setProperty('--x',e.target.value+'%');e.target.setAttribute('aria-valuetext','До полировки '+e.target.value+'%')};
const outlines=[
 ['M185 27 Q200 17 250 17 Q300 17 315 27 Q348 110 371 232 Q324 182 250 182 Q176 182 129 232 Q152 110 185 27Z',250,114],
 ['M179 29 Q152 40 122 62 Q76 119 96 205 L106 246 119 260 129 223Q154 107 179 29Z M149 58 C173 66 138 139 112 117 C97 102 121 51 149 58Z',111,157,true],
 ['M107 276Q83 282 72 300L70 316Q97 311 107 300Z',87,298,true],
 ['M105 250L119 263L124 438L105 441Q95 356 105 250Z',111,369,true],
 ['M155 330Q250 310 345 330L329 487H171Z',250,400],
 ['M99 442L122 437Q128 521 151 555L166 643Q250 697 334 643L349 555Q372 521 378 437L401 442Q442 596 362 709Q320 748 180 730Q65 709 87 508Z',250,681],
 ['M120 59Q167 4 250 6Q333 4 380 59L319 27Q250 9 181 27Z',250,19]
];
const products=studio.film.concat(studio.finish),chosen=new Set([0,1,2,6]),buttons=[],zones=[],kind=$('#kind'),allCount=studio.film.length;
const money=v=>v.toLocaleString('ru-RU')+' ₽';
let total=0;
function refresh(){
 total=0;
 products.forEach(([label,...prices],i)=>{
  let on=chosen.has(i),value=prices[kind.selectedIndex];
  if(on)total+=value;buttons[i].setAttribute('aria-pressed',on);buttons[i].lastChild.textContent=money(value);
  if(zones[i]){zones[i].classList.toggle('active',on);zones[i].querySelector('text').textContent=on?'−':'+'}
 });
 $('#subtotal').textContent=$('#sum').textContent=money(total);$('#last').textContent='Выбранные услуги';$('#all').textContent=studio.film.every((_,i)=>chosen.has(i))?'Снять всё':'Весь кузов';
 $('.build .book').disabled=!chosen.size;
}
function toggle(i){chosen.has(i)?chosen.delete(i):chosen.add(i);refresh();$('#last').textContent=(chosen.has(i)?'+ ':'− ')+products[i][0];if(!motion.matches)$('#subtotal').animate([{opacity:.3,translate:'0 6px'},{opacity:1,translate:'0 0'}],{duration:380})}
products.forEach(([label],i)=>{
 const btn=document.createElement('button');btn.className='option';btn.innerHTML='<span>'+label+'</span><b></b>';btn.onclick=()=>toggle(i);
 $(i<allCount?'#zones':'#care').append(btn);buttons.push(btn);
 if(i>=allCount)return;
 const [path,x,y,both]=outlines[i],g=document.createElementNS('http://www.w3.org/2000/svg','g');
 g.innerHTML='<title>'+label+'</title><path fill-rule="evenodd" d="'+path+'"/>'+(both?'<path fill-rule="evenodd" transform="translate(500 0) scale(-1 1)" d="'+path+'"/>':'')+'<circle cx="'+x+'" cy="'+y+'" r="17"/><text x="'+x+'" y="'+(y+7)+'"></text>';
 g.onclick=()=>toggle(i);$('#map').append(g);zones.push(g)
});
$('#all').onclick=()=>{const all=studio.film.every((_,i)=>chosen.has(i));studio.film.forEach((_,i)=>all?chosen.delete(i):chosen.add(i));refresh()};
kind.onchange=refresh;refresh();
$('#pick').onclick=()=>{if(active===0)[0,1,2,6].forEach(i=>chosen.add(i));else{if(!userEdited)chosen.clear();chosen.add(allCount+active-1)}userEdited=true;refresh()};
let userEdited=false;
$('#protect').addEventListener('click',e=>{if(e.target.closest('.option,#map,#all'))userEdited=true});
function selection(){return kind.value+' · '+Array.from(chosen).sort().map(i=>products[i][0].toLowerCase()).join(', ')+'. '+(chosen.size?'Ориентир — '+money(total)+'.':'Нужна консультация.')}
function message(){return ['Здравствуйте! Хочу записаться в VELOCE.',selection(),$('#carname').value.trim(),$('#when').value.trim()].filter(Boolean).join('\n')}
const notice=$('#notice');
$$('.book').forEach(b=>b.onclick=()=>{$('#selection').textContent=selection();notice.replaceChildren();modal.showModal()});
$('.close').onclick=()=>modal.close();$('#change').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(message());notice.textContent='Запрос скопирован. Его можно вставить в переписку.'}catch{let t=document.createElement('textarea');t.value=message();t.readOnly=true;notice.replaceChildren(t);t.select()}};
if(studio.telegram){$('#info').textContent='Откроется переписка со студией. Проверьте текст и отправьте его для согласования даты.';$('#send').hidden=false;$('#send').textContent='В Telegram ↗';$('#send').onclick=()=>window.open('https://t.me/'+studio.telegram+'?text='+encodeURIComponent(message()),'_blank','noopener')}
else if(navigator.share){$('#send').hidden=false;$('#send').onclick=async()=>{try{await navigator.share({text:message()})}catch(e){if(e.name!=='AbortError')notice.textContent='Скопируйте запрос вручную.'}}}
