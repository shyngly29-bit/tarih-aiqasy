(()=>{'use strict';
const $=s=>document.querySelector(s), app=$('#app'), panel=$('#panel'), cv=$('#cv'), cx=cv.getContext('2d');
const store={get(k,d){try{return JSON.parse(localStorage.getItem('ta_'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('ta_'+k,JSON.stringify(v))}catch{}}};
const T={
kz:{title:'Тарих айқасы',lang:'Русский',snd1:'Дыбыс: бар',snd0:'Дыбыс: жоқ',exit:'Мәзір',intro:'Ұмыту көлеңкелері тарихты жұтып барады. Дұрыс жауап бер — соққы жаса.',solo:'Бір ойыншы',duo:'Екі ойыншы',cls:'Сынып (QR)',introC:'Оқушылар QR-кодты сканерлеп, телефоннан жауап береді. Дұрыс жауабы көп команда соғады. Дәуірді таңда.',t1n:'Қызыл команда',t2n:'Көк команда',go:'Айқасты бастау',scan:'Телефонмен сканерле',need:'Әр командаға кемінде бір оқушы керек.',kick:'Атын бассаң, оқушы ойыннан шығарылады.',conn:'Байланыс орнатылуда…',show:'Жауапты көрсету',answered:'Жауап берді',hits:'соғады!',noneC:'Ешкім дұрыс таппады.',best:'Үздік оқушылар',other:'Басқа дәуір',tOff:'Уақыт шексіз',tOn:'25 секунд',hero:'Батыр',p1:'1-ойыншы',p2:'2-ойыншы',pick:'Тәсіл таңда',
 quick:'Жылдам соққы',quickD:'Жеңіл сұрақ. Зиян 16',heavy:'Ауыр соққы',heavyD:'Қиын сұрақ. Зиян 28',block:'Қорғаныс',blockD:'Жеңіл сұрақ. Зиян 8, +10 күш. Қате болса, соққының жартысы ғана тиеді',sp:'Көкбөрі соққысы',spD:'Қиын сұрақ. Зиян 42',blN:'Қатарынан екі рет қорғануға болмайды',spN:'Энергия жина',iL:'Қарсы соққы: жеңіл, 14',iH:'Қарсы соққы: ауыр, 26',
 right:'Дұрыс!',wrong:'Қате.',late:'Уақыт бітті.',ans:'Дұрыс жауап',next:'Әрі қарай',res:'Нәтиже',fight:'Айқас!',last:'Соңғы соққы!',win:'Жеңіс!',lose:'Жеңіліс',winT:'Көлеңке шегінді. Бұл дәуір есте қалды.',loseT:'Көлеңке күшті болды. Қателерді қарап, қайта шық.',duoT:'жеңді!',introD:'Екеуің бір сұраққа қатар жауап бересіңдер. Бірінші дұрыс жауап берген соғады. Қате бассаң, қарсыласың қаттырақ соғады.',keys:'Пернелер: 1-ойыншы 1–4, 2-ойыншы 7–0',first:'бірінші тапты!',none:'Екеуі де қателесті.',score:(a,b)=>`Дұрыс жауап: ${b} сұрақтан ${a}`,again:'Қайта айқас',nextE:'Келесі дәуір',miss:'Қателерді талдау',back:'Артқа',missN:'Қате жіберілген сұрақтар келесі айқаста бірінші шығады.'},
ru:{title:'Битва за историю',lang:'Қазақша',snd1:'Звук: вкл',snd0:'Звук: выкл',exit:'Меню',intro:'Тени забвения поглощают историю. Отвечай верно, чтобы нанести удар.',solo:'Один игрок',duo:'Два игрока',cls:'Класс (QR)',introC:'Ученики сканируют QR-код и отвечают с телефонов. Бьёт команда, где больше верных ответов. Выбери эпоху.',t1n:'Красная команда',t2n:'Синяя команда',go:'Начать бой',scan:'Сканируй телефоном',need:'В каждой команде нужен хотя бы один ученик.',kick:'Нажми на имя, чтобы убрать ученика из игры.',conn:'Подключаюсь…',show:'Показать ответ',answered:'Ответили',hits:'бьёт!',noneC:'Никто не ответил верно.',best:'Лучшие ученики',other:'Другая эпоха',tOff:'Без таймера',tOn:'25 секунд',hero:'Батыр',p1:'Игрок 1',p2:'Игрок 2',pick:'Выбери приём',
 quick:'Быстрый удар',quickD:'Лёгкий вопрос. Урон 16',heavy:'Тяжёлый удар',heavyD:'Сложный вопрос. Урон 28',block:'Защита',blockD:'Лёгкий вопрос. Урон 8, +10 здоровья. При ошибке получишь только половину удара',sp:'Удар Кокбори',spD:'Сложный вопрос. Урон 42',blN:'Нельзя защищаться два раза подряд',spN:'Накопи энергию',iL:'Ответный удар: лёгкий, 14',iH:'Ответный удар: тяжёлый, 26',
 right:'Верно!',wrong:'Ошибка.',late:'Время вышло.',ans:'Правильный ответ',next:'Дальше',res:'К итогам',fight:'Бой!',last:'Последний удар!',win:'Победа!',lose:'Поражение',winT:'Тень отступила. Эта эпоха спасена от забвения.',loseT:'Тень оказалась сильнее. Разбери ошибки и выходи снова.',duoT:'побеждает!',introD:'Оба отвечают на один вопрос одновременно. Кто первым ответит верно, тот бьёт. Ошибёшься — соперник ударит сильнее.',keys:'Клавиши: игрок 1 — 1–4, игрок 2 — 7–0',first:'бьёт!',none:'Оба ошиблись.',score:(a,b)=>`Верных ответов: ${a} из ${b}`,again:'Ещё бой',nextE:'Следующая эпоха',miss:'Разобрать ошибки',back:'Назад',missN:'Вопросы с ошибками выпадут первыми в следующем бою.'}};
let lang=store.get('lang','kz'), snd=store.get('snd',true), mode='solo', timer=store.get('timer',false);
const LV=[...ERAS,BOSS], HP=[100,110,120,130,140,170];
ERAS.forEach(e=>e.q.forEach((q,i)=>q.id=e.id+'.'+i)); BOSS.q=ERAS.flatMap(e=>e.q);
const MV={quick:{h:1,d:16},heavy:{h:2,d:28},block:{h:1,d:8},sp:{h:2,d:42}};
const t=k=>T[lang][k], esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- звук ---------- */
let ac;const au=()=>{if(!snd)return null;ac??=new (window.AudioContext||webkitAudioContext)();if(ac.state==='suspended')ac.resume();return ac};
const buf={};let vEnd=0,vNow=null;
function decode(k){if(buf[k]||!window.SND?.[k])return buf[k];const a=au();if(!a)return;const b=atob(SND[k]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return buf[k]=a.decodeAudioData(u.buffer).then(x=>buf[k]=x,()=>null)}
function warm(){if(!au())return;Object.keys(SND).forEach(k=>{if(!/_/.test(k)||k.endsWith('_'+lang))decode(k)})}
function play(k,g=1,at=0){const a=au();if(!a)return null;const go=b=>{if(!b||!snd)return null;const s=a.createBufferSource(),v=a.createGain();v.gain.value=g;s.buffer=b;s.connect(v).connect(a.destination);s.start(Math.max(at,a.currentTime));return s};const b=decode(k);if(b instanceof AudioBuffer)return go(b);b?.then(go);return null}
// диктор: реплики идут по очереди, cut=true обрывает прежнюю
function say(k,cut=false){const a=au();if(!a)return;const n=k+'_'+lang;Promise.resolve(decode(n)).then(b=>{if(!b)return;if(cut){try{vNow?.stop()}catch{}vEnd=0}const at=Math.max(a.currentTime,vEnd);vEnd=at+b.duration-.45;vNow=play(n,1,at)})}
function hush(){try{vNow?.stop()}catch{}vEnd=0}
function pluck(f,w=0){const a=au();if(!a)return;const sr=a.sampleRate,n=Math.round(sr/f),b=a.createBuffer(1,sr*.9,sr),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=Math.random()*2-1;for(let i=n;i<x.length;i++)x[i]=.4965*(x[i-n]+x[i-n+1]);const s=a.createBufferSource(),v=a.createGain();v.gain.value=.3;s.buffer=b;s.connect(v).connect(a.destination);s.start(a.currentTime+w)}
const tune=(...n)=>n.forEach((f,i)=>pluck(f,i*.12));

/* ---------- сцена ---------- */
const img={};function load(k,src){return new Promise(r=>{const i=new Image;i.onload=i.onerror=()=>r();i.src=src;img[k]=i})}
let W=1,H=1,D=1;
function size(){const r=cv.getBoundingClientRect();D=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*D;cv.height=H*D}
new ResizeObserver(size).observe(cv);
const mk=(c,home,dir)=>({c,home,dir,x:0,y:0,pose:0,sq:0,flash:0,trail:0,a:1});
let A=mk('hero',.27,1),B=mk('f6',.73,-1),bg='b6',shake=0,parts=[],stop=0,slow=1,time=0,tw=[],zoom=1;
const gnd=()=>H-Math.max(H*.07,58), fh=()=>Math.min(gnd()*.74,W*.5);
function tween(ms,fn){return new Promise(r=>tw.push({ms,t:0,fn,r}))}
const wait=ms=>tween(ms,()=>{});
const out=k=>1-(1-k)**3;
function drawF(f){const at=ATLAS[f.c],im=img[f.c];if(!at||!im?.naturalWidth)return;const s=fh()/at.h,fr=at.fr[f.pose],gy=gnd();
 const X=f.home*W+f.x,br=f.pose===0?Math.sin(time/420+f.dir)*.008:0;
 const p=(dx,al,fl)=>{cx.save();cx.globalAlpha=al;cx.translate(X+dx,gy+f.y);cx.scale(1,1+br-f.sq);if(fl)cx.filter='brightness(3)';cx.drawImage(im,fr.x,fr.y,fr.w,fr.h,-fr.ax*s,-fr.h*s,fr.w*s,fr.h*s);cx.restore()};
 cx.save();cx.globalAlpha=.42;cx.fillStyle='#000';cx.beginPath();cx.ellipse(X,gy,fh()*.27,fh()*.035,0,0,7);cx.fill();cx.restore();
 if(f.trail>0&&!calm)for(let i=3;i;i--)p(-f.dir*i*fh()*.09*f.trail,.16*f.trail);
 p(0,1,f.flash>0)}
function spark(x,y,n,col){for(let i=0;i<n;i++){const a=Math.random()*6.3,v=(.15+Math.random()*.75)*fh()/260;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c:col,w:1.5+Math.random()*3.5})}}
let last=0;
function frame(n){requestAnimationFrame(frame);step(n)}
// если кадры почти не идут (слабый компьютер, свёрнутое окно), бой двигает таймер
setInterval(()=>{const n=performance.now();if(n-last>250)step(n)},120);
function step(n){let dt=Math.max(0,Math.min(n-last,300));last=Math.max(last,n);
 if(stop>0){stop-=dt;dt=0}else dt*=slow;time+=dt;
 for(const k of [...tw]){if(!dt)break;k.t+=dt;const p=Math.min(k.t/k.ms,1);k.fn(p);if(p===1){tw.splice(tw.indexOf(k),1);k.r()}}
 for(const f of[A,B])if(f.flash>0)f.flash-=dt;
 shake*=.9;cx.setTransform(D,0,0,D,0,0);cx.fillStyle='#17181c';cx.fillRect(0,0,W,H);
 cx.save();if(!calm)cx.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);
 cx.translate(W/2,H*.7);cx.scale(zoom,zoom);cx.translate(-W/2,-H*.7);
 const b=img[bg];if(b?.naturalWidth){const s=Math.max(W/b.naturalWidth,H/b.naturalHeight)*1.04,w=b.naturalWidth*s,h=b.naturalHeight*s;cx.drawImage(b,(W-w)/2-(A.x+B.x)*.03,(H-h)*.88,w,h)}
 const back=A.pose===1||A.pose===2?B:A;drawF(back);drawF(back===A?B:A);
 parts=parts.filter(p=>p.l>0);for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=.0011*dt;p.l-=dt/520;cx.globalAlpha=Math.max(p.l,0);cx.strokeStyle=p.c;cx.lineWidth=p.w;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(p.x-p.vx*34,p.y-p.vy*34);cx.stroke()}
 cx.restore()}

/* ---------- удар ---------- */
async function strike(f,g,kind,dmg,opt={}){ // opt.guard: соперник в блоке
 const big=kind==='heavy'||kind==='sp',pose=big?2:1;
 const dist=Math.max(0,Math.abs((g.home-f.home)*W)-fh()*(big?.62:.56));
 if(kind==='sp'){shout(t('sp'));say('sp',true);play('whoosh2',.8);await tween(650,p=>{zoom=1+.1*out(p);f.sq=.05*Math.sin(p*3.14)});f.trail=1}
 f.sq=.05;await wait(110);f.sq=0;f.trail=Math.max(f.trail,.7);play('whoosh',.6);
 await tween(big?230:170,p=>{f.x=f.dir*dist*out(p);if(p>.55)f.pose=pose});
 const hx=g.home*W+g.x-f.dir*fh()*.08,hy=gnd()-fh()*.66;
 g.pose=opt.guard?3:4;g.flash=opt.guard?0:70;stop=big?120:75;shake=opt.guard?4:big?20:10;
 spark(hx,hy,opt.guard?10:big?36:20,opt.guard?'#fff':getComputedStyle(app).getPropertyValue('--acc')||'#fc6');
 play(opt.guard?'block':big?'heavy':'hit',1);
 g.hp=Math.max(0,g.hp-dmg);hud();const ko=g.hp<=0;if(ko){slow=calm?1:.35;stop=200}
 await tween(260,p=>{g.x=f.dir*fh()*(opt.guard?.07:big?.24:.14)*out(p)});
 slow=1;if(ko){g.pose=5;play('ko',1)}
 const gx=g.x;f.trail=0;f.pose=0;
 await tween(300,p=>{f.x=f.dir*dist*(1-out(p));if(!ko)g.x=gx*(1-out(p));zoom=1+(zoom-1)*(1-p)});
 f.x=0;zoom=1;if(!ko){g.x=0;g.pose=0}}

/* ---------- интерфейс ---------- */
let S=null,run=0,onKey=null;
const side=p=>S?.cls?t(p?'t2n':'t1n'):t(p?'p2':'p1');
function shout(s){const e=$('#shout');e.textContent=s;e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')}
function hud(){if(!S)return;[[A,'.l'],[B,'.r']].forEach(([f,s])=>{const e=$(s),k=f.hp/f.max;e.querySelectorAll('.bar i').forEach(i=>i.style.transform=`scaleX(${k})`);e.querySelector('.bar').classList.toggle('low',k<.3);e.querySelector('b').textContent=f.hp;e.querySelector('.nm').textContent=f===A?(S.duo?side(0):t('hero')):(S.duo?side(1):S.lv.foe[lang]);e.querySelector('.en').innerHTML=(f===A||S.duo)?(S.duo?[0,1,2]:[0,1,2,3]).map(i=>`<i class="${f.en>i?'on':''}"></i>`).join(''):''});$('#mid').textContent=S.n||''}
function chrome(){document.documentElement.lang=lang==='kz'?'kk':'ru';document.title=t('title');$('#title').textContent=t('title');$('#bLang').textContent=t('lang');$('#bSnd').textContent=t(snd?'snd1':'snd0');$('#bExit').textContent=t('exit');hud()}
let render=menu; // перерисовать текущую панель при смене языка
function set(html,acts={}){panel.innerHTML=html;panel.scrollTop=0;const go=k=>{if(acts[k]){onKey=null;acts[k]()}};panel.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>go(b.dataset.a));
 onKey=e=>{const bs=[...panel.querySelectorAll('.grid [data-a]')].filter(b=>!b.disabled);if(/^[1-9]$/.test(e.key)){const b=panel.querySelectorAll('.grid [data-a]')[e.key-1];if(b&&!b.disabled)b.click()}else if(e.key==='Enter'&&document.activeElement?.tagName!=='BUTTON'){panel.querySelector('.go')?.click()}}}
addEventListener('keydown',e=>{if(!e.repeat&&onKey)onKey(e)});

function menu(){run++;hush();S=null;render=menu;clearTimer();tw=[];stop=0;slow=1;zoom=1;app.style.setProperty('--acc',BOSS.accent);A=mk('hero',.27,1);B=mk('f6',.73,-1);bg='b6';
 $('#hud').hidden=$('#intent').hidden=$('#bExit').hidden=$('#qr').hidden=$('#bQr').hidden=true;if(room){room.ph='w';room.onAns=room.onJoin=null;push()}const duo=mode==='duo',cls=mode==='class';$('#title').hidden=false;chrome();const won=store.get('won',[]);
 set(`<div class="row"><p>${t(cls?'introC':duo?'introD':'intro')}${duo?`<span class="keys"> ${t('keys')}.</span>`:''}</p><div class="row"><span class="seg mode"><button data-a="solo" aria-pressed="${mode==='solo'}">${t('solo')}</button><button data-a="duo" aria-pressed="${duo}">${t('duo')}</button><button data-a="cls" aria-pressed="${cls}">${t('cls')}</button></span><span class="seg" ${cls?'hidden':''}><button data-a="t0" aria-pressed="${!timer}">${t('tOff')}</button><button data-a="t1" aria-pressed="${timer}">${t('tOn')}</button></span></div></div>
 <div class="grid eras">${LV.map((l,i)=>`<button class="card ${won.includes(l.id)?'won':''} ${i===5?'sp':''}" data-a="e${i}"><strong>${l[lang]}</strong><small>${l.years[lang]}</small></button>`).join('')}</div>`,
 {solo(){mode='solo';closeRoom();menu()},duo(){mode='duo';closeRoom();menu()},cls(){mode='class';menu()},t0(){timer=false;store.set('timer',false);menu()},t1(){timer=true;store.set('timer',true);menu()},...Object.fromEntries(LV.map((_,i)=>['e'+i,()=>mode==='class'?lobby(i):start(i)]))})}

async function start(i){const r=++run,lv=LV[i];clearTimer();tw=[];const cls=mode==='class',duo=mode!=='solo';$('#qr').hidden=true;$('#bQr').hidden=!cls;if(cls){room.ph='w';room.onJoin=null;room.pl.forEach(p=>{p.pts=0;p.a=0});push()}S={i,lv,duo,cls,n:0,used:new Set,log:[],who:null};bg='b'+lv.id;app.style.setProperty('--acc',lv.accent);
 A=mk('hero',.27,1);B=mk('f'+lv.id,.73,-1);A.hp=A.max=100;B.hp=B.max=duo?100:HP[i];if(cls)A.hp=A.max=B.hp=B.max=170;A.en=B.en=A.pts=B.pts=0;S.who=A;
 $('#title').hidden=true;$('#hud').hidden=$('#bExit').hidden=false;render=()=>{};set(`<h2>${lv[lang]}</h2><p>${lv.years[lang]}</p>`);chrome();
 hush();warm();play('gong',.7);say(cls||duo?'ready':'f'+lv.id);A.x=-W*.3;B.x=W*.3;await tween(550,p=>{A.x=-W*.3*(1-out(p));B.x=W*.3*(1-out(p))});await wait(650);if(r!==run)return;shout(t('fight'));say('fight');await wait(700);if(r===run)(cls?clsRound:duo?duel:choose)()}

function choose(){S.n++;S.heavy=Math.random()<.45;hype(A,B);draw();function draw(){render=draw;hud();const w=S.who,it=$('#intent');it.hidden=false;it.textContent=t(S.heavy?'iH':'iL');it.className=S.heavy?'heavy':'';const f=w.en>=4;
 set(`<h2>${t('pick')}</h2><div class="grid">${['quick','heavy','block'].map(k=>`<button class="card" data-a="${k}" ${k==='block'&&w.bl?'disabled':''}><strong>${t(k)}</strong><small>${t(k==='block'&&w.bl?'blN':k+'D')}</small></button>`).join('')}<button class="card sp" data-a="sp" ${f?'':'disabled'}><strong>${t('sp')}</strong><small>${f?t('spD'):`${t('spN')}: ${w.en}/4`}</small></button></div>`,
 Object.fromEntries(Object.keys(MV).map(k=>[k,()=>ask(k)])))}}

function hype(...fs){const low=fs.some(f=>f.hp<=28);if(low&&!S.last){S.last=true;shout(t('last'));say('last')}}
function pickQ(h){const miss=store.get('miss',[]);let p=S.lv.q.filter(q=>q.h===h&&!S.used.has(q.id));if(!p.length){const l=S.log.at(-1)?.q;S.lv.q.forEach(q=>q.h===h&&q!==l&&S.used.delete(q.id));p=S.lv.q.filter(q=>q.h===h&&!S.used.has(q.id))}
 const m=p.filter(q=>miss.includes(q.id));p=m.length?m:p;const q=p[Math.random()*p.length|0];S.used.add(q.id);return q}
function mix(){const o=[0,1,2,3];for(let i=3;i;i--){const j=Math.random()*(i+1)|0;[o[i],o[j]]=[o[j],o[i]]}return o}
let tid;function clearTimer(){clearInterval(tid)}
function ask(k){const q=pickQ(MV[k].h),ord=mix();
 if(k==='block')S.who.pose=3;let done=false;const end=v=>{if(done)return;done=true;clearTimer();resolve(k,q,v)};
 (function draw(){render=draw;const[x,o]=q[lang];set(`${timer?'<div class="tm"><i></i></div>':''}<h2>${esc(x)}</h2><div class="grid ans">${ord.map((v,i)=>`<button class="card" data-a="${i}"><kbd>${i+1}</kbd><span>${esc(o[v])}</span></button>`).join('')}</div>`,Object.fromEntries(ord.map((v,i)=>[i,()=>end(v)])))})();
 countdown(()=>end(-1))}
function countdown(end,ms=timer?25000:0){if(!ms)return;const T0=performance.now();tid=setInterval(()=>{const k=1-(performance.now()-T0)/ms,b=panel.querySelector('.tm i');if(b)b.style.transform=`scaleX(${Math.max(k,0)})`;if(k<=0)end()},100)}

async function resolve(k,q,v){const r=run,me=S.who,op=me===A?B:A,ok=v===0;S.log.push({q,v,ok,me});S.streak=ok?(S.streak||0)+1:0;if(S.streak===3)say('great');$('#intent').hidden=true;
 let miss=store.get('miss',[]).filter(x=>x!==q.id);if(!ok)miss.push(q.id);store.set('miss',miss);
 let ready=false;const over=()=>A.hp<=0||B.hp<=0;
 const draw=()=>{const[,o,ex]=q[lang];set(`<h2 class="${ok?'ok':'bad'}">${ok?t('right'):v<0?t('late'):t('wrong')}</h2>${ok?'':`<p>${t('ans')}: <b>${esc(o[0])}</b></p>`}<p>${esc(ex)}</p>${ready?`<div><button class="go" data-a="n">${t(over()?'res':'next')}</button></div>`:''}`,{n(){if(over())finish();else choose()}})};
 render=draw;draw();
 if(k==='sp')me.en=0;me.bl=k==='block';
 if(ok){tune(392,523);if(k!=='sp')me.en=Math.min(4,me.en+(k==='heavy'?2:1));
  if(k==='block'){await strike(op,me,S.heavy?'heavy':'quick',0,{guard:true});if(r!==run)return;me.hp=Math.min(me.max,me.hp+10)}
  await strike(me,op,k,MV[k].d)}
 else{pluck(110);const d=S.heavy?26:14;await strike(op,me,S.heavy?'heavy':'quick',k==='block'?d/2:d,{guard:k==='block'})}
 if(r!==run)return;hud();ready=true;draw()}

/* ---------- дуэль: один вопрос, два пульта ---------- */
function duel(){S.n++;hud();hype(A,B);const r=run,q=pickQ(Math.random()<.5?1:2),ord=mix(),pick=[null,null];let done=false,win=-1,ready=false;
 const over=()=>A.hp<=0||B.hp<=0;
 const pad=p=>`<div class="pad p${p}"><b>${t(p?'p2':'p1')}</b>${ord.map((v,i)=>{const c=pick[p]===i?(v===0?'good':'wrong'):'';return`<button data-a="${p}${i}" class="${c}" aria-label="${t(p?'p2':'p1')}: ${'ABCD'[i]}" ${pick[p]!==null||done?'disabled':''}>${'ABCD'[i]}</button>`}).join('')}</div>`;
 function draw(){render=draw;const[x,o,ex]=q[lang];
  const mid=done?`<p class="${win<0?'bad':'ok'}"><b>${win<0?t('none'):`${t(win?'p2':'p1')} ${t('first')}`}</b> ${t('ans')}: <b>${esc(o[0])}</b></p><p>${esc(ex)}</p>${ready?`<div><button class="go" data-a="n">${t(over()?'res':'next')}</button></div>`:''}`
   :`<ol class="opts">${ord.map((v,i)=>`<li><b>${'ABCD'[i]}</b>${esc(o[v])}</li>`).join('')}</ol>`;
  const acts={n(){over()?finish():duel()}};for(const p of[0,1])for(let i=0;i<4;i++)acts[''+p+i]=()=>tap(p,i);
  set(`${timer&&!done?'<div class="tm"><i></i></div>':''}<h2>${esc(x)}</h2><div class="duel ${done?'done':''}">${done?'':pad(0)}<div class="mid">${mid}</div>${done?'':pad(1)}</div>`,acts);
  panel.querySelectorAll('.pad button').forEach(b=>{const f=()=>tap(+b.dataset.a[0],+b.dataset.a[1]);b.onpointerdown=e=>{e.preventDefault();f()};b.onclick=f});
  onKey=e=>{const m=/^Digit(\d)$/.exec(e.code),d=m?+m[1]:-1;if(!done&&d>=1&&d<=4)tap(0,d-1);else if(!done&&(d>=7||d===0))tap(1,d?d-7:3);else if(e.key==='Enter'&&document.activeElement?.tagName!=='BUTTON')panel.querySelector('.go')?.click()}}
 function tap(p,i){if(done||r!==run||pick[p]!==null)return;pick[p]=i;if(ord[i]===0)end(p);else{pluck(110);if(pick[1-p]!==null)end(-1);else draw()}}
 async function end(p){if(done)return;done=true;win=p;clearTimer();S.log.push({q,ok:p>=0});draw();
  if(p>=0){const f=p?B:A,g=p?A:B,erred=pick[1-p]!==null,sp=f.en>=3;f.pts++;tune(392,523);f.en=sp?0:f.en+1;
   await strike(f,g,sp?'sp':erred||q.h===2?'heavy':'quick',sp?36:(q.h===2?22:16)+(erred?8:0))}
  else await wait(500);
  if(r!==run)return;hud();ready=true;draw()}
 draw();countdown(()=>end(-1))}

/* ---------- класс: доска + телефоны ---------- */
const PUB='https://shyngly29-bit.github.io/tarih-aiqasy/', LOCAL=location.protocol==='file:'||/^(localhost|127\.)/.test(location.hostname);
let room=null;
function push(){if(!room)return;const R=room;R.s++;const live=S&&A.max;
 Net.send('tarih-'+R.code,'state',{h:R.h,s:R.s,ph:R.ph,lang,n:R.n,q:R.q,o:R.o,left:R.end?Math.max(0,R.end-Date.now()):0,hp:live?[A.hp/A.max,B.hp/B.max]:[1,1],w:R.w,
  pl:[...R.pl].map(([id,p])=>[id,p.name,p.team,p.pts,p.a,p.ok?1:0]),ban:[...R.ban]}).catch(()=>{})}
function openRoom(){if(room)return;const ab='ABCDEFGHJKMNPQRSTUVWXYZ23456789',rnd=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),x=>ab[x%ab.length]).join('');
 let code;try{code=sessionStorage.ta_room||(sessionStorage.ta_room=rnd(5))}catch{code=rnd(5)}
 const R=room={code,h:rnd(6),s:0,ph:'w',n:0,q:null,o:null,end:0,w:-1,pl:new Map,ban:new Set,on:false,onAns:null,onJoin:null};
 R.stop=Net.listen('tarih-'+code+'-h',(ev,d)=>{const id=String(d.id||'').slice(0,12);if(!id||R.ban.has(id))return;
  if(ev==='join'){const name=String(d.name||'').replace(/\s+/g,' ').trim().slice(0,14);if(!name)return;const p=R.pl.get(id);
   if(p)p.name=name;else{if(R.pl.size>=60)return;const c=[0,0];R.pl.forEach(x=>c[x.team]++);R.pl.set(id,{name,team:c[1]<c[0]?1:0,pts:0,a:0,ok:false})}
   R.onJoin?.();clearTimeout(R.tj);R.tj=setTimeout(push,250)}
  else if(ev==='ans'){const p=R.pl.get(id);if(p&&R.ph==='q'&&d.n===R.n&&p.a!==R.n&&[0,1,2,3].includes(d.i)){p.a=R.n;p.ok=R.o[d.i]===0;p.at=Date.now();R.onAns?.()}}
 },on=>{R.on=on;R.onJoin?.();if(on)push()});
 R.iv=setInterval(push,3000)}
