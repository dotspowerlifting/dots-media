/* DOTS · Reseñas (Nubea) a lo ancho debajo del producto */
(function(){
if(!document.body||!/template-product/.test(document.body.className))return;
var L='.dpr-sec #nube-sdk-slot-after_product_description>.nube-column>.nube-column';
var css='.dpr-sec{border-top:1px solid #e3e3e3;background:#f6f6f6;padding:48px 0 40px}'+
'.dpr-in{max-width:1200px;margin:0 auto;padding:0 30px}'+
L+'{display:grid!important;grid-auto-flow:column;grid-template-columns:340px;grid-auto-columns:300px;grid-template-rows:1fr;align-items:stretch;gap:16px!important;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;scroll-behavior:smooth;padding:0 0 10px!important;margin:0!important;background:transparent!important;border-radius:0!important}'+
L+'>*{background:#fff;border:1px solid #e3e3e3;border-radius:8px;padding:20px!important;width:auto!important;scroll-snap-align:start;box-sizing:border-box;flex-direction:column!important;align-items:stretch!important;gap:12px!important;margin:0!important}'+
L+'::-webkit-scrollbar{display:none}'+L+'>:nth-child(2){display:none!important}'+
'.dpr-in{position:relative}.dpr-ar{position:absolute;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:50%;border:0;background:#111;color:#fff;font-size:24px;line-height:44px;text-align:center;padding:0;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.18);z-index:3;transition:opacity .2s,background .2s}.dpr-ar:hover{background:#B4193A}.dpr-arl{left:8px}.dpr-arr{right:8px}.dpr-ar[disabled]{opacity:0;pointer-events:none}'+
L+'>:first-child{border-top:3px solid #B4193A}'+
L+'>:first-child>*,'+L+'>:nth-child(n+3)>*{width:100%!important}'+
'@media (max-width:767px){.dpr-sec{padding:32px 0 28px}.dpr-in{padding:0 0 0 16px}'+L+'{grid-template-columns:85%;grid-auto-columns:80%;padding-right:16px!important}.dpr-ar{width:36px;height:36px;line-height:36px;font-size:20px}.dpr-arl{left:4px}.dpr-arr{right:8px}}';
function go(){
var slot=document.getElementById('nube-sdk-slot-after_product_description');
var sp=document.getElementById('single-product');
if(!slot||!sp||!slot.querySelector('.nube-column .nube-column'))return false;
if(document.querySelector('.dpr-sec'))return true;
var st=document.createElement('style');st.id='dots-resenas-css';st.textContent=css;document.head.appendChild(st);
var sec=document.createElement('section');sec.className='dpr-sec';sec.innerHTML='<div class="dpr-in"></div>';
sp.parentNode.insertBefore(sec,sp.nextSibling);var inn=sec.firstChild;inn.appendChild(slot);
var list=slot.querySelector('.nube-column>.nube-column');
var bl=document.createElement('button');bl.type='button';bl.className='dpr-ar dpr-arl';bl.setAttribute('aria-label','Anterior');bl.innerHTML='&#8249;';
var br=document.createElement('button');br.type='button';br.className='dpr-ar dpr-arr';br.setAttribute('aria-label','Siguiente');br.innerHTML='&#8250;';
inn.appendChild(bl);inn.appendChild(br);
function cur(){return slot.querySelector('.nube-column>.nube-column')||list}
function step(){var l=cur(),c=l.children[2]||l.children[0];return (c?c.offsetWidth:300)+16}
function upd(){var l=cur();bl.disabled=l.scrollLeft<5;br.disabled=l.scrollLeft+l.clientWidth>=l.scrollWidth-5}
bl.onclick=function(){cur().scrollBy({left:-step(),behavior:'smooth'})};
br.onclick=function(){cur().scrollBy({left:step(),behavior:'smooth'})};
list.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);setTimeout(upd,300);setInterval(upd,1500);
return true}
if(go())return;
var n=0,iv=setInterval(function(){if(go()||++n>60)clearInterval(iv)},500);
})();
