// the DOOR · small interactions on top of Bootstrap
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("mainNav");
  const menu = document.getElementById("navLinks");

  // Grey navbar after scrolling (same zinc tone as the original header strips)
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 60);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu: grey background while open, closes after a link is tapped
  menu.addEventListener("show.bs.collapse", () => nav.classList.add("menu-open"));
  menu.addEventListener("hidden.bs.collapse", () => nav.classList.remove("menu-open"));
  menu.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
    })
  );

  // "view details" on a card opens the matching slide in the carousel
  const carousel = bootstrap.Carousel.getOrCreateInstance(document.getElementById("latestCarousel"));
  document.querySelectorAll("[data-slide]").forEach((btn) =>
    btn.addEventListener("click", () => carousel.to(Number(btn.dataset.slide)))
  );

  // Gallery lightbox
  const lightbox = new bootstrap.Modal(document.getElementById("lightbox"));
  const lbImg = document.getElementById("lightboxImg");
  const lbCaption = document.getElementById("lightboxCaption");
  document.querySelectorAll(".gallery-item").forEach((item) =>
    item.addEventListener("click", () => {
      lbImg.src = item.dataset.full;
      lbImg.alt = item.querySelector("img").alt;
      lbCaption.textContent = item.dataset.caption;
      lightbox.show();
    })
  );

  // Contact form: same checks as the original React form, then sent through formsubmit.co
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  const show = (type, text) => {
    status.className = "form-status " + type;
    status.textContent = text;
    setTimeout(() => { status.textContent = ""; }, 3000);
  };
  form.addEventListener("submit", (e) => {
    const f = Object.fromEntries(new FormData(form));
    if (!f.firstName.trim() || !f.lastName.trim() || !f.email.trim() || !f.message.trim()) {
      e.preventDefault();
      return show("error", "Please fill in all the fields.");
    }
    if (!/\S+@\S+\.\S+/.test(f.email)) {
      e.preventDefault();
      return show("error", "That email address doesn't look right.");
    }
  });
});
