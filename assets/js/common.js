/* ==========================================================================
   Dr. Panagiotis Kourtesis — Shared Architecture, Visible Light/Dark Switcher,
   EN/ΕΛ/FR Multilingual Shell, Ctrl+K Search, Certificates Gallery & Charts
   ========================================================================== */
(function () {
  const savedTheme = localStorage.getItem('pk_sig_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
})();

const NAV_ITEMS = [
  { id: 'home', key: 'nav.home', descKey: 'nav.desc.home', href: 'index.html' },
  { id: 'vr', key: 'nav.vr', descKey: 'nav.desc.vr', href: 'vr-assessments.html' },
  { id: 'questionnaires', key: 'nav.questionnaires', descKey: 'nav.desc.questionnaires', href: 'questionnaires.html' },
  { id: 'publications', key: 'nav.publications', descKey: 'nav.desc.publications', href: 'publications.html' },
  { id: 'projects', key: 'nav.projects', descKey: 'nav.desc.projects', href: 'projects.html' },
  { id: 'timeline', key: 'nav.timeline', descKey: 'nav.desc.timeline', href: 'timeline.html' },
  { id: 'research', key: 'nav.research', descKey: 'nav.desc.research', href: 'research.html' },
  { id: 'cv', key: 'nav.cv', descKey: 'nav.desc.cv', href: 'cv.html' }
];

const NEXT_STEPS_MAP = {
  home: ['vr', 'publications', 'cv'],
  vr: ['questionnaires', 'publications', 'projects'],
  questionnaires: ['vr', 'publications', 'research'],
  publications: ['vr', 'questionnaires', 'cv'],
  projects: ['vr', 'timeline', 'publications'],
  timeline: ['cv', 'projects', 'publications'],
  research: ['publications', 'vr', 'projects'],
  cv: ['publications', 'timeline', 'vr']
};

const PROFILE_LOGO_BUTTONS = [
  {
    id: 'scholar',
    label: 'Google Scholar',
    sub: {
      en: '2,784 Cites · h-index 25',
      el: '2.784 Αναφορές · h-index 25',
      fr: '2 784 Citations · h-index 25'
    },
    url: 'https://scholar.google.com/citations?hl=en&user=at-VlXQAAAAJ',
    accent: '#4285F4',
    img: 'assets/images/logo-scholar.png'
  },
  {
    id: 'orcid',
    label: 'ORCID',
    sub: {
      en: '115 Works · 201 Reviews',
      el: '115 Έργα · 201 Κρίσεις',
      fr: '115 Travaux · 201 Évaluations'
    },
    url: 'https://orcid.org/0000-0002-2914-1064',
    accent: '#769918',
    svg: `<span class="logo-svg-wrap"><svg width="32" height="32" viewBox="0 0 256 256" aria-hidden="true"><circle cx="128" cy="128" r="128" fill="#A6CE39"/><path fill="#FFF" d="M86.3 186.2H70.9V79.1h15.4v107.1zM78.6 47.2c5.7 0 10.3 4.6 10.3 10.3S84.3 67.8 78.6 67.8s-10.3-4.6-10.3-10.3 4.6-10.3 10.3-10.3zm30.3 31.9h41.6c39.6 0 57 28.3 57 53.6 0 27.5-21.5 53.6-56.8 53.6h-41.8V79.1zm15.4 93.3h24.5c34.9 0 42.9-26.5 42.9-39.7C191.7 111.2 178 93 148 93h-23.7v79.4z"/></svg><span style="color:#263238;letter-spacing:0.02em;">ORCID</span></span>`
  },
  {
    id: 'scopus',
    label: 'Elsevier Scopus',
    sub: {
      en: '1,609 Cites · 41 Docs · h-index 21',
      el: '1.609 Αναφορές · 41 Άρθρα · h 21',
      fr: '1 609 Citations · 41 Docs · h 21'
    },
    url: 'https://www.scopus.com/authid/detail.uri?authorId=57210959726',
    accent: '#E9711C',
    img: 'assets/images/logo-scopus.png'
  },
  {
    id: 'wos',
    label: 'Web of Science',
    sub: {
      en: '1,331 Cites · h 19 · 140 Reviews',
      el: '1.331 Αναφορές · h 19 · 140 Κρίσεις',
      fr: '1 331 Citations · h 19 · 140 Avis'
    },
    url: 'https://www.webofscience.com/wos/author/record/ABA-9356-2020',
    accent: '#5E33BF',
    img: 'assets/images/logo-wos.png'
  },
  {
    id: 'scholarlyindex',
    label: 'ScholarlyIndex',
    sub: {
      en: 'Top 1000 · #38 VR · #136 HCI',
      el: 'Top 1000 · #38 VR (#1 ΕΛ) · #136 HCI',
      fr: 'Top 1000 · #38 VR · #136 IHM'
    },
    url: 'https://scholarlyindex.com/scholar/SI-5ef8ffa30e594e6f',
    accent: '#2563EB',
    svg: `<span class="logo-svg-wrap"><img src="assets/images/logo-scholarlyindex.svg" alt="" style="width:32px;height:32px;"><span style="color:#0F172A;font-weight:800;letter-spacing:-0.02em;">Scholarly<span style="color:#2563EB;font-weight:700;margin-left:2px;">Index</span></span></span>`
  },
  {
    id: 'researchgate',
    label: 'ResearchGate',
    sub: {
      en: 'Full Texts & Open Scales',
      el: 'Πλήρη Κείμενα & Κλίμακες',
      fr: 'Textes Intégraux & Échelles'
    },
    url: 'https://www.researchgate.net/profile/Panagiotis-Kourtesis',
    accent: '#00AA9E',
    img: 'assets/images/logo-researchgate.png'
  },
  {
    id: 'semanticscholar',
    label: 'Semantic Scholar',
    sub: {
      en: '2,379 Cites · h-index 23',
      el: '2.379 Αναφορές · h-index 23',
      fr: '2 379 Citations · h-index 23'
    },
    url: 'https://www.semanticscholar.org/author/Panagiotis-Kourtesis/1395799764',
    accent: '#1857B6',
    svg: `<span class="logo-svg-wrap"><svg width="30" height="30" viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="8" fill="#1857B6"/><path d="M9 24c4-7 10-12 18-14-3 5-7 10-13 13l5 3c-4 1-7 0-10-2z" fill="#F5C242"/></svg><span style="color:#1857B6;font-size:0.92rem;">Semantic Scholar</span></span>`
  },
  {
    id: 'loop',
    label: 'Frontiers Loop',
    sub: {
      en: 'Associate & Guest Editor',
      el: 'Associate & Guest Editor',
      fr: 'Rédacteur Associé & Invité'
    },
    url: 'https://loop.frontiersin.org/people/670384/overview',
    accent: '#DC2626',
    svg: `<span class="logo-svg-wrap"><svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="none" stroke="#DC2626" stroke-width="4"/><circle cx="16" cy="16" r="5" fill="#0F172A"/></svg><span style="color:#0F172A;">Frontiers <span style="color:#DC2626;">Loop</span></span></span>`
  },
  {
    id: 'sciprofiles',
    label: 'MDPI SciProfiles',
    sub: {
      en: "Topic Advisor · Editor's Choice",
      el: "Topic Advisor · Editor's Choice",
      fr: "Conseiller · Editor's Choice"
    },
    url: 'https://sciprofiles.com/profile/1317146',
    accent: '#0F766E',
    svg: `<span class="logo-svg-wrap"><span style="background:#0F766E;color:#fff;padding:3px 8px;border-radius:6px;font-weight:800;font-size:0.86rem;">Sci</span><span style="color:#0F172A;">Profiles</span></span>`
  },
  {
    id: 'github',
    label: 'GitHub',
    sub: {
      en: '@PanosCortese (OpenXR)',
      el: '@PanosCortese (OpenXR)',
      fr: '@PanosCortese (OpenXR)'
    },
    url: 'https://github.com/PanosCortese',
    accent: '#1F2328',
    svg: `<span class="logo-svg-wrap"><svg width="30" height="30" viewBox="0 0 24 24" fill="#1F2328" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 007.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.38-3.87-1.38-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 015.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0023.5 12C23.5 5.65 18.35.5 12 .5z"/></svg><span>GitHub</span></span>`
  },
  {
    id: 'zenodo',
    label: 'Zenodo Archive',
    sub: {
      en: 'Software & Datasets DOIs',
      el: 'Λογισμικό & Ανοικτά Δεδομένα',
      fr: 'Logiciels & Données Ouvertes'
    },
    url: 'https://doi.org/10.5281/zenodo.23751063',
    accent: '#0284C7',
    svg: `<span class="logo-svg-wrap"><span style="background:#0284C7;color:#fff;padding:4px 11px;border-radius:6px;font-weight:800;letter-spacing:0.04em;font-size:0.92rem;">ZENODO</span></span>`
  },
  {
    id: 'osf',
    label: 'Open Science Framework',
    sub: {
      en: 'GERIATRIC Open Data & Code',
      el: 'Ανοικτά Δεδομένα GERIATRIC',
      fr: 'Données & Code GERIATRIC'
    },
    url: 'https://doi.org/10.17605/OSF.IO/QB4KW',
    accent: '#2185D0',
    svg: `<span class="logo-svg-wrap"><svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="8" r="4" fill="#2185D0"/><circle cx="9" cy="21" r="4" fill="#38BDF8"/><circle cx="23" cy="21" r="4" fill="#063970"/><circle cx="16" cy="16" r="3" fill="#2185D0"/></svg><span style="color:#063970;font-weight:800;">OSF.io</span></span>`
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    sub: {
      en: 'Professional Network',
      el: 'Επαγγελματικό Δίκτυο',
      fr: 'Réseau Professionnel'
    },
    url: 'https://www.linkedin.com/in/panagiotiskourtesis/',
    accent: '#0A66C2',
    img: 'assets/images/logo-linkedin.png'
  },
  {
    id: 'youtube',
    label: 'YouTube Channel',
    sub: {
      en: 'Neuropsychology & VR',
      el: 'Κανάλι Neuropsychology & VR',
      fr: 'Chaîne Neuropsychology & VR'
    },
    url: 'https://www.youtube.com/watch?v=JqzcFbClr7Q',
    accent: '#DC2626',
    svg: `<span class="logo-svg-wrap"><svg width="32" height="23" viewBox="0 0 32 23" aria-hidden="true"><rect width="32" height="23" rx="6" fill="#FF0000"/><polygon points="13,6.5 13,16.5 21.5,11.5" fill="#FFF"/></svg><span>YouTube</span></span>`
  },
  {
    id: 'spotify',
    label: 'Spotify Podcast',
    sub: {
      en: 'Techno-Cognition Podcast',
      el: 'Podcast Techno-Cognition',
      fr: 'Podcast Techno-Cognition'
    },
    url: 'https://open.spotify.com/episode/3GKZ7aD9rbMk7hZXBE7OkJ',
    accent: '#15803D',
    svg: `<span class="logo-svg-wrap"><svg width="28" height="28" viewBox="0 0 24 24" fill="#1DB954" aria-hidden="true"><circle cx="12" cy="12" r="12"/><path fill="#FFF" d="M17.4 16.6a.75.75 0 01-1.03.25c-2.82-1.72-6.37-2.11-10.55-1.16a.75.75 0 11-.33-1.46c4.57-1.04 8.5-.59 11.66 1.34.36.22.47.68.25 1.03zm1.47-3.26a.94.94 0 01-1.29.31c-3.23-1.98-8.15-2.56-11.97-1.4a.94.94 0 11-.55-1.8c4.37-1.32 9.8-.68 13.5 1.6.44.27.58.85.31 1.29zm.13-3.4C15.13 7.64 8.75 7.43 5.06 8.55a1.12 1.12 0 11-.65-2.15c4.24-1.29 11.29-1.04 15.74 1.6a1.12 1.12 0 01-1.15 1.94z"/></svg><span>Spotify</span></span>`
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    sub: {
      en: '@PanosKourtesis · @NeuropsyVR',
      el: '@PanosKourtesis · @NeuropsyVR',
      fr: '@PanosKourtesis · @NeuropsyVR'
    },
    url: 'https://x.com/PanosKourtesis',
    accent: '#0F172A',
    svg: `<span class="logo-svg-wrap"><svg width="24" height="24" viewBox="0 0 24 24" fill="#0F172A" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg><span style="font-size:0.9rem;">@PanosKourtesis</span></span>`
  }
];

function _t(key, fallback) {
  return window.PK_I18N ? window.PK_I18N.t(key, fallback) : (fallback !== undefined ? fallback : key);
}

function _tr(obj) {
  if (typeof obj === 'string') return obj;
  return window.PK_I18N ? window.PK_I18N.tr(obj) : (obj?.en || '');
}

function _lang() {
  return window.PK_I18N ? window.PK_I18N.getLang() : 'en';
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const __registeredLogoGrids = [];

function renderProfileLogoGrid(containerEl, filterIds, skipRegister) {
  if (!containerEl) return;
  if (!skipRegister && !__registeredLogoGrids.some((g) => g.el === containerEl)) {
    __registeredLogoGrids.push({ el: containerEl, filterIds });
  }
  const list = Array.isArray(filterIds)
    ? filterIds.map((id) => PROFILE_LOGO_BUTTONS.find((b) => b.id === id)).filter(Boolean)
    : PROFILE_LOGO_BUTTONS;

  containerEl.innerHTML = list.map((b) => {
    const subText = _tr(b.sub);
    return `
      <a class="logo-tile" href="${escapeHtml(b.url)}" target="_blank" rel="noopener noreferrer"
         style="--tile-accent:${b.accent};" title="${escapeHtml(b.label)} (${escapeHtml(subText)})">
        ${b.img ? `<img src="${escapeHtml(b.img)}" alt="${escapeHtml(b.label)} logo" loading="lazy">` : b.svg}
        <span class="logo-tile-caption">${escapeHtml(subText)}</span>
      </a>
    `;
  }).join('');
}

function buildScholarlyIndexBadgeHtml(compact) {
  const subLabel = _lang() === 'el'
    ? 'ScholarlyIndex 2026 · #38 VR (#1 ΕΛ) · #136 HCI'
    : _lang() === 'fr'
      ? 'ScholarlyIndex 2026 · #38 VR · #136 IHM'
      : 'ScholarlyIndex 2026 · #38 VR · #136 HCI';
  return `
    <a class="si-top1000-badge" href="https://scholarlyindex.com/scholar/SI-5ef8ffa30e594e6f" target="_blank" rel="noopener noreferrer"
       style="${compact ? 'height:46px;padding:4px 14px 4px 6px;' : ''}"
       title="ScholarlyIndex 2026 Official Edition — Top 1000 Scholar &amp; World Top 1% (#38 Worldwide &amp; #1 in Greece in VR Applications &amp; Impacts; #136 Worldwide in HCI, Top 0.26%)">
      <img src="assets/images/top1000-seal-2026.svg" alt="Top 1000 Scholar 2026 emblem" style="${compact ? 'width:32px;height:32px;' : ''}">
      <span class="si-badge-text">
        <span class="si-badge-top">TOP <span class="si-gold">1000</span> SCHOLAR · <span class="si-gold">Top 1%</span></span>
        <span class="si-badge-sub">${escapeHtml(subLabel)}</span>
      </span>
    </a>
  `;
}

function openCertModal(initialKey) {
  const modal = document.getElementById('pk-video-modal');
  const body = document.getElementById('pk-modal-body');
  const heading = document.getElementById('pk-modal-title');
  if (!modal || !body) return;

  const certs = {
    top2: {
      tabLabel: _tr({
        en: '1. Stanford / Elsevier Top 2% (2026)',
        el: '1. Stanford / Elsevier Top 2% (2026)',
        fr: '1. Stanford / Elsevier Top 2 % (2026)'
      }),
      title: _tr({
        en: "Stanford University & Elsevier — World's Top 2% Scientists Certificate (2026 Single-Year Data)",
        el: 'Πιστοποιητικό Stanford University & Elsevier — Κορυφαίο 2% Επιστημόνων Παγκοσμίως (2026)',
        fr: 'Certificat Stanford University & Elsevier — Top 2 % Mondial des Chercheurs (2026)'
      }),
      img: 'assets/images/top2-certificate-2026.jpg',
      verifyLabel: _tr({ en: 'Verify on TopSciNet ↗', el: 'Επαλήθευση στο TopSciNet ↗', fr: 'Vérifier sur TopSciNet ↗' }),
      verifyUrl: 'https://topscinet.com/scientist_profile/Kourtesis,%20Panagiotis/2019/?stype=single_year',
      caption: _tr({
        en: 'Global Rank #46,720 across all fields (self-citations excluded) · Subfield Rank #2,201 / 517,648 (Top 0.43%) in AI & Image Processing · Dataset DOI: 10.17632/btchxktzyw.9',
        el: 'Παγκόσμια Κατάταξη #46.720 σε όλα τα πεδία (χωρίς αυτοαναφορές) · Κατάταξη #2.201 / 517.648 (Top 0.43%) στην Τεχνητή Νοημοσύνη & Επεξεργασία Εικόνας · DOI: 10.17632/btchxktzyw.9',
        fr: 'Rang mondial #46 720 toutes disciplines confondues (hors autocitations) · Rang #2 201 / 517 648 (Top 0,43 %) en IA & Traitement d’Image · DOI : 10.17632/btchxktzyw.9'
      })
    },
    si1000: {
      tabLabel: _tr({
        en: '2. ScholarlyIndex Top 1000 / Top 1% (2026)',
        el: '2. ScholarlyIndex Top 1000 / Top 1% (2026)',
        fr: '2. ScholarlyIndex Top 1000 / Top 1 % (2026)'
      }),
      title: _tr({
        en: 'ScholarlyIndex 2026 Official Edition — Verified World Top 1000 / Top 1% Scholar Certificate',
        el: 'ScholarlyIndex 2026 — Επίσημο Πιστοποιητικό Top 1000 / Κορυφαίου 1% Ερευνητών Παγκοσμίως',
        fr: 'ScholarlyIndex 2026 — Certificat Officiel Top 1000 / Top 1 % Mondial'
      }),
      img: 'assets/images/scholarlyindex-certificate-2026.jpg?v=acg2027',
      verifyLabel: _tr({
        en: 'Verify on ScholarlyIndex (SI-5ef8ffa30e594e6f) ↗',
        el: 'Επαλήθευση στο ScholarlyIndex ↗',
        fr: 'Vérifier sur ScholarlyIndex ↗'
      }),
      verifyUrl: 'https://scholarlyindex.com/scholar/SI-5ef8ffa30e594e6f',
      caption: _tr({
        en: '#38 Worldwide (#1 in Greece, Top 0.26%) in Virtual Reality Applications & Impacts (2021–2025) · #136 Worldwide (#3 in Greece, Top 0.26%) in Human–Computer Interaction · Certificate ID: SI2026-R-5EF8FFA3-D9885A6C',
        el: '#38 Παγκοσμίως (#1 στην Ελλάδα, Top 0.26%) στις Εφαρμογές Εικονικής Πραγματικότητας (2021–2025) · #136 Παγκοσμίως (#3 στην Ελλάδα, Top 0.26%) στην Αλληλεπίδραση Ανθρώπου–Υπολογιστή · ID: SI2026-R-5EF8FFA3-D9885A6C',
        fr: '#38 Mondial (#1 en Grèce, Top 0,26 %) en Applications de la Réalité Virtuelle (2021–2025) · #136 Mondial (#3 en Grèce, Top 0,26 %) en Interaction Homme–Machine · ID : SI2026-R-5EF8FFA3-D9885A6C'
      })
    }
  };

  Object.values(certs).forEach((item) => { const pre = new Image(); pre.src = item.img; });

  function renderCertTab(key) {
    const c = certs[key] || certs.top2;
    heading.textContent = c.title;
    body.innerHTML = `
      <div class="cert-tab-bar">
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          <button type="button" class="cert-tab-btn ${key === 'top2' ? 'active' : ''}" data-cert="top2">${escapeHtml(certs.top2.tabLabel)}</button>
          <button type="button" class="cert-tab-btn ${key === 'si1000' ? 'active' : ''}" data-cert="si1000">${escapeHtml(certs.si1000.tabLabel)}</button>
        </div>
        <a class="btn btn-sm btn-primary" href="${escapeHtml(c.verifyUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.verifyLabel)}</a>
      </div>
      <div style="padding:14px 18px; background:#ffffff; text-align:center;">
        <img src="${escapeHtml(c.img)}" alt="${escapeHtml(c.title)}" style="display:block; margin:0 auto; max-width:100%; max-height:66vh; width:auto; height:auto; border-radius:8px; border:1px solid #dbe4f0;">
        <div style="font-size:0.8rem; color:#334155; font-weight:600; margin-top:10px; max-width:780px; margin-left:auto; margin-right:auto;">
          ${escapeHtml(c.caption)}
        </div>
      </div>
    `;
    body.querySelectorAll('.cert-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => renderCertTab(btn.dataset.cert));
    });
  }

  renderCertTab(initialKey === 'si1000' ? 'si1000' : 'top2');
  document.body.classList.add('modal-open');
  modal.classList.add('open');
}

/* Site-Wide Instant Command Search & Quick-Jump Palette (Ctrl+K / /) */
let __searchDataCache = null;

async function getSearchItems() {
  const items = [];
  const grpPages = _tr({ en: 'Pages & Quick Navigation', el: 'Σελίδες & Γρήγορη Πλοήγηση', fr: 'Pages & Navigation Rapide' });

  NAV_ITEMS.forEach((n) => {
    const lbl = _t(n.key, n.id);
    const dsc = _t(n.descKey, '');
    items.push({
      group: grpPages,
      badge: _tr({ en: 'Page', el: 'Σελίδα', fr: 'Page' }),
      title: lbl,
      sub: dsc,
      href: n.href,
      keywords: `${lbl} ${dsc} ${n.id}`
    });
  });

  items.push(
    {
      group: grpPages,
      badge: _tr({ en: 'Certificate', el: 'Πιστοποιητικό', fr: 'Certificat' }),
      title: "Stanford / Elsevier World's Top 2% Scientist Certificate (2026)",
      sub: 'Global Rank #46,720 · AI & Image Processing Rank #2,201 (Top 0.43%)',
      action: () => openCertModal('top2'),
      keywords: 'top 2% stanford elsevier topscinet certificate rank 46720 πιστοποιητικό certificat'
    },
    {
      group: grpPages,
      badge: _tr({ en: 'Certificate', el: 'Πιστοποιητικό', fr: 'Certificat' }),
      title: 'ScholarlyIndex Top 1000 / World Top 1% Scholar Certificate (2026)',
      sub: '#38 World (#1 Greece) in VR · #136 World (#3 Greece) in HCI (Top 0.26%)',
      action: () => openCertModal('si1000'),
      keywords: 'scholarlyindex scholarly index top 1000 top 1% certificate rank 38 136 greece SI-5ef8ffa30e594e6f πιστοποιητικό certificat'
    }
  );

  if (!__searchDataCache) {
    try {
      const [pubs, sw, projs, tl] = await Promise.all([
        fetchJson('data/publications.json'),
        fetchJson('data/software.json'),
        fetchJson('data/projects.json'),
        fetchJson('data/timeline.json')
      ]);
      __searchDataCache = { pubs, sw, projs, tl };
    } catch (_) {
      __searchDataCache = null;
    }
  }

  if (__searchDataCache) {
    const { pubs, sw, projs, tl } = __searchDataCache;
    const grpVr = _tr({ en: 'Open-Source VR Assessments', el: 'Ανοικτές Αξιολογήσεις VR', fr: 'Évaluations VR Open-Source' });
    const grpQ = _tr({ en: 'Validated Questionnaires', el: 'Σταθμισμένα Ερωτηματολόγια', fr: 'Questionnaires Validés' });
    const grpG = _tr({ en: 'Funded Research Grants', el: 'Χρηματοδοτούμενα Έργα', fr: 'Projets de Recherche Financés' });
    const grpD = _tr({ en: 'XR Prototypes & Video Demos', el: 'Πρωτότυπα & Βίντεο XR', fr: 'Prototypes & Démos Vidéo XR' });
    const grpP = _tr({ en: 'Scientific Publications', el: 'Επιστημονικές Δημοσιεύσεις', fr: 'Publications Scientifiques' });
    const grpT = _tr({ en: 'Career Timeline Milestones', el: 'Σταθμοί Σταδιοδρομίας', fr: 'Jalons de Carrière' });

    (sw.vr_assessments || []).forEach((s) => {
      items.push({
        group: grpVr,
        badge: s.code,
        title: s.title,
        sub: `${s.builds.length} PC VR & Standalone Android builds · ${s.release}`,
        href: `vr-assessments.html#${s.id}`,
        isQuick: true,
        keywords: `${s.code} ${s.title} ${s.builds.map((b) => b.name + ' ' + b.headsets + ' ' + b.capabilities).join(' ')}`
      });
    });

    Object.entries(sw.questionnaires || {}).forEach(([key, q]) => {
      const langs = (q.availableLanguages || []).map((l) => l.name).join(', ');
      items.push({
        group: grpQ,
        badge: q.code,
        title: `${q.title} (${q.year})`,
        sub: `Languages: ${langs}`,
        href: `questionnaires.html#${key}`,
        isQuick: true,
        keywords: `${q.code} ${q.title} ${q.subtitle} ${langs} ελληνικά γαλλικά αγγλικά`
      });
    });

    (projs.funded_projects || []).forEach((p) => {
      items.push({
        group: grpG,
        badge: p.acronym,
        title: `${p.acronym} — ${p.programme} (${p.amount})`,
        sub: `${p.role} · ${p.dates}`,
        href: `projects.html#${p.id}`,
        keywords: `${p.acronym} ${p.title} ${p.programme} ${p.grant_id} ${p.summary}`
      });
    });

    (projs.xr_demos || []).forEach((d) => {
      items.push({
        group: grpD,
        badge: 'XR Demo',
        title: d.title,
        sub: `${d.category} · ${d.desc.slice(0, 95)}...`,
        href: 'projects.html#demos-section',
        keywords: `${d.title} ${d.category} ${d.desc}`
      });
    });

    (pubs.publications || []).forEach((p) => {
      items.push({
        group: grpP,
        badge: String(p.year),
        title: p.title,
        sub: `${p.authors} · ${p.venue}${p.citations ? ' · ' + p.citations + ' cites' : ''}`,
        href: `publications.html?q=${encodeURIComponent(p.doi || p.title.slice(0, 42))}`,
        keywords: `${p.title} ${p.authors} ${p.venue} ${p.year} ${p.doi || ''} ${(p.keywords || []).join(' ')} ${(p.topics || []).join(' ')} ${p.editors_choice ? 'editors choice' : ''}`
      });
    });

    (tl.events || []).forEach((ev) => {
      items.push({
        group: grpT,
        badge: String(ev.year),
        title: ev.title,
        sub: `${ev.date_label} · ${ev.org}`,
        href: 'timeline.html',
        keywords: `${ev.title} ${ev.org} ${ev.summary} ${(ev.tags || []).join(' ')}`
      });
    });
  }

  return items;
}

function openSearchModal(prefill) {
  const modal = document.getElementById('pk-cmd-modal');
  const input = document.getElementById('pk-cmd-input');
  if (!modal || !input) return;
  input.placeholder = _t('search.placeholder');
  document.body.classList.add('modal-open');
  modal.classList.add('open');
  input.value = prefill || '';
  renderCommandResults(input.value);
  setTimeout(() => input.focus(), 20);
}

function closeSearchModal() {
  const modal = document.getElementById('pk-cmd-modal');
  if (!modal) return;
  modal.classList.remove('open');
  const vidModal = document.getElementById('pk-video-modal');
  if (!vidModal || !vidModal.classList.contains('open')) {
    document.body.classList.remove('modal-open');
  }
}

let __cmdActiveList = [];
let __cmdSelectedIdx = 0;

async function renderCommandResults(rawQuery) {
  const resultsEl = document.getElementById('pk-cmd-results');
  if (!resultsEl) return;
  const all = await getSearchItems();
  const q = (rawQuery || '').trim().toLowerCase();
  const tokens = q ? q.split(/\s+/).filter(Boolean) : [];

  let matches;
  if (!tokens.length) {
    matches = all.filter((it) => it.isQuick || !it.href || NAV_ITEMS.some((n) => n.href === it.href)).slice(0, 14);
  } else {
    matches = all.filter((it) => {
      const hay = `${it.title} ${it.sub} ${it.keywords}`.toLowerCase();
      return tokens.every((tk) => hay.includes(tk));
    }).slice(0, 24);
  }

  __cmdActiveList = matches;
  __cmdSelectedIdx = 0;

  if (!matches.length) {
    resultsEl.innerHTML = `<div style="padding:22px; text-align:center; color:var(--text-muted); font-size:0.9rem;">No results found for "<strong>${escapeHtml(rawQuery)}</strong>".</div>`;
    return;
  }

  let html = '';
  let lastGroup = '';
  matches.forEach((it, idx) => {
    if (it.group !== lastGroup) {
      lastGroup = it.group;
      html += `<div class="cmd-group-title">${escapeHtml(it.group)}</div>`;
    }
    html += `
      <a class="cmd-item ${idx === 0 ? 'selected' : ''}" href="${escapeHtml(it.href || '#')}" data-cmd-idx="${idx}">
        <div style="min-width:0; flex:1;">
          <div class="cmd-item-title">${escapeHtml(it.title)}</div>
          <div class="cmd-item-sub">${escapeHtml(it.sub)}</div>
        </div>
        <span class="pill pill-blue" style="flex-shrink:0;">${escapeHtml(it.badge)}</span>
      </a>
    `;
  });
  resultsEl.innerHTML = html;

  resultsEl.querySelectorAll('.cmd-item').forEach((el) => {
    el.addEventListener('click', (e) => {
      const item = __cmdActiveList[Number(el.dataset.cmdIdx)];
      if (!item) return;
      if (item.action) {
        e.preventDefault();
        closeSearchModal();
        item.action();
      } else {
        closeSearchModal();
      }
    });
  });
}

/* Sticky In-Page Sub-Navigation with Live Scroll-Spy & Multilingual Support */
let __subnavConfig = null;
let __subnavObserver = null;

function initSubnav(sections, labelKeyOrText) {
  if (!Array.isArray(sections) || !sections.length) return;
  __subnavConfig = { sections, labelKeyOrText };
  renderSubnavDom();
}

function renderSubnavDom() {
  if (!__subnavConfig) return;
  const { sections, labelKeyOrText } = __subnavConfig;
  const header = document.getElementById('site-header');
  if (!header) return;

  let bar = document.getElementById('page-subnav');
  if (!bar) {
    bar = document.createElement('nav');
    bar.id = 'page-subnav';
    bar.className = 'page-subnav no-print';
    bar.setAttribute('aria-label', 'On this page');
    header.insertAdjacentElement('afterend', bar);
  }

  const lbl = labelKeyOrText && window.PK_I18N && window.PK_I18N.DICT[labelKeyOrText]
    ? _t(labelKeyOrText)
    : _t('subnav.jump');

  bar.innerHTML = `
    <div class="subnav-inner">
      <span class="subnav-label">${escapeHtml(lbl)}</span>
      ${sections.map((s, i) => {
        const text = s.key ? _t(s.key, s.label) : _tr(s.label);
        return `
          <a class="subnav-pill ${i === 0 ? 'active' : ''}" href="#${escapeHtml(s.id)}" data-target="${escapeHtml(s.id)}">
            ${escapeHtml(text)}
          </a>
        `;
      }).join('')}
    </div>
  `;

  if (__subnavObserver) __subnavObserver.disconnect();
  const pills = Array.from(bar.querySelectorAll('.subnav-pill'));
  const targets = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
  if (!targets.length || !('IntersectionObserver' in window)) return;

  const setActive = (id) => {
    pills.forEach((p) => p.classList.toggle('active', p.dataset.target === id));
  };
  pills.forEach((p) => p.addEventListener('click', () => setActive(p.dataset.target)));

  __subnavObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length) setActive(visible[0].target.id);
    },
    { rootMargin: '-140px 0px -60% 0px', threshold: [0, 0.15] }
  );
  targets.forEach((t) => __subnavObserver.observe(t));
}

