/* ==========================================================================
   Dr. Panagiotis Kourtesis — Shared Architecture, Seamless Wayfinding UX,
   Ctrl+K Instant Search, ScholarlyIndex + Top 2% Certificate Gallery & Charts
   ========================================================================== */
(function () {
  const savedTheme = localStorage.getItem('pk_sig_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
})();

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: 'index.html', desc: 'Synopsis, autoplay showreel, rankings & affiliations' },
  { id: 'vr', label: 'VR Assessments', href: 'vr-assessments.html', desc: '20 OpenXR PC VR & Android builds (Corsi-VR, DLRTT-VR, TMT-VR)' },
  { id: 'questionnaires', label: 'Questionnaires', href: 'questionnaires.html', desc: 'VRNQ, CSQ-VR & GSQ in 18+ downloadable language editions' },
  { id: 'publications', label: 'Publications', href: 'publications.html', desc: '54 verified articles, search, filters, APA & BibTeX export' },
  { id: 'projects', label: 'Projects', href: 'projects.html', desc: 'EU Horizon grants (€6.3M+) & 13 interactive XR video demos' },
  { id: 'timeline', label: 'Timeline', href: 'timeline.html', desc: 'Interactive 2006–2027 Gantt & career milestones across 4 countries' },
  { id: 'research', label: 'Research', href: 'research.html', desc: '6 interdisciplinary themes, technical skills & free open APIs' },
  { id: 'cv', label: 'CV', href: 'cv.html', desc: 'Native Living Web Curriculum Vitae with A4 Print / Save as PDF' }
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
    sub: '2,774 Cites · h-index 25',
    url: 'https://scholar.google.com/citations?hl=en&user=at-VlXQAAAAJ',
    accent: '#4285F4',
    img: 'assets/images/logo-scholar.png'
  },
  {
    id: 'orcid',
    label: 'ORCID',
    sub: '0000-0002-2914-1064',
    url: 'https://orcid.org/0000-0002-2914-1064',
    accent: '#769918',
    svg: `<span class="logo-svg-wrap"><svg width="32" height="32" viewBox="0 0 256 256" aria-hidden="true"><circle cx="128" cy="128" r="128" fill="#A6CE39"/><path fill="#FFF" d="M86.3 186.2H70.9V79.1h15.4v107.1zM78.6 47.2c5.7 0 10.3 4.6 10.3 10.3S84.3 67.8 78.6 67.8s-10.3-4.6-10.3-10.3 4.6-10.3 10.3-10.3zm30.3 31.9h41.6c39.6 0 57 28.3 57 53.6 0 27.5-21.5 53.6-56.8 53.6h-41.8V79.1zm15.4 93.3h24.5c34.9 0 42.9-26.5 42.9-39.7C191.7 111.2 178 93 148 93h-23.7v79.4z"/></svg><span style="color:#263238;letter-spacing:0.02em;">ORCID</span></span>`
  },
  {
    id: 'scopus',
    label: 'Elsevier Scopus',
    sub: '1,509+ Cites · FWCI 2.80',
    url: 'https://www.scopus.com/authid/detail.uri?authorId=57210959726',
    accent: '#E9711C',
    img: 'assets/images/logo-scopus.png'
  },
  {
    id: 'wos',
    label: 'Web of Science',
    sub: 'ABA-9356-2020',
    url: 'https://www.webofscience.com/wos/author/record/ABA-9356-2020',
    accent: '#5E33BF',
    img: 'assets/images/logo-wos.png'
  },
  {
    id: 'scholarlyindex',
    label: 'ScholarlyIndex',
    sub: 'Top 1000 · #38 VR · #136 HCI',
    url: 'https://scholarlyindex.com/scholar/SI-5ef8ffa30e594e6f',
    accent: '#2563EB',
    svg: `<span class="logo-svg-wrap"><img src="assets/images/logo-scholarlyindex.svg" alt="" style="width:32px;height:32px;"><span style="color:#0F172A;font-weight:800;letter-spacing:-0.02em;">Scholarly<span style="color:#2563EB;font-weight:700;margin-left:2px;">Index</span></span></span>`
  },
  {
    id: 'researchgate',
    label: 'ResearchGate',
    sub: 'Full Texts & Scales',
    url: 'https://www.researchgate.net/profile/Panagiotis-Kourtesis',
    accent: '#00AA9E',
    img: 'assets/images/logo-researchgate.png'
  },
  {
    id: 'semanticscholar',
    label: 'Semantic Scholar',
    sub: 'Author ID: 1395799764',
    url: 'https://www.semanticscholar.org/author/Panagiotis-Kourtesis/1395799764',
    accent: '#1857B6',
    svg: `<span class="logo-svg-wrap"><svg width="30" height="30" viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="8" fill="#1857B6"/><path d="M9 24c4-7 10-12 18-14-3 5-7 10-13 13l5 3c-4 1-7 0-10-2z" fill="#F5C242"/></svg><span style="color:#1857B6;font-size:0.92rem;">Semantic Scholar</span></span>`
  },
  {
    id: 'loop',
    label: 'Frontiers Loop',
    sub: 'Associate & Guest Editor',
    url: 'https://loop.frontiersin.org/people/670384/overview',
    accent: '#DC2626',
    svg: `<span class="logo-svg-wrap"><svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="none" stroke="#DC2626" stroke-width="4"/><circle cx="16" cy="16" r="5" fill="#0F172A"/></svg><span style="color:#0F172A;">Frontiers <span style="color:#DC2626;">Loop</span></span></span>`
  },
  {
    id: 'sciprofiles',
    label: 'MDPI SciProfiles',
    sub: "Topic Advisor · Editor's Choice",
    url: 'https://sciprofiles.com/profile/1317146',
    accent: '#0F766E',
    svg: `<span class="logo-svg-wrap"><span style="background:#0F766E;color:#fff;padding:3px 8px;border-radius:6px;font-weight:800;font-size:0.86rem;">Sci</span><span style="color:#0F172A;">Profiles</span></span>`
  },
  {
    id: 'github',
    label: 'GitHub',
    sub: '@PanosCortese (OpenXR)',
    url: 'https://github.com/PanosCortese',
    accent: '#1F2328',
    svg: `<span class="logo-svg-wrap"><svg width="30" height="30" viewBox="0 0 24 24" fill="#1F2328" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 007.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.38-3.87-1.38-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 015.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0023.5 12C23.5 5.65 18.35.5 12 .5z"/></svg><span>GitHub</span></span>`
  },
  {
    id: 'zenodo',
    label: 'Zenodo Archive',
    sub: 'Software & Datasets DOIs',
    url: 'https://doi.org/10.5281/zenodo.23751063',
    accent: '#0284C7',
    svg: `<span class="logo-svg-wrap"><span style="background:#0284C7;color:#fff;padding:4px 11px;border-radius:6px;font-weight:800;letter-spacing:0.04em;font-size:0.92rem;">ZENODO</span></span>`
  },
  {
    id: 'osf',
    label: 'Open Science Framework',
    sub: 'GERIATRIC Open Data & Code',
    url: 'https://doi.org/10.17605/OSF.IO/QB4KW',
    accent: '#2185D0',
    svg: `<span class="logo-svg-wrap"><svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="8" r="4" fill="#2185D0"/><circle cx="9" cy="21" r="4" fill="#38BDF8"/><circle cx="23" cy="21" r="4" fill="#063970"/><circle cx="16" cy="16" r="3" fill="#2185D0"/></svg><span style="color:#063970;font-weight:800;">OSF.io</span></span>`
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    sub: 'Professional Network',
    url: 'https://www.linkedin.com/in/panagiotiskourtesis/',
    accent: '#0A66C2',
    img: 'assets/images/logo-linkedin.png'
  },
  {
    id: 'youtube',
    label: 'YouTube Channel',
    sub: 'Neuropsychology & VR',
    url: 'https://www.youtube.com/watch?v=JqzcFbClr7Q',
    accent: '#DC2626',
    svg: `<span class="logo-svg-wrap"><svg width="32" height="23" viewBox="0 0 32 23" aria-hidden="true"><rect width="32" height="23" rx="6" fill="#FF0000"/><polygon points="13,6.5 13,16.5 21.5,11.5" fill="#FFF"/></svg><span>YouTube</span></span>`
  },
  {
    id: 'spotify',
    label: 'Spotify Podcast',
    sub: 'Techno-Cognition',
    url: 'https://open.spotify.com/episode/3GKZ7aD9rbMk7hZXBE7OkJ',
    accent: '#15803D',
    svg: `<span class="logo-svg-wrap"><svg width="28" height="28" viewBox="0 0 24 24" fill="#1DB954" aria-hidden="true"><circle cx="12" cy="12" r="12"/><path fill="#FFF" d="M17.4 16.6a.75.75 0 01-1.03.25c-2.82-1.72-6.37-2.11-10.55-1.16a.75.75 0 11-.33-1.46c4.57-1.04 8.5-.59 11.66 1.34.36.22.47.68.25 1.03zm1.47-3.26a.94.94 0 01-1.29.31c-3.23-1.98-8.15-2.56-11.97-1.4a.94.94 0 11-.55-1.8c4.37-1.32 9.8-.68 13.5 1.6.44.27.58.85.31 1.29zm.13-3.4C15.13 7.64 8.75 7.43 5.06 8.55a1.12 1.12 0 11-.65-2.15c4.24-1.29 11.29-1.04 15.74 1.6a1.12 1.12 0 01-1.15 1.94z"/></svg><span>Spotify</span></span>`
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    sub: '@PanosKourtesis · @NeuropsyVR',
    url: 'https://x.com/PanosKourtesis',
    accent: '#0F172A',
    svg: `<span class="logo-svg-wrap"><svg width="24" height="24" viewBox="0 0 24 24" fill="#0F172A" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg><span style="font-size:0.9rem;">@PanosKourtesis</span></span>`
  }
];

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderProfileLogoGrid(containerEl, filterIds) {
  if (!containerEl) return;
  const list = Array.isArray(filterIds)
    ? filterIds.map((id) => PROFILE_LOGO_BUTTONS.find((b) => b.id === id)).filter(Boolean)
    : PROFILE_LOGO_BUTTONS;

  containerEl.innerHTML = list.map((b) => `
    <a class="logo-tile" href="${escapeHtml(b.url)}" target="_blank" rel="noopener noreferrer"
       style="--tile-accent:${b.accent};" title="Open ${escapeHtml(b.label)} (${escapeHtml(b.sub)})">
      ${b.img ? `<img src="${escapeHtml(b.img)}" alt="${escapeHtml(b.label)} logo" loading="lazy">` : b.svg}
      <span class="logo-tile-caption">${escapeHtml(b.sub)}</span>
    </a>
  `).join('');
}

