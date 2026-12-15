'use strict';
// Filter of the "Novidades" list. Without JavaScript the full list stays visible.
(()=>{
 const chips=[...document.querySelectorAll('.chip')],items=[...document.querySelectorAll('.item')],none=document.querySelector('.none');
 chips.forEach(chip=>chip.addEventListener('click',()=>{
  chips.forEach(c=>c.setAttribute('aria-pressed',String(c===chip)));
  const kind=chip.dataset.f;items.forEach(i=>{i.hidden=Boolean(kind)&&i.dataset.k!==kind;});
  if(none)none.hidden=items.some(i=>!i.hidden);
 }));
})();
