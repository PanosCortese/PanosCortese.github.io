# Dr. Panagiotis Kourtesis — Personal Academic Website (`panoscortese.github.io`)

[![ScholarlyIndex 2026](https://scholarlyindex.com/badge/SI-5ef8ffa30e594e6f.svg)](https://scholarlyindex.com/scholar/SI-5ef8ffa30e594e6f)

Official academic website and open-science hub for **Dr. Panagiotis (Panos) Kourtesis** — Assistant Professor (Research Track) of Cognitive Psychology, Head of the Psychology Network Lab (**PsyNet Lab**), and Leader of the **Neuro-HCI XR Research Team** at **The American College of Greece**, Marie Skłodowska-Curie Fellow & Senior Researcher at the **National and Kapodistrian University of Athens**, and Visiting Academic at the **University of Edinburgh**.

- **Live GitHub Pages Preview:** <https://panoscortese.github.io/>
- **Legacy 2022 Site Backup:** preserved intact on branch `legacy-2022`
- **Production Custom Domain (`www.panoskourtesis.com`):** kept untouched until final approval to switch DNS/CNAME

---

## Key Features

- **Signature Academic Aesthetic:** Deep academic navy outer margins (`#063970`) framing a crisp white paper canvas (`#ffffff`), cobalt blue display headings (`#0047ab`), original black-ink fine-art wireframe illustrations (*Vitruvian Man in VR*, neural network brain, wireframe HMD), and an optional `🌙 Dark` theme toggle.
- **Seamless Wayfinding & Instant Site-Wide Search (`Ctrl+K` / `🔍 Search`):** Instant command search across all 54 publications, 20 OpenXR headset builds, 18 questionnaire language editions, EU grants, and CV sections; sticky in-page scroll-spy bars; docked headset/suite switchers; reading progress indicator; floating `↑ Top` button; and guided *Continue Exploring* cards.
- **Global Ranking Badges & Tabbed Certificates Viewer:**
  - **Stanford University & Elsevier Top 2% Scientist (2026 Single-Year Data):** Global Rank `#46,720`; Subfield Rank `#2,201 / 517,648` (Top 0.43%) in *AI & Image Processing*.
  - **ScholarlyIndex Top 1000 / World Top 1% Scholar (2026 Official Edition, `SI-5ef8ffa30e594e6f`):** Ranked **`#38 Worldwide` (`#1 in Greece`, Top 0.26%)** in *Virtual Reality Applications and Impacts* (2021–2025) and **`#136 Worldwide` (`#3 in Greece`, Top 0.26%)** in *Human–Computer Interaction*.
- **Interactive Hover-Highlight Brand Logo Tiles:** Symmetrical 4×4 / 4×2 grids for Google Scholar, ORCID, Scopus, Web of Science, ScholarlyIndex, ResearchGate, Semantic Scholar, Frontiers Loop, SciProfiles, GitHub, Zenodo, OSF.io, LinkedIn, YouTube (*Neuropsychology & VR*), Spotify (*Techno-Cognition*), and X (`@PanosKourtesis` & `@NeuropsyVR`), plus institutional crest cards for ACG, NKUA, and Edinburgh.

---

## Monthly Free-API Metrics Sync (`100% Free APIs`)

```bash
python scripts/sync_metrics.py
# Optional: merge a fresh Google Scholar JSON capture
python scripts/sync_metrics.py --scholar-json path/to/scholar.json
```
