(()=>{const d=document.getElementById('lb');if(!d||!d.showModal)return;
const L=[...document.querySelectorAll('a.ph')],cap=d.querySelector('figcaption');let im=null,i=0;
const show=n=>{if(!im)im=cap.parentNode.insertBefore(document.createElement('img'),cap);i=(n+L.length)%L.length;const a=L[i],t=a.querySelector('img');im.src=a.href;im.alt=t.alt;cap.textContent=a.querySelector('span')?.textContent||''};
L.forEach((a,n)=>a.addEventListener('click',e=>{e.preventDefault();show(n);d.showModal()}));
d.querySelector('.lb__x').onclick=()=>d.close();d.querySelector('.lb__p').onclick=()=>show(i-1);d.querySelector('.lb__n').onclick=()=>show(i+1);
d.addEventListener('click',e=>{if(e.target===d)d.close()});
d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});})();
