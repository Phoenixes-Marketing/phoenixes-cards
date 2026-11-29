# Duel Guide version history

Scope: codex/v6.0-how-to-play-draft only. Production main remains unchanged.

## Draft 04.17 — accepted hero baseline
- Commit: 09ae3e316faf8af325da7ec6cebef7f63b3a843e
- User accepted as next-stage foundation. Fixed production-style header, seven portraits, ten cards, title hierarchy, layered particles, responsive hero, lazy below-fold images.
- Browser performance not measured.

## Draft 05.0 — static editorial prototype
- Guide commit: 8041ad469b59262d1cbc9e784a2de5affaf124ee
- Merge features and strategy into 決鬥魅力; retain quick start and battle demonstration.
- Existing portraits, temple background and card previews only; no new assets or continuous strategy animation. Three static examples; retain click-to-enlarge cards.
- Next: user review, refine artwork and responsive layout. JS syntax checked; browser visual and performance validation pending.

## Draft 05.1 — compact feature layout
- Guide commit: 5240175a2f495d76c406840acb07466bbf7567c6
- Rename tab to 特色介紹; transparent navigation and intro, tighter spacing, three-column mobile navigation. Existing assets and hero unchanged.
- JavaScript syntax checked; visual validation pending.

## Draft 05.2 — streamlined features
- Guide commit: 1b5487ad84f4017a56c607f6b24716d6892a9b6f
- Keep one feature heading, move compact two-deck illustration to preparation section, retain existing four setup stats and rules. Remove header max-width constraint. Hero and assets unchanged.
- JS syntax checked; browser visual validation pending.

## Draft 05.3 — heading hierarchy and hero reveal
- Guide commit: 858570c8bbbdda9b117c074abada9b1598c03c1b
- DUEL STRATEGY / 戰術的無限可能; smaller H2/H3 and English labels, subtle divider. Coordinate image decode with 950ms reveal and 3500ms fallback; defer particle and energy initialization until reveal. Existing assets unchanged; no compression or browser performance measurements. JS syntax checked.

## Draft 05.4 — responsive hero assets and compact feature rhythm
- Guide commit: `6bdeb75d39e8d12e82bde0ab3ec4ea1fd6a2a74d`
- Base: Draft 05.3 guide commit `858570c8bbbdda9b117c074abada9b1598c03c1b`; accepted Draft 04.17 baseline remains `09ae3e316faf8af325da7ec6cebef7f63b3a843e`.
- Preserve every original hero asset. Add desktop/mobile WebP derivatives only for the starfield, seven portraits, floating card back, light ribbons and star glints. The 16,272-byte halo remains unchanged because a second version would not materially help.
- Hero image set comparison (unique files, not a browser transfer measurement): original 4,359,416 bytes; desktop derivatives 1,179,444 bytes (-72.9%); mobile derivatives 544,318 bytes (-87.5%). Fonts, HTML, CSS, canvas effects and below-fold assets are excluded.

| Hero group | Original | Desktop derivative | Mobile derivative |
| --- | ---: | ---: | ---: |
| Starfield | 1672×941 · 1,692,324 B | 1440×810 · 144,954 B | 960×540 · 72,780 B |
| Seven portraits | 7×900×1350 · 1,840,118 B | 7×760×1140 · 767,120 B | 7×460×690 · 349,188 B |
| Floating card back | 1001×1462 · 454,474 B | 256×374 · 33,230 B | 160×234 · 14,244 B |
| Light ribbons | 1279×720 · 224,696 B | 1152×649 · 129,494 B | 720×405 · 55,020 B |
| Star glints | 1279×720 · 131,532 B | 1152×649 · 88,374 B | 720×405 · 36,814 B |
| Halo (unchanged) | 640×640 · 16,272 B | 16,272 B | 16,272 B |

- Reveal the portrait, cards, title, raster light layers and canvas light/points as one group after decode, retaining the 3,500 ms fallback, off-screen/hidden-tab pause, reduced-motion handling and below-fold lazy loading.
- Reduce navigation-to-feature-title spacing by about 25%, tighten the English/Chinese title pair and story text, extend the fading divider, and reduce illustrations to 88% width with a soft background blend. Keep all three strategy cases and the heading 戰術的無限可能.
- Static checks only: JS syntax, referenced paths, dimensions/bytes and diff. Browser visual, device and measured network-performance validation remain for user review.
