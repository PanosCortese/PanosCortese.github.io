# Dr. Panagiotis Kourtesis — Academic Website (GitHub Pages Preview)

Live Preview: **https://panoscortese.github.io/**  
Legacy 2022 Site Archive: preserved intact on the `legacy-2022` branch.

## What's New vs. Google Sites (`panoskourtesis.com`)
- **Unified Modern Cyberpsychology Design System** with persistent **Dark / Light Mode** toggle and mobile navigation drawer (no Google Sites iframe sandboxing or double scrollbars).
- **Live Impact Dashboard & Citation Growth Chart** (`2,774` Google Scholar citations, `h-index 25`, `i10-index 31`, `201` ORCID-verified peer reviews, `€6.2M+` EU/national grants, `2020–2026` yearly chart).
- **Interactive Career, Grant & Tools Timeline (`timeline.html`)** with a multi-track Gantt horizon overview (2006–2027) and category/country filters.
- **Interactive Publications Hub (`publications.html`)**: all 54 publications sorted newest-first (`2027 → 2019`), live search, type/topic/year filters, Open Access & Zenodo dataset badges, 1-click Copy APA & Copy BibTeX, and full `.bib` download.
- **Native Living Web CV (`cv.html`)**: replaces the static embedded PDF with an auto-synced HTML CV powered by `data/cv.json` + `data/metrics.json` + `data/publications.json`, complete with a `@media print` stylesheet (`Print / Save as PDF`).
- **Upgraded Open-Source VR Tools (`vr-assessments.html`) & Questionnaires (`questionnaires.html`)**: hardware/eye-tracking build filters across 20 builds, live GitHub & Zenodo stats, and all 18 ready questionnaire language editions.
- **Upgraded Projects & Demos (`projects.html`)**: fixed TOC & duplicated `SPAUT` text, active vs. completed grant badges, and fast click-to-play YouTube lightbox modals.

## Free APIs Integrated (100% Free — No Paid Keys)
- **ORCID Public API v3.0** (`pub.orcid.org/v3.0/0000-0002-2914-1064/record`) — works, peer reviews, funding, affiliations
- **Semantic Scholar Graph API** (`api.semanticscholar.org/graph/v1/author/1395799764`) — citations, h-index, paper count
- **GitHub REST API** (`api.github.com/repos/PanosCortese/...`) — latest releases for `TMT-VR` and `Corsi-DearyLiewald-VR`
- **Zenodo REST API** (`zenodo.org/api/records/23751063`) — live views & downloads for archived VR software
- **OpenAlex / Crossref / Unpaywall / EU CORDIS** — open-access PDFs, DOI enrichment, and official EU grant records

## Monthly Auto-Sync
- **Automatic (Free on GitHub Actions):** `.github/workflows/monthly-sync.yml` runs `python scripts/sync_metrics.py` on the 1st of each month.
- **Google Scholar Merge:** Run `python scripts/sync_metrics.py --scholar-json scholar.json` (or trigger via monthly Antigravity scheduled check) to update exact Google Scholar citations, yearly bars, and newly indexed papers.

## Switching `www.panoskourtesis.com` Later (When Ready)
1. Add a `CNAME` file in the repo root containing `www.panoskourtesis.com`.
2. In your domain DNS panel, point `www` (`CNAME`) to `panoscortese.github.io` (and apex `@` `A` records to GitHub Pages IPs `185.199.108.153`–`185.199.111.153`), then enable **Enforce HTTPS** in GitHub Pages settings.
