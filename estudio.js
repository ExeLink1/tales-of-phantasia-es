'use strict';
// La galería reutiliza las miniaturas y los enlaces de las fichas.
const one = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];
const bind = (selector, action) => all(selector).forEach(el => el.addEventListener('click', action));
const menu = one('#menu');
const menuBtn = one('.menu-trigger');
function openMenu(open) {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}
menuBtn.addEventListener('click', () => openMenu(!menu.classList.contains('open')));
document.addEventListener('click', e => {
  if (!menuBtn.contains(e.target)) openMenu(false);
});
document.addEventListener('focusin', e => {
  if (!one('#barra').contains(e.target)) openMenu(false);
});
const links = all('#menu a');
let pending = false;
function highlight(){
  let current;
  for (const link of links) {
    const section=one(link.hash);
    if (section && !section.hidden && section.getBoundingClientRect().top <= 145) current = link;
  }
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 8) current = links.at(-1);
  for (const link of links) {
    if (current === link) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
  pending = false;
}
window.addEventListener('scroll', () => {
  if (!pending) requestAnimationFrame(highlight);
  pending = true;
}, {passive:true});
highlight();

function systemTab(name){
  all('[data-os]').forEach(el => el.hidden = el.dataset.os !== name);
  all('[data-system]').forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.system === name)));
}
bind('[data-system]', e => systemTab(e.currentTarget.dataset.system));
if (/Android/i.test(navigator.userAgent)) systemTab('android');

const gallery = one('#galeria');
const guide = one('#ayuda');
const share = one('#compartir');
let game, position, trigger;
function openDialog(dialog, button) {
  if (button) trigger = button;
  dialog.showModal();
  dialog.scrollTop = 0;
}
function dismiss(dialog) {
  dialog.close();
  if(trigger?.isConnected) trigger.focus({preventScroll:true});
}
bind('.dismiss', e => dismiss(e.currentTarget.closest('dialog')));
for (const modal of all('dialog')) {
  modal.addEventListener('click', e => { if(e.target === modal) dismiss(modal); });
  modal.addEventListener('cancel', e => { e.preventDefault(); dismiss(modal); });
}
bind('.guide-pick', e => openDialog(guide, e.currentTarget));
const editions = Object.create(null);
const gameButtons = one('.edition');
gameButtons.replaceChildren();
for (const card of all('.game[data-state="disponible"]')) {
  const meta = card.dataset;
  const shots = all('.shots img', card).map(image => ({
    src: image.getAttribute('src'),
    title: image.dataset.caption || image.alt.split(' de ' + meta.title)[0],
    alt: image.alt
  }));
  if (!shots.length) continue;
  editions[card.id] = {
    title:meta.title, version:meta.version, size:meta.size, text:meta.features,
    patch:one('.get', card).getAttribute('href'), shots
  };
  const btn = document.createElement('button');
  btn.dataset.game = card.id;
  btn.textContent = meta.title;
  gameButtons.append(btn);
}
const screenImage = one('#screen');
function setShot(key, index) {
  const item = editions[key];
  game = key;
  position = (index + item.shots.length) % item.shots.length;
  const img = item.shots[position];
  if (all('[data-index]', gallery).length !== item.shots.length) {
    all('[data-index]', gallery).forEach(b => b.remove());
    item.shots.forEach((_,i) => {
      const b = document.createElement('button');
      b.dataset.index = i;
      b.setAttribute('aria-label','Ver captura ' + (i+1));
      one('.next',gallery).before(b);
    });
  }
  screenImage.src = img.src;
  screenImage.alt = img.alt;
  one('#screen-name').textContent = img.title + ' · ' + item.version;
  one('#features').textContent = item.text;
  one('#selected').href = item.patch;
  one('#selected span').textContent = 'Descargar · ' + item.size;
  one('#selected').setAttribute('aria-label','Descargar parche de ' + item.title + ' ' + item.version + ', ' + item.size);
  for (const btn of all('[data-game]')) btn.setAttribute('aria-pressed', String(key === btn.dataset.game));
  for (const btn of all('[data-index]')) btn.setAttribute('aria-pressed', String(position === Number(btn.dataset.index)));
}
bind('[data-open]', e => {
  const btn = e.currentTarget;
  const fromGuide = guide.open;
  if (fromGuide) guide.close();
  setShot(btn.dataset.open, Number(btn.dataset.shot));
  openDialog(gallery, fromGuide ? null : btn);
});
bind('[data-game]', e => setShot(e.currentTarget.dataset.game, 0));
one('.dots').addEventListener('click',e=>{
  const dot = e.target.closest('[data-index]');
  if(dot) setShot(game, Number(dot.dataset.index));
});
bind('.prev', () => setShot(game,position-1));
bind('.next', () => setShot(game,position+1));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    openMenu(false);
    menuBtn.focus();
  }
  if(!gallery.open) return;
  if(e.key === 'ArrowRight') setShot(game, position+1);
  if(e.key === 'ArrowLeft') setShot(game, position-1);
});
let origin;
screenImage.addEventListener('touchstart', e => {
  origin = e.touches.length === 1 ? e.touches[0] : null;
}, {passive:true});
screenImage.addEventListener('touchend', e => {
  if(!origin || e.changedTouches.length !== 1) return;
  const end = e.changedTouches[0];
  const distance = end.clientX - origin.clientX;
  if(Math.abs(distance)>42 && Math.abs(distance)>Math.abs(end.clientY-origin.clientY)*1.6) {
    setShot(game,position+(distance<0?1:-1));
  }
  origin = null;
}, {passive:true});

