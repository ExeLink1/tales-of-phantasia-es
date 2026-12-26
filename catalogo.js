'use strict';
(() => {
  const icon = id => '<svg aria-hidden="true" class="ic"><use href="#i-'+id+'"/></svg>';
  const field = one('#q'), select = one('#availability'), platforms = one('#platforms');
  const savedFilter = one('.saved-only'), counts = one('#results-info'), clear = one('#clear-all');
  const catalog = one('#descargas'), coming = one('#proximos'), empty = one('.empty');
  const storageKey = 'exelink.guardados.1';
  const normalize = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .replace(/[^a-z0-9]+/g, ' ').trim();
  const terms = text => normalize(text)
    .replace(/\b(?:game ?boy advance|gba)\b/g,'gba')
    .replace(/\bplay ?station portable\b/g,'psp')
    .replace(/\b(?:narikiri dungeon |narikiri |nd)(ii|iii)\b/g,(_,n)=>'narikiri '+n.length)
    .replace(/\b(?:2 y 3|2 3)\b/g,'nd23')
    .replace(/\b(?:de|del|para|los|el|la|en|y)\b/g,' ')
    .split(/\s+/).filter(Boolean);
  const loadList = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      return new Map(Array.isArray(saved) ? saved : []);
    } catch {return new Map()}
  };
  let list = loadList(), platform = '', savedOnly = false;
  const cards = all('#catalog-results .game').map(node => {
    const data = node.dataset;
    const series = one('.game-title p',node).textContent;
    const status = data.state === 'disponible' ? 'disponible disponibles descargable' : 'proximo proximos en traduccion en desarrollo proximamente';
    const words = new Set(normalize([data.title,series,data.console,data.tags,status,'espanol latino'].join(' ')).split(' '));
    const save = document.createElement('button');
    save.className = 'save-game';
    save.innerHTML = icon('bookmark');
    one('.poster',node).append(save);
    return {node, save, id:node.id, title:data.title, platform:data.console, status:data.state,
      words:[...words], version:data.version || data.state, titleWords:normalize(data.title+' '+series).split(' ')};
  });
  const consoles = [...new Set(cards.map(c=>c.platform))];
  const chips = ['',...consoles].map(name => {
    const button = document.createElement('button');
    button.dataset.platform = name;
    button.setAttribute('aria-controls','catalog-results');
    button.innerHTML = icon(!name?'grid':['PSP','GBA'].includes(name)?name.toLowerCase():'pad')+'<span></span><b></b>';
    one('span',button).textContent = name || 'Todos';
    button.title = ({GBA:'Game Boy Advance', PSP:'PlayStation Portable'})[name] || name || 'Todas las consolas';
    platforms.append(button);
    button.addEventListener('click', () => {
      platform = name === platform ? '' : name;
      update();
    });
    return button;
  });

  function writeURL(){
    const url = new URL(location.href);
    const filters = {consola: platform.toLowerCase(), estado:select.value, q:field.value.trim(), guardados:savedOnly?'1':''};
    for(const [key,val] of Object.entries(filters)) val ? url.searchParams.set(key,val) : url.searchParams.delete(key);
    url.hash = 'descargas';
    if (location.href !== url.href) {
      try {history.replaceState(null,'',url)} catch {}
    }
  }
  function readURL(){
    const p = new URLSearchParams(location.search);
    platform = consoles.find(c=>c.toLowerCase()===(p.get('consola')||'').toLowerCase()) || '';
    field.value = (p.get('q')||'').slice(0,field.maxLength);
    savedOnly = p.get('guardados')==='1';
    select.value = ['disponible','proximo'].includes(p.get('estado'))?p.get('estado'):'';
    update(false);
  }
  function formatCount(n, one, many){return n+' '+(n===1?one:many)}
  function storeList(message){
    try{
      localStorage.setItem(storageKey, JSON.stringify(Array.from(list)));
      notify(message);
    }catch{notify('El navegador solo permite guardar esta lista hasta que salgas de la página.')}
  }
  function reset(keepQuery=false){
    if(!keepQuery) field.value='';
    platform = ''; savedOnly = false; select.value='';
    update();
  }
  function goToCatalog(focus=false){
    catalog.scrollIntoView({block:'start',behavior: focus ? 'instant' : 'auto'});
    if(focus) field.focus({preventScroll:true});
  }
  function markSaved(card){
    const saved=list.has(card.id);
    const changed=saved && list.get(card.id)!==card.version;
    card.save.setAttribute('aria-pressed',String(saved));
    card.save.title=(saved?'Quitar de guardados: ':'Guardar ')+card.title;
    card.save.setAttribute('aria-label',card.save.title);
    card.node.classList.toggle('changed',changed);
    const notice = one('.update-note',card.node);
    if(notice) notice.hidden=!changed;
  }
  function addNews(card){
    const {node,title}=card, d=node.dataset;
    const anchor = one('.meta a',node);
    if (!anchor || !d.changes) return;
    const label = document.createElement('button');
    label.className='news';
    label.setAttribute('aria-haspopup','dialog');
    label.textContent='Qué cambió en '+card.version;
    const note=document.createElement('button');
    note.className='update-note';
    note.hidden=true;
    note.textContent='Nueva versión disponible';
    one('.game-info',node).prepend(note);
    const showNews = event=>{
      one('#release-name').textContent=title+' · '+card.version;
      one('#what-changed').textContent=d.changes;
      const date = new Intl.DateTimeFormat('es-AR',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(d.date));
      one('.release-info').textContent = card.platform+' · '+date+' · '+d.size;
      one('#notes').href=anchor.href;
      one('#release-file').href=one('.get',node).href;
      one('#release-file span').textContent='Descargar '+card.version;
      const wasNew = !note.hidden;
      openDialog(one('#novedad'),event.currentTarget===note ? label : event.currentTarget);
      if(wasNew) {
        list.set(card.id,card.version);
        storeList('Versión actualizada en Guardados');
        markSaved(card);
      }
    };
    note.addEventListener('click',showNews);
    label.addEventListener('click',showNews);
    const versionLink=one('.tags a',node);
    if(versionLink){
      versionLink.setAttribute('aria-haspopup','dialog');
      versionLink.addEventListener('click',event=>{
        event.preventDefault();
        showNews(event);
      });
    }
    anchor.replaceWith(label);
  }
  for (const card of cards) {
    addNews(card);
    const span=one('.tags span',card.node);
    const tag=document.createElement('button');
    tag.className='console-tag';
    tag.textContent=span.textContent;
    tag.setAttribute('aria-label','Ver todos los juegos de '+card.platform);
    span.replaceWith(tag);
    tag.addEventListener('click',()=>{
      platform=card.platform; savedOnly=false; field.value=''; select.value='';
      update();goToCatalog();
      chips.find(b=>b.dataset.platform===platform).focus({preventScroll:true});
    });
    card.save.addEventListener('click',()=>{
      const wasSaved=list.delete(card.id);
      if(!wasSaved) list.set(card.id,card.version);
      storeList(wasSaved ? 'Quitaste '+card.title+' de Guardados.' : 'Guardaste '+card.title+' en este navegador.');
      update(false);
      if(card.node.hidden) savedFilter.focus({preventScroll:true});
    });
  }
  // Acepta una letra cambiada, repetida, ausente o dos letras vecinas invertidas.
  function near(a,b){
    if(a.length<4||Math.abs(a.length-b.length)>1)return false;
    if(a.length<b.length)[a,b]=[b,a];
    let k=0;
    while(k<b.length&&a[k]===b[k])k++;
    if(a.length>b.length)return a.slice(k+1)===b.slice(k);
    return a.slice(k+1)===b.slice(k+1) ||
      (a[k]===b[k+1] && a[k+1]===b[k] && a.slice(k+2)===b.slice(k+2));
  }
  const includes = (card,word) => card.words.some(w=>word.length===1 || /^\d+$/.test(word)?w===word:w.startsWith(word));
  const matches = (card,query) => query.every(word=>includes(card,word));
  let recover = () => reset();
  function showEmpty(query,allMatches){
    const title=one('#empty-title'), message=one('#empty-message'), next=one('#again');
    const suggest=one('#suggest-empty');
    recover=()=>reset();
    suggest.hidden=false;
    next.textContent='Ver todo el catálogo';
    if(savedOnly && !cards.some(c=>list.has(c.id))){
      title.textContent='Todavía no guardaste juegos';
      message.textContent='Tocá el marcador de una portada para guardarla en este navegador y volver a encontrarla sin cuenta.';
      suggest.hidden=true;
    } else if (platform && select.value && allMatches.some(c=>c.platform===platform&&(!savedOnly||list.has(c.id)))) {
      const target=allMatches.filter(c=>c.platform===platform&&(!savedOnly||list.has(c.id)));
      title.textContent=select.value==='disponible'?'Estos parches todavía están en traducción':'Ya podés jugar en español';
      message.textContent=target.map(c=>c.title).join(' y ')+(target.length===1?' está':' están')+' en el catálogo de '+platform+'.';
      next.textContent='Ver '+formatCount(target.length,'juego','juegos')+' de '+platform;
      suggest.hidden=true;
      recover=()=>{select.value='';update()};
    } else if(allMatches.length) {
      const systems=[...new Set(allMatches.map(c=>c.platform))];
      title.textContent='Hay coincidencias fuera de tus filtros';
      message.textContent=allMatches.length===1 ?
        allMatches[0].title+' está en '+allMatches[0].platform+(allMatches[0].status==='proximo'?' y sigue en traducción.':'.') :
        'Podés encontrar '+formatCount(allMatches.length,'juego','juegos')+' en '+systems.join(' y ')+'.';
      suggest.hidden=true;
      next.textContent=field.value.trim()?'Quitar filtros y conservar la búsqueda':'Ver todo el catálogo';
      recover=()=>reset(true);
    } else {
      const alt=cards.find(card=>query.length && query.every(w=>includes(card,w)||card.titleWords.some(x=>near(x,w))));
      title.textContent=alt?'¿Buscabas '+alt.title+'?':'No encontramos ese juego';
      message.textContent=alt?'Hay un título parecido en '+alt.platform+'.':'Probá con el nombre de la saga o la consola. Si todavía no está, podés proponerlo.';
      if(alt){
        next.textContent='Ver '+alt.title;
        recover=()=>{field.value=alt.title;reset(true)};
      }
    }
  }
  function update(sync=true) {
    const query = terms(field.value);
    const allMatches=cards.filter(c=>matches(c,query));
    const pool=allMatches.filter(c=>(!savedOnly||list.has(c.id))&&(!select.value||select.value===c.status));
    const visible=pool.filter(c=>!platform||platform===c.platform);
    const ready=visible.filter(c=>c.status==='disponible').length;
    const future=visible.length-ready;
    const active=!!(platform || field.value || select.value || savedOnly);
    for(const chip of chips){
      const name=chip.dataset.platform;
      const n=name?pool.filter(c=>c.platform===name).length:pool.length;
      chip.setAttribute('aria-pressed',String(name===platform));
      one('b',chip).textContent=n;
      chip.classList.toggle('no-match',!n);
    }
    cards.forEach(c=>{
      c.node.hidden=!visible.includes(c);
      markSaved(c);
    });
    one('.released').hidden=!ready;
    coming.hidden=!future;
    one('.guide-pick').hidden=ready<2;
    empty.hidden=!!visible.length;
    if(!visible.length)showEmpty(query,allMatches);
    const total=cards.filter(c=>list.has(c.id)).length;
    one('#num-saved').textContent=total;
    savedFilter.setAttribute('aria-pressed',String(savedOnly));
    savedFilter.setAttribute('aria-label','Guardados en este navegador, '+total);
    one('#clear-q').hidden=!field.value;
    one('kbd').hidden=!!field.value;
    clear.hidden=!active;
    select.parentElement.classList.toggle('filtered',!!select.value);
    counts.textContent=ready&&future?formatCount(ready,'disponible','disponibles')+' · '+future+' en traducción':ready?
      formatCount(ready,'disponible','disponibles'):future?future+' en traducción':'Sin resultados';
    one('.browse-info').dataset.total=formatCount(visible.length,'juego','juegos');
    one('.browse-info').classList.toggle('applied',active);
    one('.games',coming).classList.toggle('single',future===1);
    one('.released .games').classList.toggle('single',ready===1);
    if(sync)writeURL();
    highlight();
  }
  bind('#again',()=>{recover();goToCatalog();chips.find(b=>b.dataset.platform===platform).focus({preventScroll:true})});
  bind('#clear-all',()=>{reset();goToCatalog();chips[0].focus({preventScroll:true})});
  bind('#clear-q',()=>{field.value='';update();field.focus()});
  bind('.saved-only',()=>{savedOnly=!savedOnly;update()});
  bind('.promo,[data-cover]',e=>{
    const card=e.currentTarget.closest('.game')||document.getElementById(e.currentTarget.dataset.cover);
    const dialog=one('#anuncio'), image=one('img',dialog);
    one('#anuncio-t').textContent=card.dataset.title;
    image.src=one('.art',card).src;
    image.alt='Portada de Tales of the World · '+card.dataset.title+' para '+card.dataset.console;
    openDialog(dialog,e.currentTarget);
  });
  bind('.to-search',()=>{openMenu(false);goToCatalog(true)});
  bind('a[href="#proximos"]',()=>{if(coming.hidden)reset()});
  bind('.install a[href="#descargas"]',()=>{if(one('.released').hidden)reset()});
  bind('.hero a[href="#descargas"]',()=>reset());
  field.addEventListener('input',()=>update());
  select.addEventListener('change',()=>update());
  field.addEventListener('keydown',e=>{
    if(e.key==='Enter'){e.preventDefault();field.blur();goToCatalog()}
    if(e.key==='Escape'){e.preventDefault();field.value='';update()}
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!one('dialog[open]')&&!e.target.closest('input,select,textarea,[contenteditable]')){
      e.preventDefault();goToCatalog(true);
    }
  });
  window.addEventListener('storage',event=>{if(event.key===storageKey||!event.key){list=loadList();update(false)}});
  window.addEventListener('popstate',readURL);
  function fitHint(){field.placeholder=innerWidth<500?'Buscá un juego…':'Buscá por juego, saga o personaje'}
  fitHint();window.addEventListener('resize',fitHint);
  one('#buscar').hidden=false;one('.to-search').hidden=false;
  readURL();
})();
