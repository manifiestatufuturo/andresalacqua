const menu=document.querySelector('.menu'),nav=document.querySelector('.nav');
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus()}});
for(const book of document.querySelectorAll('.paged')){
 const sheets=Array.from(book.querySelectorAll('.sheet'));
 const flip=book.querySelector('.flip');
 const status=book.querySelector('.page-count');
 let n=0;
 const draw=()=>{sheets.forEach((s,i)=>s.classList.toggle('current',i===n));status.textContent='Página '+(n+1)+' de '+sheets.length;flip.textContent=n===0?'Pasar página':'Volver a la primera página';};
 flip.addEventListener('click',()=>{n=(n+1)%sheets.length;draw()});draw();
}
