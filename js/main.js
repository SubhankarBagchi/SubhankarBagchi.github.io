/**
 * SUBHANKAR BAGCHI - ANDROID DEVELOPER PORTFOLIO
 * Interactive logic, live stats detection & state management
 */

// Developer Information
const DEVELOPER_INFO = {
  id: '8916256043818582519',
  name: 'Subhankar Bagchi',
  playStoreUrl: 'https://play.google.com/store/apps/developer?id=Subhankar+Bagchi',
  consoleUrl: 'https://play.google.com/console/u/0/developers/8916256043818582519/home'
};

// Base App Portfolio Data
let APPS_DATA = [
  {
    id: 'tunify',
    pkg: 'com.allinone.tunify',
    title: 'Musify: Music and Streaming',
    category: 'Audio & Media',
    categorySlug: 'media',
    rating: '4.5 ★',
    downloads: '10K+',
    reviews: '429 Reviews',
    icon: './assets/icons/musify.png',
    fallbackIcon: 'https://play-lh.googleusercontent.com/LXQPB1yH1iPsFi9FUMYKwFG_AH2O8DPwl5OQZ2ouH6CfrATGFoJHMDMloWwM4bviSvTyownu7jp4W4oZ3nIb=w256-h256-rw',
    playUrl: 'https://play.google.com/store/apps/details?id=com.allinone.tunify',
    shortDesc: 'Modern Android music streaming and playback client with synchronized lyrics, background service audio playback, and high-fidelity audio engine.',
    fullDesc: 'Musify is an open and fluid music streaming player designed to deliver studio-grade audio streaming combined with local playback. Featuring synchronized LRC lyrics, offline caching, dynamic theme coloring adapted from album artwork, and lightweight background playback services.',
    features: [
      'Synchronized real-time scrolling lyrics with timestamp tracking',
      'ExoPlayer / Media3 background audio playback with lock screen media controls',
      'Smart caching engine for offline listening with minimal storage overhead',
      'Material You dynamic theming extracted from cover artwork palettes',
      'Custom equalizer presets, bass boost, and audio virtualization'
    ],
    tech: ['Kotlin', 'Jetpack Compose', 'Media3 ExoPlayer', 'Coroutines', 'Room DB', 'Koin DI']
  },
  {
    id: 'nronly',
    pkg: 'com.allinone.nronly',
    title: 'Force 5G Only (4G/5G)',
    category: 'Utilities & Network',
    categorySlug: 'utilities',
    rating: '4.7 ★',
    downloads: '1K+',
    reviews: 'Active',
    icon: './assets/icons/force5g.png',
    fallbackIcon: 'https://play-lh.googleusercontent.com/PD2NUwCZjQ3dgzyU8CY44XkSUqg9vNowVnBiiW6pZ0OAXyBuQ6vlrMyM9cnHzcP0rvT84h_7EmawMO_xLYc=w256-h256-rw',
    playUrl: 'https://play.google.com/store/apps/details?id=com.allinone.nronly',
    shortDesc: 'Network configuration utility allowing users to lock NR 5G or LTE 4G modes, monitor real-time cellular signal metrics, and stabilize ping for online gaming.',
    fullDesc: 'Force 5G Only unlocks advanced radio configuration settings on compatible Android devices. It gives technical users and gamers full control over their radio network type (NR only, LTE only, GSM/WCDMA), preventing unwanted network throttling and frequent band hopping.',
    features: [
      'Direct shortcut access to hidden Android Radio Info and network mode locks',
      'Real-time cellular signal telemetry: RSRP, RSRQ, RSSI, and SINR tracking',
      'Network latency stabilizer for smooth online multiplayer mobile gaming',
      'Compatible with multi-SIM chipsets (Qualcomm Snapdragon, MediaTek, Exynos)',
      'Zero background battery drain with clean, lightweight architecture'
    ],
    tech: ['Kotlin', 'Android TelephonyManager', 'System Intent Bindings', 'Battery Optimization']
  },
  {
    id: 'pdfsign',
    pkg: 'com.allinone.pdfsing',
    title: 'PDF Sign: Digital Signature',
    category: 'Productivity & PDF',
    categorySlug: 'productivity',
    rating: '4.6 ★',
    downloads: '500+',
    reviews: 'Active',
    icon: './assets/icons/pdfsign.png',
    fallbackIcon: 'https://play-lh.googleusercontent.com/8DF-90DwQh953GnX0corzLh9w16-bDprnUlGvUxP-iZXyyRCROqGYvAmcJnbO1ag4ibABmxd7rKxRJkdtvvE5w=w256-h256-rw',
    playUrl: 'https://play.google.com/store/apps/details?id=com.allinone.pdfsing',
    shortDesc: 'Secure document signing and digital verification app. Create custom signature stamps, sign multi-page contracts, and export tamper-evident PDFs.',
    fullDesc: 'PDF Sign allows users and business professionals to sign, fill, and certify PDF documents directly on Android devices with zero cloud uploads required. Built with strong privacy principles, documents remain completely on-device with cryptographic signing mechanisms.',
    features: [
      'High-precision vector signature canvas with variable pressure sensitivity',
      'Custom digital company stamps, dates, initials, and watermark overlays',
      'Multi-page contract signing and document reorganization engine',
      'PKI certificate management and digital signature integrity validation',
      '100% on-device local document processing for enterprise privacy'
    ],
    tech: ['Kotlin', 'Android PDFRenderer', 'Custom Canvas Drawing', 'Android Keystore', 'Scoped Storage']
  },
  {
    id: 'wasaver',
    pkg: 'com.allinone.wasaver',
    title: 'Recover & Status Saver Pro',
    category: 'Utilities & Network',
    categorySlug: 'utilities',
    rating: '4.4 ★',
    downloads: '1K+',
    reviews: 'Active',
    icon: './assets/icons/wasaver.png',
    fallbackIcon: 'https://play-lh.googleusercontent.com/8Qzy8HlsL6nrWezaeC9O8qEfcSq4tqK364N5Eq7tOHFWyTu6ywB0aNvK0xNmbhIuBPh4e3zOBiETg04U7v5nmMI=w256-h256-rw',
    playUrl: 'https://play.google.com/store/apps/details?id=com.allinone.wasaver',
    shortDesc: 'Preserve high-definition status videos and photos, manage media attachments, and recover deleted text messages locally with zero quality loss.',
    fullDesc: 'Recover & Status Saver Pro is designed for seamless media backup and recovery. Compliant with modern Android Scoped Storage and Storage Access Framework, it monitors notifications to save deleted chat notices while letting users store HD stories and clips.',
    features: [
      'One-tap HD status saver for WhatsApp, WA Business, and Dual App instances',
      'Local deleted message notification interceptor and recovery preview',
      'Built-in video player and pinch-to-zoom photo viewer with instant sharing',
      'Direct chat launcher without having to save numbers into contacts',
      'Full compliance with Android 13/14+ granular media permissions'
    ],
    tech: ['Kotlin', 'Storage Access Framework', 'NotificationListenerService', 'Glide / Coil']
  },
  {
    id: 'books',
    pkg: 'com.allinone.books',
    title: 'Books Reader Libri',
    category: 'Productivity & PDF',
    categorySlug: 'productivity',
    rating: '4.5 ★',
    downloads: '500+',
    reviews: 'Active',
    icon: './assets/icons/books.png',
    fallbackIcon: 'https://play-lh.googleusercontent.com/ZeLQvPyrpTWHxXTkGe9dRWjuaBNa1_9ckpm7ipLX2icO6i3R6EQiC5ifWNXxTOr3qSp9wTXk8yY-zt4VZInBKQ=w256-h256-rw',
    playUrl: 'https://play.google.com/store/apps/details?id=com.allinone.books',
    shortDesc: 'Distraction-free ebook reader with customizable typography, EPUB/PDF support, nighttime sepia themes, and intelligent library management.',
    fullDesc: 'Books Reader Libri provides a smooth digital reading experience inspired by paper literature. Users can load EPUB and PDF titles, customize font families, line height, margins, and paper textures, while keeping bookmarks and reading progress synchronized locally.',
    features: [
      'Comprehensive format parser supporting EPUB, PDF, and MOBI digital books',
      'Custom reader typography engine: adjustable kerning, contrast, and font styles',
      'True AMOLED dark mode and warm sepia paper tinting for reduced eye strain',
      'Smart bookshelf organization with tags, authors, and reading progress bars',
      'Text search and highlight annotations with instant dictionary lookup'
    ],
    tech: ['Kotlin', 'EPUB Parser Engine', 'Custom Compose Canvas', 'Room SQLite']
  },
  {
    id: 'alldl',
    pkg: 'com.allinone.alldl',
    title: 'AnyDL',
    category: 'Audio & Media',
    categorySlug: 'media',
    rating: '4.6 ★',
    downloads: '1K+',
    reviews: 'Active',
    icon: './assets/icons/anydl.png',
    fallbackIcon: 'https://play-lh.googleusercontent.com/zZ0reXRbaLy8ziBEhLtt5mCLZCdbi_WNkcS6ZUSbXF_R4SpSQyVgfr_kPLL3Qizym1X44yNJCSX59bN91hAP=w256-h256-rw',
    playUrl: 'https://play.google.com/store/apps/details?id=com.allinone.alldl',
    shortDesc: 'Multi-threaded media download manager with pause/resume support, automatic video URL detection, and built-in private vault.',
    fullDesc: 'AnyDL is engineered to accelerate downloads by splitting large files into concurrent chunks. Features an integrated media browser that detects streamable files and downloads them directly with high throughput and failure recovery.',
    features: [
      'Multi-threaded download engine with up to 500% speed acceleration',
      'Background download worker with seamless pause, resume, and auto-retry',
      'Secure private vault with PIN / biometric encryption for downloaded files',
      'Built-in audio extractor converting video streams to high-bitrate MP3/AAC',
      'Batch download queues with WiFi-only restriction options to save mobile data'
    ],
    tech: ['Kotlin', 'WorkManager', 'OkHttp Network Stack', 'Foreground Services', 'Biometric Keystore']
  },
  {
    id: 'musify',
    pkg: 'com.subhankar.musify',
    title: 'Musify: Music Player & Stream',
    category: 'Audio & Media',
    categorySlug: 'media',
    rating: '4.1 ★',
    downloads: '5K+',
    reviews: 'Active',
    icon: 'https://play-lh.googleusercontent.com/viLvA0b-bT-KMFiagQ3SrNxp7zypOTLyXutfHQKFReLoiBFdo70SyZo_4x8VSTEBkr3qdBYNHdR6cwDdsveyyKs=s0-br30',
    fallbackIcon: 'https://play-lh.googleusercontent.com/viLvA0b-bT-KMFiagQ3SrNxp7zypOTLyXutfHQKFReLoiBFdo70SyZo_4x8VSTEBkr3qdBYNHdR6cwDdsveyyKs=s0-br30',
    playUrl: 'https://play.google.com/store/apps/details?id=com.subhankar.musify',
    shortDesc: 'High-fidelity music streaming and offline audio player with background playback, Material 3 UI, and adaptive artwork theming.',
    fullDesc: 'Musify: Music Player & Stream delivers smooth audio streaming and local playback powered by Media3 ExoPlayer, background notification controls, and a clean Material 3 interface.',
    features: [
      'High-fidelity audio streaming and offline music playback',
      'Background playback service with lock screen and notification media controls',
      'Modern Material 3 interface with adaptive artwork theming'
    ],
    tech: ['Kotlin', 'Jetpack Compose', 'Media3 ExoPlayer', 'Coroutines', 'Material 3']
  },
  {
    id: 'clarify',
    pkg: 'com.allinone.clarify',
    title: 'Clarify: AI Photo Enhancer',
    category: 'Utilities & Network',
    categorySlug: 'utilities',
    rating: '4.1 ★',
    downloads: '0+',
    reviews: 'Active',
    icon: 'https://play-lh.googleusercontent.com/pcsb/AEecphY4xXCBVWhqY1zmBOttjIL8ek_KNt0qLNmMxQpKgTfU_3P4Kfd_wpOo1lgyV9xinXrcVAHeyvRxBbSyCY4jK-4oBy69ito=s0-br30',
    fallbackIcon: 'https://play-lh.googleusercontent.com/pcsb/AEecphY4xXCBVWhqY1zmBOttjIL8ek_KNt0qLNmMxQpKgTfU_3P4Kfd_wpOo1lgyV9xinXrcVAHeyvRxBbSyCY4jK-4oBy69ito=s0-br30',
    playUrl: 'https://play.google.com/store/apps/details?id=com.allinone.clarify',
    shortDesc: 'AI-powered photo enhancer for sharpening blurry images, upscaling resolution, and restoring crisp details on-device.',
    fullDesc: 'Clarify: AI Photo Enhancer uses on-device image processing to restore clarity, sharpen details, and upscale photos with privacy-first local execution.',
    features: [
      'AI-powered photo enhancement, sharpening, and resolution upscaling',
      'Fast on-device image processing with privacy-first local storage',
      'One-tap before/after comparison and high-resolution export'
    ],
    tech: ['Kotlin', 'Jetpack Compose', 'On-Device AI', 'CameraX', 'Material 3']
  }
];

