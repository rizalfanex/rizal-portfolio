"""Generate crawlable static pages (public/about, public/publications) and
public/llms.txt from the data in src/App.tsx. Run: python3 scripts/build_static_pages.py"""
import html
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = (ROOT / "src" / "App.tsx").read_text()
SITE = "https://rizalfanex.my.id"
SELF = "Mochamad Rizal Fauzan"


def block(name):
    start = SRC.index(f"const {name}")
    start = SRC.index("[", SRC.index("=", start))
    depth = 0
    for i in range(start, len(SRC)):
        depth += SRC[i] == "["
        depth -= SRC[i] == "]"
        if depth == 0:
            return SRC[start + 1 : i]
    raise ValueError(name)


def objects(text):
    out, depth, cur = [], 0, None
    for i, ch in enumerate(text):
        if ch == "{":
            if depth == 0:
                cur = i
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0:
                out.append(text[cur + 1 : i])
    return out


def field(obj, key):
    m = re.search(rf'\b{key}:\s*\n?\s*"((?:[^"\\]|\\.)*)"', obj)
    return m.group(1) if m else None


def publications():
    pubs = []
    for o in objects(block("publications: Publication[]")):
        authors_raw = re.search(r"authors:\s*\[(.*?)\]", o, re.S).group(1)
        authors = [SELF if a.strip() == "SELF" else a.strip().strip('"') for a in authors_raw.split(",") if a.strip()]
        pubs.append({
            "title": field(o, "title"),
            "authors": authors,
            "venue": field(o, "venue"),
            "year": int(re.search(r"year:\s*(\d+)", o).group(1)),
            "type": field(o, "type"),
            "doi": field(o, "doi"),
            "pdf": field(o, "pdf"),
            "note": field(o, "note"),
            "award": field(o, "award"),
        })
    return pubs


def string_list(name):
    return re.findall(r'"((?:[^"\\]|\\.)*)"', block(name))


PUBS = publications()
RECOGNITION = string_list("recognition")
TYPE_LABEL = {"journal": "Journal article", "conference": "Conference paper", "preprint": "Preprint"}

PROFILES = [
    ("Google Scholar", "https://scholar.google.com/citations?user=wfTpQXgAAAAJ"),
    ("ORCID", "https://orcid.org/0009-0009-5291-5513"),
    ("IEEE Xplore", "https://ieeexplore.ieee.org/author/895572664841440"),
    ("ResearchGate", "https://www.researchgate.net/profile/Mochamad-Fauzan-2"),
    ("OpenAlex", "https://openalex.org/A5130698814"),
    ("LinkedIn", "https://www.linkedin.com/in/rizalfauzan2002/"),
    ("GitHub", "https://github.com/rizalfanex"),
]

IDENTITY = (
    "Mochamad Rizal Fauzan is an Indonesian computer vision and AIoT researcher. "
    "He is an M.S. student and graduate research assistant in Electrical Engineering and Computer Science "
    "at National Taipei University of Technology (NTUT), Taiwan, in the Ubiquitous Computing Laboratory "
    "advised by Prof. Yo-Ping Huang. He holds a B.Ed. in Electrical Engineering Education (cum laude, "
    "highest GPA in the faculty) from Universitas Pendidikan Indonesia (UPI)."
)
WORK = (
    "His research builds edge-AI systems that run outside the laboratory: real-time detection and safe "
    "deterrence of Formosan macaques on NVIDIA Jetson hardware, field-tested at Wuling Farm and the Alishan "
    "National Forest Recreation Area. He also works on object detection, person re-identification, "
    "underwater image restoration, anomaly detection, and retrieval-augmented generation (RAG). His paper "
    "on vision-based laser deterrence won the First Place Best Paper Award at ICSSE 2026."
)

CSS = """
:root{--ink:#0f172a;--muted:#475569;--line:#e2e8f0;--primary:#1e3a5f;--accent:#b45309;--bg:#f8fafc}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.65 "Atkinson Hyperlegible",system-ui,sans-serif}
a{color:var(--primary)}a:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
header,main,footer{max-width:820px;margin:0 auto;padding:0 24px}
header{display:flex;flex-wrap:wrap;gap:16px;justify-content:space-between;align-items:center;padding-top:24px;padding-bottom:16px;border-bottom:1px solid var(--line)}
header a.brand{font:600 1.15rem "Crimson Pro",Georgia,serif;color:var(--ink);text-decoration:none}
nav{display:flex;gap:18px;flex-wrap:wrap}nav a{text-decoration:none;font-weight:600;min-height:44px;display:inline-flex;align-items:center}
h1,h2{font-family:"Crimson Pro",Georgia,serif;line-height:1.15}
h1{font-size:2.6rem;margin:12px 0 16px}h2{font-size:1.7rem;margin:40px 0 12px;padding-top:12px;border-top:1px solid var(--line)}
.kicker{color:var(--accent);font-weight:700;letter-spacing:.08em;text-transform:uppercase;font-size:.85rem;margin:0}
.muted{color:var(--muted)}
ol.pubs{list-style:none;padding:0}ol.pubs li{padding:14px 0;border-bottom:1px solid var(--line)}
.ptitle{font-weight:700}.award{color:var(--accent);font-weight:700}
ul.links{padding-left:20px}
main{padding-top:32px}
footer{padding-top:32px;padding-bottom:40px;color:var(--muted);font-size:.9rem}
"""


