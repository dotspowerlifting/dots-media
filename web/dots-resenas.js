/* DOTS · Reseñas (Nubea) a lo ancho debajo del producto */
(function(){
if(!document.body||!/template-product/.test(document.body.className))return;
var L='.dpr-sec #nube-sdk-slot-after_product_description>.nube-column>.nube-column';
var css='.dpr-sec{border-top:1px solid #e3e3e3;background:#f6f6f6;padding:48px 0 40px}'+
'.dpr-in{max-width:1200px;margin:0 auto;padding:0 30px}'+
L+'{display:grid!important;grid-auto-flow:column;grid-template-columns:340px;grid-auto-columns:300px;grid-template-rows:1fr;align-items:stretch;gap:16px!important;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:thin;padding:0 0 10px!important;margin:0!important;background:transparent!important;border-radius:0!important}'+
L+'>*{background:#fff;border:1px solid #e3e3e3;border-radius:8px;padding:20px!important;width:auto!important;scroll-snap-align:start;box-sizing:border-box;flex-direction:column!important;align-items:stretch!important;gap:12px!important;margin:0!important}'+
L+'>:nth-child(2){display:none!important}'+
L+'>:first-child{border-top:3px solid #B4193A}'+
L+'>:first-child>*,'+L+'>:nth-child(n+3)>*{width:100%!important}'+
'@media (max-width:767px){.dpr-sec{padding:32px 0 28px}.dpr-in{padding:0 0 0 16px}'+L+'{grid-template-columns:85%;grid-auto-columns:80%;padding-right:16px!important}}';
function go(){
var slot=document.getElementById('nube-sdk-slot-after_product_description');
var sp=document.getElementById('single-product');
if(!slot||!sp||!slot.querySelector('.nube-column .nube-column'))return false;
if(document.querySelector('.dpr-sec'))return true;
var st=document.createElement('style');st.id='dots-resenas-css';st.textContent=css;document.head.appendChild(st);
var sec=document.createElement('section');sec.className='dpr-sec';sec.innerHTML='<div class="dpr-in"></div>';
sp.parentNode.insertBefore(sec,sp.nextSibling);sec.firstChild.appendChild(slot);
return true}
if(go())return;
var n=0,iv=setInterval(function(){if(go()||++n>60)clearInterval(iv)},500);
})();
