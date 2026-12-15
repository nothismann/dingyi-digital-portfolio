'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const cases=[
 {id:'commerce',group:'shop',name:'運動服飾電商',title:'新品上市與檔期廣告',value:'10.29',unit:'倍',label:'廣告投資報酬率 ROAS',tag:'電商銷售',period:'2026 年 7 月',intro:'新品上市時，廣告素材配合當期主打的服飾及穿搭情境。除了向新客介紹商品，也對看過商品頁的訪客投放再行銷廣告。',work:'依商品上新及促銷檔期安排投放，測試不同素材和受眾，核對廣告帶來的購買事件及訂單金額。',stats:[['238 次','平台歸因購買'],['10.29 倍','廣告投資報酬率']],note:'數字取自當月廣告平台報表。ROAS 以平台歸因購買金額除以廣告費，未扣除退貨與取消訂單。'},
 {id:'language',group:'leads',name:'成人英語課程',title:'從官網留單到課程成交',value:'697',unit:'萬元',prefix:'約',label:'第一季名單累計成交金額',tag:'課程招生',period:'2026 年 1 至 3 月分派的名單',intro:'這個品牌全年都在招生，廣告帶來的名單由課程顧問聯繫，學員從填表到報名常有時間差。',work:'我們負責官網招生廣告，包含開發新客、再行銷與素材測試。每月分派給顧問的名單，後續成交多少，能從顧問登錄的紀錄查到。',stats:[['233.3 萬','1 月名單'],['227.7 萬','2 月名單'],['236.3 萬','3 月名單']],note:'截至 2026 年 9 月 22 日累計登錄的成交金額，各月數字經四捨五入。實際成交及收款可能發生在分派月份之後。'},
 {id:'yoga',group:'local',name:'連鎖空中瑜伽會館',title:'各館體驗課程的預約招生',value:'25',unit:'萬元以上',label:'單月廣告費',tag:'實體門市',period:'2021 年起的合作案例',intro:'這個案子從招收空中瑜伽體驗課學員開始，合作範圍也包括各館的顧客管理和業務培訓。',work:'我們依各館位置和開課時段安排 Facebook 與 Google 廣告，和館方核對學生預約後有沒有到場、體驗後有沒有報名正式課程。',stats:[['2021 年','開始合作'],['25 萬元以上','曾操作的單月廣告費']],note:'金額為歷來合作的月投放規模，未列入會館營收或服務費。'},
 {id:'lifestyle',group:'shop',name:'生活風格電商',title:'商品輪播與購買追蹤',value:'4.16',unit:'倍',label:'Meta 增幅歸因 ROAS',tag:'電商銷售',period:'2026 年 8 月',intro:'品牌透過自家官網銷售商品，廣告主要目標是購買。我們替不同品項安排商品圖和輪播素材，並設定購買事件及 UTM 來源追蹤。',work:'我們比較不同商品素材的廣告花費、購買次數及客單價，作為下一檔輪播選品及廣告預算安排的依據。',stats:[['4.16 倍','增幅歸因 ROAS'],['購買','主要轉換事件']],note:'節錄自 2026 年 8 月 Meta 增幅歸因報表。這個數字使用增幅歸因模型，與一般平台歸因的 ROAS 計算方式不同。'},
 {id:'education',group:'leads',name:'專業人才培訓品牌',title:'招生廣告的預算與素材測試',value:'155',unit:'筆',label:'單一廣告素材取得的名單',tag:'課程招生',period:'2026 年 8 月 10 至 19 日',intro:'合作初期，每月廣告費約 5 萬元，後來增加到 60 萬元。各門課程針對的學員不同，招生期間持續測試課程訴求、文案及受眾。',work:'這裡節錄其中一個素材的十天投放紀錄。該素材花費 65,161 元，在廣告平台記錄到 155 筆名單，平均每筆約 420 元。',stats:[['65,161 元','該素材花費'],['155 筆','平台名單'],['約 420 元','每筆名單成本']],note:'統計範圍限這一個廣告素材。每筆成本按該素材花費除以名單數，後續諮詢與繳費人數另計。'},
 {id:'branches',group:'local leads',name:'連鎖兒童英語品牌',title:'30 間分校的在地招生',value:'1,009',unit:'筆',label:'各分校累計招生名單',tag:'實體門市、課程招生',period:'多分校招生專案',intro:'家長詢問課程時，通常也會考慮接送距離。同樣的課程，各校能招收的學生來自不同學區。',work:'我們協助 30 間分校配置在地受眾及預算，更新課程廣告、報名表單和各校招生資訊。每間分校的花費與名單都能單獨檢視。',stats:[['30 間','合作分校'],['1,009 筆','累計招生名單']],note:'名單數為合作分校的專案累計，未換算為正式入學人數。'}
];
const web=[
 ['室內設計品牌','住宅作品、設計服務與預約諮詢','以完工照片搭配設計理念，將住宅作品、服務說明及預約入口放在同一頁。'],
 ['品牌顧問公司','品牌官網與 WordPress 後台','規劃顧問服務介紹、合作流程與聯絡表單，建置響應式網站及 WordPress 內容管理後台，並設定 GA4 和 Google Ads 轉換追蹤。'],
 ['植萃保養品牌','產品介紹與品牌官網','將品牌故事、保養品介紹和選購資訊編排成適合手機閱讀的頁面，並設定主要轉換事件。']
];
const icon='<svg class="ico"><use href="#out"/></svg>';
function artwork(i){
 let p='';
 for(let j=0;j<38;j++){
  let t=j/37;
  if(i===0)p+='<ellipse cx="298" cy="170" rx="143" ry="'+(16+t*94)+'" transform="rotate('+(-62+110*t)+' 298 170)"/>';
  if(i===1)p+='<path d="M'+(128+t*202)+' 335 C'+(492-t*380)+' 45 '+(124+t*291)+' 294 '+(330+t*130)+' -25"/>';
  if(i===2)p+='<path d="M'+(190+t*149)+' -20 C'+(180+t*398)+' 372 '+(452-t*269)+' 368 '+(407+t*112)+' -35"/>';
  if(i===3)p+='<rect x="'+(192+t*66)+'" y="'+(70-t*42)+'" width="193" height="193" rx="28" transform="rotate('+(t*112)+' 313 156)"/>';
  if(i===4)p+='<ellipse cx="'+(218+t*188)+'" cy="'+(214-t*115)+'" rx="68" ry="111" transform="rotate(36 '+(218+t*188)+' '+(214-t*115)+')" />';
  if(i===5)p+='<circle cx="'+(266+t*98)+'" cy="150" r="'+(12+t*161)+'"/>';
 }
 return '<svg class="orbit" aria-hidden="true" viewBox="0 0 450 300" fill="none" stroke="currentColor" stroke-width="1.1">'+p+'</svg>';
}
function visual(c,i){return '<div class="ticket c'+i+'">'+artwork(i)+'<div class="metric"><span>'+c.label+'</span><div>'+(c.prefix?'<small>'+c.prefix+'</small>':'')+'<b>'+c.value+'</b><small>'+c.unit+'</small></div></div></div>'}
$('#cases').innerHTML=cases.map((c,i)=>'<article id="growth-'+c.id+'"><button type="button" class="case" data-id="'+i+'" aria-haspopup="dialog">'+visual(c,i)+'<div class="caption"><div><h3>'+c.name+'</h3><p>'+c.title+'</p></div>'+icon+'</div></button></article>').join('');
$('#sites').innerHTML=web.map(([title,scope],i)=>'<button class="site" data-web="'+i+'" aria-haspopup="dialog"><div class="site-image"><img src="assets/web0'+(i+1)+'.png" loading="lazy" alt="'+title+'網站預覽"></div><div class="caption"><div><h3>'+title+'</h3><p>'+scope+'</p></div>'+icon+'</div></button>').join('');
const dialog=$('#modal'),inside=$('#inside');let back=null;
function show(title,content,source,wide=false){
 back=source;dialog.classList.toggle('wide',wide);$('#modalHead').textContent=title;inside.innerHTML=content;
 if(!dialog.open)dialog.showModal();document.body.classList.add('locked');$('.panel').scrollTop=0;$('#close').focus({preventScroll:true})
}
function shut(){dialog.close()}
dialog.addEventListener('close',()=>{document.body.classList.remove('locked');inside.replaceChildren();back?.focus({preventScroll:true})});
$('#close').onclick=shut;dialog.onclick=e=>{if(e.target===dialog)shut()};
function openCase(i,target){
 let c=cases[i];
 show(c.name,'<div class="story"><div class="storyline">'+c.tag+'　／　'+c.period+'</div><h2>'+c.title+'</h2><p>'+c.intro+'</p><p>'+c.work+'</p><dl>'+c.stats.map(([v,k])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl><p class="note">'+c.note+'</p><a class="inline" href="mailto:tingyi.tseng1@gmail.com?subject='+encodeURIComponent('洽詢廣告合作｜'+c.name)+'">洽詢廣告合作 '+icon+'</a><button class="copy" type="button" aria-live="polite">複製案例連結</button></div>',target);
 const url=new URL(location.href);url.hash='case-'+c.id;url.search='';const copy=inside.querySelector('.copy');copy.onclick=async()=>{try{await navigator.clipboard.writeText(url.href);copy.textContent='已複製連結'}catch{const input=document.createElement('input');input.readOnly=true;input.value=url.href;input.style.width='100%';copy.replaceWith(input);input.select()}};
}
$$('.case').forEach(btn=>btn.addEventListener('click',()=>openCase(+btn.dataset.id,btn)));
$$('.site').forEach((btn,i)=>btn.addEventListener('click',()=>show(web[i][0],'<div class="preview"><p>'+web[i][2]+'</p><img src="assets/web0'+(i+1)+'.png" alt="'+web[i][0]+'網站完整重製頁面"></div>',btn,true)));
$$('[data-proof]').forEach(btn=>btn.addEventListener('click',()=>{let img=btn.querySelector('img');show(img.alt,'<div class="preview"><img src="'+img.src+'" alt="'+img.alt+'"></div>',btn,true)}));
function filter(kind){
 $$('.filters button').forEach(b=>b.setAttribute('aria-pressed',String(kind===b.dataset.kind)));
 let count=0;$$('#cases article').forEach((a,i)=>{a.hidden=!(kind==='all'||cases[i].group.split(' ').includes(kind));if(!a.hidden)count++});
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
function sync(){let dest=location.hash;if(dest.startsWith('#case-')){let idx=cases.findIndex(c=>'#case-'+c.id===dest);if(idx>=0){filter('all');const link=$('[data-id="'+idx+'"]');link.scrollIntoView({behavior:'instant',block:'center'});openCase(idx,link)}return}if(dest.startsWith('#growth-')){filter('all');document.getElementById(dest.slice(1))?.scrollIntoView()}if(dest==='#top')scene(-current)}
window.addEventListener('hashchange',sync);if(location.hash)sync();
const anchors=$$('#primary a');
function highlight(){let active=anchors.filter(a=>$(a.hash).getBoundingClientRect().top<window.innerHeight*.35).pop();anchors.forEach(a=>a.classList.toggle('here',a===active))}
addEventListener('scroll',highlight,{passive:true});highlight();
