/* =====================================
   ちょたまウォーク
   ミニ質問モーダル
===================================== */

(function () {

  "use strict";

  // 二重読み込み防止
  if (window.chotamaMiniQuestionLoaded) return;
  window.chotamaMiniQuestionLoaded = true;

  /* =====================================
     設定
  ===================================== */

  const LONG_PRESS_TIME = 2000;
  const COMPLETE_TIME = 2000;
  const REWARD_POINTS = 100;

  const question = {
    title: "いつか叶えてみたいことは？",
    choices: [
      "素敵な家に住みたい",
      "好きな車に乗りたい",
      "お金を上手に育ててみたい",
      "旅行や趣味を思い切り楽しみたい",
      "特にない"
    ]
  };

  let pressTimer = null;
  let completeTimer = null;
  let previousFocus = null;
  let isOpen = false;
  let answered = false;

  /* =====================================
     CSS
  ===================================== */

  const style = document.createElement("style");

  style.textContent = `

    /* モーダル背景 */

    .mini-question-overlay {
      position: fixed;
      inset: 0;
      z-index: 99999;

      display: none;
      align-items: center;
      justify-content: center;

      padding: 18px;

      background: rgba(10, 43, 78, 0.68);
      backdrop-filter: blur(4px);
    }

    .mini-question-overlay.show {
      display: flex;
    }

    /* モーダル本体 */

    .mini-question-box {
      position: relative;

      width: 100%;
      max-width: 390px;
      max-height: 90vh;
      max-height: 90dvh;

      overflow-y: auto;

      padding: 27px 19px 24px;

      border-radius: 28px;
      border: 3px solid white;

      background: linear-gradient(
        180deg,
        #ffffff 0%,
        #effaff 100%
      );

      box-shadow:
        0 15px 45px rgba(0, 54, 92, 0.25);

      text-align: center;

      font-family:
        'M PLUS Rounded 1c',
        sans-serif;

      color: #164c77;

      animation: miniQuestionAppear .3s ease-out;
    }

    @keyframes miniQuestionAppear {
      from {
        opacity: 0;
        transform: scale(.9) translateY(15px);
      }

      to {
        opacity: 1;
        transform: scale(1) translateY(0);
      }
    }

    /* 閉じるボタン */

    .mini-question-x {
      position: absolute;
      top: 11px;
      right: 12px;

      width: 36px;
      height: 36px;

      border: none;
      border-radius: 50%;

      background: #e5f3fb;
      color: #326887;

      font-size: 25px;
      font-weight: 900;

      cursor: pointer;
    }

    /* 上部装飾 */

    .mini-question-badge {
      display: inline-block;

      margin-bottom: 13px;
      padding: 8px 21px;

      border-radius: 30px;

      background: linear-gradient(
        120deg,
        #ffbb65,
        #ff91ae
      );

      color: white;

      font-size: 18px;
      font-weight: 900;

      box-shadow: 0 4px 12px #ff9e9e55;
    }

    .mini-question-gift {
      font-size: 45px;
      margin-bottom: 5px;
    }

    .mini-question-lead {
      margin: 5px 0 18px;

      color: #f28b28;

      font-size: 19px;
      font-weight: 900;
    }

    /* 質問 */

    .mini-question-title {
      margin: 0 0 19px;

      padding: 13px 10px;

      border-radius: 16px;

      background: #ddf6ff;

      color: #14547c;

      font-size: 19px;
      font-weight: 900;

      line-height: 1.5;
    }

    /* 選択肢 */

    .mini-question-choices {
      display: grid;
      gap: 11px;
    }

    .mini-question-choice {
      width: 100%;

      padding: 14px 10px;

      border: 2px solid #b7e5f7;
      border-radius: 16px;

      background: white;

      color: #164c77;

      font-family: inherit;
      font-size: 15px;
      font-weight: 900;

      line-height: 1.5;

      cursor: pointer;

      box-shadow: 0 3px 8px #147ba514;

      transition:
        background .15s,
        transform .15s;
    }

    .mini-question-choice:active {
      transform: scale(.97);
      background: #e3f7ff;
    }

    /* 回答完了 */

    .mini-question-complete {
      display: none;
      padding: 25px 5px 10px;
    }

    .mini-question-check {
      display: grid;
      place-items: center;

      width: 85px;
      height: 85px;

      margin: 0 auto 20px;

      border-radius: 50%;

      background: #dcfff0;
      color: #1dbb83;

      font-size: 53px;
      font-weight: 900;

      animation: miniQuestionPop .45s ease-out;
    }

    @keyframes miniQuestionPop {
      0% {
        transform: scale(.5);
        opacity: 0;
      }

      70% {
        transform: scale(1.15);
      }

      100% {
        transform: scale(1);
        opacity: 1;
      }
    }

    .mini-question-complete-title {
      margin: 0 0 16px;

      font-size: 24px;
      font-weight: 900;

      color: #087fba;
    }

    .mini-question-reward {
      margin: 0 0 22px;

      font-size: 26px;
      font-weight: 900;

      color: #ff8a24;

      animation: miniQuestionPop .55s ease-out;
    }

    .mini-question-close {
      width: 100%;

      padding: 13px;

      border: none;
      border-radius: 25px;

      background: #27a9e5;
      color: white;

      font-family: inherit;
      font-size: 16px;
      font-weight: 900;

      cursor: pointer;
    }

    .mini-question-box button:focus-visible {
      outline: 3px solid #0b63ac;
      outline-offset: 3px;
    }

    /* 長押し対象 */

    .logo {
      touch-action: pan-y;
      -webkit-user-select: none;
      user-select: none;
      -webkit-touch-callout: none;
    }

    @media (max-width: 360px) {

      .mini-question-box {
        padding: 25px 13px 18px;
      }

      .mini-question-title {
        font-size: 17px;
      }

      .mini-question-choice {
        font-size: 14px;
        padding: 12px 8px;
      }

    }

  `;

  document.head.appendChild(style);

  /* =====================================
     モーダルHTML
  ===================================== */

  const overlay = document.createElement("div");

  overlay.className = "mini-question-overlay";

  overlay.id = "mini-question-overlay";

  overlay.setAttribute("aria-hidden", "true");

  overlay.innerHTML = `

    <div
      class="mini-question-box"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mini-question-heading"
    >

      <button
        type="button"
        class="mini-question-x"
        id="mini-question-x"
        aria-label="閉じる"
      >
        ×
      </button>

      <div id="mini-question-form">

        <div class="mini-question-badge">
          ミニ質問
        </div>

        <div
          class="mini-question-gift"
          aria-hidden="true"
        >
          🎁
        </div>

        <p class="mini-question-lead">
          ワンタップ回答で100ポイント！
        </p>

        <h2
          class="mini-question-title"
          id="mini-question-heading"
        ></h2>

        <div
          class="mini-question-choices"
          id="mini-question-choices"
        ></div>

      </div>

      <div
        class="mini-question-complete"
        id="mini-question-complete"
        aria-live="polite"
      >

        <div
          class="mini-question-check"
          aria-hidden="true"
        >
          ✓
        </div>

        <h2 class="mini-question-complete-title">
          回答しました！
        </h2>

        <p class="mini-question-reward">
          🎉 100ポイントゲット！
        </p>

        <button
          type="button"
          class="mini-question-close"
          id="mini-question-close"
        >
          閉じる
        </button>

      </div>

    </div>

  `;

  document.body.appendChild(overlay);

  /* =====================================
     要素取得
  ===================================== */

  const form = document.getElementById(
    "mini-question-form"
  );

  const complete = document.getElementById(
    "mini-question-complete"
  );

  const title = document.getElementById(
    "mini-question-heading"
  );

  const choices = document.getElementById(
    "mini-question-choices"
  );

  const closeX = document.getElementById(
    "mini-question-x"
  );

  const closeButton = document.getElementById(
    "mini-question-close"
  );

  /* =====================================
     質問の作成
  ===================================== */

  title.textContent = "Q. " + question.title;

  question.choices.forEach((choiceText) => {

    const button = document.createElement("button");

    button.type = "button";
    button.className = "mini-question-choice";

    button.textContent = choiceText;

    button.addEventListener("click", () => {

      answerQuestion();

    });

    choices.appendChild(button);

  });

  /* =====================================
     モーダルを開く
  ===================================== */

  function openMiniQuestion() {

    if (isOpen) return;

    clearTimeout(completeTimer);

    isOpen = true;
    answered = false;

    previousFocus = document.activeElement;

    form.style.display = "block";
    complete.style.display = "none";

    overlay.classList.add("show");

    overlay.setAttribute(
      "aria-hidden",
      "false"
    );

    document.body.style.overflow = "hidden";

    const firstChoice = choices.querySelector("button");

    if (firstChoice) {
      firstChoice.focus();
    }

  }

  /* =====================================
     回答する
  ===================================== */

  function answerQuestion() {

    if (!isOpen || answered) return;

    answered = true;

    form.style.display = "none";
    complete.style.display = "block";

    closeButton.focus();

    clearTimeout(completeTimer);

    completeTimer = setTimeout(() => {

      closeMiniQuestion();

    }, COMPLETE_TIME);

  }

  /* =====================================
     モーダルを閉じる
  ===================================== */

  function closeMiniQuestion() {

    clearTimeout(completeTimer);

    overlay.classList.remove("show");

    overlay.setAttribute(
      "aria-hidden",
      "true"
    );

    document.body.style.overflow = "";

    isOpen = false;

    if (
      previousFocus &&
      typeof previousFocus.focus === "function"
    ) {
      previousFocus.focus();
    }

  }

  /* =====================================
     閉じる操作
  ===================================== */

  closeX.addEventListener(
    "click",
    closeMiniQuestion
  );

  closeButton.addEventListener(
    "click",
    closeMiniQuestion
  );

  overlay.addEventListener("click", (event) => {

    if (event.target === overlay) {
      closeMiniQuestion();
    }

  });

  document.addEventListener("keydown", (event) => {

    if (!isOpen) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closeMiniQuestion();
    }

    if (event.key === "Tab") {

      const focusable = Array.from(
        overlay.querySelectorAll("button")
      ).filter(button =>
        button.getClientRects().length > 0 &&
        !button.disabled
      );

      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (
        event.shiftKey &&
        document.activeElement === first
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === last
      ) {
        event.preventDefault();
        first.focus();
      }

    }

  });

  /* =====================================
     アプリ名の長押し
  ===================================== */

  const logo = document.querySelector(".logo");

  if (logo) {

    function cancelPress() {

      clearTimeout(pressTimer);
      pressTimer = null;

    }

    logo.addEventListener("pointerdown", (event) => {

      if (event.button !== 0) return;

      cancelPress();

      const startX = event.clientX;
      const startY = event.clientY;

      pressTimer = setTimeout(() => {

        pressTimer = null;

        openMiniQuestion();

      }, LONG_PRESS_TIME);

      function onMove(moveEvent) {

        const distanceX = Math.abs(
          moveEvent.clientX - startX
        );

        const distanceY = Math.abs(
          moveEvent.clientY - startY
        );

        if (distanceX > 12 || distanceY > 12) {
          cancelPress();
          cleanup();
        }

      }

      function cleanup() {

        document.removeEventListener(
          "pointermove",
          onMove
        );

        document.removeEventListener(
          "pointerup",
          onEnd
        );

        document.removeEventListener(
          "pointercancel",
          onEnd
        );

      }

      function onEnd() {

        cancelPress();
        cleanup();

      }

      document.addEventListener(
        "pointermove",
        onMove
      );

      document.addEventListener(
        "pointerup",
        onEnd
      );

      document.addEventListener(
        "pointercancel",
        onEnd
      );

    });

    logo.addEventListener("contextmenu", (event) => {
      event.preventDefault();
    });

  }

  /* =====================================
     外部からの起動
  ===================================== */

  window.openMiniQuestion = openMiniQuestion;

})();
