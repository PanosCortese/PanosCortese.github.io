# Dr. Panagiotis Kourtesis — Personal Academic Website (`panoscortese.github.io`)

Official academic website and open-science hub for **Dr. Panagiotis (Panos) Kourtesis** — Assistant Professor (Research Track) of Cognitive Psychology, Head of the Psychology Network Lab (**PsyNet Lab**), and Leader of the **Neuro-HCI XR Research Team** at **The American College of Greece**, Marie Skłodowska-Curie Fellow & Senior Researcher at the **National and Kapodistrian University of Athens**, and Visiting Academic at the **University of Edinburgh**.

- **Live GitHub Pages Preview:** <https://panoscortese.github.io/>
- **Legacy 2022 Site Backup:** preserved intact on branch `legacy-2022`
- **Production Custom Domain (`www.panoskourtesis.com`):** kept untouched until final approval to switch DNS/CNAME

---

## Key Features

- **Signature Academic Aesthetic:** Deep academic navy outer margins (`#063970`) framing a crisp white paper canvas (`#ffffff`), cobalt blue display headings (`#0047ab`), original black-ink fine-art wireframe illustrations (*Vitruvian Man in VR*, neural network brain, wireframe HMD), and an optional `🌙 Dark` theme toggle.
- **Autoplaying Showcase Video & Top 2% Scientist Badge:** Muted looping showcase video on Home alongside the official graphical **Stanford University & Elsevier Top 2% Scientist (2026 Single-Year Data — Global Rank #46,720; AI & Image Processing Rank #2,201)** badge and modal certificate viewer.
- **Interactive Hover-Highlight Brand Logo Tiles:** Visual brand-logo tiles with hover lift, top accent bar, and glow for Google Scholar, ORCID, Scopus, Web of Science, ResearchGate, Semantic Scholar, Frontiers Loop, SciProfiles, GitHub, Zenodo, OSF.io, LinkedIn, YouTube (*Neuropsychology & VR*), Spotify (*Techno-Cognition*), and X (`@PanosKourtesis` & `@NeuropsyVR`), plus institutional crest cards for ACG, NKUA, and Edinburgh.
- **Forensically Verified Datasets (`data/*.json`):** Synchronised with Dr. Kourtesis's **December 2026 Promotion CV**, Crossref DOIs, Google Scholar, Scopus/SciVal, and ORCID (54 verified publications, 53 unique DOIs, 2 *Virtual Worlds* Editor's Choice articles).
- **Native Living Web CV (`cv.html`):** Always-current HTML Curriculum Vitae with sticky section navigation, instant text filtering, side-by-side Google Scholar vs. Scopus/SciVal table, and `@media print` A4 PDF export.
- **Interactive Career Timeline (`timeline.html`):** Multi-track Gantt overview (`2006–2027`) and filterable milestones across Greece, the UK, France, and Italy.
- **Open-Source VR Assessments (`vr-assessments.html`) & Questionnaires (`questionnaires.html`):** 20 OpenXR PC VR & Standalone Android builds (`Corsi-VR v2.0.0`, `DLRTT-VR v2.0.0`, `TMT-VR v1.1.0`) and 18 ready language editions of `VRNQ`, `CSQ-VR`, and `GSQ`.

---

## Monthly Free-API Metrics Sync (`100% Free APIs`)

Run the zero-dependency Python 3 sync script to pull live updates from **ORCID Public API v3.0**, **Semantic Scholar Graph API**, **GitHub REST API**, and **Zenodo REST API** (plus optional Google Scholar JSON export):

```bash
python scripts/sync_metrics.py
# Optional: merge a fresh Google Scholar JSON capture
python scripts/sync_metrics.py --scholar-json path/to/scholar.json
```