function closeRoom(){if(!room)return;const R=room;R.ph='bye';push();clearInterval(R.iv);clearTimeout(R.tj);R.stop();room=null;try{delete sessionStorage.ta_room}catch{}}
function qr(big){const base=LOCAL?PUB:new URL('.',location.href).href,url=base+'play.html?r='+room.code,g=qrcode(0,'M');g.addData(url);g.make();const e=$('#qr');e.className=big?'big':'';e.innerHTML=`${g.createSvgTag({cellSize:4,margin:8,scalable:true})}<div><span>${t('scan')}</span><b>${room.code}</b></div>`;const z=Math.min(H*.92,560)-70;e.firstChild.style.cssText=`width:${z}px;height:${z}px`;e.hidden=false}
function lobby(i){openRoom();const lv=LV[i];S=null;bg='b'+lv.id;A=mk('hero',.27,1);B=mk('f'+lv.id,.73,-1);app.style.setProperty('--acc',lv.accent);$('#title').hidden=true;$('#bExit').hidden=false;
 (function draw(){render=draw;room.onJoin=draw;qr(true);const L=[[],[]];room.pl.forEach((p,id)=>L[p.team].push(`<button class="chip" data-k="${esc(id)}">${esc(p.name)}</button>`));const ok=L[0].length&&L[1].length;
  set(`<div class="row"><h2>${lv[lang]}</h2><button class="go" data-a="st" ${ok?'':'disabled'}>${t('go')}</button></div><p>${!room.on?t('conn'):ok?t('kick'):t('need')}</p><div class="teams">${L.map((l,p)=>`<div class="t${p}"><b>${t(p?'t2n':'t1n')}: ${l.length}</b><div>${l.join('')}</div></div>`).join('')}</div>`,{st(){start(i)}});
  panel.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{room.pl.delete(b.dataset.k);room.ban.add(b.dataset.k);push();draw()})})()}
