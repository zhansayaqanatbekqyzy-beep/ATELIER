const STEPS=[['Карта сайта','Определяем аудиторию и проектируем дерево разделов. Кнопки «Открыть» ведут в готовые страницы.'],
['Контент','Редактируем тексты и фото, превью обновляется сразу.'],
['Дизайн','Палитра, типографика и карточки изделий. Выберите акцент.'],
['Интерактив','Работающий магазин: каталог, избранное, корзина, оформление, кабинет и бренд-раздел.'],
['Релиз','Проверка готовности, экспорт JSON и HTML.']];
const ACC=[['Бордо','#8F2D36'],['Кармин','#C64D4D'],['Нуар','#141414']];
const SH={pick:['Примерка в шоуруме',0],std:['Стандартная доставка, 3–5 дней',12],exp:['Экспресс, 1–2 дня',25]};
const TL=['Принят','Пошив и проверка','В пути','Доставлен'];
const P=[
 {id:'bik',n:'Асимметричная кожаная косуха',en:'Asymmetric Zip Biker Jacket',p:1450,c:'Куртки',f:'кожа наппа, подкладка из вискозы',d:'Диагональная молния, острые лацканы и подплечники. Строгий силуэт для вечера.'},
 {id:'duo',n:'Жакет с диагональной молнией',en:'Diagonal Zip Jacket',p:640,c:'Куртки',f:'хлопковый футер, контрастный воротник',d:'Смещённая застёжка и высокий воротник на кнопках. Выбирайте бордо или графит.'},
 {id:'hdl',n:'Кожаная куртка с капюшоном',en:'Hooded Leather Jacket',p:1280,c:'Куртки',f:'экокожа, трикотажные манжеты',d:'Съёмный капюшон и рубчатый пояс. Карманы на молнии и погоны.'},
 {id:'hod',n:'Бордовая толстовка на молнии',en:'Oxblood Zip Hoodie',p:320,c:'Верх',f:'хлопок с эластаном, рубчик',d:'Глубокий капюшон с люверсами и контрастная молния.'},
 {id:'olv',n:'Оливковая куртка с высоким воротом',en:'Funnel Collar Field Jacket',p:580,c:'Куртки',f:'плотный хлопок',d:'Ворот-стойка на кулиске, накладные карманы и манжеты в рубчик.'},
 {id:'pol',n:'Поло цвета бордо с отделкой',en:'Oxblood Trim Polo',p:190,c:'Верх',f:'хлопковый пике',d:'Приталенное поло с клетчатой отделкой воротника и кармана.'}];
const S={step:0,mobile:false,ac:'#8F2D36',flt:'Все',q:'',so:'new',size:'M',cart:[],promo:false,ship:'pick',wish:[],view:'home',qv:null,tab:'orders',acc:0,slot:'',done:null,rel:false,ck:[0,0,0,0,0],
 f:{n:'',e:'',a:'',p:'Карта'},me:{chest:'',waist:''},
 orders:[{id:'A-2041',date:'12 дек',total:1280,st:2,items:'Hooded Leather Jacket'}],
 C:{title:'Структура. Тишина. Силуэт.',sub:'Осенняя коллекция: асимметричные куртки, кожа и глубокий бордо в одном силуэте.',drop:'Закрытый релиз 21 декабря',cta:'Смотреть лукбук'},
 I:{hero:'biker.jpg',bik:'biker.jpg',duo:'zip-duo.jpg',hdl:'hooded-leather.jpg',hod:'hoodie.jpg',olv:'olive.jpg',pol:'polo.jpg'}};
