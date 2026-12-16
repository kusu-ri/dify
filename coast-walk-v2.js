/* ちょたまウォーク：海岸コース（スポット紹介文更新版） */
(() => {
'use strict';
const GOAL=10000, INITIAL=7050, SEGMENT_MS=4000;
// スポットの名称・画像・説明文はここで変更できます。
const SPOTS=[
 {steps:2500,title:'ご縁むすびの社',image:'spot1.png',description:'神話の面影が残る、緑に囲まれた静かな社。大きなしめ縄の下で、人と人とのご縁に思いをはせてみませんか？ 山陰の神秘的な雰囲気を楽しめるスポットです。'},
 {steps:5000,title:'水の都の古城',image:'spot2.png',description:'穏やかな水辺にたたずむ、風情ある古城。立派な石垣と美しい天守、春には桜が彩る景色が魅力です。水の都を感じながら、歴史散歩を楽しみましょう。'},
 {steps:7500,title:'四季彩る日本庭園',image:'spot3.png',description:'緑豊かな山々を背景に、池や庭石、丁寧に手入れされた木々が調和する庭園。季節ごとに表情を変える景色を眺めながら、心安らぐひとときをどうぞ。'}
];
const $=(s,root=document)=>root.querySelector(s);
let scene,rabbit,route,progress,remaining,modal,buttons=[],steps=INITIAL,demo=false,resumeSpot=null;
function closeSpot(){if(!modal||!modal.classList.contains('open'))return;modal.classList.remove('open');if(resumeSpot){const fn=resumeSpot;resumeSpot=null;fn();}}
function waitForClose(){return new Promise(resolve=>{resumeSpot=resolve;});}
function init(){
 scene=$('.walk-course-photo');if(!scene||scene.classList.contains('cw-v2'))return;
 rabbit=$('.walk-rabbit',scene);if(!rabbit)return;
 scene.onclick=null;rabbit.src='walk-rabbit.png';rabbit.alt='海岸コースを歩くウサギ';
 progress=$('.walk-progress-value');remaining=$('.walk-remaining strong');
 const style=document.createElement('style');style.textContent=`
 .walk-course-photo.cw-v2{position:relative!important;isolation:isolate;height:420px!important;background-image:url('course-clear-bg.png')!important;background-size:100% 100%!important;background-position:center!important;}
 @media(max-width:360px){.walk-course-photo.cw-v2{height:380px!important}}
 .cw-v2 .walk-character-area{display:block!important;position:static!important;width:0!important;height:0!important;}
 .cw-v2 .walk-rabbit{display:block!important;position:absolute!important;left:30%!important;top:84%!important;bottom:auto!important;right:auto!important;width:clamp(64px,19%,88px)!important;height:auto!important;max-width:none!important;max-height:120px!important;margin:0!important;z-index:14!important;object-fit:contain!important;transform:translate(-50%,-88%)!important;pointer-events:none!important;}
 .cw-v2 .walk-rabbit.cw-walking{animation:cw-bounce .3s ease-in-out infinite alternate!important;}
 @keyframes cw-bounce{to{transform:translate(-50%,-98%) rotate(3deg)}}
 .cw-v2 .walk-route,.cw-v2 .walk-start,.cw-v2 .walk-goal{display:none!important;}
 .cw-path{position:absolute;inset:0;width:100%;height:100%;z-index:8;pointer-events:none;}
 .cw-path path{fill:none;stroke-linecap:round;stroke-linejoin:round;}
 .cw-base{stroke:white;stroke-width:15;stroke-dasharray:2 22;}
 .cw-yellow{stroke:#ffd237;stroke-width:9;stroke-dasharray:2 22;}
 .cw-progress{stroke:#ff8e20;stroke-width:6;}
 .cw-stop{position:absolute;z-index:12;transform:translate(-50%,-50%);border:3px solid white;border-radius:50%;width:37px;height:37px;background:#ffe05b;color:#755500;font-weight:900;font-size:15px;box-shadow:0 2px 6px #0005;cursor:pointer;}
 .cw-stop:disabled{background:#dceef1;color:#6e909d;cursor:default;}
 .cw-stop.cw-unlocked{background:#ff9b22;color:white;}
 .cw-goal{position:absolute;z-index:12;left:91%;top:46%;transform:translate(-50%,-110%);font-size:26px;text-shadow:0 2px white;pointer-events:none;}
 .cw-start{position:absolute;z-index:12;left:20%;top:90%;transform:translate(-50%,0);background:#039fe7;color:white;border:2px solid white;border-radius:15px;padding:3px 8px;font-size:11px;font-weight:900;pointer-events:none;}
 .cw-overlay{position:absolute;inset:0;z-index:25;display:none;align-items:center;justify-content:center;padding:14px;background:#05334d9c;}
 .cw-overlay.open{display:flex;}
 .cw-card{width:100%;max-width:300px;overflow:hidden;background:white;border-radius:20px;box-shadow:0 12px 30px #0004;color:#234c61;}
 .cw-card img{width:100%;height:130px;object-fit:cover;display:block;}
 .cw-content{padding:14px 17px;}.cw-content small{color:#e68a0d;font-weight:900;}.cw-content h3{margin:5px 0 8px;font-size:18px;}.cw-content p{margin:0 0 12px;line-height:1.6;font-size:13px;}
 .cw-content button{width:100%;border:0;border-radius:12px;padding:10px;background:#14a9d4;color:white;font:inherit;font-weight:900;cursor:pointer;}
 @media(prefers-reduced-motion:reduce){.cw-v2 .walk-rabbit.cw-walking{animation:none!important}}
 `;document.head.appendChild(style);scene.classList.add('cw-v2');
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('class','cw-path');svg.setAttribute('viewBox','0 0 1000 1000');svg.setAttribute('preserveAspectRatio','none');
 const d='M 200 895 C 300 850, 310 770, 425 765 S 555 720, 620 665 S 750 595, 815 540 S 865 490, 910 460';
 for(const cls of ['cw-base','cw-yellow','cw-progress']){const p=document.createElementNS(ns,'path');p.setAttribute('class',cls);p.setAttribute('d',d);svg.appendChild(p);if(cls==='cw-base')route=p;}scene.appendChild(svg);
 SPOTS.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.className='cw-stop';b.setAttribute('aria-label',s.title);b.addEventListener('click',e=>{e.stopPropagation();if(!demo&&steps>=s.steps)showSpot(i);});scene.appendChild(b);buttons.push(b);});
 const start=document.createElement('span');start.className='cw-start';start.textContent='START';scene.appendChild(start);
 const goal=document.createElement('span');goal.className='cw-goal';goal.textContent='⭐';scene.appendChild(goal);
 modal=document.createElement('div');modal.className='cw-overlay';modal.innerHTML='<div class="cw-card" role="dialog" aria-modal="true" aria-labelledby="cw-title"><img alt="" class="cw-image"><div class="cw-content"><small class="cw-steps"></small><h3 id="cw-title"></h3><p class="cw-description"></p><button type="button" class="cw-close">コースに戻る</button></div></div>';scene.appendChild(modal);
 $('.cw-close',modal).addEventListener('click',closeSpot);
 modal.addEventListener('click',e=>{if(e.target===modal)closeSpot();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))closeSpot();});
 update(INITIAL);window.startCoastWalkDemo=startDemo;
 window.updateCoastWalkSteps=n=>{if(demo)return;const before=steps;update(n);const reached=SPOTS.findIndex(s=>before<s.steps&&steps>=s.steps);if(reached>=0)showSpot(reached);if(before<GOAL&&steps>=GOAL){closeSpot();if(typeof window.openCourseClear==='function')window.openCourseClear();}};
}
function update(n){steps=Math.max(0,Math.min(GOAL,Math.round(Number(n)||0)));const length=route.getTotalLength(),p=route.getPointAtLength(length*steps/GOAL);rabbit.style.setProperty('left',p.x/10+'%','important');rabbit.style.setProperty('top',p.y/10+'%','important');$('.cw-progress',scene).style.strokeDasharray=`${length*steps/GOAL} ${length+10}`;if(progress)progress.style.width=steps/GOAL*100+'%';if(remaining)remaining.textContent=steps>=GOAL?'ゴール達成！':'あと '+(GOAL-steps).toLocaleString('ja-JP')+'歩！';buttons.forEach((b,i)=>{const s=SPOTS[i],point=route.getPointAtLength(length*s.steps/GOAL);b.style.left=point.x/10+'%';b.style.top=point.y/10+'%';const unlocked=steps>=s.steps;b.disabled=!unlocked;b.classList.toggle('cw-unlocked',unlocked);b.textContent=unlocked?'✓':String(i+1);});}
function showSpot(i){const s=SPOTS[i];$('.cw-steps',modal).textContent=s.steps.toLocaleString('ja-JP')+'歩 到達！';$('#cw-title',modal).textContent=s.title;$('.cw-description',modal).textContent=s.description;const img=$('.cw-image',modal);img.style.display='block';img.src=s.image;img.alt=s.title;img.onerror=()=>{img.style.display='none';};$('.cw-close',modal).style.display='block';modal.classList.add('open');}
function walkTo(target){return new Promise(resolve=>{const from=steps,start=performance.now();function frame(now){const f=Math.min(1,(now-start)/SEGMENT_MS);update(from+(target-from)*f);if(f<1)requestAnimationFrame(frame);else resolve();}requestAnimationFrame(frame);});}
async function startDemo(){if(demo||!route)return;demo=true;closeSpot();update(0);rabbit.classList.add('cw-walking');try{for(let i=0;i<SPOTS.length;i++){await walkTo(SPOTS[i].steps);rabbit.classList.remove('cw-walking');showSpot(i);await waitForClose();rabbit.classList.add('cw-walking');}await walkTo(GOAL);rabbit.classList.remove('cw-walking');if(typeof window.openCourseClear==='function')window.openCourseClear();}finally{rabbit.classList.remove('cw-walking');demo=false;}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
