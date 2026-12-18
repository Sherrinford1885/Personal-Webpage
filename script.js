// 1. Dark mode toggle (remembered across pages)
const toggleButton = document.getElementById("theme-toggle");

function applyTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  toggleButton.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem("theme");
} catch (e) {}
applyTheme(savedTheme === "dark");

toggleButton.addEventListener("click", function () {
  const isDark = !document.body.classList.contains("dark");
  applyTheme(isDark);
  try {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  } catch (e) {}
});

// 2. Contact form: simple validation + thank-you alert (only on contact page)
const form = document.getElementById("contact-form");

if (form) {
  const errorText = document.getElementById("form-error");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
      errorText.textContent = "Please fill in all fields.";
      return;
    }

    if (message.length < 10) {
      errorText.textContent = "Your message should be at least 10 characters.";
      return;
    }

    errorText.textContent = "";
    alert("Thank you for contacting me!");
    form.reset();
  });
}

// 3. Skills page: show the percentage next to each progress bar
document.querySelectorAll(".bar-row progress").forEach(function (bar) {
  const percent = document.createElement("span");
  percent.className = "percent";
  percent.textContent = bar.value + "%";
  bar.insertAdjacentElement("afterend", percent);
});

// 4. Projects page: click a photo to view it larger
const photos = document.querySelectorAll("figure img");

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
      caption.textContent = photo.parentElement.querySelector("figcaption").textContent;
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