let __activePageId = 'home';

function setTheme(nextTheme) {
  const clean = nextTheme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', clean);
  localStorage.setItem('pk_sig_theme', clean);
  document.querySelectorAll('[data-set-theme]').forEach((btn) => {
    const active = btn.getAttribute('data-set-theme') === clean;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  window.dispatchEvent(new CustomEvent('pk:themechange', { detail: { theme: clean } }));
}

function renderShellChrome() {
  const headerMount = document.getElementById('site-header');
  const footerMount = document.getElementById('site-footer');
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
  const currentLang = _lang();

  if (headerMount) {
    headerMount.className = 'site-header';
    headerMount.innerHTML = `
      <div class="header-top-bar">
        <a class="brand" href="index.html">
          <img class="brand-mark" src="assets/images/vitruvian-vr.png" alt="Dr Panagiotis Kourtesis — Vitruvian VR" width="42" height="42">
          <span class="brand-name">${escapeHtml(_t('brand.name', 'Dr Panagiotis Kourtesis'))}</span>
        </a>

        <div class="nav-actions" style="flex-wrap:wrap; justify-content:flex-end;">
          <!-- Multilingual Switcher: EN | ΕΛ | FR -->
          <div class="seg-control" role="group" aria-label="Language Switcher">
            <button type="button" class="seg-btn ${currentLang === 'en' ? 'active' : ''}" data-set-lang="en" title="English">EN</button>
            <button type="button" class="seg-btn ${currentLang === 'el' ? 'active' : ''}" data-set-lang="el" title="Ελληνικά (Greek)">ΕΛ</button>
            <button type="button" class="seg-btn ${currentLang === 'fr' ? 'active' : ''}" data-set-lang="fr" title="Français (French)">FR</button>
          </div>

          <!-- Always-Visible Light / Dark Segmented Theme Toggle -->
          <div class="seg-control" role="group" aria-label="Light and Dark Theme Switcher">
            <button type="button" class="seg-btn ${currentTheme === 'light' ? 'active' : ''}" data-set-theme="light" aria-pressed="${currentTheme === 'light'}">${escapeHtml(_t('theme.light', '☀️ Light'))}</button>
            <button type="button" class="seg-btn ${currentTheme === 'dark' ? 'active' : ''}" data-set-theme="dark" aria-pressed="${currentTheme === 'dark'}">${escapeHtml(_t('theme.dark', '🌙 Dark'))}</button>
          </div>

          <button type="button" class="search-trigger" id="search-trigger-btn" aria-label="Search entire website (Ctrl+K)">
            <span>${escapeHtml(_t('search.btn', '🔍 Search'))}</span>
            <kbd class="search-kbd">Ctrl K</kbd>
          </button>

          <button type="button" class="menu-toggle" id="menu-toggle" aria-label="Open menu" aria-expanded="false">☰</button>
        </div>
      </div>

      <div class="header-nav-bar">
        <nav class="nav-links" aria-label="Primary navigation">
          ${NAV_ITEMS.map((n) => {
            const lbl = _t(n.key, n.id);
            const dsc = _t(n.descKey, '');
            return `<a href="${n.href}" class="${n.id === __activePageId ? 'active' : ''}" title="${escapeHtml(dsc)}">${escapeHtml(lbl)}</a>`;
          }).join('')}
        </nav>
      </div>

      <div class="scroll-progress-track" aria-hidden="true">
        <div class="scroll-progress-bar" id="pk-scroll-progress"></div>
      </div>

      <nav class="mobile-drawer" id="mobile-drawer" aria-label="Mobile navigation">
        <button type="button" class="btn btn-outline" id="mobile-search-btn" style="width:100%; justify-content:space-between; margin-bottom:10px;">
          <span>${escapeHtml(_t('search.mobile'))}</span>
          <span class="mono" style="font-size:0.75rem; color:var(--text-muted);">Ctrl K</span>
        </button>
        ${NAV_ITEMS.map((n) => {
          const lbl = _t(n.key, n.id);
          const dsc = _t(n.descKey, '');
          return `<a href="${n.href}" class="${n.id === __activePageId ? 'active' : ''}">${escapeHtml(lbl)} <span style="display:block; font-size:0.75rem; font-weight:400; color:var(--text-muted);">${escapeHtml(dsc)}</span></a>`;
        }).join('')}
      </nav>
    `;

    headerMount.querySelectorAll('[data-set-theme]').forEach((btn) => {
      btn.addEventListener('click', () => setTheme(btn.getAttribute('data-set-theme')));
    });

    headerMount.querySelectorAll('[data-set-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.getAttribute('data-set-lang');
        if (window.PK_I18N) window.PK_I18N.setLang(nextLang);
      });
    });

    const menuBtn = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.textContent = open ? '✕' : '☰';
    });

    document.getElementById('search-trigger-btn').addEventListener('click', () => openSearchModal(''));
    document.getElementById('mobile-search-btn').addEventListener('click', () => {
      drawer.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.textContent = '☰';
      openSearchModal('');
    });
  }

  // Render / Refresh Guided "Continue Exploring" Next-Steps Band
  const mainEl = document.querySelector('main');
  if (mainEl) {
    let band = document.getElementById('pk-next-steps');
    if (!band) {
      band = document.createElement('section');
      band.id = 'pk-next-steps';
      band.className = 'next-steps-band no-print';
      band.setAttribute('aria-label', 'Continue exploring');
      mainEl.appendChild(band);
    }
    const nextIds = NEXT_STEPS_MAP[__activePageId] || ['vr', 'publications', 'cv'];
    const nextItems = nextIds.map((id) => NAV_ITEMS.find((n) => n.id === id)).filter(Boolean);
    band.innerHTML = `
      <div class="container">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:14px;">
          <span style="font-size:0.76rem; font-weight:800; text-transform:uppercase; letter-spacing:0.09em; color:var(--brand-primary);">${escapeHtml(_t('next.heading'))}</span>
          <button type="button" class="btn btn-sm btn-outline" id="footer-cmd-btn">${escapeHtml(_t('next.search_btn'))}</button>
        </div>
        <div class="grid-3">
          ${nextItems.map((n) => `
            <a class="next-step-card" href="${n.href}">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <strong style="font-size:1rem; color:var(--brand-primary);">${escapeHtml(_t(n.key, n.id))}</strong>
                <span style="font-weight:800; color:var(--brand-primary);">→</span>
              </div>
              <span style="font-size:0.84rem; color:var(--text-secondary);">${escapeHtml(_t(n.descKey, ''))}</span>
            </a>
          `).join('')}
        </div>
      </div>
    `;
    const fBtn = document.getElementById('footer-cmd-btn');
    if (fBtn) fBtn.addEventListener('click', () => openSearchModal(''));
  }

  if (footerMount) {
    footerMount.className = 'site-footer';
    footerMount.innerHTML = `
      <div class="container footer-bottom">
        <div>
          <strong style="color:var(--text-primary);">Copyright © 2026 Panagiotis Kourtesis</strong>
          <span style="margin-left:8px;">${escapeHtml(_t('footer.roles'))}</span>
        </div>
        <div style="display:flex; gap:14px; flex-wrap:wrap;">
          <a href="timeline.html">${escapeHtml(_t('nav.timeline'))}</a>
          <a href="publications.html">${escapeHtml(_t('nav.publications'))}</a>
          <a href="cv.html">${escapeHtml(_t('nav.cv'))}</a>
          <a href="https://topscinet.com/scientist_profile/Kourtesis,%20Panagiotis/2019/?stype=single_year" target="_blank" rel="noopener">Top 2% Scientist ↗</a>
          <a href="https://scholarlyindex.com/scholar/SI-5ef8ffa30e594e6f" target="_blank" rel="noopener">ScholarlyIndex Top 1000 ↗</a>
        </div>
      </div>
    `;
  }

  const btt = document.getElementById('pk-back-to-top');
  if (btt) btt.textContent = _t('btt.top', '↑ Top');

  const mClose = document.getElementById('pk-modal-close');
  if (mClose) mClose.textContent = _t('modal.close', '✕ Close');

  const cmdFootL = document.getElementById('pk-cmd-foot-l');
  const cmdFootR = document.getElementById('pk-cmd-foot-r');
  if (cmdFootL) cmdFootL.textContent = _t('search.footer_left');
  if (cmdFootR) cmdFootR.textContent = _t('search.footer_right');
}

