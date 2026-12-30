// Экран ученика: телефон = пульт. Главный — экран доски, телефон только показывает его состояние.
(()=>{'use strict';
const T={kz:{l:'Русский',code:'Тақтадағы код',name:'Атың кім?',join:'Кіру',joining:'Қосылуда…',t:['Қызыл команда','Көк команда'],wait:'Тақтаға қара. Айқас қазір басталады.',got:'Жауап қабылданды',watch:'Тақтаға қара',sending:'Жіберілуде…',ok:'Дұрыс!',bad:'Қате',none:'Жауап бермедің',ans:'Дұрыс жауап',pts:'Ұпай',win:'Жеңіс!',lose:'Жеңіліс',place:'Орның',bye:'Ойын жабылды',ban:'Мұғалім сені ойыннан шығарды',off:'Байланыс жоқ, күте тұр…'},
ru:{l:'Қазақша',code:'Код с доски',name:'Как тебя зовут?',join:'Войти',joining:'Подключаюсь…',t:['Красная команда','Синяя команда'],wait:'Смотри на доску. Бой сейчас начнётся.',got:'Ответ принят',watch:'Смотри на доску',sending:'Отправляю…',ok:'Верно!',bad:'Ошибка',none:'Ответа не было',ans:'Правильный ответ',pts:'Очки',win:'Победа!',lose:'Поражение',place:'Твоё место',bye:'Игра закрыта',ban:'Учитель убрал тебя из игры',off:'Нет связи, подожди…'}};
const $=document.querySelector('#ph'),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mem={get(k){try{return sessionStorage['tp_'+k]||''}catch{return''}},set(k,v){try{sessionStorage['tp_'+k]=v}catch{}}};
const Q=Object.fromEntries(ERAS.flatMap(e=>e.q.map((q,i)=>[e.id+'.'+i,q])));
let code=(new URLSearchParams(location.search).get('r')||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,5),id=mem.get('id'),name=mem.get('name'),lang='kz',own=false,st=null,seen=0,pick=null,off=false,last='',listening=false;
if(!id){id=Array.from(crypto.getRandomValues(new Uint8Array(5)),x=>x.toString(16).padStart(2,'0')).join('');mem.set('id',id)}
const send=(e,d)=>Net.send(`tarih-${code}-h`,e,{id,...d}).catch(()=>{});
const me=()=>st?.pl.find(p=>p[0]===id);
const join=()=>send('join',{name});
function listen(){if(listening)return;listening=true;Net.listen('tarih-'+code,(ev,d)=>{if(ev!=='state'||!Array.isArray(d.pl))return;if(st&&st.h===d.h&&d.s<=st.s)return;
 if(!st||d.n!==st.n||d.h!==st.h)pick=null;st=d;seen=Date.now();off=false;if(!own)lang=d.lang==='ru'?'ru':'kz';draw()},on=>{if(on)join()})}
setInterval(()=>{if(!name||!listening)return;const m=me();if(!m&&st?.ph!=='bye'&&!st?.ban?.includes(id))join();
 if(m&&pick&&st.ph==='q'&&m[4]!==st.n)send('ans',{n:st.n,i:pick.i});
 const o=!!st&&st.ph!=='bye'&&Date.now()-seen>11000;if(o!==off){off=o;draw()}},2000);
function draw(){const t=T[lang],m=me(),key=JSON.stringify([lang,code,name,off,st&&[st.ph,st.n,st.w,st.hp,st.ban?.includes(id)],m,pick]);if(key===last)return;last=key;
 document.documentElement.lang=lang==='kz'?'kk':'ru';$.className=m?'t'+m[2]:'';
 const head=`<header><div><span>${m?`${esc(m[1])} · ${t.t[m[2]]}`:'Тарих айқасы'}</span><button id="lg">${t.l}</button></div>${m?`<div class="hps"><span><i style="width:${st.hp[0]*100}%"></i></span><span><i style="width:${st.hp[1]*100}%"></i></span></div><div><span>${t.pts}: ${m[3]}</span></div>`:''}</header>${off?`<div id="net" role="status">${t.off}</div>`:''}`;
 const big=(h,p='')=>`<section class="mid2"><h1>${h}</h1>${p?`<p>${p}</p>`:''}</section>`;let b;
 if(!code||!name)b=`<section><form>${code?'':`<label>${t.code}<input name="c" maxlength="5" autocapitalize="characters" autocomplete="off" required></label>`}<label>${t.name}<input name="n" maxlength="14" autocomplete="off" required value="${esc(name)}"></label><button class="go">${t.join}</button></form></section>`;
 else if(st?.ban?.includes(id))b=big(t.ban);else if(st?.ph==='bye')b=big(t.bye);else if(!m)b=big(t.joining);
 else if(st.ph==='q'&&Q[st.q]){const[x,o]=Q[st.q][lang],done=m[4]===st.n;b=`<section><h2>${esc(x)}</h2>${st.o.map((v,i)=>`<button class="card ${pick?.i===i?'me':''}" data-i="${i}" ${pick||done?'disabled':''}><kbd>${'ABCD'[i]}</kbd><span>${esc(o[v])}</span></button>`).join('')}${pick||done?`<p role="status"><b>${done?`${t.got}. ${t.watch}`:t.sending}</b></p>`:''}</section>`}
 else if(st.ph==='r'&&Q[st.q]){const[,o,ex]=Q[st.q][lang];b=`<section><h1 class="${m[5]?'ok':'bad'}">${m[5]?t.ok:m[4]===st.n?t.bad:t.none}</h1><p>${t.ans}: <b>${esc(o[0])}</b></p><p>${esc(ex)}</p></section>`}
 else if(st.ph==='e')b=big(st.w===m[2]?t.win:t.lose,`${t.pts}: ${m[3]}. ${t.place}: ${1+st.pl.filter(p=>p[3]>m[3]).length}`);
 else b=big(t.t[m[2]],t.wait);
 $.innerHTML=head+b;
 $.querySelector('#lg').onclick=()=>{own=true;lang=lang==='kz'?'ru':'kz';draw()};
 const f=$.querySelector('form');if(f)f.onsubmit=e=>{e.preventDefault();const n=f.n.value.replace(/\s+/g,' ').trim();if(!n)return;if(f.c)code=f.c.value.toUpperCase().replace(/[^A-Z0-9]/g,'');if(code.length!==5){code='';return}name=n;mem.set('name',n);listen();draw()};
 $.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>{if(pick)return;pick={i:+x.dataset.i};send('ans',{n:st.n,i:pick.i});draw()})}
if(code&&name)listen();draw();
})();