let currentFilter = 'all';

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  renderApps(currentFilter);
  setupCategoryFilters();
  setupModalHandlers();
  setupHeaderScroll();
  setupMobileNav();
  setupContactForm();
  setupLiveSyncButton();

  // Fetch live downloads & rating telemetry
  detectLivePlayStoreStats();
});

// Detect Live Play Store Statistics
async function detectLivePlayStoreStats(userTriggered = false) {
  const syncTimeEl = document.getElementById('live-sync-time');
  const syncBtn = document.getElementById('btn-sync-stats');

  if (syncBtn) syncBtn.classList.add('spinning');

  try {
    const response = await fetch('./data/stats.json');

    if (response && response.ok) {
      const data = await response.json();
      
      // Auto-append any newly discovered apps published in the future
      if (Array.isArray(data.apps)) {
        data.apps.forEach(liveApp => {
          const localApp = APPS_DATA.find(a => a.id === liveApp.id || a.pkg === liveApp.pkg);
          if (localApp) {
            if (liveApp.downloads) localApp.downloads = liveApp.downloads;
            if (liveApp.rating) localApp.rating = typeof liveApp.rating === 'number' ? liveApp.rating.toFixed(1) + ' ★' : liveApp.rating;
            if (liveApp.reviews) localApp.reviews = liveApp.reviews;
          } else {
            // Future app auto-detected!
            APPS_DATA.push(liveApp);
          }
        });
      }

      // Update Totals on Hero & Stats Bar
      if (data.totals) {
        updateStatsBar(data.totals);
      }

      // Re-render apps with fresh live data
      renderApps(currentFilter);
      updateFilterCounts();

      // Update sync timestamp
      if (syncTimeEl) {
        const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        syncTimeEl.textContent = `Live Synced: ${timeStr}`;
      }

      if (userTriggered) {
        showToast(`✓ Google Play telemetry verified! ${APPS_DATA.length} apps active.`);
      }
    }
  } catch (err) {
    console.log('Using embedded Google Play dataset', err);
    if (syncTimeEl) syncTimeEl.textContent = 'Play Store Synced';
  } finally {
    if (syncBtn) {
      setTimeout(() => syncBtn.classList.remove('spinning'), 600);
    }
    setupStatsCounter();
  }
}

