(() => {
  if (window.openBrief) return;

  const host = document.createElement('div');
  host.setAttribute('data-kitchen-brief', '');
  const shadow = host.attachShadow({ mode: 'open' });
  const css = `
    :host{font-family:inherit;color:#30271f;--paper:#f6f2e9;--ink:#30271f;--muted:#786f63;--line:#ded7c9;--walnut:#864427;--accent:#bb7657;--white:#fffdf8;--ease:cubic-bezier(.2,.75,.25,1)}
    [hidden]{display:none!important}*{box-sizing:border-box} button{font:inherit;color:inherit;cursor:pointer} .veil{position:fixed;inset:0;z-index:2147483000;background:rgba(35,30,25,.38);backdrop-filter:blur(4px);display:grid;place-items:center;padding:clamp(10px,3vw,32px);opacity:0;transition:opacity .32s var(--ease)}
    dialog{border:0;padding:0;margin:auto;max-width:none;max-height:none;width:min(760px,100%);height:min(790px,calc(100dvh - 40px));background:transparent;color:inherit;overflow:visible}
    dialog::backdrop{background:transparent}.veil.open{opacity:1} .sheet{height:100%;overflow:auto;overscroll-behavior:contain;background:var(--paper);border-radius:32px;box-shadow:0 28px 90px #17120d35;position:relative;padding:clamp(22px,5vw,48px);transform:translateY(16px) scale(.985);opacity:.7;transition:transform .48s var(--ease),opacity .38s var(--ease);scrollbar-width:thin;scrollbar-color:#c9beab transparent}
    .open .sheet{transform:none;opacity:1}.close{position:absolute;right:22px;top:20px;border:1px solid var(--line);background:transparent;width:42px;height:42px;border-radius:50%;font-size:23px;line-height:1;display:grid;place-items:center;transition:background .2s,transform .2s}.close:hover{background:#eae4d7;transform:rotate(5deg)}
    .eyebrow{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--walnut);font-weight:650;margin:2px 58px 12px 0}.title{font-size:clamp(29px,5vw,43px);line-height:1.04;letter-spacing:-.04em;font-weight:450;margin:0 40px 10px 0}.intro{font-size:15px;line-height:1.55;color:var(--muted);max-width:530px;margin:0 0 28px}
    .progress{height:3px;background:#e4ddcf;border-radius:5px;position:relative;margin:0 0 30px;overflow:visible}.track{height:100%;width:0;background:var(--walnut);border-radius:5px;transition:width .5s var(--ease)}.dot{position:absolute;top:50%;left:0;width:11px;height:11px;background:var(--accent);border:2px solid var(--paper);border-radius:50%;transform:translate(-50%,-50%);transition:left .5s var(--ease)}
    .step{animation:appear .38s var(--ease) both}.step[hidden]{display:none}@keyframes appear{from{opacity:0;transform:translateY(9px)}to{opacity:1;transform:none}}
    .question{font-size:20px;font-weight:480;letter-spacing:-.02em;margin:0 0 7px}.hint{font-size:13px;color:var(--muted);margin:0 0 17px;line-height:1.5}.options{display:grid;gap:10px}.layouts{grid-template-columns:repeat(3,minmax(0,1fr))}.choice{position:relative;display:flex;flex-direction:column;align-items:flex-start;text-align:left;gap:9px;border:1px solid var(--line);border-radius:22px;background:#fbf9f3;padding:13px;min-height:145px;transition:border-color .2s,background .2s,transform .2s}.choice:hover{transform:translateY(-2px);border-color:#ad805f}.choice[aria-pressed=true]{border-color:var(--walnut);background:#f2dfca;box-shadow:inset 0 0 0 1px var(--walnut)}.choice svg{width:100%;height:68px;display:block}.choice strong{font-size:14px;font-weight:570}.choice small{color:var(--muted);font-size:11px;line-height:1.3}.plan{fill:#e2d9c8;stroke:#8b826f;stroke-width:2;stroke-linejoin:round}.wall{stroke:#f6f2e9;stroke-width:5}.furn{fill:#b4ad97}.room{fill:#f4efe4}
    .lengths{grid-template-columns:repeat(3,1fr)}.length{min-height:88px;align-items:center;justify-content:center;text-align:center;border-radius:24px}.length strong{font-size:21px;font-weight:450}.length small{font-size:12px}.wishes{display:flex;flex-wrap:wrap;gap:9px}.wish{border:1px solid var(--line);border-radius:99px;background:#fbf9f3;padding:11px 15px;font-size:13px;transition:all .2s}.wish[aria-pressed=true]{background:var(--walnut);color:white;border-color:var(--walnut)}
    .name{display:block;width:100%;font:inherit;font-size:15px;background:#fbf9f3;border:1px solid var(--line);border-radius:18px;padding:15px 17px;outline:none}.name:focus{border-color:var(--walnut);box-shadow:0 0 0 3px #86442720}.summary{background:#eeeadf;border-radius:26px;padding:22px 24px;margin:8px 0 16px}.summary h3{margin:0 0 13px;font-size:18px;font-weight:520}.summary p{margin:0 0 10px;color:#51483d;font-size:14px;line-height:1.55}.summary p:last-child{margin:0}.summary strong{color:var(--ink);font-weight:600}.note{font-size:12px;color:var(--muted);line-height:1.5;margin:12px 0 0}
    .footer{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:27px}.actions{display:flex;gap:9px;align-items:center}.btn{border:1px solid var(--line);border-radius:99px;background:transparent;padding:12px 18px;font-size:13px;transition:background .2s,border .2s,transform .2s;white-space:nowrap}.btn:hover{background:#eae4d7}.btn:active{transform:scale(.97)}.primary{background:var(--ink);color:#fffdf8;border-color:var(--ink);padding-inline:22px}.primary:hover{background:#51473a}.textbtn{border:0;background:transparent;color:var(--muted);padding:10px 2px}.textbtn:hover{color:var(--ink);background:transparent}.complete{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
    @media(max-width:540px){dialog{width:100%;height:100dvh;margin:0}.veil{padding:0}.sheet{border-radius:24px 24px 0 0;height:100%;padding:27px 20px max(24px,env(safe-area-inset-bottom))}.close{right:17px;top:17px;width:39px;height:39px}.layouts{gap:7px}.choice{padding:9px;min-height:130px;border-radius:18px}.choice svg{height:57px}.choice strong{font-size:12px}.choice small{font-size:10px}.footer{margin-top:22px}.btn{padding:11px 15px}.actions{gap:7px}.summary{padding:18px;border-radius:22px}}
    @media(max-width:370px){.layouts{grid-template-columns:1fr}.choice{min-height:unset;display:grid;grid-template-columns:86px 1fr;align-items:center;column-gap:13px}.choice svg{grid-row:span 2;height:55px}.choice small{align-self:start}}
    .primary:disabled{opacity:.5;cursor:default}.primary:not(:disabled):hover{background:#a14d29;transform:translateY(-2px)}.summary{overflow-wrap:anywhere}
    @media(min-width:541px){dialog{height:fit-content;width:min(720px,94vw)}.sheet{height:auto;max-height:92dvh}}
    @media(max-width:540px){dialog{height:fit-content;margin:auto auto 0}.sheet{height:auto;max-height:94dvh;padding-bottom:max(32px,env(safe-area-inset-bottom))}.lengths{grid-template-columns:1fr}.length{min-height:0;display:flex;flex-direction:row;align-items:center;justify-content:space-between;padding:15px}.length small{align-self:center;font-size:12px}.length strong{font-size:16px}.actions,.complete{flex-wrap:wrap}.name{font-size:16px}}
    @media(max-width:370px){.intro{display:none}.title{font-size:23px;margin-bottom:22px}.layouts .choice{padding:5px}.choice svg{height:44px}.footer{margin-top:16px}.question{font-size:17px}.sheet{padding:22px 15px}.eyebrow{font-size:9px}}
    @media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}
  `;

  const markup = `
    <div class="veil" hidden><dialog aria-labelledby="brief-title" aria-describedby="brief-intro"><div class="sheet">
      <button class="close" type="button" aria-label="Закрыть бриф">×</button>
      <div class="eyebrow">Первый шаг к вашей кухне</div><h2 class="title" id="brief-title">Соберём ваш бриф</h2>
      <p class="intro" id="brief-intro">Сохраните ответы в файле или скопируйте их для дизайнера.</p>
      <div class="progress" aria-label="Ход заполнения"><div class="track"></div><i class="dot"></i></div>
      <section class="step" data-step="0"><h3 class="question">Какая планировка ближе?</h3><p class="hint">Можно выбрать наиболее похожую. Если сомневаетесь, это легко изменить позже.</p><div class="options layouts">
        <button class="choice" data-key="layout" data-value="Линейная" aria-pressed="false"><svg viewBox="0 0 120 68" aria-hidden="true"><rect class="plan" x="9" y="23" width="102" height="25" rx="8"/><path class="wall" d="M39 24v23M66 24v23M88 24v23"/><rect class="furn" x="15" y="29" width="18" height="12" rx="3"/><rect class="furn" x="72" y="29" width="10" height="12" rx="2"/></svg><strong>Линейная</strong><small>Вдоль одной стены</small></button>
        <button class="choice" data-key="layout" data-value="Угловая" aria-pressed="false"><svg viewBox="0 0 120 68" aria-hidden="true"><path class="plan" d="M12 14h33v31h63v12H12z"/><path class="wall" d="M42 17v25M48 42h20M82 42h20"/><rect class="furn" x="19" y="20" width="16" height="18" rx="3"/><rect class="furn" x="55" y="47" width="19" height="7" rx="2"/></svg><strong>Угловая</strong><small>Г-образная</small></button>
        <button class="choice" data-key="layout" data-value="С островом" aria-pressed="false"><svg viewBox="0 0 120 68" aria-hidden="true"><path class="plan" d="M12 12h96v16H12zM12 12v45h18V28"/><rect class="plan" x="43" y="39" width="43" height="17" rx="5"/><path class="wall" d="M58 40v15M74 40v15"/><rect class="furn" x="17" y="17" width="24" height="7" rx="2"/></svg><strong>С островом</strong><small>Отдельная рабочая зона</small></button>
      </div></section>
      <section class="step" data-step="1" hidden><h3 class="question">Какой длины будет кухня?</h3><p class="hint">Пока достаточно примерной оценки.</p><div class="options lengths">
        <button class="choice length" data-key="length" data-value="До 3 м" aria-pressed="false"><strong>До 3 м</strong><small>Компактная</small></button><button class="choice length" data-key="length" data-value="3–5 м" aria-pressed="false"><strong>3–5 м</strong><small>Средняя</small></button><button class="choice length" data-key="length" data-value="Более 5 м" aria-pressed="false"><strong>Более 5 м</strong><small>Просторная</small></button>
      </div></section>
      <section class="step" data-step="2" hidden><h3 class="question">Что особенно важно?</h3><p class="hint">Выберите один или несколько вариантов. Можно пропустить.</p><div class="wishes">
        <button class="wish" data-key="wish" data-value="Больше хранения" aria-pressed="false">Больше хранения</button><button class="wish" data-key="wish" data-value="Удобно готовить вдвоём" aria-pressed="false">Готовить вдвоём</button><button class="wish" data-key="wish" data-value="Лёгкий уход" aria-pressed="false">Лёгкий уход</button><button class="wish" data-key="wish" data-value="Натуральные материалы" aria-pressed="false">Натуральные материалы</button><button class="wish" data-key="wish" data-value="Место для общения" aria-pressed="false">Место для общения</button><button class="wish" data-key="wish" data-value="Спокойный минимализм" aria-pressed="false">Спокойный минимализм</button>
      </div></section>
      <section class="step" data-step="3" hidden><h3 class="question">Как назовём этот проект?</h3><p class="hint">Например, «Кухня в новой квартире». Название появится в резюме.</p><input class="name" aria-label="Название проекта" maxlength="90" placeholder="Название проекта"><p class="note">Никакие контакты не нужны — здесь можно только собрать и сохранить ваши пожелания.</p></section>
      <section class="step" data-step="4" hidden><h3 class="question">Ваш бриф готов</h3><p class="hint">Проверьте, всё ли звучит верно. Можно вернуться и изменить любой ответ.</p><div class="summary" aria-live="polite"></div><div class="complete"><button class="btn" data-action="copy">Скопировать</button><button class="btn" data-action="download">Скачать .txt</button><button class="btn" data-action="share" hidden>Поделиться</button></div><p class="note status" role="status" aria-live="polite">Скачайте файл до закрытия окна.</p></section>
      <div class="footer"><button class="textbtn" data-action="back" hidden>← Назад</button><div class="actions"><button class="btn" data-action="edit" hidden>Изменить ответы</button><button class="btn primary" data-action="next">Продолжить</button></div></div>
    </div></dialog></div>`;
  shadow.innerHTML = `<style>${css}</style>${markup}`;
  document.body.append(host);

  const veil = shadow.querySelector('.veil'), dialog = shadow.querySelector('dialog');
  const state = { layout:'', length:'', wishes:[], name:'', project:'' };
  let step = 0, returnFocus = null, openingFrame;
  const stages = [...shadow.querySelectorAll('.step')];
  const setStatus = s => { const el=shadow.querySelector('.status'); if(el) el.textContent=s; };
  const displayName = () => state.name.trim() || state.project.trim() || 'Без названия';
  function summaryText(){
    const lines = [`Бриф кухни: ${displayName()}`];
    if(state.project && state.project.trim() !== displayName()) lines.push(`Проект: ${state.project.trim()}`);
    lines.push(`Планировка: ${state.layout || 'пока не выбрана'}`,`Длина: ${state.length || 'пока не определена'}`,`Пожелания: ${state.wishes.length ? state.wishes.join(', ') : 'пока не указаны'}`);
    return lines.join('\n');
  }
  function renderSummary(){
    const s=shadow.querySelector('.summary');
    const rows=[['Проект',displayName()],['Планировка',state.layout || 'Пока не выбрана'],['Длина',state.length || 'Пока не определена'],['Важно',state.wishes.length?state.wishes.join(', '):'Пока не указано']];
    s.replaceChildren(); const h=document.createElement('h3'); h.textContent=displayName(); s.append(h);
    rows.slice(1).forEach(([label,value])=>{const p=document.createElement('p'), b=document.createElement('strong');b.textContent=label+': ';p.append(b,document.createTextNode(value));s.append(p);});
  }
  function show(n){
    step=Math.max(0,Math.min(n,4));
    stages.forEach((s,i)=>s.hidden=i!==step);
    const pct=step===4?100:step*25; shadow.querySelector('.track').style.width=pct+'%'; shadow.querySelector('.dot').style.left=pct+'%';
    shadow.querySelector('[data-action="back"]').hidden=step===0||step===4;
    shadow.querySelector('[data-action="edit"]').hidden=step!==4;
    const next=shadow.querySelector('[data-action="next"]'); next.hidden=step===4; next.textContent=step===3?'Посмотреть бриф':'Продолжить';
    shadow.querySelector(".sheet").scrollTop=0; next.disabled=(step===0&&!state.layout)||(step===1&&!state.length); if(step===4){setStatus('Скачайте файл до закрытия окна.');renderSummary();}
  }
  function open(project=''){
    returnFocus=document.activeElement; state.project=typeof project==='string'?project:'';state.name='';state.layout='';state.length='';state.wishes=[];
    shadow.querySelector('.name').value='';shadow.querySelectorAll('[data-key]').forEach(x=>x.setAttribute('aria-pressed','false'));
    shadow.querySelector('.eyebrow').textContent=state.project?`Бриф проекта · ${state.project}`:'Первый шаг к вашей кухне';
    show(0); veil.hidden=false; document.documentElement.style.overflow="hidden"; dialog.showModal();
    cancelAnimationFrame(openingFrame); openingFrame=requestAnimationFrame(()=>veil.classList.add('open'));
    shadow.querySelector('.choice').focus({preventScroll:true});
  }
  function close(){veil.classList.remove('open'); setTimeout(()=>{if(dialog.open)dialog.close();document.documentElement.style.overflow="";veil.hidden=true;if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});},180);}
  dialog.addEventListener("click",e=>{if(e.target===dialog)close()});window.openBrief=open;
  shadow.addEventListener('click',async e=>{
    const target=e.target.closest('button');if(!target)return;
    const key=target.dataset.key;
    if(key==='layout'||key==='length'){
      state[key]=target.dataset.value;shadow.querySelector('[data-action="next"]').disabled=false;shadow.querySelectorAll(`[data-key="${key}"]`).forEach(b=>b.setAttribute('aria-pressed',String(b===target)));
    }else if(key==='wish'){
      const v=target.dataset.value;state.wishes=state.wishes.includes(v)?state.wishes.filter(x=>x!==v):[...state.wishes,v];target.setAttribute('aria-pressed',String(state.wishes.includes(v)));
    }
    switch(target.dataset.action){
      case 'back':show(step-1);break;
      case 'next':if(step===0&&!state.layout){shadow.querySelector('[data-key="layout"]').focus();return}if(step===1&&!state.length){shadow.querySelector('[data-key="length"]').focus();return}if(step===3)state.name=shadow.querySelector('.name').value;show(step+1);break;
      case 'edit':show(0);break;
      case 'copy':try{await navigator.clipboard.writeText(summaryText());setStatus('Бриф скопирован.');}catch{setStatus('Не удалось скопировать автоматически. Вы можете скачать файл.')}break;
      case 'download':{const blob=new Blob([summaryText()],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='brief-kuhni.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);setStatus('Файл брифа скачан.');break}
      case 'share':if(navigator.share){try{await navigator.share({title:`Бриф кухни: ${displayName()}`,text:summaryText()});setStatus('Бриф передан в меню «Поделиться».')}catch(err){if(err.name!=='AbortError')setStatus('Не удалось поделиться. Можно скопировать или скачать бриф.')}}break;
    }
  });
  shadow.querySelector('.name').addEventListener('input',e=>state.name=e.target.value);
  shadow.querySelector('.close').addEventListener('click',close);
  dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
  dialog.addEventListener('close',()=>{veil.classList.remove('open');veil.hidden=true});
  veil.addEventListener('click',e=>{if(e.target===veil)close()});
  if(navigator.share) shadow.querySelector('[data-action="share"]').hidden=false;
})();
