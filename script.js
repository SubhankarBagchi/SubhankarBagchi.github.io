const APPS = [
  {
    id: "com.subhankar.musify",
    name: "Musify: Music Player & Stream",
    category: "Music & Audio",
    description:
      "High-fidelity music streaming, local audio playback, custom equalizers, spatial reverb effects, and synced lyrics.",
    icon: "https://play-lh.googleusercontent.com/viLvA0b-bT-KMFiagQ3SrNxp7zypOTLyXutfHQKFReLoiBFdo70SyZo_4x8VSTEBkr3qdBYNHdR6cwDdsveyyKs=s256",
    rating: null
  },
  {
    id: "com.allinone.tunify",
    name: "Musify Offline Music Player",
    category: "Music & Audio",
    description:
      "Offline local music player supporting MP3, FLAC, WAV, and M4A audio files with folder browsing and playlists.",
    icon: "https://play-lh.googleusercontent.com/pcsb/AEecphZScdEos7PsBreyv7GIoR2PIdML3EWXvDq7DagkEhmTmgVUinrRLjeLGcMzVqBVq4lxvMGM2aDTDh7RkJgzqQ1heRIG2jU=s256",
    rating: "4.1 ★ (723)"
  },
  {
    id: "com.allinone.clarify",
    name: "Clarify: AI Photo Enhancer",
    category: "Photography",
    description:
      "Restore blurry faces, sharpen old memories, remove noise, and upscale images to crisp high resolution.",
    icon: "https://play-lh.googleusercontent.com/pcsb/AEecphY4xXCBVWhqY1zmBOttjIL8ek_KNt0qLNmMxQpKgTfU_3P4Kfd_wpOo1lgyV9xinXrcVAHeyvRxBbSyCY4jK-4oBy69ito=s256",
    rating: null
  },
  {
    id: "com.allinone.pdfsing",
    name: "PDF Sign: Digital Signature",
    category: "Productivity",
    description:
      "Sign PDF documents effortlessly, create reusable digital signatures, and validate document certificates.",
    icon: "https://play-lh.googleusercontent.com/8DF-90DwQh953GnX0corzLh9w16-bDprnUlGvUxP-iZXyyRCROqGYvAmcJnbO1ag4ibABmxd7rKxRJkdtvvE5w=s256",
    rating: null
  },
  {
    id: "com.allinone.nronly",
    name: "Force 5G Only (4G/5G)",
    category: "Tools",
    description:
      "Lock 5G/4G LTE network modes, monitor real-time cellular signal strength, and stabilize network ping.",
    icon: "https://play-lh.googleusercontent.com/PD2NUwCZjQ3dgzyU8CY44XkSUqg9vNowVnBiiW6pZ0OAXyBuQ6vlrMyM9cnHzcP0rvT84h_7EmawMO_xLYc=s256",
    rating: null
  },
  {
    id: "com.allinone.books",
    name: "Books Reader Libri",
    category: "Books",
    description:
      "Lightweight ebook and document reader with customizable reading themes, bookmarks, and library management.",
    icon: "https://play-lh.googleusercontent.com/ZeLQvPyrpTWHxXTkGe9dRWjuaBNa1_9ckpm7ipLX2icO6i3R6EQiC5ifWNXxTOr3qSp9wTXk8yY-zt4VZInBKQ=s256",
    rating: null
  }
];

const FALLBACK_ICON =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#1e293b"/><path d="M22 18l24 14-24 14V18z" fill="#6366f1"/></svg>`
  );

function renderApps(filter = "all") {
  const grid = document.getElementById("apps-grid");
  if (!grid) return;

  const visibleApps =
    filter === "all" ? APPS : APPS.filter((app) => app.category === filter);

  grid.innerHTML = visibleApps
    .map((app) => {
      const playUrl = `https://play.google.com/store/apps/details?id=${encodeURIComponent(
        app.id
      )}`;
      const ratingHtml = app.rating
        ? `<span class="app-rating">${app.rating}</span>`
        : `<span class="app-rating muted">Google Play</span>`;

      return `
        <article class="app-card">
          <div>
            <div class="app-top">
              <img
                class="app-icon"
                src="${app.icon}"
                alt="${app.name} icon"
                loading="lazy"
                onerror="this.onerror=null;this.src='${FALLBACK_ICON}'"
              />
              <div class="app-meta">
                <span class="app-category">${app.category}</span>
                <h3 class="app-title">${app.name}</h3>
                <div class="app-package">${app.id}</div>
              </div>
            </div>
            <p class="app-desc">${app.description}</p>
          </div>

          <div class="app-footer">
            ${ratingHtml}
            <a
              href="${playUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-sm btn-secondary"
            >
              Install on Play
            </a>
          </div>
        </article>
      `;
    })
    .join("");
}

function setupFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderApps(btn.dataset.filter || "all");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
  renderApps("all");
  setupFilters();
});