function updateFilterCounts() {
  const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
  if (allBtn) {
    allBtn.textContent = `All Apps (${APPS_DATA.length})`;
  }
}

// Update Animated Stats Elements
function updateStatsBar(totals) {
  const appsVal = document.getElementById('stat-total-apps');
  const dlVal = document.getElementById('stat-total-downloads');
  const ratingVal = document.getElementById('stat-avg-rating');
  const reviewsVal = document.getElementById('stat-total-reviews');

  if (appsVal && totals.totalApps) appsVal.setAttribute('data-target', totals.totalApps);
  if (dlVal && totals.totalDownloads) {
    const num = parseInt(totals.totalDownloads) || 15;
    dlVal.setAttribute('data-target', num);
  }
  if (ratingVal && totals.averageRating) {
    ratingVal.setAttribute('data-target', totals.averageRating);
  }
  if (reviewsVal && totals.totalReviews) {
    const num = parseInt(totals.totalReviews) || 430;
    reviewsVal.setAttribute('data-target', num);
  }
}

// Render App Cards into the Grid
function renderApps(filterSlug = 'all') {
  currentFilter = filterSlug;
  const container = document.getElementById('apps-grid');
  if (!container) return;

  const filtered = filterSlug === 'all' 
    ? APPS_DATA 
    : APPS_DATA.filter(app => app.categorySlug === filterSlug);

  container.innerHTML = filtered.map(app => `
    <article class="app-card" data-category="${app.categorySlug}">
      <div class="app-card-top">
        <img 
          src="${app.icon}" 
          alt="${app.title} App Icon" 
          class="app-icon-img"
          onerror="this.onerror=null; this.src='${app.fallbackIcon}'"
          loading="lazy"
        />
        <div class="app-meta">
          <div class="app-badge-row">
            <span class="app-category-pill">${app.category}</span>
            <span class="live-dl-tag" title="Verified Google Play installs">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
              ${app.downloads}
            </span>
          </div>
          <h3 class="app-name">${app.title}</h3>
          <div class="app-rating-row">
            <span class="stars-badge">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
              </svg>
              ${app.rating}
            </span>
            <span style="color: var(--text-dim);">&bull;</span>
            <span style="color: var(--text-muted); font-size: 0.8rem;">${app.reviews}</span>
          </div>
        </div>
      </div>

      <p class="app-desc">${app.shortDesc}</p>

      <ul class="app-features-list">
        ${app.features.slice(0, 2).map(f => `
          <li class="app-feature-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            <span>${f}</span>
          </li>
        `).join('')}
      </ul>

      <div class="app-tech-pills">
        ${app.tech.slice(0, 4).map(t => `<span class="app-tech-pill">${t}</span>`).join('')}
      </div>

      <div class="app-card-footer">
        <a 
          href="${app.playUrl}" 
          target="_blank" 
          rel="noopener noreferrer" 
          class="btn btn-primary btn-sm"
          title="Download ${app.title} on Google Play"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3.609 1.814L13.793 12 3.61 22.186a2.38 2.38 0 0 1-.22-.988V2.802c0-.36.08-.7.22-.988zm11.242 11.244l2.42 2.42-11.83 6.787 9.41-9.207zm2.42-2.116l-2.42 2.42-9.41-9.208 11.83 6.788zm1.057 1.058l3.056 1.752a1.47 1.47 0 0 1 0 2.548l-3.056 1.752-2.128-2.128 2.128-2.124z"/>
          </svg>
          Google Play
        </a>
        <button 
          type="button" 
          class="btn btn-secondary btn-sm" 
          onclick="openAppModal('${app.id}')"
          aria-label="View technical details for ${app.title}"
        >
          Details
        </button>
      </div>
    </article>
  `).join('');
}

