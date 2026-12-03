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
