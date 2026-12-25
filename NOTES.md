# Build notes — The Lantern Atlas

Layered design: universal skeleton (16-kind codex, live expedition ledger,
settlement ledger, screenshot number banner, penguin easter egg) + open-world
core (traversable 3400×2500 world, 6 districts, 12 landmarks, 40 chained
errands in 5 chapters (deliveries, escorts with story rests, relic gates,
tide rituals, 5 shield-cycling night bosses), 24 side quests, level-locked
districts and cart/flare upgrades, lantern-cart vehicle, minimap/full map with errand route, day/night,
rain, night wisps) + one transplanted innovation from spot-the-difference
champions: state changes reachability, forecast before you commit — 6 tide
bells cycle LOW/MID/HIGH tide, 192 relics in three layers of 64 surface and
sink, and the forecast panel states gains, losses and route conditions
before ringing.

Art: AI sprite-sheets cut into 24 assets (keepers, penguin, ghost, 8 landmark
buildings, 4 tree species, rocks, cart, bell, relic, 4 NPCs) plus one
sprite-sheet of 6 seamless ground textures (grass, cobblestone, sand, marsh,
violet steppe, water) tiled with mirroring so seams vanish; ground switches
wet/dry with the tide. One indigo-and-gold palette across title, world, night
and map. PixiJS fireflies, tsParticles title dust, Lucide icons, WebAudio
synth music/effects. Playwright verified, zero console errors; balance: 61,919 errand paces, relic layers 64/64/64, relic gates to 156/192;
keyboard bot completed the earlier 24-errand build in 731 s (12.2 min) with zero errors;
expanded build verified for counts/forge/boss/save-continue, human run 2+ hours
(sim: ~123 min main+gates, 150–190 min full completion). All screen art is
AI-painted: keepers, 5 bosses, skill effects, HUD panels, map markers,
environment props, sun/moon/rain, hand-painted continuous map base.

Playtest revision (machine playthrough, all 8 errands by keyboard bot,
~60 s, zero errors): NPC talk priority over cart mount; stamina drain
halved to 8/s, regen doubled to 18/26 per s; wisps 14→22, chase up to
258 paces/s, 18 HP hits; swift bonus from leg distance/par time capped
at 60% of pay; relic light beams + gold-diamond map/minimap markers for
the current tide; ground pre-rendered per tide (viewport blit), HUD
throttled to ~7/s, no backdrop blur, title particles hidden after start
(headless software-render fps 14→22).

Save-fix revision: tide-ritual bell progress (errandBells) and errand
timer (errandT) now persist in the autosave; old saves without the
fields load with 0 defaults. Machine-verified: rang 2 bells on a tide
ritual, saved, reloaded, Continue restored 2/3 and the timer; an
old-format save (fields stripped) also continued cleanly, zero errors.