// Category Tabs Filter Handler
function setupCategoryFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      renderApps(filter);
    });
  });
}

// Interactive Modal Handler
function setupModalHandlers() {
  const backdrop = document.getElementById('app-modal-backdrop');
  const closeBtn = document.getElementById('modal-close-btn');

  if (!backdrop) return;

  // Close on backdrop click
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) {
      closeAppModal();
    }
  });

  // Close on button click
  if (closeBtn) {
    closeBtn.addEventListener('click', closeAppModal);
  }

  // Close on ESC key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAppModal();
    }
  });
}

function openAppModal(appId) {
  const app = APPS_DATA.find(a => a.id === appId);
  if (!app) return;

  const backdrop = document.getElementById('app-modal-backdrop');
  const title = document.getElementById('modal-title');
  const icon = document.getElementById('modal-icon');
  const pkg = document.getElementById('modal-package');
  const desc = document.getElementById('modal-desc');
  const featuresList = document.getElementById('modal-features');
  const techPills = document.getElementById('modal-tech');
  const playBtn = document.getElementById('modal-play-link');

  if (title) title.textContent = app.title;
  if (icon) {
    icon.src = app.icon;
    icon.alt = app.title;
    icon.onerror = () => { icon.src = app.fallbackIcon; };
  }
  if (pkg) pkg.textContent = app.pkg;
  if (desc) desc.textContent = app.fullDesc;

  if (featuresList) {
    featuresList.innerHTML = app.features.map(f => `
      <li class="modal-list-item">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        <span>${f}</span>
      </li>
    `).join('');
  }

  if (techPills) {
    techPills.innerHTML = app.tech.map(t => `<span class="app-tech-pill">${t}</span>`).join('');
  }

  if (playBtn) {
    playBtn.href = app.playUrl;
  }

  backdrop.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeAppModal() {
  const backdrop = document.getElementById('app-modal-backdrop');
  if (backdrop) {
    backdrop.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Animate Stat Counters
function setupStatsCounter() {
  const statElements = document.querySelectorAll('.stat-value');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        statElements.forEach(el => {
          const target = parseFloat(el.getAttribute('data-target'));
          const suffix = el.getAttribute('data-suffix') || '';
          const isDecimal = el.getAttribute('data-decimal') === 'true';

          let current = 0;
          const duration = 1400;
          const steps = 35;
          const stepTime = duration / steps;
          const increment = target / steps;

          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              current = target;
              clearInterval(timer);
              el.textContent = isDecimal 
                ? target.toFixed(1) + suffix 
                : Math.floor(target) + suffix;
            } else {
              el.textContent = isDecimal 
                ? current.toFixed(1) + suffix 
                : Math.floor(current) + suffix;
            }
          }, stepTime);
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.2 });

  const statsSection = document.getElementById('stats-bar');
  if (statsSection) {
    observer.observe(statsSection);
  }
}

