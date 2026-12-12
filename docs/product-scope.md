# Dorak — Product Scope & Design Baseline

## Target Audience
- Egyptian university friends aged roughly 18–24.
- Designed first for remote play on individual smartphones (iOS and Android), while also working smoothly when friends sit together in the same room.
- A four-person friendship group must have a complete, enjoyable session without depending on a large public player base.

## Confirmed First-Release Features
1. **Two essential games:** Estimation and Go Fish. WP2 confirms their rule variants. Two further games are optional if both essential games pass their rules, party and device checks. Future titles appear disabled in the game hub.
2. **Persistent Group Chats & Invites:** Users can message inside persistent group chats and drop a game invite card that opens a shared lobby.
3. **Persistent Invite-Only Parties:** Parties stay intact across matches and support joining via invite link or room code.
4. **Leader-Controlled Seat Filling:** Parties are invite-only by default. If fewer than four friends are present (e.g., two friends), the party leader can explicitly opt to fill empty seats with real players while keeping existing friends together.
5. **Capacity Enforcement:** Each game enforces its valid player count and explains clearly when the current party size cannot start a chosen title.
6. **Communication & Presentation:** Party text chat across games, quick in-game reactions, and bilingual Arabic/English UI with Egyptian phrasing and humour.

## Out of Scope / Post-Release
- Voice calls (deferred post-release).
- TV casting (excluded from the phone-first prototype scope).
- Commercial app-store launch, monetisation, and long-term progression systems (outside the short academic evaluation).

## Decisions to Finalise in WP2
- Confirm the essential rule variants and review two optional titles after the core tests pass.
- Exact state boundaries between group-chat membership, active party, waiting lobby, and match participants.
- Invitation expiry, full-room feedback, readiness checks, leader handover, disconnect/reconnect handling, and stranger-chat moderation controls (mute/block/report).
