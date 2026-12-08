const galleryLinks = document.querySelectorAll(".photo-link");
if (galleryLinks.length && typeof HTMLDialogElement !== "undefined") {
  const russian = document.documentElement.lang === "ru";
  const dialog = document.createElement("dialog");
  dialog.className = "photo-dialog";
  dialog.setAttribute("aria-label", russian ? "Увеличенная фотография" : "Enlarged photograph");
  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.textContent = russian ? "Закрыть ×" : "Close ×";
  const image = document.createElement("img");
  dialog.append(closeButton, image);
  document.body.append(dialog);

  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  for (const link of galleryLinks) {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      image.alt = link.querySelector("img").alt;
      image.src = link.href;
      dialog.showModal();
    });
  }
}
