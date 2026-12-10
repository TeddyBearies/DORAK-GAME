<div align="center">

<br />

<img src="assets/dorak-logo.png" alt="Dorak — دورك" width="310" />

<h3>Your turn. Same crew. Next game.</h3>
<p><em>An Egyptian social card &amp; party gaming app for university friends — built in Unity for iOS &amp; Android.</em></p>

<p>
  <a href="deliverables/Dorak_Final_Portfolio.pdf"><img alt="Read Portfolio PDF" src="https://img.shields.io/badge/Read_Portfolio-PDF_(18_pp.)-d99b26?style=flat-square&labelColor=1c1917" /></a>
  <a href="deliverables/Dorak_Gantt_Chart.pdf"><img alt="Gantt Chart" src="https://img.shields.io/badge/Project_Plan-24_Weeks-1f6f50?style=flat-square&labelColor=1c1917" /></a>
  <a href="portfolio/main.tex"><img alt="LaTeX Source" src="https://img.shields.io/badge/LaTeX-Source-b45309?style=flat-square&labelColor=1c1917" /></a>
  <img alt="IRB Approved" src="https://img.shields.io/badge/IRB_Ethics-Approved-2e7d32?style=flat-square&labelColor=1c1917" />
</p>

<br />

<img src="assets/go-fish-concept.jpg" alt="Dorak — Go Fish Egyptian café-table visual concept" width="760" />
<br />
<sub><em>Visual direction concept (Go Fish) — warm Egyptian café-table pixel art with bilingual Arabic/English UI.</em></sub>

<br /><br />
<img src="assets/divider.svg" alt="" width="100%" />

</div>

## The Problem Dorak Solves

Four friends finish a round of **Estimation**. Someone calls for **Go Fish** next. In most mobile apps, that simple switch turns into rebuilding a room, pasting a new link into WhatsApp, and waiting for half the group to find their way back.

**Dorak** (*دورك* — *"your turn"*) is designed around that exact gap between games. It brings the feel of an Egyptian *ahwa* table to mobile—combining Egyptian phrasing, familiar card and party games, persistent group chats, and invite-only parties that stay intact from one match to the next.

> [!NOTE]
> **Research Question**  
> *How effectively can a locally tailored mobile social gaming prototype help Egyptian university friends join, play, and switch between games while keeping their group together?*

---

## Launch Cabinet (4 Games)

| Slot | Title | Status | Role in Prototype |
| :---: | :--- | :---: | :--- |
| **01** | **Estimation** | `Confirmed` | Core 4-player Egyptian trick-taking card game |
| **02** | **Go Fish** | `Confirmed` | Light, fast card game for mixed-skill friend groups |
| **03** | *To be locked in WP2* | `Planned` | Selected & rules frozen before WP3 implementation |
| **04** | *To be locked in WP2* | `Planned` | Selected & rules frozen before WP3 implementation |

### What Makes the Flow Work
- **One tap from chat to table:** Drop a game invite straight into a persistent group chat to open a shared lobby.
- **Parties that stick:** Join by link or code; finish one game and roll into the next without losing anyone.
- **Play as 2 or 4:** Parties stay invite-only by default, with a clear leader toggle to fill empty seats with real players while keeping friends together.
- **Bilingual Arabic / English UI:** Playful Egyptian tone for quick reactions, crystal-clear RTL-tested wording for privacy toggles and game capacity limits *(voice calls deferred post-release)*.

---

## Session Flow

```mermaid
flowchart LR
    A["💬 Group Chat Invite"] --> B["👥 Invite-Only Party"]
    B --> C{"Fits Game?"}
    C -- "No" --> D["⚠️ Clear Capacity Message"] --> B
    C -- "2 Friends + Autofill" --> E["🪑 Fill Empty Seats"] --> F["🎮 Game Lobby"]
    C -- "Yes" --> F
    F --> G["🃏 Active Match"] --> H["🔁 Post-Match Hub"]
    H -- "Switch Game" --> C
    H -- "Rematch" --> F
```

---

## 24-Week Roadmap

<div align="center">
  <img src="assets/gantt-chart.png" alt="Dorak 24-Week Project Gantt Chart" width="740" />
</div>

---

## Repository

| Folder | Contents |
| :--- | :--- |
| [`deliverables/`](deliverables/) | [Final Portfolio PDF](deliverables/Dorak_Final_Portfolio.pdf) and [Gantt Chart PDF](deliverables/Dorak_Gantt_Chart.pdf) |
| [`portfolio/`](portfolio/) | Editable LaTeX source (`main.tex`, chapters, IEEE bibliography, and Gantt chart) |
| [`docs/`](docs/) | [Product Scope](docs/product-scope.md) and [Architecture Overview](docs/architecture-overview.md) |
| [`assets/`](assets/) | Gold pixel logo, Go Fish concept art, and Gantt chart graphic |

<details>
<summary><strong>Academic Info &amp; Building the Portfolio from Source</strong></summary>

<br />

- **Module:** `KH6002CMD` Project Discovery — School of Computing
- **Student:** Hassan Ahmed Rasmy (`2400144`)
- **Supervisor:** Dr. Marwa · **Module Leader:** Dr. Nada GabAllah
- **Ethics:** Institutional IRB Approved (`16 November 2026`) — 12-participant formative study (`3 × 4` Egyptian university friend groups)

```bash
cd portfolio
tectonic main.tex
```

</details>

<div align="center">
  <br />
  <img src="assets/divider.svg" alt="" width="100%" />
  <sub><em>Dorak (دورك) — Built with Unity, Aseprite &amp; Blender · KH6002CMD 2026</em></sub>
</div>
