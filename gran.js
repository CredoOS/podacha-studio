const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q));
const reduced=matchMedia('(prefers-reduced-motion: reduce)'), header=$('header');
function menu(on){header.classList.toggle('open',on);$('#menu').setAttribute('aria-expanded',on)}
$('#menu').onclick=()=>menu(!header.classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('open')){menu(false);$('#menu').focus()}});
// Each extrusion is projected onto the same three axes, including its sawn end.
const svg=$('#scheme');
const gradient=(id,a,b,c)=>'<linearGradient id="'+id+'" x2="1" y2=".6"><stop stop-color="'+a+'"/><stop offset=".54" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></linearGradient>';
let markup='<defs>'+gradient('alu','#757f89','#fafafa','#acb4bc')+gradient('side','#4a535c','#929ca6','#626a73')+gradient('glass','#81a9c2','#f9feff','#7aa1bc')+gradient('black','#1e2125','#575d64','#30353c')+gradient('hole','#111317','#0b0c0d','#393f46')+'</defs>';
const pt=(x,y,d=0)=>[139+x+192*d,382+.25*x+y-94*d].join(',');
const poly=(points,fill,stroke,alpha=1)=>'<polygon points="'+points.map(p=>pt(...p)).join(' ')+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.1" opacity="'+alpha+'"/>';
function prism(x,y,w,h,kind){
 const k=kind==='glass',metal=kind==='alu',edge=k?'#bce3f2':metal?'#e1e6eb':'#89929c';
 return poly([[x,y],[x,y,1],[x+w,y,1],[x+w,y]],k?'#bce2ef':metal?'#dce3e9':'#565f69',edge,k?.7:1)+
 poly([[x+w,y],[x+w,y,1],[x+w,y+h,1],[x+w,y+h]],k?'url(#glass)':metal?'url(#side)':'#33393e',edge,k?.35:1)+
 poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],k?'#638fa2':'url(#'+kind+')',edge);
}
function extrusion(x,y,w,h,kind,holes){
 let s=prism(x,y,w,h,kind),step=(h-5)/holes;
 for(let j=0;j<holes;j++){let t=y+5+j*step; s+=poly([[x+5,t],[x+w-5,t],[x+w-5,t+step-5],[x+5,t+step-5]],'url(#hole)','#565e65')}
 return s;
}
function piece(i,dx,dy,content){markup+='<g data-part="'+i+'" data-x="'+dx+'" data-y="'+dy+'">'+content+'</g>'}
piece(3,-106,-15,extrusion(0,-32,75,149,'alu',3)+prism(59,-40,16,8,'alu')+prism(0,117,15,7,'alu'));
piece(2,0,45,extrusion(75,0,110,117,'black',3)+prism(69,-6,122,6,'black'));
piece(1,-60,-70,prism(75,-35,9,29,'black')+prism(70,-39,14,5,'black'));
piece(0,0,-103,prism(84,-208,10,202,'glass')+prism(94,-25,31,19,'black')+prism(125,-208,10,202,'glass')+prism(135,-25,31,19,'black')+prism(166,-208,10,202,'glass'));
piece(1,60,-40,prism(176,-35,9,29,'black')+prism(176,-39,14,5,'black'));
piece(3,106,38,extrusion(185,-32,75,149,'alu',3)+prism(185,-40,16,8,'alu')+prism(245,117,15,7,'alu'));
svg.innerHTML=markup;
const data=[
 ['Стеклопакет','Здесь три стекла образуют две герметичные камеры. Для солнечной стороны можно подобрать покрытие, которое уменьшает нагрев комнаты.'],
 ['Уплотнители','Эластичные контуры прижимаются к стеклу с двух сторон и закрывают зазор между стеклопакетом и рамой.'],
 ['Терморазрыв','Полимерная вставка соединяет алюминиевые части рамы и замедляет передачу тепла между улицей и домом.'],
 ['Алюминиевый профиль','Полые камеры придают раме жёсткость. Сечение подбирают с учётом размеров проёма, массы стекла и ветровой нагрузки.']
];
const parts=$('#parts'),groups=$$('[data-part]'),clamp=n=>Math.min(1,Math.max(0,n));
let current=-1,previous=-1;
data.forEach(([name,desc],i)=>{
 const div=document.createElement('div');div.className='layer';div.innerHTML='<button><span>0'+(i+1)+'</span>'+name+'</button><div><p>'+desc+'</p></div>';$('#layers').append(div);
 div.firstChild.onclick=()=>{
  const delta=parts.offsetHeight-$('.pin').offsetHeight;
  if(delta>1){window.scrollTo({top:parts.offsetTop+delta*(.12+i*.26),behavior:'smooth'})}
  else render(.12+i*.26)
 };
});
const rows=$$('.layer');
function render(t){
 let i=Math.min(3,Math.floor(t*4));
 if(i!==current){
  current=i;$('#counter').textContent='0'+(i+1)+' / 04';
  rows.forEach((row,j)=>{row.classList.toggle('selected',i===j);row.firstChild.setAttribute('aria-pressed',j===i);row.lastChild.setAttribute('aria-hidden',j!==i)});
 }
 $('.progress i').style.transform='scaleX('+(.04+.96*t)+')';
 for(const g of groups){
  let j=+g.dataset.part,v=clamp((t-j*.202)/.26);v=v*v*(3-2*v);
  g.setAttribute('transform','translate('+v*g.dataset.x+' '+v*g.dataset.y+')');
  g.style.opacity=(j===current||t<.04)?1:.63;
  g.style.filter=j===current?'drop-shadow(0 0 5px #abdfff40)':'';
 }
}
function scrub(){
 const dy=parts.offsetHeight-$('.pin').offsetHeight;
 if(dy<=1){if(previous!==-2){render(.12);previous=-2}return}
 const t=clamp((scrollY-parts.offsetTop)/dy);
 if(t!==previous){render(t);previous=t}
}
let scheduled=false;
function refresh(){if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;scrub()})}}
addEventListener('scroll',refresh,{passive:true});addEventListener('resize',refresh);reduced.onchange=refresh;scrub();
const types=[
 ['Панорамные фасады','Для угловых гостиных и второго света. Расположим стойки так, чтобы они не перекрывали вид с дивана или из-за стола.'],
 ['Раздвижные порталы','Для выхода на террасу. Створка уходит вдоль соседнего стекла и оставляет место для мебели у самого проёма.'],
 ['Стеклянные кровли','Для зимнего сада и светового фонаря. Заранее увяжем уклон стекла, расположение балок и отвод дождевой воды.']
];
let active=0,sections=4;
const system=$('#system'),W=$('#width'),H=$('#height'),adjust=$$('.count button'),save=$('#download'),printButton=$('#print');
function scene(i){
 active=i;$('#number').textContent='0'+(i+1)+' / 03';$('.caption h2').textContent=types[i][0];$('.caption p').textContent=types[i][1];
 $$('#gallery img').forEach((el,j)=>{el.classList.toggle('on',i===j);el.setAttribute('aria-hidden',i!==j)});
 $$('.switch button').forEach((el,j)=>el.setAttribute('aria-pressed',i===j));
 $('.switch i').style.transform='translateX('+100*i+'%)';
 if(!reduced.matches)$('.caption').animate([{opacity:0,translate:'-24px 0'},{opacity:1,translate:'0 0'}],{duration:540,easing:'ease-out'});
}
$$('.switch button').forEach((el,i)=>el.onclick=()=>scene(i));scene(0);
let touch;
$('#systems').addEventListener('touchstart',e=>touch=e.touches[0],{passive:true});
$('#systems').addEventListener('touchend',e=>{if(!touch)return;let p=e.changedTouches[0],d=p.clientX-touch.clientX;if(Math.abs(d)>Math.max(50,Math.abs(p.clientY-touch.clientY)*1.5))scene((active+3-Math.sign(d))%3)},{passive:true});
$('#use').onclick=()=>{system.selectedIndex=active;draw()};
function draw(){
 const w=+W.value,h=+H.value,mode=system.selectedIndex,minimum=mode===1?2:1;
 $('#vertical').textContent=mode===2?'Длина ската, мм':'Высота, мм';
 sections=Math.max(minimum,sections);adjust[0].disabled=sections===minimum;adjust[1].disabled=sections===12;$('#quantity').textContent=sections;
 const valid=W.validity.valid&&H.validity.valid;
 save.disabled=printButton.disabled=$('#share').disabled=!valid;$('#feedback').textContent='';
 $('.notice').textContent=valid?'Эскиз показывает пропорции. Допустимые размеры секций проверяет инженер.':'Введите целые значения. Ширина от 500 до 20 000 мм, второй размер от 500 до 10 000 мм.';
 $('#area').textContent=valid?(w*h/1e6).toLocaleString('ru-RU',{minimumFractionDigits:2,maximumFractionDigits:4})+' м²':'—';
 const plan=$('#plan');if(!valid){plan.innerHTML='';return}
 const scale=Math.min(514/w,254/h),a=w*scale,b=h*scale,x=330-a/2,y=204-b/2;
 const line=(x,y,X,Y,c='#d42c1b')=>'<path d="M'+x+' '+y+' L'+X+' '+Y+'" stroke="'+c+'" stroke-width="1.5"/>';
 const text=(x,y,t,sz=18)=>'<text x="'+x+'" y="'+y+'" font-family="sans-serif" font-size="'+sz+'" fill="#19222c" text-anchor="middle">'+t+'</text>';
 let art='<rect width="700" height="420" fill="#edf1f5"/>'+text(350,32,'GRAN   /   '+system.value+'   /   '+$('#area').textContent,19);
 art+='<rect x="'+x+'" y="'+y+'" width="'+a+'" height="'+b+'" fill="#dae5ed" stroke="#28303a" stroke-width="4"/>';
 for(let i=1;i<sections;i++)art+=line(x+a*i/sections,y,x+a*i/sections,y+b,'#222b36');
 if(mode===1){const r=Math.min(a/sections*.65,60),l=x+(a/sections-r)/2,m=y+b*.5,d=Math.min(9,r/3,b/3);art+=line(l,m,l+r,m)+line(l+r,m,l+r-d,m-d)+line(l+r,m,l+r-d,m+d)}
 art+=line(x,y+b+10,x,372)+line(x+a,y+b+10,x+a,372)+line(x,365,x+a,365)+text(330,391,w+' мм');
 art+=line(x+a+10,y,620,y)+line(x+a+10,y+b,620,y+b)+line(614,y,614,y+b)+'<g transform="translate(642 204) rotate(-90)">'+text(0,0,h+' мм')+'</g>';
 art+=text(350,414,'Условный эскиз  /  Секций: '+sections+'  /  Не для монтажа',13);
 plan.innerHTML=art;
}
adjust.forEach((b,i)=>b.onclick=()=>{sections+=i?1:-1;draw()});
$('#inputs').oninput=draw;$('#inputs').onsubmit=e=>e.preventDefault();system.onchange=draw;draw();
save.onclick=()=>{
 const xml=new XMLSerializer().serializeToString($('#plan')),a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([xml],{type:'image/svg+xml;charset=utf-8'}));a.download='GRAN-'+W.value+'x'+H.value+'.svg';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
};
printButton.onclick=()=>window.print();
const params=new URLSearchParams(location.search);
if(['type','w','h','n'].every(key=>/^\d{1,5}$/.test(params.get(key)||''))){
 const [type,w,h,n]=['type','w','h','n'].map(key=>Number(params.get(key)));
 if(type<3&&w>=500&&w<=20000&&h>=500&&h<=10000&&n>=1&&n<=12){
  W.value=w;H.value=h;sections=n;system.selectedIndex=type;scene(type);draw()
 }
}
$('#share').onclick=async()=>{
 const url=new URL(location.href);
 url.search=new URLSearchParams({type:system.selectedIndex,w:+W.value,h:+H.value,n:sections});
 url.hash='draft';
 if(location.protocol==='file:')url.href='https://gran-glass.onrender.com/'+url.search+url.hash;
 try{await navigator.clipboard.writeText(url.href);$('#feedback').textContent='Ссылка скопирована'}
 catch{const input=document.createElement('input');input.value=url.href;input.readOnly=true;input.setAttribute('aria-label','Ссылка для копирования');$('#feedback').replaceChildren(input);input.select()}
};
