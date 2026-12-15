'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));

const dialog=$('#modal'),inside=$('#inside');let back=null;
function show(title,content,source,wide=false){
 back=source;dialog.classList.toggle('wide',wide);$('#modalHead').textContent=title;inside.innerHTML=content;
 if(!dialog.open)dialog.showModal();document.body.classList.add('locked');$('.panel').scrollTop=0;$('#close').focus({preventScroll:true})
}
function shut(){dialog.close()}
dialog.addEventListener('close',()=>{document.body.classList.remove('locked');inside.replaceChildren();back?.focus({preventScroll:true})});
$('#close').onclick=shut;dialog.onclick=e=>{if(e.target===dialog)shut()};
$$('.site,.proof').forEach(btn=>btn.addEventListener('click',()=>{
 const img=btn.querySelector('img');
 show(img.alt,'<div class="preview"><img src="'+img.src+'" alt="'+img.alt+'"></div>',btn,true);
}));
$$('.copy').forEach(button=>button.onclick=async()=>{
 const url=new URL(location.href);
 url.hash=button.dataset.link;url.search='';
 const status=button.querySelector('span');
 try{
   await navigator.clipboard.writeText(url.href);
   status.textContent='已複製連結';
   clearTimeout(button.expiry);button.expiry=setTimeout(()=>status.textContent='',2200);
 }catch{
   const input=document.createElement('input');input.readOnly=true;input.value=url.href;input.className='url';
   input.setAttribute('aria-label','案例連結，請手動複製');button.after(input);button.hidden=true;
   input.addEventListener('blur',()=>{input.remove();button.hidden=false},{once:true});input.select();
 }
});
function filter(kind){
 $$('.filters button').forEach(b=>b.setAttribute('aria-pressed',String(kind===b.dataset.kind)));
 let count=0;$$('#cases article').forEach((a,i)=>{a.hidden=!(kind==='all'||a.dataset.group.split(' ').includes(kind));if(!a.hidden)count++});
 $('#result').textContent='符合條件的案例共 '+count+' 個';
}
$$('.filters button').forEach(btn=>btn.onclick=()=>filter(btn.dataset.kind));
let current=0;const slides=$$('.hero');
function scene(step){
 current=(current+step+slides.length)%slides.length;slides.forEach((el,i)=>el.hidden=current!==i);
 $('#page').textContent='0'+(current+1);$('.intro').dataset.scene=String(current)
}
$$('[data-step]').forEach(b=>b.onclick=()=>scene(+b.dataset.step));
$('.deck').addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();scene(e.key==='ArrowLeft'?-1:1);$('.pager button:last-child').focus({preventScroll:true})}});
let start;$('.slides').addEventListener('touchstart',e=>start=e.touches[0],{passive:true});$('.slides').addEventListener('touchend',e=>{if(!start)return;let f=e.changedTouches[0],dx=f.screenX-start.screenX,dy=f.screenY-start.screenY;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.7)scene(dx<0?1:-1);start=null},{passive:true});
const menu=$('#menu');function nav(on){menu.setAttribute('aria-expanded',String(on));menu.setAttribute('aria-label',on?'關閉選單':'開啟選單');$('.mast').classList.toggle('expanded',on)}
menu.onclick=()=>nav(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))nav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){nav(false);menu.focus()}});
function sync(){
 const key=location.hash.slice(1).replace(/^growth-/,'case-');
 if(key==='top')scene(-current);
 if(!key.startsWith('case-'))return;
 const dest=document.getElementById(key);
 if(!dest)return;
 filter('all');dest.scrollIntoView({behavior:'instant',block:'start'});
}
window.addEventListener('hashchange',sync);if(location.hash)sync();
const anchors=$$('#primary a');
function highlight(){let active=anchors.filter(a=>$(a.hash).getBoundingClientRect().top<window.innerHeight*.35).pop();anchors.forEach(a=>a.classList.toggle('here',a===active))}
addEventListener('scroll',highlight,{passive:true});highlight();

const motion=matchMedia('(prefers-reduced-motion: no-preference)');
if('IntersectionObserver' in window){
 const observe=new IntersectionObserver(entries=>{
  for(const x of entries){
    if(x.isIntersecting){
      if(motion.matches)x.target.classList.add('enter');
    }else if(x.boundingClientRect.top>innerHeight||!x.target.offsetWidth)x.target.classList.remove('enter');
  }
 },{threshold:0.09});
 $$('.case,.site,.seo-main').forEach(node=>observe.observe(node));
}
const filters=$('.filters');
filters.addEventListener('click',e=>{
 if(!motion.matches||!e.target.closest('button'))return;
 $$('.case:not([hidden])').forEach((node,i)=>node.animate([{transform:'translateY(16px)'},{transform:'translateY(0)'}],{duration:420,delay:Math.min(i,2)*55,easing:'cubic-bezier(.2,.7,.2,1)'}));
});