/* Render paired Stanford/Elsevier Top 2% + ScholarlyIndex Top 1000 Graphical Badges */
function buildScholarlyIndexBadgeHtml(compact) {
  return `
    <a class="si-top1000-badge" href="https://scholarlyindex.com/scholar/SI-5ef8ffa30e594e6f" target="_blank" rel="noopener noreferrer"
       style="${compact ? 'height:46px;padding:4px 14px 4px 6px;' : ''}"
       title="ScholarlyIndex 2026 Official Edition — Top 1000 Scholar &amp; World Top 1% (#38 Worldwide &amp; #1 in Greece in VR Applications &amp; Impacts; #136 Worldwide in HCI, Top 0.26%)">
      <img src="assets/images/top1000-seal-2026.svg" alt="Top 1000 Scholar 2026 emblem" style="${compact ? 'width:32px;height:32px;' : ''}">
      <span class="si-badge-text">
        <span class="si-badge-top">TOP <span class="si-gold">1000</span> SCHOLAR · <span class="si-gold">Top 1%</span></span>
        <span class="si-badge-sub">ScholarlyIndex 2026 · #38 VR · #136 HCI</span>
      </span>
    </a>
  `;
}

/* Tabbed Official 2026 Recognition Certificates Gallery Modal */
function openCertModal(initialKey) {
  const modal = document.getElementById('pk-video-modal');
  const body = document.getElementById('pk-modal-body');
  const heading = document.getElementById('pk-modal-title');
  if (!modal || !body) return;

  const certs = {
    top2: {
      tabLabel: '1. Stanford / Elsevier Top 2% (2026)',
      title: "Stanford University & Elsevier — World's Top 2% Scientists Certificate (2026 Single-Year Data)",
      img: 'assets/images/top2-certificate-2026.jpg',
      verifyLabel: 'Verify on TopSciNet ↗',
      verifyUrl: 'https://topscinet.com/scientist_profile/Kourtesis,%20Panagiotis/2019/?stype=single_year',
      caption: 'Global Rank #46,720 across all fields (self-citations excluded) · Subfield Rank #2,201 / 517,648 (Top 0.43%) in AI & Image Processing · Dataset DOI: 10.17632/btchxktzyw.9'
    },
    si1000: {
      tabLabel: '2. ScholarlyIndex Top 1000 / Top 1% (2026)',
      title: 'ScholarlyIndex 2026 Official Edition — Verified World Top 1000 / Top 1% Scholar Certificate',
      img: 'assets/images/scholarlyindex-certificate-2026.jpg',
      verifyLabel: 'Verify on ScholarlyIndex (SI-5ef8ffa30e594e6f) ↗',
      verifyUrl: 'https://scholarlyindex.com/scholar/SI-5ef8ffa30e594e6f',
      caption: '#38 Worldwide (#1 in Greece, Top 0.26%) in Virtual Reality Applications & Impacts (2021–2025) · #136 Worldwide (#3 in Greece, Top 0.26%) in Human–Computer Interaction · Certificate ID: SI2026-R-5EF8FFA3-D9885A6C'
    }
  };

  // Preload both certificate images for zero-flicker tab switching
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
let __searchIndexPromise = null;

function loadSearchIndex() {
  if (__searchIndexPromise) return __searchIndexPromise;
  __searchIndexPromise = (async () => {
    const items = [];
    // Core Pages & Quick Actions
    NAV_ITEMS.forEach((n) => {
      items.push({
        group: 'Pages & Quick Navigation',
        badge: 'Page',
        title: n.label,
        sub: n.desc,
        href: n.href,
        keywords: `${n.label} ${n.desc}`
      });
    });
    items.push(
      {
        group: 'Pages & Quick Navigation',
        badge: 'Certificate',
        title: "Stanford / Elsevier World's Top 2% Scientist Certificate (2026)",
        sub: 'Global Rank #46,720 · AI & Image Processing Rank #2,201 (Top 0.43%)',
        action: () => openCertModal('top2'),
        keywords: 'top 2% stanford elsevier topscinet certificate rank 46720'
      },
      {
        group: 'Pages & Quick Navigation',
        badge: 'Certificate',
        title: 'ScholarlyIndex Top 1000 / World Top 1% Scholar Certificate (2026)',
        sub: '#38 World (#1 Greece) in VR · #136 World (#3 Greece) in HCI (Top 0.26%)',
        action: () => openCertModal('si1000'),
        keywords: 'scholarlyindex scholarly index top 1000 top 1% certificate rank 38 136 greece SI-5ef8ffa30e594e6f'
      }
    );

    try {
      const [pubs, sw, projs, tl] = await Promise.all([
        fetchJson('data/publications.json'),
        fetchJson('data/software.json'),
        fetchJson('data/projects.json'),
        fetchJson('data/timeline.json')
      ]);

      (sw.vr_assessments || []).forEach((s) => {
        items.push({
          group: 'Open-Source VR Assessments',
          badge: s.code,
          title: s.title,
          sub: `${s.builds.length} PC VR & Standalone Android builds · ${s.release}`,
          href: `vr-assessments.html#${s.id}`,
          keywords: `${s.code} ${s.title} ${s.builds.map((b) => b.name + ' ' + b.headsets + ' ' + b.capabilities).join(' ')}`
        });
      });

      Object.entries(sw.questionnaires || {}).forEach(([key, q]) => {
        const langs = (q.availableLanguages || []).map((l) => l.name).join(', ');
        items.push({
          group: 'Validated Questionnaires',
          badge: q.code,
          title: `${q.title} (${q.year})`,
          sub: `Ready languages: ${langs}`,
          href: `questionnaires.html#${key}`,
          keywords: `${q.code} ${q.title} ${q.subtitle} ${langs}`
        });
      });

      (projs.funded_projects || []).forEach((p) => {
        items.push({
          group: 'Funded Research Grants',
          badge: p.acronym,
          title: `${p.acronym} — ${p.programme} (${p.amount})`,
          sub: `${p.role} · ${p.dates}`,
          href: `projects.html#${p.id}`,
          keywords: `${p.acronym} ${p.title} ${p.programme} ${p.grant_id} ${p.summary}`
        });
      });

      (projs.xr_demos || []).forEach((d) => {
        items.push({
          group: 'XR Prototypes & Video Demos',
          badge: 'XR Demo',
          title: d.title,
          sub: `${d.category} · ${d.desc.slice(0, 95)}...`,
          href: 'projects.html#demos-section',
          keywords: `${d.title} ${d.category} ${d.desc}`
        });
      });

      (pubs.publications || []).forEach((p) => {
        items.push({
          group: 'Scientific Publications',
          badge: String(p.year),
          title: p.title,
          sub: `${p.authors} · ${p.venue}${p.citations ? ' · ' + p.citations + ' cites' : ''}`,
          href: `publications.html?q=${encodeURIComponent(p.doi || p.title.slice(0, 42))}`,
          keywords: `${p.title} ${p.authors} ${p.venue} ${p.year} ${p.doi || ''} ${(p.keywords || []).join(' ')} ${(p.topics || []).join(' ')} ${p.editors_choice ? 'editors choice' : ''}`
        });
      });

      (tl.events || []).forEach((ev) => {
        items.push({
          group: 'Career Timeline Milestones',
          badge: String(ev.year),
          title: ev.title,
          sub: `${ev.date_label} · ${ev.org}`,
          href: 'timeline.html',
          keywords: `${ev.title} ${ev.org} ${ev.summary} ${(ev.tags || []).join(' ')}`
        });
      });
    } catch (_) {}

    return items;
  })();
  return __searchIndexPromise;
}

function openSearchModal(prefill) {
  const modal = document.getElementById('pk-cmd-modal');
  const input = document.getElementById('pk-cmd-input');
  if (!modal || !input) return;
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
  const all = await loadSearchIndex();
  const q = (rawQuery || '').trim().toLowerCase();
  const tokens = q ? q.split(/\s+/).filter(Boolean) : [];

  let matches;
  if (!tokens.length) {
    // Curated instant quick-jumps when search input is empty
    matches = all.filter((it) =>
      it.group === 'Pages & Quick Navigation' ||
      it.group === 'Open-Source VR Assessments' ||
      it.group === 'Validated Questionnaires'
    ).slice(0, 14);
  } else {
    matches = all.filter((it) => {
      const hay = `${it.title} ${it.sub} ${it.keywords}`.toLowerCase();
      return tokens.every((tk) => hay.includes(tk));
    }).slice(0, 24);
  }

  __cmdActiveList = matches;
  __cmdSelectedIdx = 0;

  if (!matches.length) {
    resultsEl.innerHTML = `<div style="padding:22px; text-align:center; color:var(--text-muted); font-size:0.9rem;">No matching pages, VR builds, questionnaires, grants, or papers for "<strong>${escapeHtml(rawQuery)}</strong>".</div>`;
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

/* Sticky In-Page Sub-Navigation with Live Scroll-Spy */
function initSubnav(sections, labelText) {
  if (!Array.isArray(sections) || !sections.length) return;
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

  bar.innerHTML = `
    <div class="subnav-inner">
      <span class="subnav-label">${escapeHtml(labelText || 'On This Page:')}</span>
      ${sections.map((s, i) => `
        <a class="subnav-pill ${i === 0 ? 'active' : ''}" href="#${escapeHtml(s.id)}" data-target="${escapeHtml(s.id)}">
          ${escapeHtml(s.label)}
        </a>
      `).join('')}
    </div>
  `;

  const pills = Array.from(bar.querySelectorAll('.subnav-pill'));
  const targets = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
  if (!targets.length || !('IntersectionObserver' in window)) return;

  const setActive = (id) => {
    pills.forEach((p) => p.classList.toggle('active', p.dataset.target === id));
  };

  pills.forEach((p) => {
    p.addEventListener('click', () => setActive(p.dataset.target));
  });

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length) {
        setActive(visible[0].target.id);
      }
    },
    { rootMargin: '-120px 0px -62% 0px', threshold: [0, 0.15] }
  );

  targets.forEach((t) => observer.observe(t));
}

