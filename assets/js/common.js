/* Shared Layout, Theme Engine, Clipboard Toast, Citation Chart & Video Modal */
(function () {
  const savedTheme = localStorage.getItem('pk_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
})();

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: 'index.html' },
  { id: 'timeline', label: 'Timeline', href: 'timeline.html' },
  { id: 'publications', label: 'Publications', href: 'publications.html' },
  { id: 'vr', label: 'VR Tools', href: 'vr-assessments.html' },
  { id: 'questionnaires', label: 'Questionnaires', href: 'questionnaires.html' },
  { id: 'projects', label: 'Projects', href: 'projects.html' },
  { id: 'research', label: 'Research', href: 'research.html' },
  { id: 'cv', label: 'CV', href: 'cv.html' }
];

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function initShell(activeId) {
  const headerMount = document.getElementById('site-header');
  const footerMount = document.getElementById('site-footer');

  const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  const themeIcon = currentTheme === 'dark' ? '☀️ Light' : '🌙 Dark';

  if (headerMount) {
    headerMount.className = 'site-header';
    headerMount.innerHTML = `
      <div class="container nav-inner">
        <a class="brand" href="index.html">
          <img class="brand-mark" src="assets/images/vitruvian-vr.png" alt="Vitruvian VR emblem" width="36" height="36">
          <span class="brand-text">
            <span class="brand-name">Dr. Panagiotis Kourtesis</span>
            <span class="brand-sub">Cyberpsychology · VR/XR · Neuro-HCI</span>
          </span>
        </a>
        <nav class="nav-links" aria-label="Primary navigation">
          ${NAV_ITEMS.map(
            (n) => `<a href="${n.href}" class="${n.id === activeId ? 'active' : ''}">${n.label}</a>`
          ).join('')}
        </nav>
        <div class="nav-actions">
          <button type="button" class="theme-toggle" id="theme-toggle" aria-label="Toggle light or dark theme">${themeIcon}</button>
          <button type="button" class="menu-toggle" id="menu-toggle" aria-label="Open menu" aria-expanded="false">☰</button>
        </div>
      </div>
      <nav class="mobile-drawer" id="mobile-drawer" aria-label="Mobile navigation">
        ${NAV_ITEMS.map(
          (n) => `<a href="${n.href}" class="${n.id === activeId ? 'active' : ''}">${n.label}</a>`
        ).join('')}
      </nav>
    `;

    const toggleBtn = document.getElementById('theme-toggle');
    toggleBtn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('pk_theme', next);
      toggleBtn.textContent = next === 'dark' ? '☀️ Light' : '🌙 Dark';
    });

    const menuBtn = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  if (footerMount) {
    footerMount.className = 'site-footer';
    footerMount.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col">
            <h4>Dr. Panagiotis (Panos) Kourtesis</h4>
            <p style="margin:0 0 10px; max-width:380px;">
              Assistant Professor of Cognitive Psychology &amp; Head of PsyNet Lab (ACG) ·
              Senior Researcher &amp; MSCA Fellow (NKUA) · Visiting Academic (University of Edinburgh).
            </p>
            <span class="pill pill-cyan">Preview Build · PanosCortese.github.io</span>
          </div>
          <div class="footer-col">
            <h4>Explore</h4>
            <ul class="footer-links">
              <li><a href="timeline.html">Interactive Career &amp; Grant Timeline</a></li>
              <li><a href="publications.html">Publications &amp; BibTeX Hub</a></li>
              <li><a href="vr-assessments.html">Open-Source VR Cognitive Tools</a></li>
              <li><a href="questionnaires.html">Validated Questionnaires (VRNQ, CSQ-VR, GSQ)</a></li>
              <li><a href="cv.html">Living Web CV (Print / Save PDF)</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Open-Science &amp; Profiles</h4>
            <ul class="footer-links">
              <li><a href="https://scholar.google.com/citations?user=at-VlXQAAAAJ&hl=en" target="_blank" rel="noopener">Google Scholar</a></li>
              <li><a href="https://orcid.org/0000-0002-2914-1064" target="_blank" rel="noopener">ORCID (0000-0002-2914-1064)</a></li>
              <li><a href="https://www.semanticscholar.org/author/Panagiotis-Kourtesis/1395799764" target="_blank" rel="noopener">Semantic Scholar</a></li>
              <li><a href="https://www.scopus.com/authid/detail.uri?authorId=57210959726" target="_blank" rel="noopener">Scopus</a> · <a href="https://www.webofscience.com/wos/author/record/ABA-9356-2020" target="_blank" rel="noopener">Web of Science</a></li>
              <li><a href="https://github.com/PanosCortese" target="_blank" rel="noopener">GitHub (@PanosCortese)</a> · <a href="https://www.researchgate.net/profile/Panagiotis-Kourtesis" target="_blank" rel="noopener">ResearchGate</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 Dr. Panagiotis Kourtesis. All rights reserved.</span>
          <span>Data synced from Google Scholar, ORCID, Semantic Scholar, GitHub &amp; Zenodo.</span>
        </div>
      </div>
    `;
  }

  // Inject shared toast + video modal containers once
  if (!document.getElementById('pk-toast')) {
    const toast = document.createElement('div');
    toast.id = 'pk-toast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }

  if (!document.getElementById('pk-video-modal')) {
    const modal = document.createElement('div');
    modal.id = 'pk-video-modal';
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="pk-modal-title">
        <div class="modal-head">
          <span class="modal-title" id="pk-modal-title">Video Preview</span>
          <button type="button" class="modal-close" id="pk-modal-close">✕ Close</button>
        </div>
        <iframe id="pk-modal-iframe" class="modal-video" src="" title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      </div>
    `;
    document.body.appendChild(modal);
    const closeModal = () => {
      modal.classList.remove('open');
      document.getElementById('pk-modal-iframe').src = '';
    };
    document.getElementById('pk-modal-close').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });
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
  const iframe = document.getElementById('pk-modal-iframe');
  const heading = document.getElementById('pk-modal-title');
  if (!modal || !iframe) return;
  heading.textContent = title || 'Demo Video';
  iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(youtubeId)}?autoplay=1&rel=0`;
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
  escapeHtml,
  showToast,
  copyText,
  openVideoModal,
  fetchJson,
  renderCitationChart,
  buildBibtex
};