function initShell(activeId) {
  __activePageId = activeId || 'home';

  if (!document.querySelector('.page-sheet')) {
    const sheet = document.createElement('div');
    sheet.className = 'page-sheet';
    while (document.body.firstChild) {
      sheet.appendChild(document.body.firstChild);
    }
    document.body.appendChild(sheet);
  }

  renderShellChrome();
  if (window.PK_I18N) window.PK_I18N.applyDom(document);

  if (!document.getElementById('pk-toast')) {
    const toast = document.createElement('div');
    toast.id = 'pk-toast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }

  if (!document.getElementById('pk-back-to-top')) {
    const btt = document.createElement('button');
    btt.type = 'button';
    btt.id = 'pk-back-to-top';
    btt.className = 'back-to-top no-print';
    btt.setAttribute('aria-label', 'Scroll back to top');
    btt.textContent = _t('btt.top', '↑ Top');
    btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.body.appendChild(btt);

    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      btt.classList.toggle('visible', y > 360);
      const prog = document.getElementById('pk-scroll-progress');
      if (prog) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 40 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0;
        prog.style.width = `${pct}%`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (!document.getElementById('pk-video-modal')) {
    const modal = document.createElement('div');
    modal.id = 'pk-video-modal';
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="pk-modal-title">
        <div class="modal-head">
          <span class="modal-title" id="pk-modal-title">Preview</span>
          <button type="button" class="modal-close" id="pk-modal-close">${escapeHtml(_t('modal.close', '✕ Close'))}</button>
        </div>
        <div id="pk-modal-body"></div>
      </div>
    `;
    document.body.appendChild(modal);
    const closeModal = () => {
      modal.classList.remove('open');
      const cmdModal = document.getElementById('pk-cmd-modal');
      if (!cmdModal || !cmdModal.classList.contains('open')) {
        document.body.classList.remove('modal-open');
      }
      document.getElementById('pk-modal-body').innerHTML = '';
    };
    document.getElementById('pk-modal-close').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });
  }

  if (!document.getElementById('pk-cmd-modal')) {
    const cmd = document.createElement('div');
    cmd.id = 'pk-cmd-modal';
    cmd.className = 'cmd-backdrop';
    cmd.innerHTML = `
      <div class="cmd-box" role="dialog" aria-modal="true" aria-label="Site-wide quick search">
        <div class="cmd-input-row">
          <span style="font-size:1.1rem;" aria-hidden="true">🔍</span>
          <input type="search" id="pk-cmd-input" class="cmd-input" placeholder="${escapeHtml(_t('search.placeholder'))}" autocomplete="off">
          <button type="button" class="modal-close" id="pk-cmd-close">Esc</button>
        </div>
        <div class="cmd-results" id="pk-cmd-results"></div>
        <div class="cmd-footer">
          <span id="pk-cmd-foot-l">${escapeHtml(_t('search.footer_left'))}</span>
          <span id="pk-cmd-foot-r">${escapeHtml(_t('search.footer_right'))}</span>
        </div>
      </div>
    `;
    document.body.appendChild(cmd);
    const input = document.getElementById('pk-cmd-input');
    input.addEventListener('input', () => renderCommandResults(input.value));
    input.addEventListener('keydown', (e) => {
      const els = Array.from(document.querySelectorAll('#pk-cmd-results .cmd-item'));
      if (!els.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        __cmdSelectedIdx = (__cmdSelectedIdx + 1) % els.length;
        els.forEach((el, i) => el.classList.toggle('selected', i === __cmdSelectedIdx));
        els[__cmdSelectedIdx].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        __cmdSelectedIdx = (__cmdSelectedIdx - 1 + els.length) % els.length;
        els.forEach((el, i) => el.classList.toggle('selected', i === __cmdSelectedIdx));
        els[__cmdSelectedIdx].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        els[__cmdSelectedIdx]?.click();
      }
    });
    document.getElementById('pk-cmd-close').addEventListener('click', closeSearchModal);
    cmd.addEventListener('click', (e) => { if (e.target === cmd) closeSearchModal(); });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (cmd.classList.contains('open')) closeSearchModal();
        else openSearchModal('');
      } else if (e.key === 'Escape' && cmd.classList.contains('open')) {
        closeSearchModal();
      } else if (
        e.key === '/' &&
        !cmd.classList.contains('open') &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes((document.activeElement?.tagName || '').toUpperCase())
      ) {
        e.preventDefault();
        openSearchModal('');
      }
    });
  }

  if (!window.__pkLangListenerBound) {
    window.__pkLangListenerBound = true;
    window.addEventListener('pk:langchange', () => {
      renderShellChrome();
      renderSubnavDom();
      __registeredLogoGrids.forEach((g) => renderProfileLogoGrid(g.el, g.filterIds, true));
    });
  }
}

function showToast(msg) {
  const el = document.getElementById('pk-toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window.__pkToastTimer);
  window.__pkToastTimer = setTimeout(() => el.classList.remove('show'), 2400);
}

function copyText(text, label) {
  const done = () => showToast(label || 'Copied to clipboard');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else {
    fallbackCopy(text, done);
  }
}

function fallbackCopy(text, done) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); done(); } catch (_) {}
  document.body.removeChild(ta);
}

function openVideoModal(youtubeId, title) {
  const modal = document.getElementById('pk-video-modal');
  const body = document.getElementById('pk-modal-body');
  const heading = document.getElementById('pk-modal-title');
  if (!modal || !body) return;
  heading.textContent = title || 'Demo Video';
  body.innerHTML = `<iframe class="modal-video" src="https://www.youtube.com/embed/${encodeURIComponent(youtubeId)}?autoplay=1&rel=0" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  document.body.classList.add('modal-open');
  modal.classList.add('open');
}

function openImageModal(imgSrc, title) {
  const modal = document.getElementById('pk-video-modal');
  const body = document.getElementById('pk-modal-body');
  const heading = document.getElementById('pk-modal-title');
  if (!modal || !body) return;
  heading.textContent = title || 'Certificate';
  body.innerHTML = `<div style="padding:14px; background:#fff; text-align:center;"><img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(title)}" style="max-height:78vh; width:auto; border-radius:8px;"></div>`;
  document.body.classList.add('modal-open');
  modal.classList.add('open');
}

async function fetchJson(path) {
  const res = await fetch(path, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`Failed to load ${path}`);
  return res.json();
}

function computeNiceAxis(maxVal, preferInt) {
  const v = Math.max(1, Number(maxVal) || 1);
  const rawStep = v / 4;
  let mag = Math.pow(10, Math.floor(Math.log10(rawStep)));
  if (preferInt && mag < 1) mag = 1;

  const mults = [1, 2, 2.5, 5, 10, 20, 25, 50];
  let step = mag * 10;
  for (const m of mults) {
    const cand = m * mag;
    if (preferInt && !Number.isInteger(cand)) continue;
    const intervals = Math.ceil(v / cand);
    if (intervals >= 3 && intervals <= 5) {
      step = cand;
      break;
    }
  }
  const count = Math.max(1, Math.ceil(v / step));
  const axisMax = count * step;
  const ticks = [];
  for (let i = 0; i <= count; i++) {
    ticks.push(i * step);
  }
  return { axisMax, step, ticks };
}

function attachChartInteractivity(wrapEl, onSelectYear) {
  const tip = wrapEl.querySelector('.sci-tooltip');
  const groups = wrapEl.querySelectorAll('.sci-bar-group');
  groups.forEach((g) => {
    const show = () => {
      if (!tip) return;
      tip.innerHTML = g.getAttribute('data-tip') || '';
      const svg = wrapEl.querySelector('svg');
      const cx = Number(g.getAttribute('data-cx') || 280);
      const topY = Number(g.getAttribute('data-topy') || 80);
      const svgRect = svg.getBoundingClientRect();
      const wrapRect = wrapEl.getBoundingClientRect();
      const scaleX = svgRect.width / 560;
      const scaleY = svgRect.height / 248;
      const pxLeft = (svgRect.left - wrapRect.left) + cx * scaleX;
      const pxTop = (svgRect.top - wrapRect.top) + Math.max(24, topY * scaleY);
      const clampedLeft = Math.min(Math.max(95, pxLeft), Math.max(95, wrapRect.width - 95));
      tip.style.left = `${clampedLeft}px`;
      tip.style.top = `${pxTop}px`;
      tip.classList.add('visible');
    };
    const hide = () => { if (tip) tip.classList.remove('visible'); };
    g.addEventListener('mouseenter', show);
    g.addEventListener('focus', show);
    g.addEventListener('mouseleave', hide);
    g.addEventListener('blur', hide);
    if (typeof onSelectYear === 'function') {
      g.addEventListener('click', () => onSelectYear(g.getAttribute('data-year')));
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectYear(g.getAttribute('data-year'));
        }
      });
    }
  });
}

