/* ちょたまウォーク：海岸コース追加演出（既存画面に後付け） */
(function () {
  'use strict';
  const GOAL = 10000;
  const INITIAL_STEPS = 7050; // 現在の画面「あと2,950歩」に合わせた仮の値
  const DEMO_DURATION = 16000; // 長押しデモの歩行時間（ミリ秒）
  const SPOT_WAIT = 2600; // スポット紹介の表示時間
  // ★後から変更するのはここ。画像ファイルはGitHubの同じ階層にアップロード。
  const SPOTS = [
    { steps: 2500, title: '立ち寄りスポット①', image: 'spot1.png', description: 'ここにスポット①の紹介文を入力してください。' },
    { steps: 5000, title: '立ち寄りスポット②', image: 'spot2.png', description: 'ここにスポット②の紹介文を入力してください。' },
    { steps: 7500, title: '立ち寄りスポット③', image: 'spot3.png', description: 'ここにスポット③の紹介文を入力してください。' }
  ];
  const $ = (s, root = document) => root.querySelector(s);
  let photo, rabbit, path, traveled, markerButtons = [], popup, currentSteps = INITIAL_STEPS;
  let running = false, timer = null, animation = null, runId = 0;
  const sleep = (ms) => new Promise(resolve => { timer = setTimeout(resolve, ms); });
  function init() {
    photo = $('.walk-course-photo');
    if (!photo || !$('.walk-rabbit', photo)) return;
    // 既存の「準備中」モーダルは、このコース画面では使わない
    photo.onclick = null;
    const style = document.createElement('style');
    style.textContent = `
      .walk-course-photo.cw-enabled { position:relative; isolation:isolate; }
      .cw-route { position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;overflow:visible; }
      .cw-route path { fill:none;stroke-linecap:round; }
      .cw-under { stroke:white;stroke-width:12;stroke-dasharray:2 20; }
      .cw-main { stroke:#ffd449;stroke-width:6;stroke-dasharray:2 20; }
      .cw-traveled { stroke:#ff9025;stroke-width:7; }
      .walk-course-photo.cw-enabled .walk-route,.walk-course-photo.cw-enabled .walk-character-area .walk-start {display:none!important}
      .walk-course-photo.cw-enabled .walk-character-area {position:static!important;transform:none!important;}
      .walk-course-photo.cw-enabled .walk-rabbit {position:absolute!important;z-index:5!important;width:clamp(55px,17%,90px)!important;height:auto!important;max-height:110px!important;left:12%!important;top:82%!important;bottom:auto!important;right:auto!important;margin:0!important;transform:translate(-50%,-75%)!important;transition:none!important;object-fit:contain!important;pointer-events:none;}
      .walk-course-photo.cw-enabled .walk-rabbit.cw-moving {animation:cw-hop .32s ease-in-out infinite alternate!important;}
      @keyframes cw-hop {to {transform:translate(-50%,-84%) rotate(3deg)}}
      .cw-marker {position:absolute;z-index:4;transform:translate(-50%,-50%);width:35px;height:35px;border:3px solid white;border-radius:50%;background:#ffcf3c;color:#765100;font-weight:900;font-size:15px;box-shadow:0 2px 6px #0005;cursor:pointer;}
      .cw-marker:disabled {background:#e6f3f5;color:#72919a;cursor:default;}
      .cw-marker.cw-done {background:#ff9c27;color:white;}
      .cw-popback {position:absolute;inset:0;z-index:20;background:#002b4b9e;display:none;align-items:center;justify-content:center;padding:14px;}
      .cw-popback.cw-show {display:flex;}
      .cw-pop {width:100%;max-width:320px;background:white;border-radius:20px;overflow:hidden;box-shadow:0 10px 30px #0005;font-family:inherit;color:#24475c;}
      .cw-pop img {display:block;width:100%;height:135px;object-fit:cover;background:#d6eef5;}
      .cw-pop-body {padding:14px 17px 16px;}
      .cw-pop small {font-weight:900;color:#ef8d13;}
      .cw-pop h3 {margin:5px 0 8px;font-size:18px;}
      .cw-pop p {margin:0 0 12px;font-size:13px;line-height:1.6;}
      .cw-pop button {display:block;width:100%;border:0;border-radius:12px;background:#12acd3;color:white;font:inherit;font-weight:900;padding:10px;cursor:pointer;}
      @media(prefers-reduced-motion:reduce){.walk-course-photo.cw-enabled .walk-rabbit.cw-moving{animation:none!important}}
    `;
    document.head.appendChild(style);
    photo.classList.add('cw-enabled');
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'cw-route');
    svg.setAttribute('viewBox', '0 0 1000 1000');
    svg.setAttribute('preserveAspectRatio', 'none');
    const d = 'M 130 855 C 195 760, 290 790, 360 730 S 520 710, 610 620 S 775 590, 875 475';
    for (const cls of ['cw-under', 'cw-main', 'cw-traveled']) {
      const el = document.createElementNS(svgNS, 'path');
      el.setAttribute('d', d);
      el.setAttribute('class', cls);
      svg.appendChild(el);
      if (cls === 'cw-traveled') traveled = el;
    }
    photo.appendChild(svg);
    path = svg.firstChild;
    rabbit = $('.walk-rabbit', photo);
    SPOTS.forEach((spot, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'cw-marker';
      button.textContent = String(i + 1);
      button.setAttribute('aria-label', spot.title);
      button.addEventListener('click', e => { e.stopPropagation(); if (currentSteps >= spot.steps && !running) showSpot(i, false); });
      photo.appendChild(button);
      markerButtons.push(button);
    });
    popup = document.createElement('div');
    popup.className = 'cw-popback';
    popup.innerHTML = '<div class="cw-pop" role="dialog" aria-modal="true" aria-labelledby="cw-title"><img id="cw-image" alt="スポットの写真"><div class="cw-pop-body"><small id="cw-step"></small><h3 id="cw-title"></h3><p id="cw-desc"></p><button type="button" id="cw-close">コースに戻る</button></div></div>';
    popup.addEventListener('click', e => e.stopPropagation());
    $('#cw-close', popup).addEventListener('click', () => hideSpot());
    photo.appendChild(popup);
    update(INITIAL_STEPS);
    // 本番で歩数を取得できたら window.updateCoastWalkSteps(歩数) を呼ぶ。
    window.updateCoastWalkSteps = steps => {
      if (running) return;
      const before = currentSteps;
      update(steps);
      for (let i = 0; i < SPOTS.length; i++) {
        if (before < SPOTS[i].steps && currentSteps >= SPOTS[i].steps) {
          showSpot(i, false);
          break;
        }
      }
      if (before < GOAL && currentSteps >= GOAL) {
        hideSpot();
        if (typeof window.openCourseClear === 'function') window.openCourseClear();
      }
    };
    window.startCoastWalkDemo = startDemo;
  }
  function update(steps) {
    if (!path) return;
    currentSteps = Math.max(0, Math.min(GOAL, Math.round(Number(steps) || 0)));
    const ratio = currentSteps / GOAL;
    const len = path.getTotalLength();
    const point = path.getPointAtLength(len * ratio);
    rabbit.style.setProperty('left', (point.x / 10) + '%', 'important');
    rabbit.style.setProperty('top', (point.y / 10) + '%', 'important');
    traveled.style.strokeDasharray = `${len * ratio} ${len + 10}`;
    const progress = $('.walk-progress-value');
    if (progress) progress.style.width = (ratio * 100) + '%';
    const remaining = $('.walk-remaining strong');
    if (remaining) remaining.textContent = currentSteps === GOAL ? 'ゴール達成！' : 'あと ' + (GOAL - currentSteps).toLocaleString('ja-JP') + '歩！';
    markerButtons.forEach((button, i) => {
      const reached = currentSteps >= SPOTS[i].steps;
      button.disabled = !reached;
      button.classList.toggle('cw-done', reached);
      button.textContent = reached ? '✓' : String(i + 1);
      const p = path.getPointAtLength(len * SPOTS[i].steps / GOAL);
      button.style.left = p.x / 10 + '%';
      button.style.top = p.y / 10 + '%';
    });
  }
  function showSpot(i, auto) {
    const spot = SPOTS[i];
    $('#cw-step', popup).textContent = spot.steps.toLocaleString('ja-JP') + '歩 到達！';
    $('#cw-title', popup).textContent = spot.title;
    $('#cw-desc', popup).textContent = spot.description;
    const img = $('#cw-image', popup);
    img.style.display = '';
    img.src = spot.image;
    img.alt = spot.title;
    img.onerror = () => { img.style.display = 'none'; };
    $('#cw-close', popup).style.display = auto ? 'none' : '';
    popup.classList.add('cw-show');
  }
  function hideSpot() { popup.classList.remove('cw-show'); }
  function animateTo(target, duration, token) {
    return new Promise(resolve => {
      const from = currentSteps;
      const start = performance.now();
      function frame(now) {
        if (token !== runId) { resolve(false); return; }
        const t = Math.min(1, (now - start) / duration);
        update(from + (target - from) * t);
        if (t < 1) animation = requestAnimationFrame(frame);
        else resolve(true);
      }
      animation = requestAnimationFrame(frame);
    });
  }
  async function startDemo() {
    if (running || !photo) return;
    running = true;
    const token = ++runId;
    hideSpot();
    update(0);
    rabbit.classList.add('cw-moving');
    for (let i = 0; i < SPOTS.length; i++) {
      if (!await animateTo(SPOTS[i].steps, DEMO_DURATION / 4, token)) return;
      rabbit.classList.remove('cw-moving');
      showSpot(i, true);
      await sleep(SPOT_WAIT);
      if (token !== runId) return;
      hideSpot();
      rabbit.classList.add('cw-moving');
    }
    if (!await animateTo(GOAL, DEMO_DURATION / 4, token)) return;
    rabbit.classList.remove('cw-moving');
    running = false;
    if (typeof window.openCourseClear === 'function') window.openCourseClear();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
