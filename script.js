function openModal(title, message) {

  const modal =
    document.getElementById("modal");

  const modalTitle =
    document.getElementById("modal-title");

  const modalMessage =
    document.getElementById("modal-message");


  modalTitle.textContent =
    title;

  modalMessage.textContent =
    message;


  modal.classList.add("show");

  document.body.style.overflow =
    "hidden";
}



function closeModal() {

  const modal =
    document.getElementById("modal");


  modal.classList.remove("show");

  document.body.style.overflow =
    "";

}



function closeModalFromBackground(event) {

  if (event.target.id === "modal") {

    closeModal();

  }

}



document.addEventListener(
  "keydown",
  function(event) {

    if (event.key === "Escape") {

      closeModal();

    }

  }
);
// =====================================
// 今日の日付を自動表示
// =====================================

function updateTodayDate() {

  const dateElement =
    document.getElementById("today-date");

  if (!dateElement) {
    return;
  }

  // 日本時間の現在日付を取得
  const today = new Date();

  const formatter = new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    month: "numeric",
    day: "numeric",
    weekday: "short"
  });

  const parts = formatter.formatToParts(today);

  const month = parts.find(
    part => part.type === "month"
  ).value;

  const day = parts.find(
    part => part.type === "day"
  ).value;

  const weekday = parts.find(
    part => part.type === "weekday"
  ).value;

  // 例：12月9日（水）
  dateElement.textContent =
    `${month}月${day}日（${weekday}）`;
}


// ページを開いたときに更新
updateTodayDate();


// ページを開いたままでも定期的に更新
setInterval(updateTodayDate, 60000);
