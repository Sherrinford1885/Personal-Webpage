// Click a gallery screenshot to view it larger
const photos = document.querySelectorAll(".gallery img");

if (photos.length > 0) {
  const overlay = document.createElement("div");
  overlay.className = "lightbox";
  overlay.innerHTML =
    '<button type="button" class="lightbox-close" aria-label="Close">&times;</button>' +
    '<img src="" alt="">' +
    '<p class="lightbox-caption"></p>';
  document.body.appendChild(overlay);

  const bigImage = overlay.querySelector("img");
  const caption = overlay.querySelector(".lightbox-caption");

  function closeLightbox() {
    overlay.classList.remove("open");
  }

  photos.forEach(function (photo) {
    photo.addEventListener("click", function () {
      bigImage.src = photo.src;
      bigImage.alt = photo.alt;
      caption.textContent = photo.alt;
      overlay.classList.add("open");
    });
  });

  overlay.addEventListener("click", function (event) {
    if (event.target !== bigImage) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeLightbox();
    }
  });
}