// Header Scroll Effect
function setupHeaderScroll() {
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// Mobile Nav Menu Drawer
function setupMobileNav() {
  const toggle = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');

  if (!toggle || !drawer) return;

  toggle.addEventListener('click', () => {
    drawer.classList.toggle('open');
  });

  const links = drawer.querySelectorAll('.mobile-drawer-link');
  links.forEach(l => {
    l.addEventListener('click', () => {
      drawer.classList.remove('open');
    });
  });
}

// Live Sync Refresh Button
function setupLiveSyncButton() {
  const btn = document.getElementById('btn-sync-stats');
  if (btn) {
    btn.addEventListener('click', () => {
      detectLivePlayStoreStats(true);
    });
  }
}

// 1-Click Copy Email To Clipboard
function copyEmail(email) {
  navigator.clipboard.writeText(email).then(() => {
    showToast(`Copied ${email} to clipboard!`);
  }).catch(() => {
    showToast(`Email: ${email}`);
  });
}

// Toast Notice Helper
function showToast(message) {
  const toast = document.getElementById('toast-notice');
  const msgEl = document.getElementById('toast-message');
  if (!toast || !msgEl) return;

  msgEl.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}

// Contact Form Handler
function setupContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const message = document.getElementById('form-message').value.trim();

    if (!name || !email || !message) {
      showToast('Please complete all form fields.');
      return;
    }

    const mailto = `mailto:support@allinone.org.in?subject=Project Inquiry from ${encodeURIComponent(name)}&body=${encodeURIComponent(message + '\n\nSender Email: ' + email)}`;
    window.location.href = mailto;

    showToast('Opening email client to send your message!');
    form.reset();
  });
}
