const STEPS=[
 ['Карта сайта','Определяем аудиторию и проектируем дерево разделов.','/sitemap'],
 ['Каркас','Серые блоки: расставляем структуру без цвета и текста.','/wireframe'],
 ['Контент','Редактируем тексты лукбука и релиза, превью обновляется сразу.','/content'],
 ['Дизайн','Подключаем палитру и карточки изделий; выбираем акцент.','/ui'],
 ['Интерактив','Фильтры, таблица размеров и корзина работают в превью.','/interactions'],
 ['Релиз','Сводка проекта и экспорт JSON или HTML.','/release']];
const ACC=[['Бордо','#8F2D36'],['Кармин','#C64D4D'],['Нуар','#141414']];
const P=[
 {id:'bik',n:'Асимметричная кожаная косуха',en:'Asymmetric Zip Biker Jacket',p:96000,c:'Куртки'},
 {id:'duo',n:'Жакет с диагональной молнией',en:'Diagonal Zip Jacket',p:42000,c:'Куртки'},
 {id:'hdl',n:'Кожаная куртка с капюшоном',en:'Hooded Leather Jacket',p:84000,c:'Куртки'},
 {id:'hod',n:'Бордовая толстовка на молнии',en:'Oxblood Zip Hoodie',p:21500,c:'Верх'},
 {id:'olv',n:'Оливковая куртка с высоким воротом',en:'Funnel Collar Field Jacket',p:38000,c:'Куртки'},
 {id:'pol',n:'Поло цвета бордо с отделкой',en:'Oxblood Trim Polo',p:12900,c:'Верх'}];
const S={step:0,mobile:false,ac:'#8F2D36',flt:'Все',size:'M',cart:[],promo:false,
 C:{title:'Структура. Тишина. Силуэт.',sub:'Осенняя коллекция: асимметричный трикотаж, укороченные жакеты и длинные пальто в одном глубоком оттенке.',drop:'Закрытый релиз 21 декабря',cta:'Смотреть лукбук'}};
const $=s=>document.querySelector(s);
const rub=n=>n.toLocaleString('ru-RU')+' ₽';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function svg(id,fill){
 const f=`fill="${fill}"`,k='stroke="#F5F3EF" stroke-width="1.2" fill="none" opacity=".8"';
 const m={
  top:`<path ${f} d="M42 14 60 22 78 14 104 36 98 118 86 118 84 150 36 150 34 118 22 118 16 36Z"/><path ${k} d="M42 14 94 70M78 14 36 62"/>`,
  jkt:`<path ${f} d="M36 10h48l30 18-6 86-12-4-10 24H34L24 110l-12 4-6-86Z" transform="translate(0 6) scale(1 .85)"/><path ${k} d="M60 12v118"/>`,
  coat:`<path ${f} d="M44 8 60 14 76 8 102 24 106 150H14L18 24Z"/><path ${k} d="M60 14v136M52 40h2M52 62h2M52 84h2M52 106h2M52 128h2"/>`,
  pnt:`<path fill="#141414" d="M34 16h52l12 138H66L60 70 54 154H22Z"/><path ${f} d="M34 16h52v14H34Z"/>`};
 return `<svg viewBox="0 0 120 160" aria-hidden="true">${m[id]}</svg>`;}