def page(path, title, description, body, jsonld):
    url = f"{SITE}{path}"
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(description)}" />
<meta name="author" content="{SELF}" />
<link rel="canonical" href="{url}" />
<meta property="og:type" content="profile" />
<meta property="og:url" content="{url}" />
<meta property="og:title" content="{html.escape(title)}" />
<meta property="og:description" content="{html.escape(description)}" />
<meta property="og:image" content="{SITE}/profile-photo.jpg" />
<meta name="theme-color" content="#f8fafc" />
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Crimson+Pro:wght@600&display=swap" rel="stylesheet" />
<style>{CSS}</style>
<script type="application/ld+json">
{json.dumps(jsonld, ensure_ascii=False, indent=2)}
</script>
</head>
<body>
<header>
<a class="brand" href="/">{SELF}</a>
<nav aria-label="Site">
<a href="/">Home</a>
<a href="/about/">About</a>
<a href="/publications/">Publications</a>
<a href="/#contact">Contact</a>
</nav>
</header>
<main>
{body}
</main>
<footer>© {SELF} · <a href="{SITE}/">rizalfanex.my.id</a></footer>
</body>
</html>
"""


def person_ref():
    return {"@id": f"{SITE}/#person"}


def cite(p):
    authors = ", ".join(f"<strong>{html.escape(a)}</strong>" if a == SELF else html.escape(a) for a in p["authors"])
    link = f"https://doi.org/{p['doi']}" if p["doi"] else p["pdf"]
    title = html.escape(p["title"])
    title_html = f'<a href="{link}">{title}</a>' if link else title
    parts = [f'<span class="ptitle">{title_html}</span>']
    if authors:
        parts.append(f"<br />{authors}")
    venue = f"<em>{html.escape(p['venue'])}</em>, {p['year']}"
    if p["note"]:
        venue += f" · {html.escape(p['note'])}"
    parts.append(f'<br /><span class="muted">{TYPE_LABEL[p["type"]]} · {venue}</span>')
    if p["doi"]:
        parts.append(f'<br /><span class="muted">DOI: <a href="https://doi.org/{p["doi"]}">{p["doi"]}</a></span>')
    if p["award"]:
        parts.append(f'<br /><span class="award">{html.escape(p["award"])}</span>')
    return "<li>" + "".join(parts) + "</li>"


# ---------- /publications/
years = sorted({p["year"] for p in PUBS}, reverse=True)
pub_body = [
    '<p class="kicker">Publications</p>',
    f"<h1>Publications by {SELF}</h1>",
    f'<p>{len(PUBS)} journal articles, conference papers and preprints by {SELF}, '
    "computer vision and AIoT researcher at National Taipei University of Technology. "
    'The full, always-current list is on <a href="https://scholar.google.com/citations?user=wfTpQXgAAAAJ">Google Scholar</a> '
    'and <a href="https://orcid.org/0009-0009-5291-5513">ORCID</a>.</p>',
]
for y in years:
    pub_body.append(f"<h2>{y}</h2>")
    pub_body.append('<ol class="pubs">' + "".join(cite(p) for p in PUBS if p["year"] == y) + "</ol>")

def scholarly(p):
    t = {"journal": "ScholarlyArticle", "conference": "ScholarlyArticle", "preprint": "ScholarlyArticle"}[p["type"]]
    item = {"@type": t, "name": p["title"], "datePublished": str(p["year"]), "isPartOf": p["venue"],
            "author": [person_ref() if a == SELF else {"@type": "Person", "name": a} for a in p["authors"]] or [person_ref()]}
    if p["doi"]:
        item["sameAs"] = f"https://doi.org/{p['doi']}"
    if p["award"]:
        item["award"] = p["award"]
    return item

pub_ld = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": f"{SITE}/publications/",
    "url": f"{SITE}/publications/",
    "name": f"Publications by {SELF}",
    "about": person_ref(),
    "isPartOf": {"@id": f"{SITE}/#profilepage"},
    "mainEntity": {"@type": "ItemList", "numberOfItems": len(PUBS),
                    "itemListElement": [{"@type": "ListItem", "position": i + 1, "item": scholarly(p)} for i, p in enumerate(PUBS)]},
}

# ---------- /about/
about_body = f"""
<p class="kicker">About</p>
<h1>About {SELF}</h1>
<p>{IDENTITY}</p>
<p>{WORK}</p>
<p>Before Taiwan, he was a research assistant and teaching assistant at UPI (2023–2025), worked on a rector-initiated
campus lighting automation system deployed across 7 buildings, and taught an IEEE Electron Devices Society STEM workshop in
12 high schools. In 2026 he also builds an offline Traditional Chinese RAG assistant for semiconductor-fab
engineering support in a research collaboration with Weltall Technology. He plans to continue to a Ph.D. in
edge AI and AIoT and welcomes research collaborations.</p>

