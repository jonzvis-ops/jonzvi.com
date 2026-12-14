// Opens .sk-open images full size, with arrows, keys and swipe.
(()=>{const bs=[...document.querySelectorAll('.sk-open')];if(!bs.length)return;
const d=document.createElement('dialog');d.className='sk-lb';d.setAttribute('aria-label','Image viewer');
d.innerHTML='<figure><img alt=""><figcaption></figcaption></figure><button class="pv" type="button" aria-label="Previous">&#8592;</button><button class="nx" type="button" aria-label="Next">&#8594;</button><button class="x" type="button" aria-label="Close">&#215;</button>';
document.body.appendChild(d);const im=d.querySelector('img'),cap=d.querySelector('figcaption');let i=0,x0=null;
const show=n=>{i=(n+bs.length)%bs.length;const s=bs[i].querySelector('img');im.src=s.currentSrc||s.src;im.alt=s.alt;cap.textContent=(bs[i].dataset.cap||s.alt)+' · '+(i+1)+' of '+bs.length};
bs.forEach((b,k)=>b.addEventListener('click',()=>{show(k);d.showModal()}));
d.querySelector('.x').onclick=()=>d.close();d.querySelector('.pv').onclick=()=>show(i-1);d.querySelector('.nx').onclick=()=>show(i+1);
d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
d.addEventListener('click',e=>{if(e.target===d||e.target.tagName==='FIGURE')d.close()});
d.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
d.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)show(i+(dx<0?1:-1));x0=null});
})();
