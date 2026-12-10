<p align="center">
  <img src="assets/dorak-logo.png" alt="Dorak — دورك" width="280" />
</p>

<h3 align="center">An Egyptian Social Gaming App for University Friends</h3>

<p align="center">
  <strong>KH6002CMD Project Discovery</strong> · Hassan Ahmed Rasmy (<code>2400144</code>) · Supervisor: Dr. Marwa · IRB Approved (16 Nov 2026)
</p>

<p align="center">
  <a href="deliverables/Dorak_Final_Portfolio.pdf"><strong>Read Final Portfolio (PDF)</strong></a> ·
  <a href="deliverables/Dorak_Gantt_Chart.pdf">Gantt Chart (PDF)</a> ·
  <a href="portfolio/main.tex">LaTeX Source</a> ·
  <a href="docs/product-scope.md">Product Scope</a>
</p>

---

**Dorak** (*دورك* — "your turn") is a Unity mobile social gaming prototype (iOS & Android) designed for Egyptian university friendship groups aged 18–24. Instead of making friends rebuild rooms and resend links every time they switch games, Dorak keeps the party intact across persistent group chats, invite-only parties, optional seat filling, and bilingual Arabic/English screens.

> **Research Question:** *How effectively can a locally tailored mobile social gaming prototype help Egyptian university friends join, play, and switch between games while keeping their group together?*

<p align="center">
  <img src="assets/go-fish-concept.jpg" alt="Dorak — Go Fish visual concept" width="720" />
  <br />
  <sub><em>Visual direction concept (Go Fish) — pixel-art Egyptian café table with bilingual UI.</em></sub>
</p>

## Planned Scope

- **Four launch games:** **Estimation** and **Go Fish** confirmed; two remaining titles and exact rules frozen in WP2.
- **Persistent group flow:** Group-chat invites open a waiting lobby; invite-only parties join by link or code and stay together across games.
- **Optional seat filling:** Two friends can play together and let the party leader opt into filling empty seats with real players without splitting the group.
- **Bilingual Arabic/English UI:** Egyptian phrasing for quick reactions, clear capacity explanations when a party size doesn't fit a game, and verified RTL rendering *(voice calls deferred post-release)*.
- **Evaluation:** IRB-approved formative study with 12 adult Egyptian university students (`3 × 4` friend groups) combining group task observation, pseudonymous event logs, and PXI-informed feedback.

## Session Flow

```mermaid
flowchart LR
    A[Group Chat Invite] --> B[Invite-Only Party]
    B --> C{Fits Game?}
    C -- No --> D[Capacity Message] --> B
    C -- "2 Friends + Autofill" --> E[Fill Empty Seats] --> F[Game Lobby]
    C -- Yes --> F
    F --> G[Active Match] --> H[Post-Match Hub]
    H -- Switch Game --> C
    H -- Rematch --> F
```

## 24-Week Project Plan

<p align="center">
  <img src="assets/gantt-chart.png" alt="Dorak 24-Week Project Gantt Chart" width="720" />
</p>

## Repository Contents

- [`deliverables/`](deliverables/) — Final submission PDF ([`Dorak_Final_Portfolio.pdf`](deliverables/Dorak_Final_Portfolio.pdf)) and standalone Gantt chart ([`Dorak_Gantt_Chart.pdf`](deliverables/Dorak_Gantt_Chart.pdf)).
- [`portfolio/`](portfolio/) — Complete editable LaTeX source (`main.tex`, `chapters/`, `references.bib`, `gantt.tex`, `work-packages.tex`).
- [`docs/`](docs/) — Clean [`product-scope.md`](docs/product-scope.md) and [`architecture-overview.md`](docs/architecture-overview.md).
- [`assets/`](assets/) — Approved gold pixel logo, Go Fish visual concept, and Gantt chart graphic.

### Building the PDF from Source

```bash
cd portfolio
tectonic main.tex
```