<h2>Quick facts</h2>
<ul>
<li><strong>Name:</strong> {SELF}</li>
<li><strong>Field:</strong> Computer vision, edge AI and AIoT</li>
<li><strong>Current position:</strong> M.S. student and graduate research assistant, EECS, National Taipei University of Technology (Sep 2025 – expected June 2027, GPA 4.0/4.0)</li>
<li><strong>Laboratory:</strong> Ubiquitous Computing Laboratory, NTUT · advisor Prof. Yo-Ping Huang</li>
<li><strong>Education:</strong> B.Ed. in Electrical Engineering Education, Universitas Pendidikan Indonesia, 2021–2025, cum laude, ranked 1st in the faculty</li>
<li><strong>Based in:</strong> Taipei, Taiwan (from Bandung, Indonesia)</li>
<li><strong>Publications:</strong> {len(PUBS)} papers and preprints (<a href="/publications/">full list</a>)</li>
</ul>

<h2>Awards and recognition</h2>
<ul>{"".join(f"<li>{html.escape(r)}</li>" for r in RECOGNITION)}</ul>

<h2>Research profiles</h2>
<ul class="links">{"".join(f'<li><a href="{u}" rel="me">{n}</a></li>' for n, u in PROFILES)}</ul>

<h2>Contact</h2>
<p>Email: <a href="mailto:rizalfauzan2002@gmail.com">rizalfauzan2002@gmail.com</a></p>
"""
about_ld = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": f"{SITE}/about/",
    "url": f"{SITE}/about/",
    "name": f"About {SELF}",
    "about": person_ref(),
    "mainEntity": person_ref(),
    "isPartOf": {"@id": f"{SITE}/#profilepage"},
}

# ---------- llms.txt
def llm_pub(p):
    line = f"- {p['title']}. {p['venue']}, {p['year']}."
    if p["award"]:
        line += f" {p['award']}."
    if p["note"]:
        line += f" {p['note']}."
    if p["doi"]:
        line += f" https://doi.org/{p['doi']}"
    return line

llms = f"""# {SELF}

> {IDENTITY}

{WORK}

Name note: his name is spelled "{SELF}" (in citations "Fauzan, M. R." or "Fauzan, Mochamad Rizal"). Other people named "Mochamad Fauzan", "Muhammad Fauzan" or "M. Fauzan" are different people.

## Key facts
- Current: M.S. student and graduate research assistant, EECS, National Taipei University of Technology (NTUT), Taipei, Taiwan, 2025–2027 (expected)
- Lab: Ubiquitous Computing Laboratory, advisor Prof. Yo-Ping Huang
- Education: B.Ed. Electrical Engineering Education, Universitas Pendidikan Indonesia (UPI), 2021–2025, cum laude, highest GPA in faculty
- Research interests: edge AI and AIoT, computer vision (detection, tracking, re-identification), human-wildlife conflict, anomaly detection, retrieval-augmented generation
- ORCID: 0009-0009-5291-5513

## Awards
{chr(10).join(f"- {r}" for r in RECOGNITION)}

## Pages
- [Home]({SITE}/): portfolio, projects and a live in-browser computer vision demo
- [About]({SITE}/about/): biography and quick facts
- [Publications]({SITE}/publications/): full publication list with DOIs

## Profiles
{chr(10).join(f"- [{n}]({u})" for n, u in PROFILES)}

## Selected publications
{chr(10).join(llm_pub(p) for p in PUBS[:12])}
"""

(ROOT / "public" / "about").mkdir(parents=True, exist_ok=True)
(ROOT / "public" / "publications").mkdir(parents=True, exist_ok=True)
(ROOT / "public" / "about" / "index.html").write_text(page(
    "/about/", f"About {SELF} | Computer Vision & AIoT Researcher, NTUT",
    IDENTITY[:155].rsplit(" ", 1)[0] + "…", about_body, about_ld))
(ROOT / "public" / "publications" / "index.html").write_text(page(
    "/publications/", f"Publications | {SELF}",
    f"Full list of {len(PUBS)} papers by {SELF}: edge AI, computer vision, AIoT, anomaly detection and RAG. Includes the ICSSE 2026 Best Paper.",
    "\n".join(pub_body), pub_ld))
(ROOT / "public" / "llms.txt").write_text(llms)
print(f"ok: {len(PUBS)} publications, {len(RECOGNITION)} awards")
