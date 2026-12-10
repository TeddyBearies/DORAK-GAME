# Dorak — An Egyptian Social Gaming App for University Friends

<p align="left">
  <img alt="Module" src="https://img.shields.io/badge/Module-KH6002CMD%20Project%20Discovery-1C2B39?style=flat-square" />
  <img alt="Engine" src="https://img.shields.io/badge/Engine-Unity%20(iOS%20%26%20Android)-B14A24?style=flat-square" />
  <img alt="Ethics" src="https://img.shields.io/badge/IRB%20Ethics-Approved%20(16%20Nov%202026)-2E7D32?style=flat-square" />
  <img alt="Status" src="https://img.shields.io/badge/Phase-Portfolio%20Submission-37474F?style=flat-square" />
</p>

**Student:** Hassan Ahmed Rasmy (`2400144`)  
**Supervisor:** Dr. Marwa  
**Module Leader:** Dr. Nada GabAllah  
**Institution:** School of Computing — Coventry University / TKH (`KH6002CMD`)

---

## About Dorak

**Dorak** is a mobile social gaming prototype (iPhone and Android) designed for Egyptian university friendship groups aged roughly 18–24. It combines familiar Egyptian Arabic/English presentation and social card/party games with a persistent social flow so friends can join from a group chat, finish a match, and switch straight into another game without rebuilding their party every time.

### Research Question
> *How effectively can a locally tailored mobile social gaming prototype help Egyptian university friends join, play, and switch between games while keeping their group together?*

---

## Core Scope (Planned First Release)

- **Four playable games:** **Estimation** and **Go Fish** confirmed, with two additional titles and exact rule variants locked during WP2 (future titles appear disabled in the hub).
- **Persistent group chats & lobby invites:** Send a game invite directly inside a group chat and join a waiting lobby with one tap.
- **Persistent invite-only parties:** Friends join by link or room code and stay together automatically across games.
- **Optional seat filling:** Two friends can play together and let the party leader explicitly enable filling empty seats with real players while keeping existing friends on the same table.
- **Capacity checks & bilingual UI:** Clear Arabic/English explanations when a party size does not fit a selected game, plus party text chat and quick in-game reactions.
- **Out of scope for prototype:** Voice calls (deferred post-release) and TV casting.

---

## Repository Structure

```text
DORAK-GAME/
├── README.md
├── deliverables/
│   ├── Dorak_Final_Portfolio.pdf      # Complete 18-page KH6002CMD Portfolio (submission copy)
│   └── Dorak_Gantt_Chart.pdf          # Standalone 24-week project plan Gantt chart
├── portfolio/                         # Editable LaTeX source (Overleaf / Tectonic ready)
│   ├── main.tex
│   ├── metadata.tex
│   ├── references.bib                 # 13 verified IEEE references (8 peer-reviewed + 5 context)
│   ├── work-packages.tex
│   ├── gantt.tex
│   └── chapters/
│       ├── 00-declarations.tex
│       ├── 01-proposal.tex            # ~500 words (20%)
│       ├── 02-literature-review.tex   # ~1,500 words (50%)
│       ├── 03-methodology.tex         # ~1,000 words (30%)
│       ├── 04-ai-declaration.tex
│       └── appendices.tex
└── docs/
    ├── product-scope.md               # Confirmed scope, social flow rules, and open WP2 decisions
    └── architecture-overview.md       # Planned Unity modular architecture & evaluation overview
```

---

## 24-Week Project Roadmap

| WP | Work Package | Key Deliverables / Gates | Weeks |
|---|---|---|---|
| **WP1** | Research & Ethics | Literature baseline, study protocol, IRB approval *(approved 16 Nov 2026)* | 1–4 |
| **WP2** | Requirements & Design | Lock remaining 2 games & rules, social state machine, UI/RTL specs, backend choice | 5–8 |
| **WP3** | Implementation | Shared social foundation, 1-game MVP (Week 12), 4-game integration (Week 16) | 9–16 |
| **WP4** | Testing & Evaluation | Multi-device & RTL checks, 12-participant friend-group formative study | 15–20 |
| **WP5** | Write-up & Handover | Analysis, reproducibility audit, final dissertation & artefact handover | 19–24 |

---

## Building the Portfolio PDF from Source

The LaTeX portfolio compiles cleanly with **Tectonic** or **Overleaf** (`pdfLaTeX` + `BibTeX`):

```bash
cd portfolio
tectonic main.tex
```

*(Note: The personal IRB approval email screenshot is included in the private Moodle submission PDF and omitted from this public repository for privacy; `portfolio/chapters/appendices.tex` handles this gracefully during compilation.)*
