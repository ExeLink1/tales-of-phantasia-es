'use strict';
(() => {
  const forum=one('#foro'), form=one('#write-post'), feed=one('#board-feed'), notices=one('#board-status');
  const first=one('#original'), responses=one('#posts'), more=one('#load-next'), upload=one('#upload-images');
  const list=one('#open-list'), create=one('#open-new'), back=one('#thread-back'), picker=one('#add-images'), submit=one('#publish');
  const err=one('#form-error'), previews=one('#previews'), details=one('#detalle-imagen');
  const cards=new Map(all('#catalog-results .game').map(el=>[el.id,el]));
  const field=name=>form.elements.namedItem(name);
  const icon=name=>'<svg class="ic" aria-hidden="true"><use href="#i-'+name+'"/></svg>';
  const date=new Intl.DateTimeFormat('es-AR',{dateStyle:'medium',timeStyle:'short'});
  const el=(tag,cls='',txt='')=>{
    const node=document.createElement(tag);
    if(cls)node.className=cls;
    if(txt)node.textContent=txt;
    return node;
  };
  function action(label,fn,cls='soft-link'){
    const button=el('button',cls,label);
    button.type='button';
    button.addEventListener('click',fn);
    return button;
  }
  // El acceso público a un reporte termina en la confirmación privada.
  const reportGuide=one('#report-guide'), done=one('#report-done'), romDialog=one('#rom-dialog');
  for(const [id,card] of cards){
    const holder=one('.game-info',card);
    if(!holder)continue;
    const bar=el('div','report-bar'), report=el('button','soft-link');
    report.type='button';report.dataset.group=id;report.dataset.view='new';
    report.setAttribute('aria-haspopup','dialog');
    report.innerHTML=icon('bug')+'Reportar un error';
    bar.append(report);
    if(card.dataset.required&&card.dataset.base){
      const info=el('button','rom-link');
      info.type='button';info.dataset.rom=id;info.setAttribute('aria-haspopup','dialog');
      info.setAttribute('aria-label','Versión requerida para '+card.dataset.title+' · '+card.dataset.required);
      info.append(el('span','',card.dataset.required));
      info.insertAdjacentHTML('beforeend',icon('chevron'));
      bar.append(info);
    }
    holder.append(bar);
    const link=el('button','soft-link',card.dataset.title);
    link.dataset.group=id;link.dataset.view='new';link.setAttribute('aria-haspopup','dialog');
    one('#report-choices').append(link);
  }
  bind('[data-rom]',e=>{
    const btn=e.currentTarget, card=cards.get(btn.dataset.rom);
    const template=document.getElementById('base-'+card.dataset.base);
    if(!template)return;
    one('.rom-context',romDialog).textContent=card.dataset.title+' · '+card.dataset.version;
    one('#rom-details').replaceChildren(template.content.cloneNode(true));
    const code=one('.rom-sha',romDialog);
    if(code){
      if(code.dataset.from)code.textContent=document.getElementById(code.dataset.from).textContent;
      one('.hash button',romDialog).onclick=async()=>{
        const state=one('[role="status"]',romDialog);
        try{
          await navigator.clipboard.writeText(code.textContent);
          state.textContent='Huella copiada.';
        }catch{
          const range=document.createRange();
          range.selectNodeContents(code);
          const selection=window.getSelection();
          selection.removeAllRanges();selection.addRange(range);
          state.textContent='Seleccionamos la huella para que puedas copiarla.';
        }
      };
    }
    openDialog(romDialog,btn);
  });
  bind('.to-install',e=>{
    dismiss(e.currentTarget.closest('dialog'));
    // Incluso si la URL ya termina en #instalacion.
    one('#instalacion').scrollIntoView({block:'start'});
  });

  let group='', request=false, topic=null, serial=0, cursor=null, images=[], saving=false;
  const drafts=new Map();
  const server=document.querySelector('meta[name="exelink-comunidad"]')?.content||'';
  const standalone=!!server && server!==location.origin;
  function openOnServer(parent){
    if(!standalone)return;
    const anchor=el('a','soft-link','Abrir en ExeLink Studio');
    anchor.href=server+'/#'+(request?(topic||form.hidden?'ver-pedidos':'nuevo-pedido'):'error-'+group);
    anchor.target='_blank';anchor.rel='noopener noreferrer';
    parent.append(anchor);
  }
  async function api(params,body){
    const options=body?{method:'POST',body,headers:{'X-ExeLink':'comunidad'}}:{};
    let res, data;
    try{
      if(standalone)options.credentials='omit';
      res=await fetch(server+'/api/comunidad'+(params?'?'+new URLSearchParams(params):''),options);
      data=await res.json();
    }catch{
      throw new Error('No pudimos conectarnos. Revisá la conexión y volvé a intentar.');
    }
    if(!res.ok)throw new Error(data.error||'No se pudo completar la operación.');
    return data;
  }
  async function totals(){
    try{
      const {counts}=await api({counts:1});
      for(const span of all('[data-threads]')){
        const value=counts.find(c=>c.board===span.dataset.threads)?.total;
        span.textContent=value?String(value):'';
      }
    }catch{/* No mostrar ceros si no hay conexión. */}
  }
  function drawPreviews(){
    previews.replaceChildren();
    previews.hidden=!images.length;
    picker.disabled=images.length>=3;
    for(const item of images){
      const frame=el('div'),img=el('img');
      img.src=item.url;img.alt='Vista previa de '+item.file.name;
      const rm=action('',()=>{
        images=images.filter(i=>i!==item);
        URL.revokeObjectURL(item.url);err.textContent='';drawPreviews();
      },'icon-btn');
      rm.setAttribute('aria-label','Quitar '+item.file.name);
      rm.innerHTML=icon('close');
      frame.append(img,rm);previews.append(frame);
    }
  }
  const clearPics=()=>{images.forEach(i=>URL.revokeObjectURL(i.url));images=[];drawPreviews()};
  picker.onclick=()=>upload.click();
  upload.addEventListener('change',async()=>{
    const current=serial,added=[...upload.files];upload.value='';err.textContent='';
    if(!added.length)return;
    if(added.length+images.length>3){err.textContent='Podés adjuntar hasta 3 imágenes. Quitá alguna para agregar otra.';return}
    if(added.some(file=>!/^image\/(png|jpeg|webp)$/i.test(file.type)||!file.size||file.size>4*1024*1024)){
      err.textContent='Elegí archivos PNG, JPG o WebP de hasta 4 MB cada uno.';return;
    }
    const fresh=added.map(file=>({file,url:URL.createObjectURL(file)}));
    picker.disabled=submit.disabled=true;
    try{
      await Promise.all(fresh.map(item=>{const img=new Image();img.src=item.url;return img.decode()}));
      if(current!==serial){fresh.forEach(i=>URL.revokeObjectURL(i.url));return}
      images.push(...fresh);
    }catch{
      fresh.forEach(i=>URL.revokeObjectURL(i.url));
      if(current===serial)err.textContent='No pudimos leer una de las capturas. Probá con otra imagen.';
    }finally{
      if(current===serial){submit.disabled=false;drawPreviews()}
    }
  });
  function configureForm(){
    one('#post-notice').textContent=request
      ? 'Tu alias, tu mensaje y tus capturas serán públicos. Evitá incluir datos personales.'
      : 'Solo el responsable de ExeLink Studio podrá leer tu reporte y ver las capturas. Evitá incluir datos personales.';
    const card=cards.get(group),future=card?.dataset.state==='proximo';
    one('.post-fields').hidden=!!topic;
    for(const name of ['title','platform','version'])field(name).disabled=!!topic || (name==='version' && request);
    one('#version-field').hidden=request;
    one('#topic-field span').textContent=request?'Nombre del juego':'Título del error';
    field('title').placeholder=request?'Escribí el título original':'Ej. El diálogo se corta en la tienda';
    one('#device-field span').textContent=request?'Consola o plataforma':'Consola o emulador';
    field('platform').placeholder=request?'Ej. GBA, PSP, 3DS o PC':future?'Ej. GBA o mGBA':'Ej. PPSSPP en Android';
    field('version').value=card?.dataset.version||'En traducción';
    one('#version-field span').textContent=future?'Estado del proyecto':'Versión del parche';
    one('#message-field span').textContent=topic?'Tu comentario':request?'¿Por qué querés jugarlo en español?':'¿Qué pasó?';
    field('message').placeholder=topic?'Sumá un dato o contá tu experiencia…':request?'Contame qué te atrae de este juego.':'¿En qué parte estabas? Contame qué hiciste y qué viste en pantalla.';
    field('message').rows=topic?3:4;
    one('#publish span').textContent=topic?'Publicar comentario':request?'Publicar pedido':'Enviar reporte';
    form.hidden=false;
    const draft=drafts.get(group+'/'+(topic||'nuevo'));
    if(draft){
      for(const [k,v] of Object.entries(draft.fields))field(k).value=v;
      images=draft.images;drafts.delete(group+'/'+(topic||'nuevo'));drawPreviews();
    }
  }
  function leaveForm(discard=false){
    if(!discard&&!form.hidden&&(field('message').value||field('title').value||field('platform').value||images.length)){
      drafts.set(group+'/'+(topic||'nuevo'),{fields:Object.fromEntries(new FormData(form)),images});images=[];
    }
    clearPics();form.reset();form.hidden=true;err.textContent='';submit.disabled=false;
  }
  function picture(src,idx){
    if(standalone&&src.startsWith('/api/comunidad?'))src=server+src;
    const img=el('img'),btn=action('',()=>{
      if(standalone)one('img',details).crossOrigin='anonymous';
      one('img',details).src=src;details.showModal();details.scrollTop=0;
    },'capture');
    if(standalone)img.crossOrigin='anonymous';
    img.loading='lazy';img.alt='Ampliar captura '+(idx+1);img.src=src;
    btn.append(img);
    return btn;
  }
  function renderPost(post,isList){
    const article=el('article','post');
    article.dataset.post=post.id;
    const by=el('div','byline');
    by.append(el('b','',post.author),el('time','',date.format(new Date(post.created))));
    article.append(by);
    if(post.title){
      const title=el('h3','',post.title);
      if(isList)title.replaceChildren(action(post.title,()=>show('thread',post.id),'thread-link'));
      article.append(title,el('span','post-details',[post.platform,post.version].filter(Boolean).join(' · ')));
    }
    article.append(el('p','post-text',post.message));
    if(post.images.length){
      const grid=el('div','pictures');
      post.images.forEach((src,i)=>grid.append(picture(src,i)));
      article.append(grid);
    }
    if(isList){
      const n=post.replies;
      const link=action(n===0?'Comentar':n===1?'Ver 1 comentario':'Ver '+n+' comentarios',()=>show('thread',post.id),'soft-link thread-go');
      link.insertAdjacentHTML('afterbegin',icon('chat'));article.append(link);
    }
    return article;
  }
  function notice(text='',mode=''){
    notices.textContent=text;
    notices.className=mode;
  }
  async function loadPage(previous=false,success='',focusId=null){
    if(group!=='pedidos')return;
    const current=serial;
    if(!previous)notice(success||'Cargando…',success?'ok':'');
    else more.disabled=true;
    try{
      const data=await api({board:group,...(topic?{topic}:{}),...(previous?{before:cursor}:{})});
      if(current!==serial)return;
      notice(success,success?'ok':'');
      feed.hidden=false;
      cursor=data.before;
      more.hidden=!cursor;
      more.textContent=topic?'Ver comentarios anteriores':'Ver más';
      if(topic&&!previous){
        first.replaceChildren(renderPost(data.head,false));
        configureForm();
        one('#post-label').hidden=false;
      }
      const fragment=document.createDocumentFragment();
      for(const post of topic?[...data.items].reverse():data.items)fragment.append(renderPost(post,!topic));
      if(topic)responses.prepend(fragment);else responses.append(fragment);
      if(!data.items.length&&!previous){
        const blank=el('div','board-empty');
        if(topic)blank.append(el('p','','Todavía no hay comentarios.'));
        else{
          blank.innerHTML=icon('spark');
          blank.append(el('h3','','Todavía no hay pedidos'),
            el('p','','¿Qué historia te gustaría descubrir en español?'),
            action('Pedir traducción',()=>show('new'),'btn glass'));
        }
        responses.append(blank);
      }
      if(focusId)one('[data-post="'+focusId+'"]',responses)?.scrollIntoView({block:'nearest'});
    }catch(error){
      if(current!==serial)return;
      notice((success?success+' ':'')+error.message,'fail');
      notices.append(action('Volver a intentar',()=>loadPage(previous,success,focusId)));
      openOnServer(notices);
    }finally{if(current===serial)more.disabled=false}
  }
  function show(view,id=null,success='',focusId=null){
    if(saving)return;
    serial++;
    leaveForm();topic=id;cursor=null;
    feed.hidden=more.hidden=one('#post-label').hidden=true;
    more.disabled=false;first.replaceChildren();responses.replaceChildren();notice();
    done.hidden=true;
    one('.board-switch').hidden=!request||!!topic;
    back.hidden=!request||!topic;
    reportGuide.open=false;
    reportGuide.hidden=request;
    list.setAttribute('aria-pressed',String(view==='list'));
    create.setAttribute('aria-pressed',String(view==='new'));
    if(!request||view==='new')configureForm();else loadPage(false,success,focusId);
    forum.scrollTop=0;
    if(forum.open)(topic?back:view==='new'?create:list).focus({preventScroll:true});
  }
  bind('[data-group]',e=>{
    e.preventDefault();
    if(saving)return;
    const btn=e.currentTarget;
    group=btn.dataset.group;request=group==='pedidos';
    const card=cards.get(group),pic=one('.board-picture img');
    pic.hidden=request;
    if(card)pic.src=one('.art',card).src;
    one('#section-type').textContent=request?'Comunidad':'Reporte privado · '+card.dataset.console;
    one('#foro-title').textContent=request?'Pedidos de traducción':card.dataset.title;
    if(card){
      const available=card.dataset.state==='disponible';
      one('.report-methods').hidden=!available;
      one('.report-base').textContent=card.dataset.base==='psp-jp'
        ? 'Usá la ISO japonesa limpia de Narikiri Dungeon X (ULJS00293) y el parche .xdelta de '+card.dataset.title+'. Empezá siempre desde el original, incluso si vas a instalar los dos juegos.'
        : card.dataset.required||'Este parche está en preparación. Cuando salga la beta, revisá la versión de la ROM en esta ficha. Conservá tu original y aplicá el parche a una copia con una herramienta compatible.';
      one('.to-install',reportGuide).textContent=available?'Ver la guía y descargar el aplicador':'Ver la guía general de instalación';
    }
    list.textContent='Ver pedidos';
    create.textContent='Nuevo pedido';
    one('#thread-back span').textContent='Volver a los pedidos';
    show(btn.dataset.view);
    if(btn.id==='suggest-empty'&&!field('title').value)field('title').value=one('#q').value.trim();
    openDialog(forum,btn);
  });
  forum.addEventListener('close',()=>{serial++;leaveForm();topic=null});
  list.onclick=back.onclick=()=>show('list');
  create.onclick=()=>show('new');
  more.onclick=()=>loadPage(true);
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    if(saving||submit.disabled)return;
    err.textContent='';
    for(const control of all('[required]',form)){
      if(!control.disabled&&!control.value.trim()){err.textContent='Completá este campo.';control.focus();return}
    }
    const body=new FormData(form),current=serial;
    body.set('board',group);
    if(topic)body.set('parent',String(topic));
    images.forEach(({file})=>body.append('images',file));
    const label=one('#publish span'),normal=label.textContent;
    const draftId=group+'/'+(topic||'nuevo');
    saving=submit.disabled=true;label.textContent='Enviando…';
    try{
      const saved=await api(null,body);
      saving=false;if(request)totals();
      if(current!==serial){
        drafts.get(draftId)?.images.forEach(i=>URL.revokeObjectURL(i.url));drafts.delete(draftId);return;
      }
      if(!request){
        leaveForm(true);
        reportGuide.hidden=true;
        done.hidden=false;
        notice('¡Gracias! El reporte se envió en privado a ExeLink Studio.','ok');
        forum.scrollTop=0;
        done.focus({preventScroll:true});
        return;
      }
      const success=topic?'Comentario publicado.':'¡Gracias! Tu pedido ya está publicado.';
      leaveForm(true);
      show('thread',saved.topic,success,topic?saved.id:null);
    }catch(error){if(current===serial){err.textContent=error.message;openOnServer(err)}}
    finally{saving=submit.disabled=false;label.textContent=normal}
  });
  totals();
  // El enlace alternativo abre un formulario vacío. Nunca lleva datos personales.
  if(!standalone){
    const openFromLink=()=>{
      const hash=location.hash.slice(1);
      if(hash==='ver-pedidos'||hash==='nuevo-pedido'){
        one('.ask-buttons [data-view="'+(hash==='ver-pedidos'?'list':'new')+'"]')?.click();
      }else if(hash.startsWith('error-')){
        const card=cards.get(hash.slice(6));
        if(card)one('[data-group]',card)?.click();
      }
    };
    openFromLink();
    window.addEventListener('hashchange',openFromLink);
  }
})();
