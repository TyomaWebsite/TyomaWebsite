const one = selector => document.querySelector(selector);
const menu = one('#menu');
menu.hidden = false;
function toggleMenu(open) {
  menu.setAttribute('aria-expanded',String(open));
  one('#links').classList.toggle('open',open);
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click',e=>{ if (!menu.contains(e.target)) toggleMenu(false); });
document.addEventListener('keydown',e=>{if(e.key==='Escape' && one('#links').classList.contains('open')) {toggleMenu(false);menu.focus();}});
const steps = [
 ['Найди кнопку Справка','Вот она!','Кнопка подсвечена, но не нажата.'],
 ['Нажми кнопку Справка','Готово!','Справка открылась. Можно вернуться назад.'],
 ['Нажми кнопку Назад','Вернулись!','Справка закрылась. Снова видно исходное окно.']
];
const buttons = [...document.querySelectorAll('.controls button')];
buttons.forEach((b,i)=>b.onclick=()=>{
  const [command,ink,result]=steps[i];
  one('.sample').dataset.step=i;
  one('#ink').textContent=ink;
  one('#command').textContent=command;
  one('#result').textContent=result;
  buttons.forEach((button,j)=>button.setAttribute('aria-pressed',String(i===j)));
});
const player=one('#video'),play=one('#playVideo');
if(player.canPlayType('video/mp4')){
 player.controls=false; play.hidden=false;
 play.onclick=async()=>{player.controls=true;play.hidden=true;try {await player.play();player.focus({preventScroll:true});}catch {player.controls=true;}};
 player.addEventListener('ended',()=>{player.controls=false;play.hidden=false;});
} else { play.hidden=false;play.textContent='Открыть MP4';play.onclick=()=>location.assign('assets/demo.mp4'); }
if(window.TEMA_CONFIG?.downloadUrl?.startsWith('https://drive.google.com/'))document.querySelectorAll('[data-install]').forEach(a=>a.href=window.TEMA_CONFIG.downloadUrl);
