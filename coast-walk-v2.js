/* ちょたまウォーク 海岸コース v2: 独立素材版 */
(() => {
'use strict';
const GOAL=10000, INITIAL=7050, SEGMENT_MS=4000, POPUP_MS=2400;
// ここだけ変更すれば立ち寄りスポットを差し替えられます
const SPOTS=[
 {steps:2500,title:'立ち寄りスポット①',image:'spot1.png',description:'スポット①の説明文をここに入力してください。'},
 {steps:5000,title:'立ち寄りスポット②',image:'spot2.png',description:'スポット②の説明文をここに入力してください。'},
 {steps:7500,title:'立ち寄りスポット③',image:'spot3.png',description:'スポット③の説明文をここに入力してください。'}
];
let scene,rabbit,route,progress,remaining,modal,buttons=[],steps=INITIAL,demo=false;
const select=(s,base=document)=>base.querySelector(s);
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function init(){
 scene=select('.walk-course-photo');rabbit=select('.walk-rabbit',scene||document);
 if(!scene||!rabbit)return;
 scene.onclick=null;
 rabbit.src='walk-rabbit.png';rabbit.alt='海岸コースを歩くウサギ';
 progress=select('.walk-progress-value');remaining=select('.walk-remaining strong');
 const style=document.createElement('style');
 style.textContent=`
 .walk-course-photo.cw-v2{position:relative!important;isolation:isolate;background-image:url('course-clear-bg.png')!important;background-size:100% 100%!important;background-position:center!important;}
 .cw-v2 .walk-character-area{display:block!important;position:static!important;width:0!important;height:0!important;}
 .cw-v2 .walk-rabbit{display:block!important;position:absolute!important;left:30%!important;top:84%!important;bottom:auto!important;right:auto!important;width:clamp(52px,16%,78px)!important;height:auto!important;max-width:none!important;max-height:120px!important;margin:0!important;z-index:14!important;object-fit:contain!important;transform:translate(-50%,-88%)!important;pointer-events:none!important;}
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
 .cw-goal{position:absolute;z-index:12;left:93%;top:49.5%;transform:translate(-50%,-110%);font-size:26px;text-shadow:0 2px white;pointer-events:none;}
 .cw-start{position:absolute;z-index:12;left:29.5%;top:85%;transform:translate(-50%,0);background:#039fe7;color:white;border:2px solid white;border-radius:15px;padding:3px 8px;font-size:11px;font-weight:900;pointer-events:none;}
 .cw-overlay{position:absolute;inset:0;z-index:25;display:none;align-items:center;justify-content:center;padding:14px;background:#05334d9c;}
 .cw-overlay.open{display:flex;}
 .cw-card{width:100%;max-width:300px;overflow:hidden;background:white;border-radius:20px;box-shadow:0 12px 30px #0004;color:#234c61;}
 .cw-card img{width:100%;height:130px;object-fit:cover;display:block;}
 .cw-content{padding:14px 17px;}.cw-content small{color:#e68a0d;font-weight:900;}.cw-content h3{margin:5px 0 8px;font-size:18px;}.cw-content p{margin:0 0 12px;line-height:1.6;font-size:13px;}
 .cw-content button{width:100%;border:0;border-radius:12px;padding:10px;background:#14a9d4;color:white;font:inherit;font-weight:900;cursor:pointer;}
 @media(prefers-reduced-motion:reduce){.cw-v2 .walk-rabbit.cw-walking{animation:none!important}}
 `;
 document.head.appendChild(style);scene.classList.add('cw-v2');
 const ns='http://www.w3.org/2000/svg';const svg=document.createElementNS(ns,'svg');svg.setAttribute('class','cw-path');svg.setAttribute('viewBox','0 0 1000 1000');svg.setAttribute('preserveAspectRatio','none');
 // 元画像の砂浜に沿う曲線。必要ならこのdだけ調整
 const d='M 295 845 C 355 770, 385 750, 455 740 S 570 725, 620 700 S 755 655, 810 605 S 900 545, 930 495';
 for(const cls of ['cw-base','cw-yellow','cw-progress']){const p=document.createElementNS(ns,'path');p.setAttribute('class',cls);p.setAttribute('d',d);svg.appendChild(p);if(cls==='cw-base')route=p;}
 scene.appendChild(svg);
 SPOTS.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.className='cw-stop';b.setAttribute('aria-label',s.title);b.addEventListener('click',e=>{e.stopPropagation();if(!demo&&steps>=s.steps)showSpot(i,false);});scene.appendChild(b);buttons.push(b);});
 const start=document.createElement('span');start.className='cw-start';start.textContent='START';scene.appendChild(start);
 const goal=document.createElement('span');goal.className='cw-goal';goal.textContent='⭐';scene.appendChild(goal);
 modal=document.createElement('div');modal.className='cw-overlay';modal.innerHTML='<div class="cw-card" role="dialog" aria-modal="true" aria-labelledby="cw-title"><img alt="" class="cw-image"><div class="cw-content"><small class="cw-steps"></small><h3 id="cw-title"></h3><p class="cw-description"></p><button type="button" class="cw-close">コースに戻る</button></div></div>';scene.appendChild(modal);
 let resumeWalking = null;

function closeSpotModal() {
  modal.classList.remove('open');

  if (resumeWalking) {
    const resume = resumeWalking;
    resumeWalking = null;
    resume();
  }
}

select('.cw-close', modal).addEventListener('click', closeSpotModal);

modal.addEventListener('click', function(event) {
  if (event.target === modal) {
    closeSpotModal();
  }
});

window.waitForSpotClose = function() {
  return new Promise(function(resolve) {
    resumeWalking = resolve;
  });
};
 update(INITIAL);
 window.startCoastWalkDemo=startDemo;
 // 実歩数の取得機能を接続する際は、この関数にコース累計歩数を渡す
 window.updateCoastWalkSteps=n=>{if(demo)return;const before=steps;update(n);const reached=SPOTS.findIndex(s=>before<s.steps&&steps>=s.steps);if(reached>=0)showSpot(reached,false);if(before<GOAL&&steps>=GOAL){modal.classList.remove('open');window.openCourseClear?.();}};
}
function update(n){steps=Math.max(0,Math.min(GOAL,Math.round(Number(n)||0)));const length=route.getTotalLength(),point=route.getPointAtLength(length*steps/GOAL);rabbit.style.setProperty('left',point.x/10+'%','important');rabbit.style.setProperty('top',point.y/10+'%','important');const traveled=select('.cw-progress',scene);traveled.style.strokeDasharray=`${length*steps/GOAL} ${length+10}`;if(progress)progress.style.width=steps/GOAL*100+'%';if(remaining)remaining.textContent=steps>=GOAL?'ゴール達成！':'あと '+(GOAL-steps).toLocaleString('ja-JP')+'歩！';buttons.forEach((b,i)=>{const s=SPOTS[i],p=route.getPointAtLength(length*s.steps/GOAL);b.style.left=p.x/10+'%';b.style.top=p.y/10+'%';const yes=steps>=s.steps;b.disabled=!yes;b.classList.toggle('cw-unlocked',yes);b.textContent=yes?'✓':String(i+1);});}
function showSpot(i,automatic){const s=SPOTS[i];select('.cw-steps',modal).textContent=s.steps.toLocaleString('ja-JP')+'歩 到達！';select('#cw-title',modal).textContent=s.title;select('.cw-description',modal).textContent=s.description;const img=select('.cw-image',modal);img.style.display='block';img.src=s.image;img.alt=s.title;img.onerror=()=>{img.style.display='none'};select('.cw-close',modal).style.display='block';modal.classList.add('open');}
function walkTo(target){return new Promise(resolve=>{const from=steps,start=performance.now();function frame(now){const f=Math.min(1,(now-start)/SEGMENT_MS);update(from+(target-from)*f);if(f<1)requestAnimationFrame(frame);else resolve();}requestAnimationFrame(frame);});}
async function startDemo() {

  if (demo || !route) return;

  demo = true;

  modal.classList.remove('open');

  update(0);

  rabbit.classList.add('cw-walking');

  for (let i = 0; i < SPOTS.length; i++) {

    // 次のスポットまで歩く
    await walkTo(SPOTS[i].steps);

    // ウサギを停止
    rabbit.classList.remove('cw-walking');

    // スポット紹介を表示
    showSpot(i, true);

    // ユーザーが閉じるまで待機
    await window.waitForSpotClose();

    // ウサギの歩行を再開
    rabbit.classList.add('cw-walking');
  }

  // 最後のゴールまで歩く
  await walkTo(GOAL);

  rabbit.classList.remove('cw-walking');

  demo = false;

  // 既存のゴール達成モーダル
  if (typeof window.openCourseClear === 'function') {
    window.openCourseClear();
  }
}{if(demo||!route)return;demo=true;modal.classList.remove('open');update(0);rabbit.classList.add('cw-walking');for(let i=0;i<SPOTS.length;i++){await walkTo(SPOTS[i].steps);rabbit.classList.remove('cw-walking');showSpot(i,true);await wait(POPUP_MS);modal.classList.remove('open');rabbit.classList.add('cw-walking');}await walkTo(GOAL);rabbit.classList.remove('cw-walking');demo=false;window.openCourseClear?.();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