const $=s=>document.querySelector(s);
const usd=n=>'$'+n.toLocaleString('en-US');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pr=id=>P.find(p=>p.id===id);
const cnum=()=>S.cart.reduce((a,l)=>a+l.q,0);
function totals(){const sub=S.cart.reduce((a,l)=>a+l.q*pr(l.id).p,0),dis=S.promo?Math.round(sub*.1):0,sh=S.cart.length?SH[S.ship][1]:0;return{sub,dis,sh,total:sub-dis+sh}}
function img(k,l){return `<div class="ph"><img src="${esc(S.I[k])}" alt="${esc(l)}" loading="lazy" referrerpolicy="no-referrer" data-k="${k}" data-l="${esc(l)}" onerror="fb(this)"></div>`}
function fb(el){const k=el.dataset.k,l=esc(el.dataset.l);el.parentNode.innerHTML=`<div class="fb"><b>${l}</b><span>Изображение недоступно</span><div class="rp"><input type="text" aria-label="URL изображения" placeholder="https://…"><button class="btn" data-rep="${k}">Заменить URL</button></div></div>`}
function url(){$('#url').textContent='https://atelier.example'+(S.step===3?(S.view==='home'?'/':'/'+S.view):['/sitemap','/content','/ui','','/release'][S.step])+' — ATELIER'}
/* 1 sitemap */
function s1(){const N=[['catalog','Каталог и коллекции',['Новый дроп','Верх и куртки','Поиск и сортировка','Быстрый просмотр и размеры']],['checkout','Корзина и заказ',['Боковая мини-корзина','Промокод','Примерка или доставка','Онлайн-оплата']],['account','Кабинет клиента',['Отслеживание заказов','Избранные образы','Мерки и размер','Лояльность']],['brand','Бренд и сервис',['Философия и ткани','Возврат и уход','Шоурум и запись','Вопросы и ответы']]];
return `<div class="pg"><span class="tag">Этап 1 · Sitemap</span><h1 style="margin-top:14px">Структура сайта ATELIER</h1><p class="lead">Бренд авангардной одежды: лукбук, сезонные дропы и закрытая запись на релиз.</p>
<div class="sec">1. Аудитории и сценарии</div><div class="g g3">
<div class="card"><span class="route">Аудитория 1</span><h3>Покупатели капсул</h3><p>Собирают гардероб из курток и трикотажа, сверяются с таблицей размеров.</p></div>
<div class="card"><span class="route">Аудитория 2</span><h3>Охотники за дропами</h3><p>Ждут релиз, подают заявку на закрытый доступ и оформляют заказ за минуты.</p></div>
<div class="card"><span class="route">Аудитория 3</span><h3>Стилисты и шоурумы</h3><p>Подбирают образы для съёмок и записываются на примерку.</p></div></div>
<div class="sec">2. Иерархия разделов</div>
<div class="root"><span class="route">/index.html</span><b style="display:block;font:500 22px var(--serif)">Главная: лукбук и релизы</b><small>Лукбук, дропы, закрытая запись</small><button class="btn jb" data-jump="home">Открыть главную</button></div>
<div class="stem"></div><div class="rail"></div><div class="g g4" style="padding-top:16px">
${N.map((n,i)=>`<div class="card"><span class="route">/${n[0]}</span><h3 style="margin-top:4px">0${i+1}. ${n[1]}</h3><ul>${n[2].map(x=>`<li>${x}</li>`).join('')}</ul><button class="btn" style="margin-top:14px" data-jump="${n[0]}">Открыть раздел</button></div>`).join('')}</div></div>`}
function pvHero(){const c=S.C;return `<span class="tag">${esc(c.drop)}</span><h1 style="margin-top:14px">${esc(c.title)}</h1><p class="lead">${esc(c.sub)}</p><button class="btn p cta" data-look>${esc(c.cta)}</button>`}
/* 2 content */
function s3(){const c=S.C;return `<div class="pg"><span class="tag">Этап 2 · Контент</span><h2 style="margin-top:14px">Редакторские тексты и фото</h2>
<div class="ed"><div><label for="c1">Заголовок</label><input type="text" id="c1" data-k="title" value="${esc(c.title)}"><label for="c2">Подзаголовок</label><textarea id="c2" data-k="sub">${esc(c.sub)}</textarea><label for="c3">Метка дропа</label><input type="text" id="c3" data-k="drop" value="${esc(c.drop)}"><label for="c4">Кнопка</label><input type="text" id="c4" data-k="cta" value="${esc(c.cta)}">
${[['hero','Кадр дропа'],...P.map(p=>[p.id,p.n])].map(a=>`<label for="i_${a[0]}">Фото: ${a[1]}</label><input type="text" id="i_${a[0]}" data-i="${a[0]}" value="${esc(S.I[a[0]].startsWith('data:')?'(встроено в страницу)':S.I[a[0]])}">`).join('')}</div>
<div><div class="pv" id="pvh" aria-live="polite">${pvHero()}</div><div style="aspect-ratio:4/3;margin-top:14px">${img('hero','Новый дроп')}</div></div></div></div>`}
/* 3 ui */
function card(p,act){const w=S.wish.includes(p.id);return `<article class="it"><div class="im" ${act?`data-qv="${p.id}" role="button" tabindex="0" aria-label="Быстрый просмотр: ${p.n}"`:''}>${img(p.id,p.n)}${act?`<button class="hr" data-wl="${p.id}" aria-pressed="${w}" aria-label="В избранное: ${p.n}">${w?'♥':'♡'}</button>`:''}</div><div class="tx"><b>${p.n}</b><span>${p.en}</span><div class="pr"><span>${usd(p.p)}</span>${act?`<button class="add" data-add="${p.id}" aria-label="В корзину: ${p.n}">В корзину</button>`:''}</div></div></article>`}
function heroB(){return `<div class="hero"><div>${pvHero()}</div><div class="it" style="aspect-ratio:4/5"><div class="im" style="height:100%;aspect-ratio:auto">${img('hero','Новый дроп')}</div></div></div>`}
function s4(){return `<div class="pg"><span class="tag">Этап 3 · UI</span><h2 style="margin-top:14px">Живая тема</h2>
<div class="sw" role="group" aria-label="Акцентный цвет">Акцент:${ACC.map(a=>`<button data-ac="${a[1]}" aria-pressed="${S.ac===a[1]}"><i style="background:${a[1]}"></i>${a[0]} ${a[1]}</button>`).join('')}</div>
<div class="chips">${[['#F5F3EF','Холст'],['#FAF9F7','Карточка'],['#132421','Глубокий'],['#141414','Чернила'],['#666A68','Текст'],[S.ac,'Акцент']].map(c=>`<span><i style="background:${c[0]}"></i>${c[1]}<small>${c[0]}</small></span>`).join('')}</div>
${heroB()}<div class="items">${P.slice(0,3).map(p=>card(p,0)).join('')}</div></div>`}
/* 4 shop */
function list(){let L=P.filter(p=>(S.flt==='Все'||p.c===S.flt)&&(p.n+p.en).toLowerCase().includes(S.q.toLowerCase()));if(S.so==='lo')L=[...L].sort((a,b)=>a.p-b.p);if(S.so==='hi')L=[...L].sort((a,b)=>b.p-a.p);return L}
function gridH(){const L=list();return L.length?L.map(p=>card(p,1)).join(''):'<p class="em">Ничего не найдено. <button class="lnk" data-reset>Сбросить фильтры</button></p>'}
function nav(){return `<nav class="sn" aria-label="Магазин"><b class="lg">ATELIER</b><span class="lk">${[['home','Главная'],['catalog','Каталог'],['brand','Бренд'],['account','Кабинет']].map(v=>`<button data-v="${v[0]}" ${S.view===v[0]?'aria-current="page"':''}>${v[1]}</button>`).join('')}</span><span class="rt"><button data-v="account" data-wlnav aria-label="Избранное">♡ ${S.wish.length}</button><button data-open="dCart">Корзина<span class="cnt">${cnum()}</span></button></span></nav>`}
function vHome(){return `${heroB()}<div class="su card"><div><h3>Закрытая запись на релиз</h3><p>Доступ к дропу за 24 часа до открытия продаж.</p></div><div class="sf"><input type="email" id="su" aria-label="E-mail" placeholder="name@mail.com"><button class="btn p" data-su>Записаться</button></div><div class="note" id="sun" role="status"></div></div>
<div class="sec">Новый дроп</div><div class="items">${P.slice(0,3).map(p=>card(p,1)).join('')}</div><div class="cen"><button class="btn" data-v="catalog">Весь каталог</button></div>`}
function vCat(){return `<h2>Каталог</h2><p class="lead">Куртки и трикотаж нового дропа: ${P.length} изделий.</p><div class="flt" style="margin-bottom:6px">${['Все','Верх','Куртки'].map(f=>`<button class="f" data-f="${f}" aria-pressed="${S.flt===f}">${f}</button>`).join('')}<input type="search" id="sq" aria-label="Поиск" placeholder="Поиск" value="${esc(S.q)}"><select id="so" aria-label="Сортировка"><option value="new" ${S.so==='new'?'selected':''}>Новинки</option><option value="lo" ${S.so==='lo'?'selected':''}>Цена по возрастанию</option><option value="hi" ${S.so==='hi'?'selected':''}>Цена по убыванию</option></select><button class="btn" data-open="dSize">Размеры</button></div><div class="items" id="grid">${gridH()}</div>`}
function vCo(){if(S.done)return `<div class="cen ok"><h2>Заказ ${S.done.id} принят</h2><p class="lead" style="margin:10px auto">Сумма ${usd(S.done.total)}. Мы напишем, когда начнём пошив. Статус виден в кабинете.</p><div class="flt" style="justify-content:center"><button class="btn p" data-tab="orders">Отследить заказ</button><button class="btn" data-v="catalog">В каталог</button></div></div>`;
 if(!S.cart.length)return `<div class="cen"><h2>Корзина пуста</h2><p class="lead" style="margin:10px auto">Добавьте изделие из каталога, чтобы оформить заказ.</p><button class="btn p" data-v="catalog" style="margin-top:16px">Перейти в каталог</button></div>`;
 const t=totals(),f=S.f;return `<h2>Оформление заказа</h2><div class="ed" style="margin-top:18px"><div>
 <label for="fn">Имя</label><input type="text" id="fn" data-f="n" value="${esc(f.n)}" autocomplete="name"><label for="fe">E-mail</label><input type="email" id="fe" data-f="e" value="${esc(f.e)}" autocomplete="email">
 <fieldset class="rd"><legend>Получение</legend>${Object.entries(SH).map(([k,v])=>`<label class="ro"><input type="radio" name="sh" data-ship="${k}" ${S.ship===k?'checked':''}> ${v[0]} <b>${v[1]?usd(v[1]):'бесплатно'}</b></label>`).join('')}</fieldset>
 ${S.ship!=='pick'?`<label for="fa">Адрес доставки</label><input type="text" id="fa" data-f="a" value="${esc(f.a)}" autocomplete="street-address">`:'<p class="mu">Примерка в шоуруме: запишитесь на время в разделе «Бренд».</p>'}
 <label for="fp">Оплата</label><select id="fp" data-f="p">${['Карта','Apple Pay','Банковский перевод'].map(x=>`<option ${f.p===x?'selected':''}>${x}</option>`).join('')}</select><div class="note" id="cer" role="alert"></div></div>
 <div class="card"><h3>Ваш заказ</h3>${S.cart.map(l=>`<div class="ln"><span>${pr(l.id).n}<br><small class="mu">Размер ${l.s} × ${l.q}</small></span><span>${usd(pr(l.id).p*l.q)}</span></div>`).join('')}
 <div class="tot"><span>Скидка</span><span>${t.dis?'−'+usd(t.dis):'—'}</span></div><div class="tot"><span>Доставка</span><span>${t.sh?usd(t.sh):'0'}</span></div><div class="tot"><b>Итого</b><b>${usd(t.total)}</b></div><button class="btn p" style="width:100%;margin-top:16px" data-pay>Оплатить ${usd(t.total)}</button></div></div>`}
