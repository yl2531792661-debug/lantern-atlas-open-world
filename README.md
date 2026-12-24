# The Lantern Atlas — 5 Chapters · 40 Errands · 24 Side Quests · 192 Relics · 5 Night Bosses

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/yl2531792661-debug/lantern-atlas-open-world/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/yl2531792661-debug/lantern-atlas-open-world/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

A complete, original open-world game in one static page. You are the last
lantern-keeper of a drowned atlas: cross a **3400×2500 world** of
**6 districts** on foot or by lantern-cart through **5 chapters and
40 chained errands** between **12 landmarks** — deliveries, escorts,
relic attunements, tide-bell rituals and a **night boss at each
chapter's end** — gather **192 relics of 16 kinds**, complete
**24 side quests**, and ring **6 tide bells**. A full expedition runs
**over two hours** across many day/night cycles.

## The tide layer — forecast before you ring

Every bell turns the world LOW → MID → HIGH tide. Relics live in three
layers of 64: shore relics surface at low tide, shallows at mid, deep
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
- **40 errands, 5 kinds** — deliveries; escorts on foot (no cart, a
  story rest halfway); relic gates (log up to 156 relics and all 16
  kinds before the finale); tide rituals (ring 3 bells, deliver at a
  set tide); and 5 night bosses (Ember Warden, Drowned Librarian,
  Storm Cartographer, Saltglass Leviathan, Tide King) whose tide-shield cycles — flare only when it drops.
- **24 side quests** in tiers: relic hunting (16/48/96/144/192), bell ringing,
  wisp warding, codex completion, cartography, one penguin.
- **Relic attunement** — stand in a relic's glow for 3 s to log it;
  the codex pays out for every kind and for completion.
- **Levels unlock the world** — Violet Steppe (lvl 3), Lantern Hollow
  (lvl 4), swift cart (lvl 5), grand flare (lvl 6), lantern armour
  (lvl 8), tide sense (lvl 10).
- **Day/night cycle (5 min), rain, night wisps** — ghost wisps hunt
  after dark; bosses bring their own night. HP, stamina, XP, levels.
- **Lantern-cart vehicle** — twice walking speed (E to ride), faster
  still once the swift cart unlocks.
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
N music · B forge · Esc close panels. Progress autosaves; CONTINUE on the title screen resumes.

## Balance notes

40 errand legs total 61,919 paces, with relic gates rising 8 → 156 of
192 and all 16 kinds required for the finale. Machine verification
(Playwright, real keyboard input): the earlier 24-errand build was
completed end-to-end by a keyboard bot in 731 s with zero console
errors and no soft-locks; the expanded 40-errand build passes counts
(40 errands / 24 side quests / 192 relics / 5 chapters / 3 daily
commissions), forge purchases, new-boss spawning and save→reload→
CONTINUE restoration with zero console errors. Simulated human time:
~123 min for main line plus relic gates, 150–190 min for full
completion — over two hours across many day/night cycles (5 min each).
Relic layers are exactly 64/64/64 across the three tides. Equipment
forge (B): flare/armour/boots/cart, 4 tracks × 5 levels; daily
commissions rotate 3 per game day; random events (tide storm, relic
rain, wisp swarm, wandering merchant) fire roughly every 3 minutes.
Playtest fixes: errand NPC outranks cart mounting, cart outranks small
talk; NPCs return home between errands; escort rests trigger on route
progress; bosses are leashed to their arena and force you off the cart;
stamina drains at 8/s and regenerates at 18–26/s; swift-delivery bonus
scales with leg distance (capped at 60% of pay); surfaced relics glow
in-world and appear as gold diamonds on the map; ground is pre-rendered
per tide and blitted by viewport slice, HUD updates are throttled.

## Tech

Original code and AI-generated sprite/texture art, no third-party game
assets. Libraries vendored for offline play: PixiJS, tsParticles, Lucide
(MIT). Music and effects are WebAudio synthesis — no audio files.
`game/index.html` runs offline in any desktop browser.
