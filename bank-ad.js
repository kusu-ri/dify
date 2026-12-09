// =====================================
// ちょたまウォーク
// 銀行キャンペーン広告（デモ用）
// =====================================

(function () {

  // 広告デザイン
  const style = document.createElement("style");

  style.textContent = `

    /* 広告エリア */

    .bank-ad-section {
      margin-top: 18px;
      margin-bottom: 20px;
    }

    .bank-ad-heading {
      margin: 0 0 8px;

      color: #466d85;

      font-size: 12px;
      font-weight: 800;
    }

    /* 広告カード */

    .bank-ad-card {
      position: relative;

      overflow: hidden;

      padding: 18px 17px 16px;

      border-radius: 20px;

      background:
        linear-gradient(
          135deg,
          #fff4c6 0%,
          #ffe08a 55%,
          #ffc866 100%
        );

      border: 2px solid #ffffff;

      box-shadow:
        0 6px 16px rgba(170, 110, 20, 0.17);

      color: #854b13;

      text-align: center;
    }

    /* 広告表示 */

    .bank-ad-mark {
      position: absolute;

      top: 8px;
      right: 10px;

      padding: 2px 6px;

      border-radius: 5px;

      background: rgba(255, 255, 255, 0.85);

      color: #8a754f;

      font-size: 9px;
      font-weight: 700;
    }

    /* 期間限定ラベル */

    .bank-ad-badge {
      display: inline-block;

      padding: 5px 14px;

      border-radius: 20px;

      background: #f65b54;

      color: #ffffff;

      font-size: 12px;
      font-weight: 900;

      box-shadow:
        0 3px 6px rgba(200, 60, 40, 0.15);
    }

    /* キャンペーンタイトル */

    .bank-ad-title {
      margin: 12px 0 8px;

      color: #99500e;

      font-size: 20px;
      font-weight: 900;

      line-height: 1.4;
    }

    /* 説明文 */

    .bank-ad-description {
      margin: 0;

      color: #96602c;

      font-size: 12px;
      font-weight: 800;

      line-height: 1.7;
    }

    /* 金利表示 */

    .bank-ad-rate {
      margin: 10px 0;

      color: #e94c37;

      font-weight: 900;

      text-shadow:
        2px 2px 0 #ffffff,
        -2px -2px 0 #ffffff,
        2px -2px 0 #ffffff,
        -2px 2px 0 #ffffff;
    }

    .bank-ad-rate strong {
      font-size: 39px;

      letter-spacing: -1px;
    }

    .bank-ad-rate span {
      font-size: 19px;
    }

    /* 期限 */

    .bank-ad-period {
      display: inline-block;

      margin-bottom: 12px;

      padding: 5px 12px;

      border-radius: 12px;

      background: rgba(255, 255, 255, 0.75);

      color: #985c1e;

      font-size: 12px;
      font-weight: 900;
    }

    /* 詳しく見る */

    .bank-ad-button {
      display: block;

      width: 100%;

      padding: 11px;

      border: none;
      border-radius: 24px;

      background:
        linear-gradient(
          90deg,
          #ff7a42,
          #f65348
        );

      color: #ffffff;

      font-family: inherit;

      font-size: 15px;
      font-weight: 900;

      box-shadow:
        0 4px 9px rgba(210, 75, 40, 0.2);

      cursor: pointer;
    }

    .bank-ad-button:active {
      transform: scale(0.97);
    }

    /* キラキラ */

    .bank-ad-sparkle {
      position: absolute;

      color: #ffffff;

      font-size: 24px;

      pointer-events: none;

      animation:
        bankAdTwinkle 2.5s ease-in-out infinite;
    }

    .bank-ad-sparkle.one {
      left: 12px;
      top: 42px;
    }

    .bank-ad-sparkle.two {
      right: 14px;
      top: 85px;

      animation-delay: 0.8s;
    }

    .bank-ad-sparkle.three {
      left: 25px;
      bottom: 75px;

      animation-delay: 1.4s;
    }

    @keyframes bankAdTwinkle {

      0%, 100% {
        opacity: 0.5;
        transform: scale(0.85);
      }

      50% {
        opacity: 1;
        transform: scale(1.2);
      }

    }

    /* 注意書き */

    .bank-ad-demo {
      margin: 9px 0 0;

      color: #81683f;

      font-size: 10px;
      font-weight: 700;

      line-height: 1.5;
    }

    @media (max-width: 360px) {

      .bank-ad-title {
        font-size: 18px;
      }

      .bank-ad-rate strong {
        font-size: 34px;
      }

    }

    @media (prefers-reduced-motion: reduce) {

      .bank-ad-sparkle {
        animation: none;
      }

    }

  `;

  document.head.appendChild(style);


  // =====================================
  // 広告HTML
  // =====================================

  const adSection = document.createElement("section");

  adSection.className = "bank-ad-section";

  adSection.innerHTML = `

    <h2 class="bank-ad-heading">
      おすすめキャンペーン
    </h2>

    <div class="bank-ad-card">

      <span class="bank-ad-mark">
        広告
      </span>

      <span class="bank-ad-sparkle one">
        ✦
      </span>

      <span class="bank-ad-sparkle two">
        ✧
      </span>

      <span class="bank-ad-sparkle three">
        ✦
      </span>

      <span class="bank-ad-badge">
        期間限定
      </span>

      <h3 class="bank-ad-title">
        🎉 冬の金利アップ<br>
        キャンペーン！
      </h3>

      <p class="bank-ad-description">
        期間中に対象の定期預金へ<br>
        お申し込みいただくと…
      </p>

      <div class="bank-ad-rate">
        <span>預金金利 年＋</span>
        <strong>0.20%</strong>
      </div>

      <div class="bank-ad-period">
        2026年12月31日まで
      </div>

      <button
        class="bank-ad-button"
        type="button"
      >
        詳しく見る ＞
      </button>

      <p class="bank-ad-demo">
        ※デモ用の架空のキャンペーンです
      </p>

    </div>

  `;


  // =====================================
  // ホーム画面の一番下に追加
  // =====================================

  const app = document.querySelector(".app");

  if (app) {

    app.appendChild(adSection);

  }


  // =====================================
  // 広告ボタン
  // =====================================

  const adButton =
    adSection.querySelector(".bank-ad-button");

  adButton.addEventListener("click", function () {

    alert(
      "キャンペーン詳細画面は現在準備中です。"
    );

  });

})();
