#!/usr/bin/env python3
"""
Monthly Academic Metrics & Open-Science Sync Script (100% FREE APIs Only)

Pulls live updates for Dr. Panagiotis Kourtesis from:
  1. ORCID Public API v3.0       (works count, verified peer reviews, grants)
  2. Semantic Scholar Graph API  (citations, h-index, paper count)
  3. GitHub REST API             (latest releases for TMT-VR & Corsi-DearyLiewald-VR)
  4. Zenodo REST API             (live software archive views & downloads)
  5. Optional --scholar-json     (merges freshly captured Google Scholar JSON metrics & publications)

Usage:
  python scripts/sync_metrics.py
  python scripts/sync_metrics.py --scholar-json path/to/scholar.json
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import re
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"

ORCID_ID = "0000-0002-2914-1064"
S2_AUTHOR_ID = "1395799764"
ZENODO_TMT_RECORD = "23751063"
GITHUB_USER = "PanosCortese"
CONTACT_EMAIL = "dr.panagiotis.kourtesis@gmail.com"


def fetch_json(url: str, extra_headers: dict[str, str] | None = None, timeout: int = 15) -> dict | None:
    headers = {
        "User-Agent": f"PanosKourtesisAcademicSite/1.0 (mailto:{CONTACT_EMAIL})",
        "Accept": "application/json",
    }
    if extra_headers:
        headers.update(extra_headers)
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except Exception as exc:
        print(f"[warn] Failed to fetch {url}: {exc}")
        return None


def norm_title(text: str) -> str:
    return re.sub(r"\s+", " ", re.sub(r"[^a-z0-9\s]", " ", (text or "").lower())).strip()


def sync_orcid(metrics: dict) -> None:
    data = fetch_json(f"https://pub.orcid.org/v3.0/{ORCID_ID}/record")
    if not data:
        return
    acts = data.get("activities-summary", {})
    works = acts.get("works", {}).get("group", [])
    fundings = acts.get("fundings", {}).get("group", [])
    memberships = acts.get("memberships", {}).get("affiliation-group", [])
    pr_groups = acts.get("peer-reviews", {}).get("group", [])
    pr_total = sum(len(g.get("peer-review-group", [])) for g in pr_groups)

    metrics["orcid"]["works_count"] = len(works)
    metrics["orcid"]["peer_reviews_total"] = pr_total
    metrics["orcid"]["peer_review_venues"] = len(pr_groups)
    metrics["orcid"].setdefault("verified_manuscript_reviews", 122)
    metrics["orcid"]["funded_grants"] = len(fundings)
    metrics["orcid"]["memberships"] = len(memberships)
    print(f"[ok] ORCID: {len(works)} works, {pr_total} peer reviews ({len(pr_groups)} venues)")


def sync_semantic_scholar(metrics: dict) -> None:
    url = f"https://api.semanticscholar.org/graph/v1/author/{S2_AUTHOR_ID}?fields=name,hIndex,citationCount,paperCount"
    data = fetch_json(url)
    if not data or "citationCount" not in data:
        return
    metrics["semantic_scholar"]["citations"] = int(data["citationCount"])
    metrics["semantic_scholar"]["h_index"] = int(data["hIndex"])
    metrics["semantic_scholar"]["paper_count"] = int(data["paperCount"])
    print(
        f"[ok] Semantic Scholar: {data['citationCount']} citations, "
        f"h-index {data['hIndex']}, {data['paperCount']} papers"
    )


def sync_github_and_zenodo(metrics: dict) -> None:
    for repo in ("TMT-VR", "Corsi-DearyLiewald-VR"):
        rel = fetch_json(f"https://api.github.com/repos/{GITHUB_USER}/{repo}/releases/latest")
        if rel and rel.get("tag_name"):
            metrics["open_science"]["github_releases"][repo] = {
                "tag": rel["tag_name"],
                "date": (rel.get("published_at") or "")[:10],
                "url": rel.get("html_url") or f"https://github.com/{GITHUB_USER}/{repo}",
            }
            print(f"[ok] GitHub {repo}: {rel['tag_name']}")

    z = fetch_json(f"https://zenodo.org/api/records/{ZENODO_TMT_RECORD}")
    if z and "stats" in z:
        metrics["open_science"]["zenodo_tmt_vr_views"] = int(z["stats"].get("views", 0))
        metrics["open_science"]["zenodo_tmt_vr_downloads"] = int(z["stats"].get("downloads", 0))
        print(
            f"[ok] Zenodo TMT-VR: {z['stats'].get('views')} views, "
            f"{z['stats'].get('downloads')} downloads"
        )


def merge_scholar_json(scholar_path: Path, metrics: dict, pubs_payload: dict) -> None:
    with scholar_path.open(encoding="utf-8") as f:
        raw = json.load(f)
    scholar = raw.get("value", raw)
    m = scholar.get("metrics", {})
    if m:
        gs = metrics["google_scholar"]
        gs["citations_all"] = int(m["citations"]["all"])
        gs["citations_since_2021"] = int(m["citations"]["since_2021"])
        gs["h_index_all"] = int(m["h_index"]["all"])
        gs["h_index_since_2021"] = int(m["h_index"]["since_2021"])
        gs["i10_index_all"] = int(m["i10_index"]["all"])
        gs["i10_index_since_2021"] = int(m["i10_index"]["since_2021"])
    if scholar.get("citations_per_year"):
        metrics["google_scholar"]["citations_per_year"] = scholar["citations_per_year"]
    if scholar.get("publication_count"):
        metrics["google_scholar"]["indexed_publications"] = int(scholar["publication_count"])

    existing = pubs_payload.get("publications", [])
    by_sid = {p.get("scholar_id"): p for p in existing if p.get("scholar_id")}
    by_norm = {norm_title(p["title"]): p for p in existing}

    added = 0
    for sp in scholar.get("publications", []):
        s_url = sp.get("scholar_url") or ""
        m_sid = re.search(r"citation_for_view=[^:&]+:([A-Za-z0-9_-]+)", s_url)
        sid = m_sid.group(1) if m_sid else None
        key = norm_title(sp.get("title", ""))
        cites = int(sp.get("citations") or 0)
        matched = (by_sid.get(sid) if sid else None) or by_norm.get(key)
        if matched:
            matched["citations"] = cites
            if sp.get("cited_by_url"):
                matched["cited_by_url"] = sp["cited_by_url"]
        else:
            new_id = f"pub-{len(existing) + 1:02d}"
            year = int(sp.get("year") or dt.date.today().year)
            new_entry = {
                "id": new_id,
                "scholar_id": sid,
                "bib_key": f"kourtesis{year}new{len(existing)+1}",
                "title": sp.get("title", "").strip(),
                "authors": sp.get("authors", ""),
                "year": year,
                "venue": sp.get("venue") or "Preprint / Journal",
                "type": "preprint" if "arxiv" in (sp.get("venue") or "").lower() else "journal",
                "topics": ["VR/XR & Metaverse"],
                "keywords": [],
                "citations": cites,
                "doi": None,
                "url": s_url,
                "scholar_url": s_url,
                "cited_by_url": sp.get("cited_by_url"),
                "dataset_doi": None,
                "open_access": False,
                "editors_choice": False,
                "apa": f"{sp.get('authors', '')} ({year}). {sp.get('title', '')}. {sp.get('venue', '')}.".strip(),
            }
            existing.append(new_entry)
            if sid:
                by_sid[sid] = new_entry
            by_norm[key] = new_entry
            added += 1

        # Refresh key questionnaire citation highlights
        low = (sp.get("title") or "").lower()
        if "virtual reality neuroscience questionnaire" in low:
            metrics["key_paper_citations"]["vrnq"] = cites
        elif "cybersickness in virtual reality questionnaire" in low and "german" not in low:
            metrics["key_paper_citations"]["csqvr"] = cites
        elif "validation of the gaming skills questionnaire" in low:
            metrics["key_paper_citations"]["gsq"] = cites

    existing.sort(key=lambda x: (-int(x.get("year") or 0), -int(x.get("citations") or 0), x.get("title", "")))
    pubs_payload["publications"] = existing
    pubs_payload["count"] = len(existing)
    print(f"[ok] Merged Google Scholar JSON (added {added} new publications, total {len(existing)})")


def main() -> None:
    parser = argparse.ArgumentParser(description="Sync academic metrics from free open APIs.")
    parser.add_argument("--scholar-json", type=Path, default=None, help="Optional Google Scholar JSON export to merge")
    args = parser.parse_args()

    today_iso = dt.date.today().isoformat()
    month_label = dt.date.today().strftime("%B %Y")

    metrics_path = DATA_DIR / "metrics.json"
    pubs_path = DATA_DIR / "publications.json"
    cv_path = DATA_DIR / "cv.json"

    metrics = json.loads(metrics_path.read_text(encoding="utf-8"))
    pubs_payload = json.loads(pubs_path.read_text(encoding="utf-8"))
    cv_data = json.loads(cv_path.read_text(encoding="utf-8"))

    sync_orcid(metrics)
    sync_semantic_scholar(metrics)
    sync_github_and_zenodo(metrics)

    if args.scholar_json and args.scholar_json.exists():
        merge_scholar_json(args.scholar_json, metrics, pubs_payload)

    metrics["last_synced"] = today_iso
    pubs_payload["last_synced"] = today_iso
    cv_data["last_synced"] = today_iso
    cv_data["last_updated"] = month_label

    # Keep CV Google Scholar header pill in sync
    gs = metrics["google_scholar"]
    for prof in cv_data["header"]["profiles"]:
        if prof["label"] == "Google Scholar":
            prof["value"] = f"{gs['citations_all']:,} citations · h-index {gs['h_index_all']}"

    metrics_path.write_text(json.dumps(metrics, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    pubs_path.write_text(json.dumps(pubs_payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    cv_path.write_text(json.dumps(cv_data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"[done] Updated metrics.json, publications.json, and cv.json ({today_iso})")


if __name__ == "__main__":
    main()
