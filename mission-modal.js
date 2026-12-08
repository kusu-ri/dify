// =====================================
// ちょたまウォーク
// 金融ミッション モーダル
// =====================================

(function () {

  // デモ用のミッションデータ
  // rate：レートアップ率（仮）
  // done：達成済みかどうか

  const missions = [
    {
      name: "給与振込口座に設定",
      rate: 10,
      done: true
    },
    {
      name: "給与振込",
      rate: 15,
      done: true
    },
    {
      name: "クレジットカード使用",
      rate: 5,
      done: false
    },
    {
      name: "金融商品ページ確認",
      rate: 3,
      done: false
    },
    {
      name: "金融商品購入",
      rate: 20,
      done: false
    }
  ];


  // =====================================
  // モーダル専用CSS
  // =====================================

  const style = document.createElement("style");

  style.textContent = `

    .mission-overlay {
      position: fixed;
      inset: 0;
      z-index: 9999;

      display: none;
      align-items: center;
      justify-content: center;

      padding: 18px;

      background: rgba(8, 35, 65, 0.55);
      backdrop-filter: blur(3px);
    }

    .mission-overlay.show {
      display: flex;
    }

    .mission-panel {
      width: 100%;
      max-width: 410px;
      max-height: 88vh;

      overflow-y: auto;

      padding: 20px 16px;

      border-radius: 25px;

      background: linear-gradient(
        180deg,
        #eafaff,
        #ffffff 30%
      );

      box-shadow:
        0 20px 50px rgba(0, 40, 80, 0.25);

      font-family:
        "M PLUS Rounded 1c",
        sans-serif;

      color: #153c60;
    }

    .mission-header {
      display: flex;
      align-items: center;
      justify-content: space-between;

      margin-bottom: 14px;
    }

    .mission-title {
      margin: 0;

      color: #087fb5;

      font-size: 22px;
      font-weight: 900;
    }

    .mission-x {
      width: 36px;
      height: 36px;

      border: none;
      border-radius: 50%;

      background: #ffffff;

      color: #47718a;
      font-size: 25px;

      cursor: pointer;
    }

    .mission-description {
      margin: 0 0 15px;

      color: #52758b;

      font-size: 13px;
      font-weight: 700;

      line-height: 1.7;
    }

    .mission-list {
      display: grid;
      gap: 10px;
    }

    .mission-item {
      display: flex;
      align-items: center;

      gap: 10px;

      padding: 12px 10px;

      border: 1px solid #dcecf3;
      border-radius: 16px;

      background: #ffffff;

      box-shadow:
        0 3px 9px rgba(20, 100, 150, 0.06);
    }

    .mission-item.completed {
      background: #effff7;
      border-color: #bcebd2;
    }

    .mission-check {
      flex-shrink: 0;

      width: 27px;
      height: 27px;

      display: flex;
      align-items: center;
      justify-content: center;

      border: 2px solid #b4cbd5;
      border-radius: 8px;

      background: white;

      color: transparent;

      font-size: 19px;
      font-weight: 900;
    }

    .mission-item.completed .mission-check {
      background: #2fb98a;
      border-color: #2fb98a;
      color: white;
    }

    .mission-name {
      flex: 1;
      min-width: 0;

      font-size: 14px;
      font-weight: 800;

      line-height: 1.4;
    }

    .mission-rate {
      flex-shrink: 0;

      padding: 6px 8px;

      border-radius: 20px;

      background: #fff0d4;

      color: #dc7b18;

      font-size: 12px;
      font-weight: 900;

      white-space: nowrap;
    }

    .mission-item.completed .mission-rate {
      background: #d9f7e9;
      color: #16845f;
    }

    .mission-note {
      margin: 15px 3px 13px;

      color: #647e8e;

      font-size: 11px;
      font-weight: 700;

      line-height: 1.6;
    }

    .mission-close {
      width: 100%;

      min-height: 46px;

      border: none;
      border-radius: 24px;

      background: linear-gradient(
        90deg,
        #25bfe5,
        #2398e9
      );

      color: white;

      font-size: 16px;
      font-weight: 900;

      cursor: pointer;
    }

    @media (max-width: 360px) {

      .mission-name {
        font-size: 12px;
      }

      .mission-rate {
        font-size: 11px;
        padding: 5px 6px;
      }

    }

  `;

  document.head.appendChild(style);


  // =====================================
  // モーダルHTMLを作成
  // =====================================

  const overlay = document.createElement("div");

  overlay.className = "mission-overlay";

  overlay.id = "financial-mission-modal";

  overlay.setAttribute("aria-hidden", "true");


  const missionRows = missions.map(function (mission) {

    const completedClass =
      mission.done ? "completed" : "";

    const checkMark =
      mission.done ? "✓" : "";

    return `
      <div class="mission-item ${completedClass}">

        <span class="mission-check">
          ${checkMark}
        </span>

        <span class="mission-name">
          ${mission.name}
        </span>

        <span class="mission-rate">
          +${mission.rate}%
        </span>

      </div>
    `;

  }).join("");


  overlay.innerHTML = `

    <div
      class="mission-panel"
      role="dialog"
      aria-modal="true"
      aria-labelledby="financial-mission-title"
    >

      <div class="mission-header">

        <h2
          class="mission-title"
          id="financial-mission-title"
        >
          📋 今月のミッション
        </h2>

        <button
          class="mission-x"
          type="button"
          aria-label="閉じる"
        >
          ×
        </button>

      </div>

      <p class="mission-description">
        金融サービスの利用で、<br>
        たまぽの獲得レートがアップ！
      </p>

      <div class="mission-list">
        ${missionRows}
      </div>

      <p class="mission-note">
        ※来月のレートに反映されます
      </p>

      <button
        class="mission-close"
        type="button"
      >
        閉じる
      </button>

    </div>

  `;

  document.body.appendChild(overlay);


  // =====================================
  // モーダルを開く
  // =====================================

  function openMissionModal() {

    // 既存の準備中モーダルを閉じる
    const oldModal = document.getElementById("modal");

    if (oldModal) {
      oldModal.classList.remove("show");
    }

    overlay.classList.add("show");

    overlay.setAttribute("aria-hidden", "false");

  }


  // =====================================
  // モーダルを閉じる
  // =====================================

  function closeMissionModal() {

    overlay.classList.remove("show");

    overlay.setAttribute("aria-hidden", "true");

  }


  // ×ボタン
  overlay.querySelector(".mission-x")
    .addEventListener("click", closeMissionModal);


  // 閉じるボタン
  overlay.querySelector(".mission-close")
    .addEventListener("click", closeMissionModal);


  // 背景タップ
  overlay.addEventListener("click", function (event) {

    if (event.target === overlay) {
      closeMissionModal();
    }

  });


  // Escapeキー
  document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
      closeMissionModal();
    }

  });


  // =====================================
  // ホームのミッションボタンと接続
  // =====================================

  const buttons = document.querySelectorAll("button");

  buttons.forEach(function (button) {

    const label = button.textContent.replace(/\s/g, "");

    if (
      button.classList.contains("menu-button") &&
      label.includes("ミッション")
    ) {

      button.addEventListener(
        "click",
        function (event) {

          event.preventDefault();

          event.stopImmediatePropagation();

          openMissionModal();

        },
        true
      );

    }

  });

})();