function vAcc(){const sp=S.orders.reduce((a,o)=>a+o.total,0),nx=sp<1500?1500:5000,tier=sp<1500?'Silver':sp<5000?'Atelier':'Noir';
 const T=[['orders','Заказы'],['wish','Избранное ('+S.wish.length+')'],['me','Мерки'],['loy','Лояльность']];let b='';
 if(S.tab==='orders')b=S.orders.map(o=>`<div class="card" style="margin-bottom:12px"><div class="ln" style="border:0"><span><b>Заказ ${o.id}</b><br><small class="mu">${o.date} · ${esc(o.items)}</small></span><b>${usd(o.total)}</b></div><ol class="tl">${TL.map((x,i)=>`<li class="${i<=o.st?'on':''}">${x}</li>`).join('')}</ol></div>`).join('');
 if(S.tab==='wish')b=S.wish.length?`<div class="items">${S.wish.map(id=>card(pr(id),1)).join('')}</div>`:'<p class="em">Пока пусто. Нажмите ♡ на карточке изделия. <button class="lnk" data-v="catalog">В каталог</button></p>';
 if(S.tab==='me')b=`<div class="card" style="max-width:420px"><label for="mc">Обхват груди, см</label><input type="text" inputmode="numeric" id="mc" data-m="chest" value="${esc(S.me.chest)}"><label for="mw">Обхват талии, см</label><input type="text" inputmode="numeric" id="mw" data-m="waist" value="${esc(S.me.waist)}"><button class="btn p" style="margin-top:16px" data-sm>Сохранить мерки</button><div class="note" id="mn" role="status">Выбран размер: ${S.size}</div></div>`;
 if(S.tab==='loy')b=`<div class="card" style="max-width:480px"><span class="route">Уровень</span><h3>${tier}</h3><p class="mu">${sp} баллов. До следующего уровня: ${Math.max(0,nx-sp)}</p><div class="bar2"><i style="width:${Math.min(100,sp/nx*100)}%"></i></div><button class="btn p" style="margin-top:16px" data-redeem>Обменять 500 баллов на скидку 10%</button></div>`;
 return `<h2>Кабинет клиента</h2><div class="flt" role="tablist">${T.map(t=>`<button class="f" role="tab" data-tab="${t[0]}" aria-pressed="${S.tab===t[0]}">${t[1]}</button>`).join('')}</div><div style="margin-top:18px">${b}</div>`}
