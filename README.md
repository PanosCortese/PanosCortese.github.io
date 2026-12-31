# Dr. Panagiotis Kourtesis — Personal Academic Website (`panoskourtesis.com` / `panoscortese.github.io`)

[![ScholarlyIndex 2026](https://scholarlyindex.com/badge/SI-5ef8ffa30e594e6f.svg)](https://scholarlyindex.com/scholar/SI-5ef8ffa30e594e6f)

Official multilingual (`EN` · `ΕΛ` · `FR`) academic website and open-science hub for **Dr. Panagiotis (Panos) Kourtesis** — Assistant Professor (Research Track) of Cognitive Psychology, Head of the Psychology Network Lab (**PsyNet Lab**), and Leader of the **Neuro-HCI XR Research Team** at **The American College of Greece**, Marie Skłodowska-Curie Fellow & Senior Researcher at the **National and Kapodistrian University of Athens**, and Visiting Academic at the **University of Edinburgh**.

- **Production Domain:** <https://www.panoskourtesis.com/> (`panoskourtesis.com`)
- **GitHub Pages Origin:** <https://panoscortese.github.io/>
- **Legacy 2022 Site Backup:** preserved intact on branch `legacy-2022`

---

## Key Features

- **Multilingual Scholarly Experience (`EN` | `ΕΛ` | `FR`):** Instant, persisted switching between **English**, **Greek (Ελληνικά)**, and **French (Français)** across all 8 pages, navigation, search palette, certificates viewer, synopsis, and Living Web CV.
- **Always-Visible Theme Switcher (`☀️ Light` | `🌙 Dark`):** Non-clipping 2-tier responsive header ensuring both `EN | ΕΛ | FR` and `☀️ Light | 🌙 Dark` segmented controls remain visible across desktop, split-screen, tablet, and mobile viewports.
- **Live Webpage-Verified Bibliometrics (`2026-12-31`):**
  - **Google Scholar (`at-VlXQAAAAJ`):** `2,780` Citations (`2,712` since 2021; `991` in 2026), `h-index 25`, `i10-index 31`, `54` indexed publications (`14/14` Public Access).
  - **Elsevier Scopus (`57210959726`):** `1,608` Citations across `1,287` citing documents, `41` indexed documents (+ `41` preprints, `199` co-authors), `h-index 21` (`39%` in World's Top 10% Most Cited on SciVal; mean FWCI `2.80`).
  - **Clarivate Web of Science (`ABA-9356-2020`):** `1,318` Citations (`1,033` citing articles), `39` Core Collection / `64` Indexed / `70` Total documents, `h-index 19`, and **`140` Verified Peer Reviews (`99th percentile`)**.
  - **ORCID (`0000-0002-2914-1064`):** `114` Works, `201` Peer-Review records across `42` venues, `7` EU/national grants.
- **Global Ranking Badges & Tabbed Certificates Viewer:**
  - **Stanford University & Elsevier Top 2% Scientist (2026 Single-Year Data):** Global Rank `#46,720`; Subfield Rank `#2,201 / 517,648` (Top 0.43%) in *AI & Image Processing*.
  - **ScholarlyIndex Top 1000 / World Top 1% Scholar (2026 Official Edition, `SI-5ef8ffa30e594e6f`):** Ranked **`#38 Worldwide` (`#1 in Greece`, Top 0.26%)** in *Virtual Reality Applications and Impacts* (2021–2025) and **`#136 Worldwide` (`#3 in Greece`, Top 0.26%)** in *Human–Computer Interaction*.
- **Seamless Wayfinding & Instant Site-Wide Search (`Ctrl+K` / `🔍 Search`):** Instant command search across all 54 publications, 20 OpenXR headset builds, 18 questionnaire language editions, EU grants, and CV sections; sticky in-page scroll-spy bars; reading progress indicator; floating `↑ Top` button; and guided *Continue Exploring* cards.

---

## Monthly Free-API & Live-Webpage Metrics Sync (`100% Free APIs`)

```bash
python scripts/sync_metrics.py
# Optional: merge fresh browser captures from Google Scholar, Scopus, and Web of Science
python scripts/sync_metrics.py --scholar-json scholar.json --scopus-json scopus.json --wos-json wos.json
```
