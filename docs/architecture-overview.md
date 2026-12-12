# Dorak — Planned Technical Architecture & Evaluation Overview

## Technology Stack
- **Client Engine:** Unity (single C# codebase targeting iOS and Android).
- **Art & UI Pipeline:** Aseprite (2D sprites/UI elements) and Blender (3D hub/cabinet assets where needed).
- **Backend & Networking:** Provider choice, network authority model, supported OS matrix, and performance budgets will be benchmarked and frozen during WP2.

## Modular Layer Separation
To keep the two essential games easy to test and leave room for optional titles, the planned Unity client separates four layers:

1. **Presentation & Localisation Layer:** Screen navigation, Arabic/English string tables, RTL layout handling, and mixed Arabic/Latin text rendering (e.g., Arabic UI alongside English usernames or room codes).
2. **Accounts & Persistent Chat Layer:** Player identity, persistent group chats, and invite card triggers.
3. **Shared Social State Layer:** Authoritative transitions across `GroupChat` -> `Party` -> `GameLobby` -> `Match`, enforcing party privacy, capacity validation, leader handover, reconnects, and cross-game continuity.
4. **Pluggable Game-Rule Modules:** Isolated rule engines (starting with Estimation and Go Fish) unit-tested independently from UI before multi-device network integration.

## Formative Evaluation Plan (WP4)
- **Participants:** 12 adult Egyptian university students (18–24) recruited as three existing friendship groups of four (IRB approved 16 November 2026).
- **Scenarios:** Both 4-friend sessions and 2-friend sessions with empty seats filled by consenting study participants, plus scripted fault cases (capacity mismatch, expired invite, leader transfer, disconnect/reconnect).
- **Measures:** Observed group task completion, pseudonymous join/switch event logs, and brief exploratory post-session ratings and semi-structured interviews distinguishing functional usability from perceived social connection.
