# Subhankar Bagchi - Android Engineer & Google Play Developer Portfolio

A fast, modern, and reactive developer portfolio website showcasing mobile applications published on the [Google Play Store](https://play.google.com/store/apps/developer?id=Subhankar+Bagchi) under Developer Console ID **`8916256043818582519`**.

Engineered for seamless deployment to **GitHub Pages** and **Vercel** with **Automatic Future App Detection**.

---

## 🌟 Key Features

- **Automatic Future App Detection**:
  - The site automatically scans Google Play for developer **Subhankar Bagchi** (`8916256043818582519`).
  - **Whenever you publish a new app on Google Play in the future, it is automatically discovered and added to the website** with title, icon, downloads, category, and direct Play Store link — no code changes needed!
- **Live Downloads & Rating Telemetry**:
  - Detects live installs (`10K+`, `1K+`, etc.), verified reviews, and ratings directly from Google Play.
  - Interactive **"Sync Live Stats"** button with real-time feedback.
- **Dual-Platform Architecture**:
  - **Vercel**: Edge-cached Serverless API (`/api/stats`) querying Google Play dynamically on request.
  - **GitHub Pages**: Automated daily GitHub Actions workflow (`.github/workflows/deploy.yml`) that scans Google Play, updates `data/stats.json`, and redeploys automatically.
- **Modern Android Aesthetics**:
  - Dark luxury glassmorphism theme, Android brand green (`#3DDC84`) & cyan accents.
  - Responsive fluid grid (desktop, tablet, mobile), animated metrics counters, interactive modal details, and 1-click email copy.

---

## 📱 Published Apps Showcase

1. **Musify: Music and Streaming** (`com.allinone.tunify`) - 10K+ Installs &bull; 4.5 ★ Rating
2. **Force 5G Only (4G/5G)** (`com.allinone.nronly`) - Network Radio Lock & Cellular Telemetry
3. **PDF Sign: Digital Signature** (`com.allinone.pdfsing`) - On-device Cryptographic PDF Signing
4. **Recover & Status Saver Pro** (`com.allinone.wasaver`) - Status Media & Message Recovery
5. **Books Reader Libri** (`com.allinone.books`) - Minimalist EPUB/PDF Book Reader
6. **AnyDL** (`com.allinone.alldl`) - Multi-threaded Media Accelerator
7. *+ Any new applications published in the future are detected automatically.*

---

## 📁 Repository Structure

```text
├── index.html                  # Semantic portfolio webpage
├── css/
│   └── style.css               # Design system, glassmorphism, animations & responsive layout
├── js/
│   └── main.js                 # App auto-discovery, live telemetry hydration, modal & toasts
├── api/
│   └── stats.js                # Vercel Serverless Function (live Google Play scanner)
├── scripts/
│   └── fetch-stats.js          # CLI/CI script for scraping Google Play & updating telemetry
├── data/
│   └── stats.json              # Cached telemetry dataset for GitHub Pages & static hosting
├── assets/
│   ├── avatar.jpg              # Developer profile avatar
│   ├── hero_mockup.jpg         # Hero phone mockup visual
│   └── icons/                  # High-resolution local icons
│       ├── musify.png
│       ├── wasaver.png
│       ├── force5g.png
│       ├── books.png
│       ├── anydl.png
│       └── pdfsign.png
├── vercel.json                 # Preconfigured static and API routing for Vercel
├── .nojekyll                   # Ensures GitHub Pages serves all assets correctly
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions workflow (daily auto-discovery & deployment)
└── README.md
```

---

## 🚢 Deploy to GitHub Pages

### 1. Push Code to GitHub
Run in your terminal:
```bash
git init
git add .
git commit -m "feat: initial portfolio with live google play auto-discovery"
git branch -M main
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/<YOUR_REPO_NAME>.git
git push -u origin main
```

### 2. Enable GitHub Pages
1. Go to your repository on GitHub.
2. Navigate to **Settings** &rarr; **Pages**.
3. Under **Build and deployment** &rarr; **Source**, select **GitHub Actions**.
4. The included workflow (`.github/workflows/deploy.yml`) will automatically:
   - Run daily at 06:00 UTC to detect new apps or updated download numbers.
   - Deploy your site directly to `https://<YOUR_GITHUB_USERNAME>.github.io/<YOUR_REPO_NAME>/`.

---

## ⚡ Deploy to Vercel (1-Click)

1. Log in to [vercel.com](https://vercel.com).
2. Click **"Add New Project"** &rarr; **"Import Git Repository"**.
3. Select your repository.
4. Leave all settings default (Framework: **Other**).
5. Click **Deploy**.
   - Vercel automatically activates the `/api/stats` serverless function, which checks Google Play on-demand for any new apps or installs!

---

## 🔄 How Future Apps are Detected

When you publish a new app on your Google Play Console (`8916256043818582519`):
1. **Google Play Store lists the app** under `https://play.google.com/store/apps/developer?id=Subhankar+Bagchi`.
2. **On Vercel**: The next time a visitor loads the portfolio, `/api/stats` queries the developer page, detects the new package ID, fetches its icon, title, description, and installs, and renders the new card automatically!
3. **On GitHub Pages**: The daily GitHub Action runs `node scripts/fetch-stats.js`, commits the updated `data/stats.json`, and refreshes the live site. (You can also trigger it manually at any time under the **Actions** tab on GitHub by clicking **"Run workflow"**).
4. **Locally / Manual Sync**: You can also run `node scripts/fetch-stats.js` whenever you want to refresh `data/stats.json`.

---

## 💻 Local Preview

Run the built-in local server:
```bash
node server.js
```
Open [http://localhost:4173](http://localhost:4173) in your browser.

---

## 👤 Developer Profile

- **Name**: Subhankar Bagchi
- **Play Console Developer ID**: `8916256043818582519`
- **Google Play Page**: [Subhankar Bagchi on Google Play](https://play.google.com/store/apps/developer?id=Subhankar+Bagchi)
- **Support Email**: `support@allinone.org.in`
- **Academic Email**: `sbagch12@asu.edu`