S.I={hero:'img/biker.jpg',bik:'img/biker.jpg',duo:'img/zip-duo.jpg',hdl:'img/hooded-leather.jpg',hod:'img/hoodie.jpg',olv:'img/olive.jpg',pol:'img/polo.jpg'};
function img(k,l){return `<div class="ph"><img src="${esc(S.I[k])}" alt="${esc(l)}" loading="lazy" referrerpolicy="no-referrer" data-k="${k}" data-l="${esc(l)}" onerror="fb(this)"></div>`}
function fb(el){const k=el.dataset.k,l=esc(el.dataset.l);el.parentNode.innerHTML=`<div class="fb"><b>${l}</b><span>Изображение недоступно</span><div class="rp"><input type="text" aria-label="URL изображения" placeholder="https://…"><button class="btn" data-rep="${k}">Заменить URL</button></div></div>`}
function url(){const r=['/index','/wireframe','/content','/ui','/interactions','/release'][S.step];$('#url').textContent='https://atelier.example'+r+' — ATELIER'}
/* steps */
function s1(){return `<div class="pg"><span class="tag">Артефакт этапа 1 · Sitemap</span>
<h1 style="margin-top:14px">Структура сайта ATELIER</h1><p class="lead">Бренд авангардной одежды: лукбук, сезонные дропы и закрытая запись на релиз.</p>
<div class="sec">1. Аудитории и сценарии</div>
<div class="g g3"><div class="card"><span class="route">Аудитория 1</span><h3>Покупатели капсул</h3><p>Собирают базовый гардероб из пальто, жакетов и трикотажа, сверяются с таблицей размеров.</p></div>
<div class="card"><span class="route">Аудитория 2</span><h3>Охотники за дропами</h3><p>Ждут релиз, подают заявку на закрытый доступ и оформляют заказ за минуты.</p></div>
<div class="card"><span class="route">Аудитория 3</span><h3>Стилисты и шоурумы</h3><p>Подбирают образы для съёмок, бронируют примерку и запрашивают оптовые условия.</p></div></div>
<div class="sec">2. Иерархия разделов</div>
<div class="root"><span class="route">/index.html</span><b style="display:block;font:500 22px var(--serif)">Главная: лукбук и релизы</b><small>Лукбук, сезонные дропы, закрытая запись</small></div>
<div class="stem"></div><div class="rail"></div>
<div class="g g4" style="margin-top:0;padding-top:16px">
${[['01','/catalog','Каталог и коллекции',['Новый дроп','Женская и мужская линии','Базовые вещи','Карточка товара и размеры']],
['02','/checkout','Корзина и заказ',['Боковая мини-корзина','Промокод','Примерка или самовывоз','Онлайн-оплата']],
['03','/account','Кабинет клиента',['Отслеживание заказов','Избранные образы','Мерки и адреса','Программа лояльности']],
['04','/brand','Бренд и сервис',['Философия и ткани','Возврат и обмен','Шоурум на карте','Уход за вещами']]]
.map(n=>`<div class="card"><span class="route">${n[1]}</span><h3 style="margin-top:4px">${n[0]}. ${n[2]}</h3><ul>${n[3].map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('')}
</div></div>`}
function s2(){return `<div class="pg"><span class="tag">Артефакт этапа 2 · Wireframe</span>
<h2 style="margin-top:14px">Каркас главной страницы</h2><p class="lead">Только структура: пропорции, порядок блоков и зоны действий.</p>
<div class="wf" style="margin-top:22px">
<div class="g" style="grid-template-columns:120px 1fr 160px"><div class="bx">логотип</div><div class="bx">/catalog · /brand · /account</div><div class="bx">корзина</div></div>
<div class="g" style="grid-template-columns:${S.mobile?'1fr':'1.2fr 1fr'}"><div class="bx h">заголовок лукбука + кнопка</div><div class="bx h">кадр дропа</div></div>
<div class="g ${S.mobile?'':'g4'}">${P.map(p=>`<div class="bx t">${p.id}<br>фото + цена</div>`).join('')}</div>
<div class="bx">закрытая запись на релиз: e-mail + кнопка</div>
<div class="g ${S.mobile?'':'g4'}"><div class="bx">/catalog</div><div class="bx">/checkout</div><div class="bx">/account</div><div class="bx">/brand</div></div></div></div>`}
function pvHero(){const c=S.C;return `<span class="tag">${esc(c.drop)}</span><h1 style="margin-top:14px">${esc(c.title)}</h1><p class="lead">${esc(c.sub)}</p><button class="btn p" style="margin-top:22px;background:var(--ac);border-color:var(--ac);color:#fff">${esc(c.cta)}</button>`}
function s3(){const c=S.C;return `<div class="pg"><span class="tag">Артефакт этапа 3 · Контент</span><h2 style="margin-top:14px">Редакторские тексты</h2>
<div class="ed"><div>
<label for="c1">Заголовок</label><input type="text" id="c1" data-k="title" value="${esc(c.title)}">
<label for="c2">Подзаголовок</label><textarea id="c2" data-k="sub">${esc(c.sub)}</textarea>
<label for="c3">Метка дропа</label><input type="text" id="c3" data-k="drop" value="${esc(c.drop)}">
<label for="c4">Кнопка</label><input type="text" id="c4" data-k="cta" value="${esc(c.cta)}">${[['hero','Кадр дропа'],...P.map(p=>[p.id,p.n])].map(a=>`<label for="i_${a[0]}">URL: ${a[1]}</label><input type="text" id="i_${a[0]}" data-i="${a[0]}" value="${esc(S.I[a[0]])}">`).join('')}</div>
<div><div class="pv" id="pvh" aria-live="polite">${pvHero()}</div><div style="aspect-ratio:16/9;margin-top:14px">${img('hero','Новый дроп')}</div></div></div></div>`}
function item(p,act){return `<article class="it"><div class="im">${img(p.id,p.n)}</div><div class="tx"><b>${p.n}</b><span>${p.en}</span><div class="pr"><span>${rub(p.p)}</span>${act?`<button class="add" data-add="${p.id}" aria-label="В корзину: ${p.n}">В корзину</button>`:''}</div></div></article>`}
function store(act){const L=act?P.filter(p=>S.flt==='Все'||p.c===S.flt):P.slice(0,3);
 return `<div class="hero"><div>${pvHero()}</div><div class="it" style="aspect-ratio:4/5"><div class="im" style="height:100%;aspect-ratio:auto">${img('hero','Новый дроп · кожаный тренч')}</div></div></div>
${act?`<div class="flt" role="group" aria-label="Фильтр"><span style="font-size:13px;color:#666A68">Показать:</span>${['Все','Верх','Куртки'].map(f=>`<button class="f" data-f="${f}" aria-pressed="${S.flt===f}">${f}</button>`).join('')}
<span class="sp"><button class="btn" data-open="dSize">Размеры</button><button class="btn" data-open="dCart">Корзина<span class="cnt">${S.cart.reduce((a,l)=>a+l.q,0)}</span></button></span></div>`:''}
<div class="items">${L.map(p=>item(p,act)).join('')||'<p>В этой категории пока пусто. Выберите «Все».</p>'}</div>`}
function s4(){return `<div class="pg"><span class="tag">Артефакт этапа 4 · UI</span><h2 style="margin-top:14px">Живая тема</h2>
<div class="sw" role="group" aria-label="Акцентный цвет">Акцент:${ACC.map(a=>`<button data-ac="${a[1]}" aria-pressed="${S.ac===a[1]}"><i style="background:${a[1]}"></i>${a[0]} ${a[1]}</button>`).join('')}</div>
${store(false)}</div>`}
function s5(){return `<div class="pg"><span class="tag">Артефакт этапа 5 · JS</span><h2 style="margin-top:14px">Интерактив</h2><p class="lead">Фильтруйте изделия, откройте таблицу размеров, добавьте вещь и примените промокод ATELIER10.</p>${store(true)}</div>`}
function data(){return {brand:'ATELIER',images:S.I,routes:['/index','/catalog','/checkout','/account','/brand'],accent:S.ac,content:S.C,products:P.map(p=>({id:p.id,name:p.n,en:p.en,price:p.p,category:p.c})),cart:S.cart}}
function snap(){const c=S.C;return `<!doctype html><html lang="ru"><meta charset="utf-8"><title>ATELIER</title><body style="margin:0;font:16px Inter,sans-serif;background:#F5F3EF;color:#141414;padding:48px"><small style="color:${S.ac}">${esc(c.drop)}</small><h1 style="font-weight:500">${esc(c.title)}</h1><img src="${esc(S.I.hero)}" alt="" style="max-width:420px;display:block;margin:20px 0"><p>${esc(c.sub)}</p><a href="/catalog" style="background:${S.ac};color:#fff;padding:10px 18px;text-decoration:none">${esc(c.cta)}</a><ul>${P.map(p=>`<li>${p.n} — ${rub(p.p)}</li>`).join('')}</ul></body></html>`}
function s6(){return `<div class="pg"><span class="tag">Артефакт этапа 6 · Release</span><h2 style="margin-top:14px">Готово к выпуску</h2>
<div class="ed"><div><ul class="ck"><li>Карта сайта: главная и 4 раздела</li><li>Каркас согласован</li><li>Тексты: «${esc(S.C.title)}»</li><li>Акцент: ${esc(S.ac)}</li><li>Фильтры, размеры и корзина проверены</li></ul>
<div class="flt"><button class="btn p" data-ex="json">Показать JSON</button><button class="btn" data-ex="html">Показать HTML</button><button class="btn" id="cp">Скопировать</button></div></div>
<div><div class="it" style="padding:14px"><span class="route">Сводка</span><p style="margin:6px 0 0;font-size:14px">5 страниц · ${P.length} изделия · ${S.cart.reduce((a,l)=>a+l.q,0)} в корзине · ${S.mobile?'смартфон':'десктоп'}</p></div>
<pre class="out" id="out" tabindex="0">${esc(JSON.stringify(data(),null,2))}</pre></div></div></div>`}
function cartHTML(){const sub=S.cart.reduce((a,l)=>a+l.q*P.find(p=>p.id===l.id).p,0),d=S.promo?Math.round(sub*.1):0;
 return `<header><h3>Корзина</h3><button class="x" data-close aria-label="Закрыть">×</button></header>
 ${S.cart.length?S.cart.map((l,i)=>{const p=P.find(x=>x.id===l.id);return `<div class="ln"><div>${p.n}<br><small style="color:#666A68">Размер ${l.s} · ${rub(p.p)}</small></div><div class="q"><button data-q="${i}:-1" aria-label="Меньше">−</button> ${l.q} <button data-q="${i}:1" aria-label="Больше">+</button></div></div>`}).join(''):'<p style="color:#666A68">Корзина пуста. Добавьте изделие из каталога.</p>'}
 <label for="pr">Промокод</label><div style="display:flex;gap:8px"><input type="text" id="pr" placeholder="ATELIER10"><button class="btn" data-promo>Применить</button></div><div class="note" id="pn">${S.promo?'Скидка 10% применена':''}</div>
 <div class="tot"><span>Скидка</span><span>${d?'−'+rub(d):'—'}</span></div><div class="tot"><b>Итого</b><b>${rub(sub-d)}</b></div>
 <p style="font-size:13px;color:#666A68;margin:16px 0 8px">Получение: примерка в шоуруме или доставка.</p>
 <button class="btn p" style="width:100%" data-co ${S.cart.length?'':'disabled'}>Перейти к /checkout</button>`}
function sizeHTML(){return `<header><h3>Таблица размеров</h3><button class="x" data-close aria-label="Закрыть">×</button></header>
<p style="font-size:13px;color:#666A68;margin:0">Выберите размер для добавления в корзину.</p>
<div class="sz" role="group" aria-label="Размер">${['XS','S','M','L','XL'].map(s=>`<button data-sz="${s}" aria-pressed="${S.size===s}">${s}</button>`).join('')}</div>
<table><tr><th>Размер</th><th>Грудь, см</th><th>Талия, см</th></tr><tr><td>XS</td><td>86</td><td>70</td></tr><tr><td>S</td><td>92</td><td>76</td></tr><tr><td>M</td><td>98</td><td>82</td></tr><tr><td>L</td><td>104</td><td>88</td></tr><tr><td>XL</td><td>110</td><td>94</td></tr></table>
<p style="font-size:13px;color:#666A68">Силуэт сидит приталенно. Между размерами берите больший.</p>`}
/* render */
const R=[s1,s2,s3,s4,s5,s6];
function render(){
 $('#pills').innerHTML=STEPS.map((s,i)=>`<button class="pill ${i<S.step?'done':''}" data-s="${i}" ${i===S.step?'aria-current="step"':''}>${i+1}. ${s[0]}</button>`).join('');
 $('#pb').style.width=((S.step+1)/6*100)+'%';
 $('#stn').innerHTML='<b>Этап '+(S.step+1)+' из 6</b>';$('#std').textContent=STEPS[S.step][1];
 $('#pv').disabled=S.step===0;$('#nx').disabled=S.step===5;
 $('#fr').classList.toggle('m',S.mobile);$('#fr').style.setProperty('--ac',S.ac);
 $('#vD').setAttribute('aria-pressed',!S.mobile);$('#vM').setAttribute('aria-pressed',S.mobile);
 $('#stage').innerHTML=R[S.step]();url();drawers();
}
function drawers(){$('#dCart').innerHTML=cartHTML();$('#dSize').innerHTML=sizeHTML()}
function openD(id){closeD();$('#sc').classList.add('on');$('#'+id).classList.add('on');const b=$('#'+id+' .x');b&&b.focus()}
function closeD(){$('#sc').classList.remove('on');document.querySelectorAll('.dr').forEach(d=>d.classList.remove('on'))}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),1800)}
function go(i){S.step=Math.max(0,Math.min(5,i));closeD();render();window.scrollTo({top:0})}
$('#nx').onclick=()=>go(S.step+1);$('#pv').onclick=()=>go(S.step-1);
$('#vD').onclick=()=>{S.mobile=false;render()};$('#vM').onclick=()=>{S.mobile=true;render()};
document.addEventListener('change',e=>{const k=e.target.dataset.i;if(k){S.I[k]=e.target.value.trim()||S.I[k];render()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeD()});
document.addEventListener('input',e=>{const k=e.target.dataset.k;if(k){S.C[k]=e.target.value;$('#pvh').innerHTML=pvHero()}});
document.addEventListener('click',e=>{const t=e.target.closest('button,#sc');if(!t)return;const d=t.dataset;
 if(d.s!==undefined)go(+d.s);
 else if(d.ac){S.ac=d.ac;render()}
 else if(d.f){S.flt=d.f;render()}
 else if(d.open){drawers();openD(d.open)}
 else if(d.close!==undefined||t.id==='sc')closeD();
 else if(d.sz){S.size=d.sz;drawers();toast('Размер '+S.size+' выбран')}
 else if(d.add){const l=S.cart.find(x=>x.id===d.add&&x.s===S.size);l?l.q++:S.cart.push({id:d.add,s:S.size,q:1});render();toast('Добавлено, размер '+S.size)}
 else if(d.q){const[i,n]=d.q.split(':');S.cart[i].q+=+n;if(S.cart[i].q<1)S.cart.splice(i,1);render();$('#dCart').classList.add('on');$('#sc').classList.add('on')}
 else if(d.promo!==undefined){const v=$('#pr').value.trim().toUpperCase();if(v==='ATELIER10'){S.promo=true;render();$('#dCart').classList.add('on');$('#sc').classList.add('on')}else $('#pn').textContent='Промокод не найден. Проверьте написание.'}
 else if(d.co!==undefined){toast('Маршрут /checkout: оформление в демо не подключено')}
 else if(d.rep){const v=t.previousElementSibling.value.trim();if(v){S.I[d.rep]=v;render()}else toast('Вставьте ссылку на изображение')}
 else if(d.ex){$('#out').textContent=d.ex==='json'?JSON.stringify(data(),null,2):snap()}
 else if(t.id==='cp'){const v=$('#out').textContent;try{navigator.clipboard.writeText(v).then(()=>toast('Скопировано'),()=>sel())}catch(_){sel()}function sel(){const r=document.createRange();r.selectNodeContents($('#out'));const s=getSelection();s.removeAllRanges();s.addRange(r);toast('Выделено: нажмите «Копировать»')}}
});
render();