function renderCitationChart(containerEl, yearlyData, opts) {
  if (!containerEl || !Array.isArray(yearlyData) || !yearlyData.length) return;
  const options = opts || {};
  const isDark = (document.documentElement.getAttribute('data-theme') || 'light') === 'dark';
  const maxVal = Math.max(...yearlyData.map((d) => Number(d.citations) || 0), 1);
  const { axisMax, ticks } = computeNiceAxis(maxVal, true);

  const W = 560;
  const H = 248;
  const mL = 58;
  const mR = 16;
  const mT = 26;
  const mB = 44;
  const plotW = W - mL - mR;
  const plotH = H - mT - mB;
  const yZero = mT + plotH;

  const slotW = plotW / yearlyData.length;
  const barW = Math.min(40, Math.max(18, slotW * 0.55));
  const uid = containerEl.id || 'cites';

  const yAxisTitle = _tr({ en: 'Citations / Year', el: 'Αναφορές / Έτος', fr: 'Citations / An' });
  const xAxisTitle = _tr({ en: 'Year', el: 'Έτος', fr: 'Année' });
  const legBar = _tr({ en: 'Annual Citations', el: 'Ετήσιες Αναφορές', fr: 'Citations Annuelles' });
  const legTrend = _tr({ en: 'Growth Trajectory', el: 'Καμπύλη Αύξησης', fr: 'Courbe de Croissance' });
  const clickHint = options.onSelectYear
    ? _tr({ en: 'Click bar to inspect year →', el: 'Κλικ για άρθρα του έτους →', fr: 'Cliquer pour voir l’année →' })
    : '';

  const totalWindow = yearlyData.reduce((acc, d) => acc + (Number(d.citations) || 0), 0);
  const totalSummary = _tr({
    en: `2020–2026 sum: ${totalWindow.toLocaleString()}`,
    el: `Άθροισμα 2020–2026: ${totalWindow.toLocaleString()}`,
    fr: `Cumul 2020–2026 : ${totalWindow.toLocaleString()}`
  });

  const barTopColor = isDark ? '#38bdf8' : '#005ce6';
  const barBotColor = isDark ? '#1d4ed8' : '#063970';
  const trendColor = isDark ? '#34d399' : '#059669';

  let runningCum = 0;
  const points = yearlyData.map((d, idx) => {
    const val = Number(d.citations) || 0;
    runningCum += val;
    const prev = idx > 0 ? (Number(yearlyData[idx - 1].citations) || 0) : null;
    const yoy = prev && prev > 0 ? Math.round(((val - prev) / prev) * 100) : null;
    const cx = mL + slotW * idx + slotW / 2;
    const barH = (val / axisMax) * plotH;
    const yTop = yZero - barH;
    return { year: d.year, val, cum: runningCum, yoy, cx, barH, yTop };
  });

  const polyPoints = points.map((p) => `${p.cx.toFixed(1)},${p.yTop.toFixed(1)}`).join(' ');

  containerEl.innerHTML = `
    <div class="sci-chart-wrap">
      <div class="sci-chart-legend">
        <div class="sci-legend-items">
          <span class="sci-legend-item"><span class="sci-swatch" style="background:${barTopColor};"></span>${escapeHtml(legBar)}</span>
          <span class="sci-legend-item"><span class="sci-swatch-line" style="background:${trendColor};"></span>${escapeHtml(legTrend)}</span>
        </div>
        <span class="mono" style="font-size:0.73rem; color:var(--text-muted);">${escapeHtml(totalSummary)}</span>
      </div>
      <div class="sci-tooltip" role="status" aria-live="polite"></div>
      <svg class="sci-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeHtml(yAxisTitle)} (2020–2026)">
        <defs>
          <linearGradient id="grad-cite-${escapeHtml(uid)}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${barTopColor}"/>
            <stop offset="100%" stop-color="${barBotColor}"/>
          </linearGradient>
        </defs>

        <!-- Calibrated Y-Axis Gridlines & Ticks -->
        ${ticks.map((t) => {
          const y = yZero - (t / axisMax) * plotH;
          return `
            ${t > 0 ? `<line class="sci-gridline" x1="${mL}" y1="${y.toFixed(1)}" x2="${W - mR}" y2="${y.toFixed(1)}"/>` : ''}
            <line class="sci-axis-line" x1="${mL - 4}" y1="${y.toFixed(1)}" x2="${mL}" y2="${y.toFixed(1)}"/>
            <text class="sci-tick-text" x="${mL - 8}" y="${y.toFixed(1)}" text-anchor="end" dominant-baseline="middle">${t.toLocaleString()}</text>
          `;
        }).join('')}

        <!-- Y-Axis Spine & X-Axis Zero Baseline -->
        <line class="sci-axis-line" x1="${mL}" y1="${mT}" x2="${mL}" y2="${yZero}"/>
        <line class="sci-axis-line" x1="${mL}" y1="${yZero}" x2="${W - mR}" y2="${yZero}"/>

        <!-- Axis Titles -->
        <text class="sci-axis-title" transform="translate(13, ${(mT + plotH / 2).toFixed(1)}) rotate(-90)" text-anchor="middle">${escapeHtml(yAxisTitle)}</text>
        <text class="sci-axis-title" x="${(mL + plotW / 2).toFixed(1)}" y="${H - 5}" text-anchor="middle">${escapeHtml(xAxisTitle)}</text>

        <!-- True-to-Scale Proportional Bars -->
        ${points.map((p) => {
          const xBar = p.cx - barW / 2;
          const selected = String(options.activeYear || '') === String(p.year);
          const yoyLine = p.yoy !== null
            ? `<div style="color:${trendColor}; font-weight:700;">${p.yoy >= 0 ? '+' : ''}${p.yoy}% YoY</div>`
            : '';
          const tipHtml = `
            <div style="font-weight:800; color:var(--brand-primary); margin-bottom:2px;">${p.year} — ${p.val.toLocaleString()} ${escapeHtml(_tr({ en: 'citations', el: 'αναφορές', fr: 'citations' }))}</div>
            ${yoyLine}
            <div style="color:var(--text-muted); font-size:0.73rem;">${escapeHtml(_tr({ en: 'Cumulative (2020–' + p.year + '):', el: 'Αθροιστικά (2020–' + p.year + '):', fr: 'Cumul (2020–' + p.year + ') :' }))} <strong>${p.cum.toLocaleString()}</strong></div>
            ${clickHint ? `<div style="margin-top:3px; font-size:0.71rem; font-weight:700; color:var(--brand-primary);">${escapeHtml(clickHint)}</div>` : ''}
          `.replace(/"/g, '&quot;');

          return `
            <g class="sci-bar-group ${selected ? 'is-selected' : ''}" tabindex="0" role="button"
               data-year="${p.year}" data-cx="${p.cx.toFixed(1)}" data-topy="${p.yTop.toFixed(1)}" data-tip="${tipHtml}">
              <rect class="sci-col-band" x="${(p.cx - slotW / 2 + 2).toFixed(1)}" y="${mT - 14}" width="${(slotW - 4).toFixed(1)}" height="${plotH + 38}" rx="6"/>
              <rect class="sci-bar-rect" x="${xBar.toFixed(1)}" y="${p.yTop.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(1.5, p.barH).toFixed(1)}" rx="4" fill="url(#grad-cite-${escapeHtml(uid)})"/>
              <line class="sci-axis-line" x1="${p.cx.toFixed(1)}" y1="${yZero}" x2="${p.cx.toFixed(1)}" y2="${yZero + 4}"/>
              <text class="sci-val-label" x="${p.cx.toFixed(1)}" y="${Math.max(13, p.yTop - 7).toFixed(1)}" text-anchor="middle">${p.val.toLocaleString()}</text>
              <text class="sci-year-text" x="${p.cx.toFixed(1)}" y="${yZero + 18}" text-anchor="middle">${p.year}</text>
            </g>
          `;
        }).join('')}

        <!-- Trajectory Curve & Nodes -->
        <polyline fill="none" stroke="${trendColor}" stroke-width="2" stroke-dasharray="5 3" opacity="0.88" points="${polyPoints}" pointer-events="none"/>
        ${points.map((p) => `<circle cx="${p.cx.toFixed(1)}" cy="${p.yTop.toFixed(1)}" r="3.4" fill="${trendColor}" stroke="var(--sheet-bg)" stroke-width="1.4" pointer-events="none"/>`).join('')}
      </svg>
    </div>
  `;

  attachChartInteractivity(containerEl.querySelector('.sci-chart-wrap'), options.onSelectYear);
}

