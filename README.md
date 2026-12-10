<div align="center">

<img src="assets/dorak-logo.png" alt="Dorak — دورك" width="340" />

<h3>An Egyptian Social Gaming App for University Friends</h3>

<p>
  <a href="deliverables/Dorak_Final_Portfolio.pdf"><img alt="Portfolio PDF" src="https://img.shields.io/badge/Portfolio-Final%20PDF%20(18%20pp.)-B14A24?style=for-the-badge" /></a>
  <img alt="Module" src="https://img.shields.io/badge/KH6002CMD-Project%20Discovery-1C2B39?style=for-the-badge" />
  <img alt="Platform" src="https://img.shields.io/badge/Unity-iOS%20%26%20Android-263238?style=for-the-badge" />
  <img alt="IRB Ethics" src="https://img.shields.io/badge/IRB%20Ethics-Approved%20(16%20Nov%202026)-2E7D32?style=for-the-badge" />
</p>

<p>
  <a href="#overview">Overview</a> •
  <a href="#visual-direction">Visual Direction</a> •
  <a href="#social--gameplay-flow">Session Flow</a> •
  <a href="#planned-release-scope">Scope</a> •
  <a href="#24-week-project-plan">Project Plan</a> •
  <a href="#repository-structure">Files &amp; Build</a>
</p>

</div>

---

## Overview

**Dorak** (*دورك* — "your turn") is a planned Unity mobile social gaming prototype built for Egyptian university friends aged roughly **18–24**. Instead of forcing a small group of friends to rebuild rooms and resend links every time they switch games, Dorak keeps the friendship group together across persistent group chats, invite-only parties, optional seat filling, and bilingual Arabic/English screens.

> **Research Question:**  
> *How effectively can a locally tailored mobile social gaming prototype help Egyptian university friends join, play, and switch between games while keeping their group together?*

| Field | Details |
| :--- | :--- |
| **Student** | Hassan Ahmed Rasmy (`2400144`) |
| **Supervisor** | Dr. Marwa |
| **Module Leader** | Dr. Nada GabAllah |
| **Module** | `KH6002CMD` Project Discovery — School of Computing |
| **Ethics Status** | Institutional IRB Approved (`16 November 2026`) |

---

## Visual Direction

<div align="center">
  <img src="assets/go-fish-concept.jpg" alt="Dorak — Go Fish pixel-art Egyptian café table concept" width="760" />
  <br />
  <sub><em>Visual direction concept (Go Fish): warm Egyptian café-table pixel art paired with Arabic/English UI and the gold pixel <strong>دورك DORAK</strong> identity.</em></sub>
</div>

---

## Social & Gameplay Flow

Dorak separates four distinct state layers (**Group Chat → Party → Lobby → Match**) so a friendship group never silently splits when switching titles, handling capacity limits, or filling empty seats:

```mermaid
flowchart LR
    A["Persistent Group Chat<br/>(Drop Game Invite)"] --> B["Invite-Only Party<br/>(Join via Link / Code)"]
    B --> C{"Party Size<br/>Fits Game?"}
    C -- "No" --> D["Clear Arabic/English<br/>Capacity Explanation"]
    D --> B
    C -- "2 Friends +<br/>Leader Toggle On" --> E["Optional Seat Fill<br/>(Real Players Join)"]
    C -- "Yes (e.g. 4 Friends)" --> F["Game Waiting Lobby"]
    E --> F
    F --> G["Active Match Loop<br/>(Estimation / Go Fish / +2)"]
    G --> H["Post-Match Hub<br/>(Party Stays Intact)"]
    H -- "Switch Game" --> C
    H -- "Rematch" --> F
```

---

## Planned Release Scope

| Pillar | What's Included in the Prototype |
| :--- | :--- |
| **Launch Games (4)** | **Estimation** and **Go Fish** confirmed; two additional titles and all rule variants frozen in WP2 (future titles shown disabled). |
| **Persistent Parties** | Invite-only by default (join by link or room code); stays intact automatically between games. |
| **Optional Seat Filling** | Two friends can play together and let the party leader explicitly opt into filling empty seats with real players while staying on the same table. |
| **Chat & Reactions** | Persistent group chats with one-tap lobby invites, cross-game party text chat, and quick in-game reactions *(voice calls deferred post-release)*. |
| **Bilingual Arabic/English UI** | Egyptian phrasing and humour for casual reactions; plain, tested Arabic/English wording and verified RTL rendering for high-stakes controls. |
| **Formative Evaluation** | IRB-approved study with 12 adult Egyptian university students (`3 × 4` friendship groups) combining observed group tasks, pseudonymous event logs, and PXI-informed feedback. |

---

## 24-Week Project Plan

<div align="center">
  <img src="assets/gantt-chart.png" alt="Dorak 24-Week Project Gantt Chart" width="740" />
</div>

| WP | Package | Core Tasks | Gate / Output | Weeks |
| :--- | :--- | :--- | :--- | :---: |
| **WP1** | Research & Ethics | Literature synthesis (13 IEEE sources), scope, protocol, IRB submission | Evidence map; **IRB approved** | 1–4 |
| **WP2** | Requirements & Design | Lock remaining 2 games & rules, social state machine, RTL UI, backend choice | Requirements & design baseline | 5–8 |
| **WP3** | Implementation | Shared accounts/chat/party foundation; Game 1 MVP (W12); Games 2–4 (W16) | 4-game prototype & test evidence | 9–16 |
| **WP4** | Testing & Evaluation | Multi-device & Arabic RTL checks; 12-participant friend-group study | Evaluation results & limitations | 15–20 |
| **WP5** | Write-up & Handover | Analysis, reproducibility audit, final dissertation & artefact handover | Dissertation & handover | 19–24 |

---

## Repository Structure

```text
DORAK-GAME/
├── README.md
├── assets/                            # Approved gold pixel logo, visual concept & Gantt graphic
│   ├── dorak-logo.png
│   ├── go-fish-concept.jpg
│   └── gantt-chart.png
├── deliverables/                      # Compiled submission PDFs
│   ├── Dorak_Final_Portfolio.pdf      # Complete 18-page KH6002CMD Portfolio
│   └── Dorak_Gantt_Chart.pdf          # Standalone 24-week Gantt chart
├── portfolio/                         # Editable LaTeX source (Overleaf / Tectonic ready)
│   ├── main.tex
│   ├── metadata.tex
│   ├── references.bib                 # 13 verified IEEE references (8 peer-reviewed + 5 context)
│   ├── work-packages.tex
│   ├── gantt.tex
│   └── chapters/
│       ├── 00-declarations.tex        # Originality, Copyright & Ethical Engagement
│       ├── 01-proposal.tex            # ~500 words (20%)
│       ├── 02-literature-review.tex   # ~1,500 words (50%)
│       ├── 03-methodology.tex         # ~1,000 words (30%)
│       ├── 04-ai-declaration.tex      # Required Generative AI Disclosure Table
│       └── appendices.tex             # Appendices A (Gantt), B (GitHub), C (IRB)
└── docs/                              # Clean product scope & Unity architecture specifications
    ├── product-scope.md
    └── architecture-overview.md
```

---

## Building the Portfolio from LaTeX Source

Compile locally with **[Tectonic](https://tectonic-typesetting.github.io/)** or upload `portfolio/` to **Overleaf** (`pdfLaTeX` + `BibTeX`):

```bash
cd portfolio
tectonic main.tex
```