let timer;
function notify(text) {
  clearTimeout(timer);
  one('#status').textContent = text;
  timer = setTimeout(() => one('#status').textContent = '',3500);
}
bind('.copy-hash', async () => {
  const hash = one('#huella');
  try {
    await navigator.clipboard.writeText(hash.textContent);
    notify('Huella copiada');
  } catch {
    const range = document.createRange();
    range.selectNodeContents(hash);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    notify('Seleccionamos la huella para que puedas copiarla.');
  }
});
// Compartir siempre usa la URL estable de la ficha o la portada del estudio.
// Ni los filtros del visitante ni el archivo de la versión forman parte del enlace.
const address=one('input',share);
const sendLink=one('.native-share',share);
const copyHint=one('#copy-hint',share);
let messageToShare;
bind('.share', e=>{
  const button=e.currentTarget;
  const card=button.closest('.game')||document.getElementById(button.dataset.shareId||'');
  const link=card?one('.game-link',card).href:new URL(document.documentElement.dataset.root||'/',location.href).href;
  const title=card?one('.game-title p',card).textContent+' · '+card.dataset.title:'ExeLink Studio';
  const caption=card?
    [card.dataset.console,card.dataset.version,card.dataset.state==='disponible'?'Parche gratis en español latino':'Traducción en curso'].filter(Boolean).join(' · '):
    'Traducciones de PSP y GBA en español latino';
  one('#sharetitle').textContent=card?'Compartir traducción':'Compartir el proyecto';
  one('#share-name').textContent=title;
  one('#share-info').textContent=caption;
  const art=one('.share-preview img');
  art.src=card?.dataset.preview||(document.documentElement.dataset.root||'/')+'assets/social/hero-v06.jpg';
  art.alt=card?'Portada de '+card.dataset.title:'ExeLink Studio';
  address.value=link;
  messageToShare={title,text:title+' · '+caption,url:link};
  copyHint.textContent='';
  sendLink.hidden=typeof navigator.share!=='function';
  openDialog(share,button);
});
sendLink.addEventListener('click',async()=>{
  try{
    await navigator.share(messageToShare);
    if(share.open)dismiss(share);
  }catch(error){
    if(error.name!=='AbortError')copyHint.textContent='Podés copiar el enlace y pegarlo en tu aplicación.';
  }
});
address.addEventListener('click',()=>address.select());
bind('.copy-project',async()=>{
  try{
    await navigator.clipboard.writeText(address.value);
    dismiss(share);
    notify('Enlace de ExeLink Studio copiado');
  }catch{
    address.focus();address.select();address.setSelectionRange(0,address.value.length);
    copyHint.textContent='El enlace está seleccionado. Usá la opción Copiar de tu dispositivo.';
  }
});
