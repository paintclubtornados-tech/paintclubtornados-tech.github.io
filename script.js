/* Konfigurasi
   downloadUrl menunjuk aset alias tanpa nomor versi pada rilis terbaru, jadi
   halaman ini tidak perlu diubah setiap kali ada versi baru.
   Selama kosong, semua tombol unduh otomatis berstatus "segera hadir".
   */
const CONFIG = {
  version: "1.0.0",
  size: "231 MB",
  downloadUrl:
    "https://github.com/paintclubtornados-tech/alice-releases/releases/latest/download/Alice-Island-Setup.exe",
};

(() => {
  const hasDownload = Boolean(CONFIG.downloadUrl);

  /* tombol unduh */
  document.querySelectorAll("[data-download]").forEach((btn) => {
    const label = btn.querySelector("[data-download-label]");
    if (hasDownload) {
      btn.setAttribute("href", CONFIG.downloadUrl);
      btn.setAttribute("rel", "noopener");
      btn.setAttribute("download", "");
      return;
    }
    btn.classList.add("is-pending");
    btn.setAttribute("aria-disabled", "true");
    if (label) {
      label.textContent = btn.classList.contains("btn--sm")
        ? "Segera"
        : "Unduh, segera hadir";
    }
    btn.addEventListener("click", (event) => event.preventDefault());
  });

  /* catatan unduhan dibiarkan apa adanya supaya tetap mengikuti bahasa aktif */

  /* screenshot asli menggantikan mockup */
  document.querySelectorAll(".shot").forEach((shot) => {
    const img = shot.querySelector(".shot__img");
    if (!img) return;

    const markMissing = () => shot.classList.add("no-shot");

    if (img.complete && img.naturalWidth === 0) {
      markMissing();
      return;
    }
    img.addEventListener("error", markMissing, { once: true });
  });

  /* rekaman layar hero: GIF tampil hanya kalau file-nya ada */
  document.querySelectorAll("[data-hero-media]").forEach((media) => {
    const img = media.querySelector(".hero-media__video");
    if (!img) return;

    const show = () => media.classList.add("has-media");
    const hide = () => media.classList.remove("has-media");

    if (img.complete && img.naturalWidth > 0) {
      show();
    }
    img.addEventListener("load", show, { once: true });
    img.addEventListener("error", hide, { once: true });
  });

  /* nav scroll state */
  const nav = document.getElementById("nav");
  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle("is-stuck", window.scrollY > 8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* reveal on scroll */
  const items = document.querySelectorAll("[data-reveal]");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-in"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    items.forEach((el) => observer.observe(el));

    // failsafe: never leave content invisible
    window.setTimeout(() => {
      items.forEach((el) => el.classList.add("is-in"));
    }, 1600);
  }

  /* tahun footer */
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();

// Language switching lives in i18n.js
