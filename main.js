const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const scenes=[
['Прилив','За округлым краем острова удобно завтракать вдвоём. Со стороны кухни остаётся длинная рабочая поверхность, а со стороны гостиной видны только камень и дерево.','Травертин · Американский орех'],
['Дюна','Мойка обращена к окну. Рядом с ней достаточно места для раскатки теста, а посуда и техника прячутся за высокими дубовыми фасадами.','Светлый дуб · Мрамор'],
['Сумерки','Стальной остров отражает свет подвесной лампы. За ним, в глубине ниши, тёплая подсветка выделяет рисунок винного мрамора.','Копчёный дуб · Сталь · Мрамор']];
const photos=all('.photos img'),tabs=all('.tabs button'),view=$('#viewer'),menu=$('#menu');
let index=0;
function appear(el){if(!reduced.matches)el.animate([{opacity:0,translate:'0 12px',filter:'blur(6px)'},{opacity:1,translate:'0 0',filter:'blur(0)'}],{duration:630,easing:'cubic-bezier(.2,.8,.2,1)'})}
function select(n,animate=true){
 index=(n+3)%3;
 const [name,desc,materials]=scenes[index];
 photos.forEach((p,i)=>{p.classList.toggle('active',i===index);p.setAttribute('aria-hidden',i!==index);tabs[i].setAttribute('aria-pressed',i===index)});
 $('.tabs i').style.transform='translateX('+index*100+'%)';
 $('#name').textContent=$('#title').textContent=name;
 $('#description').textContent=desc;$('#materials').textContent=materials;
 $('#num').textContent='Коллекция  /  0'+(index+1);$('#count').textContent='0'+(index+1)+'   /   03';
 for(const img of [$('#zoom img'),$('#viewer img')]){img.src=photos[index].src;img.alt=photos[index].alt}
 if(animate){['.current','.copy','#zoom img','#viewer img'].forEach(q=>appear($(q)))}
}
select(0,false);
tabs.forEach((b,i)=>b.onclick=()=>{if(i!==index)select(i)});
all('.next,.prev').forEach(b=>b.onclick=()=>select(index+(b.matches('.next')?1:-1)));
$('#zoom').onclick=()=>view.showModal();$('#burger').onclick=()=>menu.showModal();
all('.close,#menu a').forEach(b=>b.onclick=()=>b.closest('dialog').close());
all('.request').forEach(b=>b.onclick=()=>{window.openBrief(b.closest('footer')?'':scenes[index][0]);
const d=$('[data-kitchen-brief]').shadowRoot.querySelector('dialog'),r=b.getBoundingClientRect();
if(!reduced.matches)d.animate([{transform:'translate('+(r.x+r.width/2-innerWidth/2)+'px,'+(r.y+r.height/2-innerHeight/2)+'px) scale(.21,.08)',opacity:0,borderRadius:'120px'},{transform:'translate(0,0) scale(1)',opacity:1,borderRadius:'32px'}],{duration:560,easing:'cubic-bezier(.18,.92,.3,1)'})});
document.addEventListener('keydown',e=>{if(!view.open&&(menu.open||e.target.closest('[data-kitchen-brief]')||scrollY>innerHeight))return;if(e.key==='ArrowRight')select(index+1);if(e.key==='ArrowLeft')select(index-1)});
for(const el of [$('.stage'),view,$('#zoom')]){
 let x,y;el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
 el.addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>Math.max(45,Math.abs(dy)*1.6))select(index-Math.sign(dx))},{passive:true})
}
function rows(q,data){data.forEach(([title,text],i)=>{
 const a=document.createElement('article');
 a.innerHTML='<button aria-expanded="false"><small>0'+(i+1)+'</small>'+title+'</button><div><p>'+text+'</p></div>';
 const b=a.firstChild;b.onclick=()=>{const open=b.ariaExpanded==='true';all(q+' button').forEach(el=>el.ariaExpanded='false');b.ariaExpanded=String(!open)};$(q).append(a)
})}
rows('#samples',[['Травертин','Для рабочей поверхности подбираем камень с заполненными порами. Согласуем рисунок плиты и покажем, где пройдут стыки.'],['Орех','Перед раскроем раскладываем листы шпона рядом. Так волокна переходят с одной дверцы на другую, сохраняя рисунок дерева.'],['Сталь','На образцах сравниваем направление шлифовки. От него зависит, как фасад отражает свет из окна и от подвесных ламп.']]);
rows('#work',[['Планировка','Начнём с плана комнаты и ваших привычек. Обсудим, где удобнее готовить, хранить посуду и собираться за столом.'],['Замер и эскиз','Проверим размеры стен, расположение розеток и выводов воды. На эскизе покажем, сколько места останется для проходов и открывания дверец.'],['Материалы и смета','Сравним образцы при вашем освещении. Зафиксируем в смете стоимость мебели, камня, фурнитуры, доставки и монтажа.'],['Изготовление и монтаж','После согласования чертежей изготовим мебель. На месте установим корпуса и столешницу, выровняем фасады и проверим каждый механизм.']]);
const stage=$('.stage'),texture=$('.texture'),detail=$('.texture img');
function scrollScene(){
 if(reduced.matches){stage.style.removeProperty('--t');detail.style.transform='';return}
 stage.style.setProperty('--t',Math.min(1,Math.max(0,scrollY/Math.max(1,$('#home').offsetHeight-stage.offsetHeight))));
 const r=texture.getBoundingClientRect();detail.style.transform='translateY('+Math.max(-6,Math.min(6,12*((innerHeight-r.top)/(innerHeight+r.height)-.5)))+'%)'
}
addEventListener('scroll',scrollScene,{passive:true});addEventListener('resize',scrollScene);reduced.onchange=scrollScene;scrollScene();
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){appear(e.target);observer.unobserve(e.target)}}),{threshold:.12});
all('.feature,.detailcopy,.steps,footer h2').forEach(el=>observer.observe(el));
for(const control of all('.tabs button,.next,.prev')){
 control.addEventListener('click',()=>{
  if(!reduced.matches)$('.tabs i').animate([{scale:'1 1'},{scale:'1.22 .86',offset:.28},{scale:'.96 1.04',offset:.72},{scale:'1 1'}],{duration:570,easing:'ease-in-out'});
 })
}