function vBrand(){const A=[['Возврат и обмен','Возврат в течение 14 дней, если вещь не носили и бирки на месте. Обмен размера бесплатный.'],['Уход за вещами','Кожу протирайте влажной тканью, трикотаж стирайте вручную при 30 °C и сушите горизонтально.'],['Доставка','Примерка в шоуруме бесплатна. Стандартная доставка $12, экспресс $25.'],['Посадка','Силуэт приталенный. Между размерами берите больший или сверьтесь с таблицей.']];
 return `<h2>Бренд и сервис</h2><p class="lead">ATELIER шьёт ограниченные дропы: структурные силуэты, один глубокий цвет и честные материалы.</p>
<div class="g g3" style="margin-top:22px">${[['Кожа наппа','Мягкая выделка с матовым блеском.'],['Хлопковый рубчик','Плотный трикотаж с эластаном.'],['Футер с контрастом','Воротники и манжеты в другом тоне.']].map(x=>`<div class="card"><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div>
<div class="sec">Вопросы и ответы</div>${A.map((a,i)=>`<div class="acc"><button data-acc="${i}" aria-expanded="${S.acc===i}">${a[0]}<span>${S.acc===i?'−':'+'}</span></button>${S.acc===i?`<p>${a[1]}</p>`:''}</div>`).join('')}
<div class="sec">Шоурум</div><div class="card"><h3>Linienstraße 40, Berlin</h3><p>Ежедневно с 11:00 до 19:00. Выберите время примерки.</p><div class="sz" role="group" aria-label="Время">${['11:00','14:00','17:00'].map(s=>`<button style="width:64px" data-slot="${s}" aria-pressed="${S.slot===s}">${s}</button>`).join('')}</div><button class="btn p" data-book>Записаться на примерку</button><div class="note" id="bn" role="status"></div></div>`}
function s5(){const V={home:vHome,catalog:vCat,checkout:vCo,account:vAcc,brand:vBrand};return `<div class="pg" style="padding-top:20px">${nav()}<div style="padding-top:26px">${V[S.view]()}</div></div>`}
/* 5 release */
const CK=['Карта сайта утверждена','Тексты и фото согласованы','Акцент и палитра выбраны','Каталог, корзина и оформление проверены','Кабинет и бренд-раздел проверены'];
const src=k=>S.I[k].startsWith('data:')?''+k+'.jpg':S.I[k];
function data(){return {brand:'ATELIER',routes:['/','/catalog','/checkout','/account','/brand'],accent:S.ac,content:S.C,images:Object.fromEntries(Object.keys(S.I).map(k=>[k,src(k)])),products:P.map(p=>({id:p.id,name:p.n,en:p.en,price_usd:p.p,category:p.c})),cart:S.cart,orders:S.orders}}
function snap(){const c=S.C;return `<!doctype html><html lang="ru"><meta charset="utf-8"><title>ATELIER</title><body style="margin:0;font:16px Inter,sans-serif;background:#F5F3EF;color:#141414;padding:48px"><small style="color:${S.ac}">${esc(c.drop)}</small><h1 style="font-weight:500">${esc(c.title)}</h1><img src="${esc(src('hero'))}" alt="" style="max-width:420px;display:block;margin:20px 0"><p>${esc(c.sub)}</p><a href="/catalog" style="background:${S.ac};color:#fff;padding:10px 18px;text-decoration:none">${esc(c.cta)}</a><ul>${P.map(p=>`<li>${p.n} — ${usd(p.p)}</li>`).join('')}</ul></body></html>`}
function relInfo(){const n=S.ck.filter(Boolean).length;return {n,all:n===CK.length}}
function s6(){const r=relInfo();return `<div class="pg"><span class="tag">Этап 5 · Release</span><h2 style="margin-top:14px">Готовность к выпуску</h2><div class="ed"><div>
<ul class="ck2">${CK.map((x,i)=>`<li><label class="ro"><input type="checkbox" data-ck="${i}" ${S.ck[i]?'checked':''}> ${x}</label></li>`).join('')}</ul>
<p class="mu" style="margin-top:10px">Готово: <b id="pc">${r.n} из ${CK.length}</b></p><div class="flt"><button class="btn p" id="rl" data-rel ${r.all?'':'disabled'}>Выпустить сайт</button><button class="btn" data-ex="json">JSON</button><button class="btn" data-ex="html">HTML</button><button class="btn" data-copy>Скопировать</button></div>
<div class="note" id="rn" role="status">${S.rel?'Сайт отмечен как выпущенный. Ссылка: atelier.example':''}</div></div>
<div><div class="card"><span class="route">Сводка</span><p style="margin:6px 0 0;font-size:14px">5 страниц · ${P.length} изделий · в корзине ${cnum()} · заказов ${S.orders.length} · ${S.mobile?'смартфон':'десктоп'}</p></div><pre class="out" id="out" tabindex="0">${esc(JSON.stringify(data(),null,2))}</pre></div></div></div>`}
/* drawers */
function cartH(){const t=totals();return `<header><h3>Корзина</h3><button class="x" data-close aria-label="Закрыть">×</button></header>
${S.cart.length?S.cart.map((l,i)=>{const p=pr(l.id);return `<div class="ln"><div>${p.n}<br><small class="mu">Размер ${l.s} · ${usd(p.p)}</small></div><div class="q"><button data-q="${i}:-1" aria-label="Меньше">−</button> ${l.q} <button data-q="${i}:1" aria-label="Больше">+</button> <button data-rm="${i}" aria-label="Удалить" style="width:auto;padding:0 8px;border-radius:12px">Удалить</button></div></div>`}).join(''):'<p class="mu">Корзина пуста. Добавьте изделие из каталога.</p>'}
<label for="pr">Промокод</label><div style="display:flex;gap:8px"><input type="text" id="pr" placeholder="ATELIER10"><button class="btn" data-promo>Применить</button></div><div class="note" id="pn" role="status">${S.promo?'Скидка 10% применена':''}</div>
<fieldset class="rd"><legend>Получение</legend>${Object.entries(SH).map(([k,v])=>`<label class="ro"><input type="radio" name="sh2" data-ship="${k}" ${S.ship===k?'checked':''}> ${v[0]} <b>${v[1]?usd(v[1]):'0'}</b></label>`).join('')}</fieldset>
<div class="tot"><span>Товары</span><span>${usd(t.sub)}</span></div><div class="tot"><span>Скидка</span><span>${t.dis?'−'+usd(t.dis):'—'}</span></div><div class="tot"><span>Доставка</span><span>${t.sh?usd(t.sh):'0'}</span></div><div class="tot"><b>Итого</b><b>${usd(t.total)}</b></div>
<button class="btn p" style="width:100%;margin-top:16px" data-co ${S.cart.length?'':'disabled'}>Оформить заказ</button>`}
function sizeH(){return `<header><h3>Таблица размеров</h3><button class="x" data-close aria-label="Закрыть">×</button></header><p class="mu" style="margin:0">Выберите размер для добавления в корзину.</p><div class="sz" role="group" aria-label="Размер">${['XS','S','M','L','XL'].map(s=>`<button data-sz="${s}" aria-pressed="${S.size===s}">${s}</button>`).join('')}</div>
<table><tr><th>Размер</th><th>Грудь, см</th><th>Талия, см</th></tr><tr><td>XS</td><td>86</td><td>70</td></tr><tr><td>S</td><td>92</td><td>76</td></tr><tr><td>M</td><td>98</td><td>82</td></tr><tr><td>L</td><td>104</td><td>88</td></tr><tr><td>XL</td><td>110</td><td>94</td></tr></table><p class="mu">Силуэт приталенный. Между размерами берите больший.</p>`}
function qvH(){const p=pr(S.qv);if(!p)return '';const w=S.wish.includes(p.id);return `<header><h3>${p.n}</h3><button class="x" data-close aria-label="Закрыть">×</button></header><div class="qi">${img(p.id,p.n)}</div><p class="route" style="margin:10px 0 0">${p.en}</p><p style="font-size:20px;margin:4px 0">${usd(p.p)}</p><p class="mu">${p.d}</p><p class="mu">Материал: ${p.f}.</p>
<div class="sz" role="group" aria-label="Размер">${['XS','S','M','L','XL'].map(s=>`<button data-sz="${s}" aria-pressed="${S.size===s}">${s}</button>`).join('')}</div>
<div class="flt" style="margin-top:6px"><button class="btn p" data-add="${p.id}">В корзину</button><button class="btn" data-wl="${p.id}">${w?'Убрать из избранного':'В избранное'}</button><button class="btn" data-open="dSize">Размеры</button></div>`}
function drawers(){$('#dCart').innerHTML=cartH();$('#dSize').innerHTML=sizeH();$('#dQv').innerHTML=qvH()}
function openD(id){drawers();closeD();$('#sc').classList.add('on');$('#'+id).classList.add('on');const b=$('#'+id+' .x');b&&b.focus()}
function closeD(){$('#sc').classList.remove('on');document.querySelectorAll('.dr').forEach(d=>d.classList.remove('on'))}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2000)}
/* render */
const R=[s1,s3,s4,s5,s6];
function render(){
 $('#pills').innerHTML=STEPS.map((s,i)=>`<button class="pill ${i<S.step?'done':''}" data-s="${i}" ${i===S.step?'aria-current="step"':''}>${i+1}. ${s[0]}</button>`).join('');
 $('#pb').style.width=((S.step+1)/5*100)+'%';
 $('#stn').innerHTML='<b>Этап '+(S.step+1)+' из 5</b>';$('#std').textContent=STEPS[S.step][1];
 $('#pv').disabled=S.step===0;$('#nx').disabled=S.step===4;
 $('#fr').classList.toggle('m',S.mobile);$('#fr').style.setProperty('--ac',S.ac);
 $('#vD').setAttribute('aria-pressed',!S.mobile);$('#vM').setAttribute('aria-pressed',S.mobile);
 $('#stage').innerHTML=R[S.step]();url();drawers();
}
function go(i){S.step=Math.max(0,Math.min(4,i));closeD();render();window.scrollTo({top:0})}
function setView(v){S.view=v;S.done=null;closeD();render();window.scrollTo({top:Math.max(0,$('#fr').offsetTop-130)})}
function reopen(id){render();$('#sc').classList.add('on');$('#'+id).classList.add('on')}
$('#nx').onclick=()=>go(S.step+1);$('#pv').onclick=()=>go(S.step-1);
$('#vD').onclick=()=>{S.mobile=false;render()};$('#vM').onclick=()=>{S.mobile=true;render()};
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeD();if(e.key==='Enter'&&e.target.matches&&e.target.matches('[data-qv]'))e.target.click()});
document.addEventListener('input',e=>{const t=e.target,d=t.dataset;
 if(d.k){S.C[d.k]=t.value;$('#pvh').innerHTML=pvHero()}
 else if(d.f&&['n','e','a','p'].includes(d.f)&&t.tagName!=='BUTTON')S.f[d.f]=t.value;
 else if(d.m)S.me[d.m]=t.value;
 else if(t.id==='sq'){S.q=t.value;$('#grid').innerHTML=gridH()}});
document.addEventListener('change',e=>{const t=e.target,d=t.dataset;
 if(d.i){S.I[d.i]=t.value.trim()||S.I[d.i];render()}
 else if(t.id==='so'){S.so=t.value;$('#grid').innerHTML=gridH()}
 else if(d.ship){S.ship=d.ship;const open=$('#dCart').classList.contains('on');render();if(open){$('#sc').classList.add('on');$('#dCart').classList.add('on')}}
 else if(d.ck!==undefined){S.ck[d.ck]=t.checked?1:0;const r=relInfo();$('#pc').textContent=r.n+' из '+CK.length;$('#rl').disabled=!r.all}});
document.addEventListener('click',e=>{const t=e.target.closest('button,#sc,[data-qv]');if(!t)return;const d=t.dataset;
 if(t.id==='sc'||d.close!==undefined)return closeD();
 if(d.s!==undefined)return go(+d.s);
 if(d.jump){S.view=d.jump;S.done=null;return go(3)}
 if(d.v)return setView(d.v);
 if(d.tab){S.tab=d.tab;if(S.view!=='account')S.view='account';S.done=null;return render()}
 if(d.look!==undefined){S.qv='bik';return openD('dQv')}
 if(d.wl){const i=S.wish.indexOf(d.wl);i<0?S.wish.push(d.wl):S.wish.splice(i,1);const q=$('#dQv').classList.contains('on');render();if(q){$('#sc').classList.add('on');$('#dQv').classList.add('on')}return toast(i<0?'Добавлено в избранное':'Убрано из избранного')}
 if(d.qv){S.qv=d.qv;return openD('dQv')}
 if(d.open)return openD(d.open);
 if(d.ac){S.ac=d.ac;return render()}
 if(d.f&&t.classList.contains('f')){S.flt=d.f;return render()}
 if(d.reset!==undefined){S.flt='Все';S.q='';S.so='new';return render()}
 if(d.sz){S.size=d.sz;const q=$('#dQv').classList.contains('on'),z=$('#dSize').classList.contains('on');render();if(q||z){$('#sc').classList.add('on');(q?$('#dQv'):$('#dSize')).classList.add('on')}return toast('Размер '+S.size+' выбран')}
 if(d.add){const l=S.cart.find(x=>x.id===d.add&&x.s===S.size);l?l.q++:S.cart.push({id:d.add,s:S.size,q:1});const q=$('#dQv').classList.contains('on');render();if(q){$('#sc').classList.add('on');$('#dQv').classList.add('on')}return toast('В корзине, размер '+S.size)}
 if(d.q){const[i,n]=d.q.split(':');S.cart[i].q+=+n;if(S.cart[i].q<1)S.cart.splice(i,1);render();return reopen2()}
 if(d.rm!==undefined){S.cart.splice(+d.rm,1);render();return reopen2()}
 if(d.promo!==undefined){const v=$('#pr').value.trim().toUpperCase();if(v==='ATELIER10'){S.promo=true;render();return reopen2()}$('#pn').textContent='Промокод не найден. Проверьте написание.';return}
 if(d.co!==undefined){S.view='checkout';S.done=null;return go(3)}
 if(d.su!==undefined){const v=$('#su').value.trim(),ok=/^\S+@\S+\.\S+$/.test(v);$('#sun').textContent=ok?'Готово. Мы напишем на '+v+' до открытия продаж.':'Введите e-mail в формате name@mail.com.';return}
 if(d.pay!==undefined){const f=S.f,tt=totals();let er='';if(!f.n.trim())er='Укажите имя.';else if(!/^\S+@\S+\.\S+$/.test(f.e.trim()))er='Проверьте e-mail.';else if(S.ship!=='pick'&&!f.a.trim())er='Укажите адрес доставки.';
  if(er){$('#cer').textContent=er;return}
  const o={id:'A-'+(2042+S.orders.length),date:'сегодня',total:tt.total,st:0,items:S.cart.map(l=>pr(l.id).en).join(', ')};S.orders.unshift(o);S.done=o;S.cart=[];S.promo=false;render();return toast('Заказ оформлен')}
 if(d.sm!==undefined){const c=+S.me.chest;if(!c)return void($('#mn').textContent='Введите обхват груди числом.');S.size=c<=89?'XS':c<=95?'S':c<=101?'M':c<=107?'L':'XL';render();return toast('Рекомендуем размер '+S.size)}
 if(d.redeem!==undefined){const sp=S.orders.reduce((a,o)=>a+o.total,0);if(sp>=500){S.promo=true;render();return toast('Скидка 10% добавлена в корзину')}return toast('Нужно 500 баллов')}
 if(d.slot){S.slot=d.slot;return render()}
 if(d.book!==undefined){if(!S.slot)return void($('#bn').textContent='Выберите время примерки.');$('#bn').textContent='Вы записаны на '+S.slot+'. Ждём вас в шоуруме.';return toast('Запись подтверждена')}
 if(d.acc!==undefined){S.acc=S.acc===+d.acc?-1:+d.acc;return render()}
 if(d.rel!==undefined){S.rel=true;$('#rn').textContent='Сайт отмечен как выпущенный. Ссылка: atelier.example';return toast('Сайт выпущен')}
 if(d.ex){$('#out').textContent=d.ex==='json'?JSON.stringify(data(),null,2):snap();return}
 if(d.copy!==undefined){const v=$('#out').textContent;const sel=()=>{const r=document.createRange();r.selectNodeContents($('#out'));const s=getSelection();s.removeAllRanges();s.addRange(r);toast('Текст выделен, скопируйте его')};try{navigator.clipboard.writeText(v).then(()=>toast('Скопировано'),sel)}catch(_){sel()}return}
 if(d.rep){const v=t.previousElementSibling.value.trim();if(v){S.I[d.rep]=v;render()}else toast('Вставьте ссылку на изображение')}});
function reopen2(){$('#sc').classList.add('on');$('#dCart').classList.add('on')}
render();