function renderProductivityChart(containerEl, publications, opts) {
  if (!containerEl || !Array.isArray(publications) || !publications.length) return;
  const options = opts || {};
  const isDark = (document.documentElement.getAttribute('data-theme') || 'light') === 'dark';

  const yearsRaw = publications.map((p) => Number(p.year)).filter((y) => y >= 2000);
  const minY = Math.min(...yearsRaw);
  const maxY = Math.max(...yearsRaw);
  const currentYear = new Date().getFullYear();

  const buckets = [];
  for (let y = minY; y <= maxY; y++) {
    const inY = publications.filter((p) => Number(p.year) === y);
    const journal = inY.filter((p) => p.type === 'journal').length;
    const preprint = inY.filter((p) => p.type === 'preprint').length;
    const confThesis = inY.length - journal - preprint;
    buckets.push({
      year: y,
      label: y > currentYear ? `${y}*` : String(y),
      total: inY.length,
      journal,
      other: preprint + confThesis,
      preprint,
      confThesis
    });
  }

  const maxVal = Math.max(...buckets.map((b) => b.total), 1);
  const { axisMax, ticks } = computeNiceAxis(maxVal, true);

  const W = 560;
  const H = 248;
  const mL = 52;
  const mR = 16;
  const mT = 26;
  const mB = 44;
  const plotW = W - mL - mR;
  const plotH = H - mT - mB;
  const yZero = mT + plotH;

  const slotW = plotW / buckets.length;
  const barW = Math.min(34, Math.max(16, slotW * 0.56));
  const uid = containerEl.id || 'prod';

  const totalJournals = buckets.reduce((s, b) => s + b.journal, 0);
  const totalOther = buckets.reduce((s, b) => s + b.other, 0);
  const completedFullYears = buckets.filter((b) => b.year >= 2020 && b.year <= currentYear);
  const meanAnnual = completedFullYears.length
    ? (completedFullYears.reduce((s, b) => s + b.total, 0) / completedFullYears.length).toFixed(1)
    : '0';

  const yAxisTitle = _tr({ en: 'Papers / Year', el: 'Δημοσιεύσεις / Έτος', fr: 'Articles / An' });
  const xAxisTitle = _tr({
    en: maxY > currentYear ? 'Year (* early-issue / forthcoming)' : 'Year',
    el: maxY > currentYear ? 'Έτος (* προσεχές τεύχος 2027)' : 'Έτος',
    fr: maxY > currentYear ? 'Année (* numéro anticipé 2027)' : 'Année'
  });
  const legJournal = _tr({
    en: `Journal Articles (${totalJournals})`,
    el: `Άρθρα Περιοδικών (${totalJournals})`,
    fr: `Articles de Revue (${totalJournals})`
  });
  const legOther = _tr({
    en: `Preprints / Conf. / Thesis (${totalOther})`,
    el: `Προδημοσιεύσεις / Συνέδρια (${totalOther})`,
    fr: `Prépubl. / Conf. / Thèse (${totalOther})`
  });
  const meanSummary = _tr({
    en: `Avg (2020–${currentYear}): ${meanAnnual}/yr`,
    el: `Μ.Ο. (2020–${currentYear}): ${meanAnnual}/έτος`,
    fr: `Moy. (2020–${currentYear}) : ${meanAnnual}/an`
  });
  const clickHint = options.onSelectYear
    ? _tr({ en: 'Click bar to filter by year →', el: 'Κλικ για φίλτρο έτους →', fr: 'Cliquer pour filtrer l’année →' })
    : '';

  const jTop = isDark ? '#34d399' : '#059669';
  const jBot = isDark ? '#059669' : '#065f46';
  const oTop = isDark ? '#fbbf24' : '#f59e0b';
  const oBot = isDark ? '#d97706' : '#b45309';

  let cumWorks = 0;

  containerEl.innerHTML = `
    <div class="sci-chart-wrap">
      <div class="sci-chart-legend">
        <div class="sci-legend-items">
          <span class="sci-legend-item"><span class="sci-swatch" style="background:${jTop};"></span>${escapeHtml(legJournal)}</span>
          <span class="sci-legend-item"><span class="sci-swatch" style="background:${oTop};"></span>${escapeHtml(legOther)}</span>
        </div>
        <span class="mono" style="font-size:0.73rem; color:var(--text-muted);">${escapeHtml(meanSummary)}</span>
      </div>
      <div class="sci-tooltip" role="status" aria-live="polite"></div>
      <svg class="sci-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeHtml(yAxisTitle)} (${minY}–${maxY})">
        <defs>
          <linearGradient id="grad-j-${escapeHtml(uid)}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${jTop}"/>
            <stop offset="100%" stop-color="${jBot}"/>
          </linearGradient>
          <linearGradient id="grad-o-${escapeHtml(uid)}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${oTop}"/>
            <stop offset="100%" stop-color="${oBot}"/>
          </linearGradient>
        </defs>

        <!-- Calibrated Integer Y-Axis Gridlines & Ticks -->
        ${ticks.map((t) => {
          const y = yZero - (t / axisMax) * plotH;
          return `
            ${t > 0 ? `<line class="sci-gridline" x1="${mL}" y1="${y.toFixed(1)}" x2="${W - mR}" y2="${y.toFixed(1)}"/>` : ''}
            <line class="sci-axis-line" x1="${mL - 4}" y1="${y.toFixed(1)}" x2="${mL}" y2="${y.toFixed(1)}"/>
            <text class="sci-tick-text" x="${mL - 8}" y="${y.toFixed(1)}" text-anchor="end" dominant-baseline="middle">${t}</text>
          `;
        }).join('')}

        <!-- Y-Axis Spine & X-Axis Zero Baseline -->
        <line class="sci-axis-line" x1="${mL}" y1="${mT}" x2="${mL}" y2="${yZero}"/>
        <line class="sci-axis-line" x1="${mL}" y1="${yZero}" x2="${W - mR}" y2="${yZero}"/>

        <!-- Axis Titles -->
        <text class="sci-axis-title" transform="translate(13, ${(mT + plotH / 2).toFixed(1)}) rotate(-90)" text-anchor="middle">${escapeHtml(yAxisTitle)}</text>
        <text class="sci-axis-title" x="${(mL + plotW / 2).toFixed(1)}" y="${H - 5}" text-anchor="middle">${escapeHtml(xAxisTitle)}</text>

        <!-- Stacked True-to-Scale Productivity Bars -->
        ${buckets.map((b, idx) => {
          cumWorks += b.total;
          const cx = mL + slotW * idx + slotW / 2;
          const xBar = cx - barW / 2;
          const hJ = (b.journal / axisMax) * plotH;
          const hO = (b.other / axisMax) * plotH;
          const hTot = hJ + hO;
          const yTopTot = yZero - hTot;
          const yTopJ = yZero - hJ;
          const selected = String(options.activeYear || '') === String(b.year);

          const tipHtml = `
            <div style="font-weight:800; color:var(--brand-primary); margin-bottom:2px;">${b.label} — ${b.total} ${escapeHtml(_tr({ en: b.total === 1 ? 'publication' : 'publications', el: 'δημοσιεύσεις', fr: b.total === 1 ? 'publication' : 'publications' }))}</div>
            <div style="font-size:0.74rem;">• ${escapeHtml(_tr({ en: 'Journal articles:', el: 'Άρθρα περιοδικών:', fr: 'Articles de revue :' }))} <strong>${b.journal}</strong></div>
            ${b.preprint ? `<div style="font-size:0.74rem;">• ${escapeHtml(_tr({ en: 'Preprints:', el: 'Προδημοσιεύσεις:', fr: 'Prépublications :' }))} <strong>${b.preprint}</strong></div>` : ''}
            ${b.confThesis ? `<div style="font-size:0.74rem;">• ${escapeHtml(_tr({ en: 'Conference / Thesis:', el: 'Συνέδρια / Διατριβή:', fr: 'Conférences / Thèse :' }))} <strong>${b.confThesis}</strong></div>` : ''}
            <div style="color:var(--text-muted); font-size:0.72rem; margin-top:2px;">${escapeHtml(_tr({ en: 'Cumulative total:', el: 'Αθροιστικό σύνολο:', fr: 'Total cumulé :' }))} <strong>${cumWorks}</strong></div>
            ${clickHint ? `<div style="margin-top:3px; font-size:0.71rem; font-weight:700; color:var(--brand-primary);">${escapeHtml(clickHint)}</div>` : ''}
          `.replace(/"/g, '&quot;');

          return `
            <g class="sci-bar-group ${selected ? 'is-selected' : ''}" tabindex="0" role="button"
               data-year="${b.year}" data-cx="${cx.toFixed(1)}" data-topy="${yTopTot.toFixed(1)}" data-tip="${tipHtml}">
              <rect class="sci-col-band" x="${(cx - slotW / 2 + 1.5).toFixed(1)}" y="${mT - 14}" width="${(slotW - 3).toFixed(1)}" height="${plotH + 38}" rx="6"/>
              ${b.journal > 0 ? `<rect class="sci-bar-rect" x="${xBar.toFixed(1)}" y="${yTopJ.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(1.5, hJ).toFixed(1)}" rx="${b.other > 0 ? 1.5 : 4}" fill="url(#grad-j-${escapeHtml(uid)})"/>` : ''}
              ${b.other > 0 ? `<rect class="sci-bar-rect" x="${xBar.toFixed(1)}" y="${yTopTot.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(1.5, hO).toFixed(1)}" rx="4" fill="url(#grad-o-${escapeHtml(uid)})"/>` : ''}
              ${b.other > 0 && hJ >= 18 ? `<text class="sci-sub-val" x="${cx.toFixed(1)}" y="${(yTopJ + hJ / 2 + 3.5).toFixed(1)}" text-anchor="middle">${b.journal}</text>` : ''}
              <line class="sci-axis-line" x1="${cx.toFixed(1)}" y1="${yZero}" x2="${cx.toFixed(1)}" y2="${yZero + 4}"/>
              <text class="sci-val-label" x="${cx.toFixed(1)}" y="${Math.max(13, yTopTot - 6).toFixed(1)}" text-anchor="middle">${b.total}</text>
              <text class="sci-year-text" x="${cx.toFixed(1)}" y="${yZero + 18}" text-anchor="middle">${escapeHtml(b.label)}</text>
            </g>
          `;
        }).join('')}
      </svg>
    </div>
  `;

  attachChartInteractivity(containerEl.querySelector('.sci-chart-wrap'), options.onSelectYear);
}

function buildBibtex(pub) {
  const entryType = pub.type === 'conference' ? 'inproceedings' : pub.type === 'thesis' ? 'phdthesis' : pub.type === 'preprint' ? 'misc' : 'article';
  const venueField = pub.type === 'conference' ? 'booktitle' : pub.type === 'thesis' ? 'school' : pub.type === 'preprint' ? 'howpublished' : 'journal';
  const lines = [
    `@${entryType}{${pub.bib_key},`,
    `  author = {${pub.authors}},`,
    `  title = {${pub.title}},`,
    `  ${venueField} = {${pub.venue}},`,
    `  year = {${pub.year}}${pub.doi ? ',' : ''}`
  ];
  if (pub.doi) lines.push(`  doi = {${pub.doi}}`);
  lines.push('}');
  return lines.join('\n');
}

window.PK = {
  initShell,
  initSubnav,
  setTheme,
  openSearchModal,
  openCertModal,
  buildScholarlyIndexBadgeHtml,
  escapeHtml,
  showToast,
  copyText,
  openVideoModal,
  openImageModal,
  fetchJson,
  renderCitationChart,
  renderProductivityChart,
  renderProfileLogoGrid,
  buildBibtex
};
