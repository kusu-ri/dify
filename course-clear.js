/* =====================================
   ちょたまウォーク
   コース達成モーダル
===================================== */

(function () {
  "use strict";

  const STYLE_ID = "course-clear-style";
  const MODAL_ID = "course-clear-overlay";

  // モーダル専用CSS
  const css = `
    #course-clear-overlay {
      position: fixed;
      inset: 0;
      z-index: 99999;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;
      background: rgba(13, 34, 57, 0.68);
      box-sizing: border-box;
      font-family: 'M PLUS Rounded 1c', sans-serif;
    }

    #course-clear-overlay.cc-open {
      display: flex;
    }

    #course-clear-overlay *,
    #course-clear-overlay *::before,
    #course-clear-overlay *::after {
      box-sizing: border-box;
    }

    .cc-box {
      position: relative;
      width: 100%;
      max-width: 360px;
      max-height: 92dvh;
      overflow-y: auto;
      overflow-x: hidden;
      padding: 25px 17px 18px;
      background: white;
      border-radius: 23px;
      text-align: center;
      box-shadow: 0 15px 45px rgba(0,0,0,0.25);
      animation: ccAppear 0.5s ease-out;
    }

    @keyframes ccAppear {
      from {
        opacity: 0;
        transform: scale(0.75);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }

    .cc-close {
      position: absolute;
      right: 12px;
      top: 12px;
      z-index: 5;
      width: 35px;
      height: 35px;
      border: none;
      border-radius: 50%;
      background: #f1f5f9;
      color: #344054;
      font-size: 25px;
      cursor: pointer;
    }

    .cc-title {
      margin: 3px 30px 5px;
      color: #ff4e87;
      font-size: 27px;
      font-weight: 900;
      transform: rotate(-4deg);
      animation: ccTitle 1.5s ease-in-out infinite;
    }

    @keyframes ccTitle {
      0%, 100% { transform: rotate(-4deg) scale(1); }
      50% { transform: rotate(-2deg) scale(1.05); }
    }

    .cc-subtitle {
      color: #27435c;
      font-size: 13px;
      font-weight: 800;
      margin: 7px 0 12px;
    }

    .cc-scene {
      position: relative;
      height: 170px;
      margin: 0 auto;
      max-width: 275px;
    }

    .cc-landscape {
      position: absolute;
      left: 8%;
      bottom: 0;
      width: 84%;
      height: 135px;
      border-radius: 48% 48% 18px 18px;
   background-image: url('course-clear-bg.png');
      background-size: cover;
      background-position: center;
      box-shadow: 0 5px 12px rgba(0,0,0,0.12);
    }

    .cc-rabbit {
      position: absolute;
      width: 105px;
      height: 125px;
      object-fit: contain;
      bottom: 0;
      left: 50%;
      margin-left: -52px;
      z-index: 3;
      transform-origin: bottom center;
      animation: ccJump 1.2s ease-in-out infinite;
      filter: drop-shadow(0 5px 3px rgba(0,0,0,0.15));
    }

    @keyframes ccJump {
      0%, 100% {
        transform: translateY(0) scale(1,0.94);
      }
      15% {
        transform: translateY(-8px) scale(0.95,1.05);
      }
      45% {
        transform: translateY(-40px) scale(1.03,1.03);
      }
      70% {
        transform: translateY(-12px) scale(1,1);
      }
      85% {
        transform: translateY(0) scale(1.08,0.88);
      }
    }

    .cc-star {
      position: absolute;
      right: 5px;
      top: 20px;
      z-index: 4;
      font-size: 47px;
      color: #ffc72c;
      text-shadow: 0 2px 3px #df9200;
      animation: ccStar 1.5s ease-in-out infinite;
    }

    @keyframes ccStar {
      0%, 100% { transform: rotate(-12deg) scale(1); }
      50% { transform: rotate(12deg) scale(1.18); }
    }

    .cc-message {
      margin: 13px 0 14px;
      color: #203e59;
      font-size: 16px;
      line-height: 1.6;
      font-weight: 900;
    }

    .cc-reward {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 13px;
      padding: 12px 10px;
      border-radius: 15px;
      background: linear-gradient(135deg,#fff7d9,#fff0cf);
    }

    .cc-coin {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 43px;
      height: 43px;
      border-radius: 50%;
      border: 3px solid #fff;
      background: linear-gradient(135deg,#ffdb42,#ff9d00);
      color: white;
      font-size: 23px;
      font-weight: 900;
      box-shadow: 0 2px 5px #e7ad32;
    }

    .cc-reward-label {
      font-size: 13px;
      font-weight: 800;
      color: #28445e;
      text-align: left;
    }

    .cc-reward-value {
      font-size: 23px;
      font-weight: 900;
      color: #ff4e87;
      animation: ccReward 1.8s ease-in-out infinite;
    }

    @keyframes ccReward {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.06); }
    }

    .cc-next {
      width: 100%;
      margin-top: 14px;
      padding: 13px;
      border: none;
      border-radius: 30px;
      background: linear-gradient(135deg,#22b9fa,#0787f6);
      color: white;
      font-size: 16px;
      font-weight: 900;
      font-family: inherit;
      cursor: pointer;
      box-shadow: 0 4px 9px rgba(0,136,255,0.2);
    }

    .cc-confetti {
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
      z-index: 4;
      border-radius: 23px;
    }

    .cc-piece {
      position: absolute;
      top: -20px;
      width: 8px;
      height: 12px;
      opacity: 0;
      animation: ccFall linear infinite;
    }

    @keyframes ccFall {
      0% {
        transform: translateY(-20px) rotate(0deg);
        opacity: 0;
      }
      8% { opacity: 1; }
      90% { opacity: 1; }
      100% {
        transform: translateY(540px) rotate(720deg);
        opacity: 0;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .cc-box, .cc-rabbit, .cc-title,
      .cc-star, .cc-reward-value, .cc-piece {
        animation: none !important;
      }
    }
  `;

  function createModal() {
    if (document.getElementById(MODAL_ID)) return;

    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement("style");
      style.id = STYLE_ID;
      style.textContent = css;
      document.head.appendChild(style);
    }

    const overlay = document.createElement("div");
    overlay.id = MODAL_ID;
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "コース達成");

    overlay.innerHTML = `
      <div class="cc-box">
        <button class="cc-close" type="button" aria-label="閉じる">×</button>

        <div class="cc-confetti"></div>

        <h2 class="cc-title">コース達成！</h2>
        <p class="cc-subtitle">おめでとうございます！</p>

        <div class="cc-scene">
          <div class="cc-landscape"></div>
        <img
  class="cc-rabbit"
  src="course-clear-rabbit.png"
  alt="ジャンプするウサギ"
>
          <span class="cc-star">★</span>
        </div>

        <p class="cc-message">
          ○○海岸コースを<br>
          ゴールしました！
        </p>

        <div class="cc-reward">
          <div class="cc-coin">P</div>
          <div>
            <div class="cc-reward-label">達成ボーナス</div>
            <div class="cc-reward-value">＋500 たまぽ</div>
          </div>
        </div>

        <button class="cc-next" type="button">
          次のコースへ
        </button>
      </div>
    `;

    document.body.appendChild(overlay);

    const closeButton = overlay.querySelector(".cc-close");
    const nextButton = overlay.querySelector(".cc-next");

    closeButton.addEventListener("click", closeCourseClear);

    nextButton.addEventListener("click", closeCourseClear);

    overlay.addEventListener("click", function (event) {
      if (event.target === overlay) {
        closeCourseClear();
      }
    });

    // 紙吹雪を生成
    const confetti = overlay.querySelector(".cc-confetti");
    const colors = [
      "#ff4e87", "#ffca28", "#18b6ee",
      "#ff8733", "#75d5c4", "#b49aff"
    ];

    for (let i = 0; i < 38; i++) {
      const piece = document.createElement("span");
      piece.className = "cc-piece";
      piece.style.left = (Math.random() * 100) + "%";
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.animationDuration = (2.5 + Math.random() * 2) + "s";
      piece.style.animationDelay = (-Math.random() * 5) + "s";
      piece.style.borderRadius = i % 3 === 0 ? "50%" : "2px";
      confetti.appendChild(piece);
    }
  }

  let previousFocus = null;

  function openCourseClear() {
    createModal();

    const overlay = document.getElementById(MODAL_ID);
    previousFocus = document.activeElement;
    overlay.classList.add("cc-open");
    document.body.style.overflow = "hidden";
    overlay.querySelector(".cc-close").focus();
  }

  function closeCourseClear() {
    const overlay = document.getElementById(MODAL_ID);
    if (!overlay) return;

    overlay.classList.remove("cc-open");
    document.body.style.overflow = "";

    if (previousFocus && typeof previousFocus.focus === "function") {
      previousFocus.focus();
    }
  }

  window.openCourseClear = openCourseClear;
  window.closeCourseClear = closeCourseClear;

  // 3秒長押しで演出を発生
  function setupTrigger() {
    const title = document.querySelector(".walk-course-info h2");
    if (!title) return;

    let timer = null;

    function start() {
      clearTimeout(timer);
     timer = setTimeout(function () {
 timer = null;

 if (typeof window.startCoastWalkDemo === "function") {
   window.startCoastWalkDemo();
 } else {
   openCourseClear();
 }

}, 3000);
    }

    function cancel() {
      clearTimeout(timer);
      timer = null;
    }

    title.addEventListener("pointerdown", start);
    title.addEventListener("pointerup", cancel);
    title.addEventListener("pointerleave", cancel);
    title.addEventListener("pointercancel", cancel);
    title.addEventListener("contextmenu", function (event) {
      event.preventDefault();
    });

    title.style.touchAction = "manipulation";
    title.style.userSelect = "none";

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeCourseClear();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupTrigger);
  } else {
    setupTrigger();
  }

})();
