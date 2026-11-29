# V6 HOW TO PLAY — Draft 07.3 handoff
Date: 2026-11-29
## Baselines
Production V5.4.6 FINAL COMPLETE; do not change main or deploy without explicit approval.
Draft branch: codex/v6.0-how-to-play-draft
guide.html baseline commit: 3bf101fed1323ec507e1fc8eb0fec2f9254ec189
Preview: https://raw.githack.com/Phoenixes-Marketing/phoenixes-cards/3bf101fed1323ec507e1fc8eb0fec2f9254ec189/guide.html
## Completed
- Hero and feature section: purple/gold temple aesthetic, three examples (逆境翻盤、化敵為用、步步為營), gold arrows and diamond bullets, feathered illustrations. 心變 example uses 善後哥; preserve current assets and copy.
- Sticky navigation: 特色介紹 / 快速入門 / 對戰示範; translucent gradient.
- Quick start: 洞悉戰場法則; remove redundant shortcut icons. 決鬥準備: 我方/對方, LIFE POINTS 8000, identical 40-card decks, five starting cards; no redundant victory sentence.
- 認識卡牌: Kerry / 當沖 / 緊急停止; CHARACTER CARD / SPELL CARD / TRAP CARD; no zoom; mobile centered; consistent headings.
- 認識戰場: interactive zone tabs and hotspots; attack Bo元, face-up defense 石投顧, face-down defense card back; spell/trap examples, vacation face-up, retire face-down; three position examples with Chinese-only headings and 善後哥 flip example. Use 裏側.
- Divider hierarchy: avoid double lines; shorter internal dividers.
- Typography: Cinzel + Noto Serif TC interface family based on production.
- Fixed viewport dust: 28 desktop / 12 mobile, 2–6px, 4–10s cycle, multiple opacity peaks, pointer-events none, reduced-motion support, hidden on background tab. No new image assets.
## Rules and constraints
Two players, identical fixed 40-card decks, 8000 LP, five starting cards, first player draws but cannot battle on first turn. Basic rules only; use 同仁、出勤、工作區、魔陷區、休假區、辭退. Reuse card-preview WebP, lazy loading and async decoding. Keep formal production untouched.
## Next
- User has not yet visually approved Draft 07.3 dust speed or mobile performance.
- Remove baked-in decorative title frames for 工作區 and 魔陷區 from guide-ui/field/field-final.webp, matching other zone labels; preserve geometry and hotspots. Requires edited image asset, not CSS alone.
- Continue reviewing quick start: 開始決鬥, phase flow, attendance, battle and victory rules; then 對戰示範. Confirm actual card effects and avoid redundant text.
- Read current guide.html before edits; preserve completed sections. Test desktop/mobile and verify exact preview commit. Do not assume visual QA completed.
