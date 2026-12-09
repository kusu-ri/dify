// =====================================
// ちょたまウォーク
// ホーム画面下部メニュー
// =====================================

(function () {

  // デザイン
  const style = document.createElement("style");

  style.textContent = `

    /* 下部メニュー全体 */

    .footer-menu {
      margin-top: 15px;
      margin-bottom: 15px;

      padding: 10px 12px;

      background: rgba(255, 255, 255, 0.85);

      border-radius: 16px;

      box-shadow:
        0 3px 10px rgba(30, 110, 150, 0.08);
    }


    /* 各メニュー */

    .footer-menu-button {
      width: 100%;
      min-height: 49px;

      display: flex;
      align-items: center;
      justify-content: space-between;

      padding: 10px 12px;

      border: none;

      background: transparent;

      color: #245b7d;

      font-family:
        "M PLUS Rounded 1c",
        sans-serif;

      font-size: 14px;
      font-weight: 800;

      text-align: left;

      cursor: pointer;
    }


    /* 2つの項目の仕切り */

    .footer-menu-button + .footer-menu-button {
      border-top: 1px solid #e2edf3;
    }


    /* 右側の矢印 */

    .footer-menu-arrow {
      color: #66a8c6;

      font-size: 23px;
      font-weight: 900;
    }


    /* タップ時 */

    .footer-menu-button:active {
      background: #edf8fd;

      border-radius: 10px;
    }


    /* キーボード操作 */

    .footer-menu-button:focus-visible {
      outline: 3px solid #218fcb;
      outline-offset: 2px;
    }

  `;

  document.head.appendChild(style);


  // =====================================
  // メニューを作成
  // =====================================

  const footer = document.createElement("nav");

  footer.className = "footer-menu";

  footer.setAttribute(
    "aria-label",
    "ご案内"
  );

  footer.innerHTML = `

    <button
      type="button"
      class="footer-menu-button"
      data-title="利用規約"
    >
      <span>利用規約</span>
      <span class="footer-menu-arrow">›</span>
    </button>


    <button
      type="button"
      class="footer-menu-button"
      data-title="ご利用方法"
    >
      <span>ご利用方法</span>
      <span class="footer-menu-arrow">›</span>
    </button>

  `;


  // =====================================
  // ホーム画面の最後に追加
  // =====================================

  const app = document.querySelector(".app");

  if (!app) {
    return;
  }

  app.appendChild(footer);


  // =====================================
  // クリック時の動作
  // =====================================

  const buttons = footer.querySelectorAll(
    ".footer-menu-button"
  );

  buttons.forEach(function (button) {

    button.addEventListener("click", function () {

      const title = button.dataset.title;

      // 既存のポップアップを利用
      if (typeof openModal === "function") {

        openModal(
          title,
          title + "は現在準備中です。"
        );

      }

    });

  });

})();
