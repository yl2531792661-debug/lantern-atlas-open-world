# The Lantern Atlas — 6 Districts · 12 Landmarks · 96 Relics · 16 Kinds · 6 Tide Bells · 8 Errands

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/yl2531792661-debug/lantern-atlas-open-world/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/yl2531792661-debug/lantern-atlas-open-world/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

A complete, original open-world game in one static page. You are the last
lantern-keeper of a drowned atlas: cross a **3400×2500 world** of
**6 districts** on foot or by lantern-cart, carry **8 chained errands**
between **12 landmarks**, gather **96 relics of 16 kinds**, and ring
**6 tide bells**.

## The tide layer — forecast before you ring

Every bell turns the world LOW → MID → HIGH tide. Relics live in three
layers of 32: shore relics surface at low tide, shallows at mid, deep
relics only at high tide — and high tide floods the marsh, slowing your
route. The **tide forecast panel** always states the consequence before
you decide: how many relics surface, how many sink, whether your errand
route runs dry or flooded. Ground itself changes with the tide: the
Saltglass Shore turns to marsh at high tide, the Drowned Atlas drains to
marsh at low tide.

## The world

- **6 districts, 7 ground textures** — Emberwick Fields (grass), the Gilt
  Marsh, Cinderpine Wood, Saltglass Shore (sand), the Drowned Atlas
  (water), Violet Steppe, Lantern Hollow, joined by cobblestone lantern
  roads and a river. AI-painted seamless ground tiles, mirrored tiling,
  one indigo-and-gold dusk palette across every screen.
- **12 landmarks** with differentiated sprite buildings (lighthouse,
  windmill, shrine, ferry, observatory, pine gate, reading room, standing
  stones…), each with a named NPC and a line of dialogue.
- **Day/night cycle, rain, night wisps** — ghost wisps hunt after dark;
  your lantern flare (SPACE) banishes them. HP, stamina, XP and levels.
- **Lantern-cart vehicle** — twice walking speed on the roads (E to ride).
- **Codex (C), expedition ledger, settlement ledger (L)** — every relic
  kind, errand, bell and pace is logged and scored line by line.
- **Full map (M)** with districts, landmarks, bells and your dashed
  errand route; minimap and compass arrow while exploring.
- **Male/female keeper** (click portrait or H), synthesized day/night
  music and per-action sound effects (N), PixiJS fireflies, tsParticles
  title dust, Lucide HUD icons. One penguin hides on the south shore.

## Controls

WASD / arrows move · SHIFT run · E interact / ride cart · F ring tide
bell · SPACE lantern flare · M map · C codex · L ledger · H swap keeper ·
N music · Esc close panels.

## Balance notes

Errand legs total 9,727 paces: ~0.9 min pure walking, ~0.4 min by cart,
15–25 min for a full run with collecting and dialogue. Relic layers are
exactly 32/32/32 across the three tides. A bot steered by real keyboard
input completed all 8 errands in ~60 s of running with zero console
errors and no soft-locks. Playtest fixes: talking to an NPC outranks
mounting the cart; stamina drains at 8/s and regenerates at 18–26/s;
night wisps number 22, hunt faster (up to 258 paces/s) and hit for 18;
swift-delivery bonus scales with leg distance (par time from distance,
capped at 60% of pay); surfaced relics glow with a light beam in-world
and appear as gold diamonds on the map/minimap; ground is pre-rendered
per tide and blitted by viewport slice, HUD updates are throttled.

## Tech

Original code and AI-generated sprite/texture art, no third-party game
assets. Libraries vendored for offline play: PixiJS, tsParticles, Lucide
(MIT). Music and effects are WebAudio synthesis — no audio files.
`game/index.html` runs offline in any desktop browser.