function initShell(activeId) {
  if (!document.querySelector('.page-sheet')) {
    const sheet = document.createElement('div');
    sheet.className = 'page-sheet';
    while (document.body.firstChild) {
      sheet.appendChild(document.body.firstChild);
    }
    document.body.appendChild(sheet);
  }

  const headerMount = document.getElementById('site-header');
  const footerMount = document.getElementById('site-footer');

  const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
  const themeLabel = currentTheme === 'dark' ? '☀️ Light' : '🌙 Dark';

  if (headerMount) {
    headerMount.className = 'site-header';
    headerMount.innerHTML = `
      <div class="nav-inner">
        <a class="brand" href="index.html">
          <img class="brand-mark" src="assets/images/vitruvian-vr.png" alt="Dr Panagiotis Kourtesis — Vitruvian VR" width="42" height="42">
          <span class="brand-name">Dr Panagiotis Kourtesis</span>
        </a>
        <nav class="nav-links" aria-label="Primary navigation">
          ${NAV_ITEMS.map(
            (n) => `<a href="${n.href}" class="${n.id === activeId ? 'active' : ''}" title="${escapeHtml(n.desc)}">${n.label}</a>`
          ).join('')}
        </nav>
        <div class="nav-actions">
          <button type="button" class="search-trigger" id="search-trigger-btn" aria-label="Search entire website (Ctrl+K)" title="Instant Search across papers, VR builds, scales &amp; CV (Ctrl+K)">
            <span>🔍 Search</span>
            <kbd class="search-kbd">Ctrl K</kbd>
          </button>
          <button type="button" class="theme-toggle" id="theme-toggle" aria-label="Switch theme">${themeLabel}</button>
          <button type="button" class="menu-toggle" id="menu-toggle" aria-label="Open menu" aria-expanded="false">☰</button>
        </div>
      </div>
      <div class="scroll-progress-track" aria-hidden="true">
        <div class="scroll-progress-bar" id="pk-scroll-progress"></div>
      </div>
      <nav class="mobile-drawer" id="mobile-drawer" aria-label="Mobile navigation">
        <button type="button" class="btn btn-outline" id="mobile-search-btn" style="width:100%; justify-content:space-between; margin-bottom:10px;">
          <span>🔍 Search papers, VR builds, scales, grants...</span>
          <span class="mono" style="font-size:0.75rem; color:var(--text-muted);">Instant</span>
        </button>
        ${NAV_ITEMS.map(
          (n) => `<a href="${n.href}" class="${n.id === activeId ? 'active' : ''}">${n.label} <span style="display:block; font-size:0.75rem; font-weight:400; color:var(--text-muted);">${escapeHtml(n.desc)}</span></a>`
        ).join('')}
      </nav>
    `;

    const toggleBtn = document.getElementById('theme-toggle');
    toggleBtn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('pk_sig_theme', next);
      toggleBtn.textContent = next === 'dark' ? '☀️ Light' : '🌙 Dark';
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

  // Inject Guided "Continue Exploring" Next-Steps Band at bottom of <main>
  const mainEl = document.querySelector('main');
  if (mainEl && !document.getElementById('pk-next-steps')) {
    const nextIds = NEXT_STEPS_MAP[activeId] || ['vr', 'publications', 'cv'];
    const nextItems = nextIds.map((id) => NAV_ITEMS.find((n) => n.id === id)).filter(Boolean);
    const band = document.createElement('section');
    band.id = 'pk-next-steps';
    band.className = 'next-steps-band no-print';
    band.setAttribute('aria-label', 'Continue exploring');
    band.innerHTML = `
      <div class="container">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:14px;">
          <span style="font-size:0.76rem; font-weight:800; text-transform:uppercase; letter-spacing:0.09em; color:var(--brand-primary);">Continue Exploring</span>
          <button type="button" class="btn btn-sm btn-outline" id="footer-cmd-btn">🔍 Quick Search Any Topic (Ctrl+K)</button>
        </div>
        <div class="grid-3">
          ${nextItems.map((n) => `
            <a class="next-step-card" href="${n.href}">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <strong style="font-size:1rem; color:var(--brand-primary);">${escapeHtml(n.label)}</strong>
                <span style="font-weight:800; color:var(--brand-primary);">→</span>
              </div>
              <span style="font-size:0.84rem; color:var(--text-secondary);">${escapeHtml(n.desc)}</span>
            </a>
          `).join('')}
        </div>
      </div>
    `;
    mainEl.appendChild(band);
    const fBtn = document.getElementById('footer-cmd-btn');
    if (fBtn) fBtn.addEventListener('click', () => openSearchModal(''));
  }

  if (footerMount) {
    footerMount.className = 'site-footer';
    footerMount.innerHTML = `
      <div class="container footer-bottom">
        <div>
          <strong style="color:var(--text-primary);">Copyright © 2026 Panagiotis Kourtesis</strong>
          <span style="margin-left:8px;">· Assistant Professor, The American College of Greece · MSCA Fellow, NKUA · Visiting Academic, University of Edinburgh</span>
        </div>
        <div style="display:flex; gap:14px; flex-wrap:wrap;">
          <a href="timeline.html">Timeline</a>
          <a href="publications.html">Publications</a>
          <a href="cv.html">Living Web CV</a>
          <a href="https://topscinet.com/scientist_profile/Kourtesis,%20Panagiotis/2019/?stype=single_year" target="_blank" rel="noopener">Top 2% Scientist ↗</a>
          <a href="https://scholarlyindex.com/scholar/SI-5ef8ffa30e594e6f" target="_blank" rel="noopener">ScholarlyIndex Top 1000 ↗</a>
        </div>
      </div>
    `;
  }

  if (!document.getElementById('pk-toast')) {
    const toast = document.createElement('div');
    toast.id = 'pk-toast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }

  // Floating Back-to-Top + Scroll Progress Handler
  if (!document.getElementById('pk-back-to-top')) {
    const btt = document.createElement('button');
    btt.type = 'button';
    btt.id = 'pk-back-to-top';
    btt.className = 'back-to-top no-print';
    btt.setAttribute('aria-label', 'Scroll back to top');
    btt.textContent = '↑ Top';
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

  // Video & Certificates Modal
  if (!document.getElementById('pk-video-modal')) {
    const modal = document.createElement('div');
    modal.id = 'pk-video-modal';
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="pk-modal-title">
        <div class="modal-head">
          <span class="modal-title" id="pk-modal-title">Preview</span>
          <button type="button" class="modal-close" id="pk-modal-close">✕ Close</button>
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

  // Command Search Modal (Ctrl+K / /)
  if (!document.getElementById('pk-cmd-modal')) {
    const cmd = document.createElement('div');
    cmd.id = 'pk-cmd-modal';
    cmd.className = 'cmd-backdrop';
    cmd.innerHTML = `
      <div class="cmd-box" role="dialog" aria-modal="true" aria-label="Site-wide quick search">
        <div class="cmd-input-row">
          <span style="font-size:1.1rem;" aria-hidden="true">🔍</span>
          <input type="search" id="pk-cmd-input" class="cmd-input" placeholder="Search VR headset builds, questionnaires, languages, papers, EU grants, or CV..." autocomplete="off">
          <button type="button" class="modal-close" id="pk-cmd-close">Esc</button>
        </div>
        <div class="cmd-results" id="pk-cmd-results"></div>
        <div class="cmd-footer">
          <span><strong>↑↓</strong> Navigate · <strong>Enter</strong> Open · <strong>Esc</strong> Close</span>
          <span>Indexes all 54 papers, 20 VR builds, 18 scale editions &amp; CV</span>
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

function renderCitationChart(containerEl, yearlyData) {
  if (!containerEl || !Array.isArray(yearlyData) || !yearlyData.length) return;
  const maxVal = Math.max(...yearlyData.map((d) => d.citations), 1);
  containerEl.innerHTML = yearlyData
    .map((d) => {
      const pct = Math.max(6, Math.round((d.citations / maxVal) * 100));
      return `
        <div class="bar-col" title="${d.year}: ${d.citations.toLocaleString()} citations">
          <div class="bar-count">${d.citations.toLocaleString()}</div>
          <div class="bar-fill" style="height:${pct}%;"></div>
          <div class="bar-year">${d.year}</div>
        </div>
      `;
    })
    .join('');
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
  renderProfileLogoGrid,
  buildBibtex
};