function clsRound(){S.n++;hud();hype(A,B);const r=run,R=room,q=pickQ(Math.random()<.5?1:2),ord=mix(),LIM=35000;let done=false,win=-1,ready=false,pc=[0,0];
 R.n++;R.ph='q';R.q=q.id;R.o=ord;R.end=Date.now()+LIM;push();
 const over=()=>A.hp<=0||B.hp<=0,st=p=>{const l=[...R.pl.values()].filter(x=>x.team===p),a=l.filter(x=>x.a===R.n);return{n:l.length,a:a.length,ok:a.filter(x=>x.ok)}};
 const cnt=()=>[0,1].map(p=>{const s=st(p);return`<span class="t${p}">${t(p?'t2n':'t1n')}: ${s.a}/${s.n}</span>`}).join('');
 function draw(){render=draw;const[x,o,ex]=q[lang];
  set(done?`<h2>${esc(x)}</h2><p class="${win<0?'bad':'ok'}"><b>${win<0?t('noneC'):`${side(win)} ${t('hits')}`}</b> ${t('t1n')} ${pc[0]}%, ${t('t2n')} ${pc[1]}%</p><p>${t('ans')}: <b>${esc(o[0])}</b>. ${esc(ex)}</p>${ready?`<div><button class="go" data-a="n">${t(over()?'res':'next')}</button></div>`:''}`
   :`<div class="tm"><i></i></div><h2>${esc(x)}</h2><ol class="opts">${ord.map((v,i)=>`<li><b>${'ABCD'[i]}</b>${esc(o[v])}</li>`).join('')}</ol><div class="row"><div id="cnt">${t('answered')}: ${cnt()}</div><button class="alt" data-a="sh">${t('show')}</button></div>`,
   {sh(){end()},n(){if(over()){R.ph='e';R.w=A.hp>0?0:1;push();finish()}else clsRound()}})}
 async function end(){if(done||r!==run)return;done=true;clearTimer();R.onAns=null;$('#qr').hidden=true;
  const s=[st(0),st(1)],k=s.map(x=>x.n?x.ok.length/x.n:0);pc=k.map(x=>Math.round(x*100));const avg=x=>x.ok.reduce((m,p)=>m+p.at,0)/x.ok.length;
  if(k[0]||k[1])win=k[0]!==k[1]?+(k[1]>k[0]):+(avg(s[1])<avg(s[0]));
  R.pl.forEach(p=>{if(p.a!==R.n)p.ok=false;if(p.ok)p.pts++});R.ph='r';R.w=win;R.end=0;S.log.push({q,ok:win>=0});draw();push();
  if(win>=0){const f=win?B:A,g=win?A:B,sp=f.en>=3;f.pts++;f.en=sp?0:f.en+1;tune(392,523);await strike(f,g,sp?'sp':k[win]>=.7?'heavy':'quick',sp?36:14+Math.round(14*k[win]))}else await wait(500);
  if(r!==run)return;hud();ready=true;draw()}
 R.onAns=()=>{if(r!==run||done)return;const e=$('#cnt');if(e)e.innerHTML=`${t('answered')}: ${cnt()}`;if([...R.pl.values()].every(p=>p.a===R.n))end()};
 draw();countdown(end,LIM)}
$('#bQr').onclick=()=>{if($('#qr').hidden)qr(true);else $('#qr').hidden=true};

function finish(){const top=S.cls?[...room.pl.values()].sort((a,b)=>b.pts-a.pts).slice(0,5):[];const win=A.hp>0,me=S.duo?null:S.log,good=S.log.filter(l=>l.ok).length,bad=S.log.filter(l=>!l.ok);$('#intent').hidden=true;
 if(!S.duo&&win){const w=store.get('won',[]);if(!w.includes(S.lv.id))store.set('won',[...w,S.lv.id])}
 shout(S.duo||win?t('win'):t('lose'));hush();if(!S.duo&&!win)say('lose');else{const f=win?A:B;if(S.duo)say((S.cls?'t':'p')+(win?1:2));else say('win');if(f.hp>=f.max)say('flaw')}play('gong',.6);const i=S.i;
 (function main(){render=main;set(`<h2>${S.duo?`${side(win?0:1)} ${t('duoT')}`:t(win?'winT':'loseT')}</h2><p>${S.cls?`${t('best')}: ${top.map((p,i)=>`${i+1}. <b>${esc(p.name)}</b> (${p.pts})`).join(', ')}`:S.duo?`${t('p1')}: ${A.pts} · ${t('p2')}: ${B.pts}`:t('score')(good,S.log.length)}</p><div class="row" style="justify-content:flex-start">${win&&!S.duo&&i<5?`<button class="go" data-a="nx">${t('nextE')}</button><button class="alt" data-a="ag">${t('again')}</button>`:`<button class="go" data-a="ag">${t('again')}</button>`}${S.cls?`<button class="alt" data-a="ot">${t('other')}</button>`:''}${bad.length?`<button class="alt" data-a="ms">${t('miss')} (${bad.length})</button>`:''}</div>`,
 {ot:menu,ag(){start(i)},nx(){start(i+1)},ms:function list(){render=list;set(`<div class="row"><p>${t('missN')}</p><button class="go" data-a="b">${t('back')}</button></div><ul class="miss">${bad.map(l=>{const[x,o,ex]=l.q[lang];return`<li><b>${esc(x)}</b><span>${esc(o[0])}</span><p>${esc(ex)}</p></li>`}).join('')}</ul>`,{b:main})}})})()}

$('#bLang').onclick=()=>{lang=lang==='kz'?'ru':'kz';store.set('lang',lang);if(ac)warm();chrome();render()};
$('#bSnd').onclick=()=>{snd=!snd;store.set('snd',snd);chrome();if(snd){warm();play('gong',.6)}else hush()};
$('#bExit').onclick=menu;
Object.keys(ATLAS).forEach(k=>load(k,`img/${k}.webp`));for(let i=1;i<7;i++)load('b'+i,`img/b${i}.webp`);
size();requestAnimationFrame(frame);menu();
})();
