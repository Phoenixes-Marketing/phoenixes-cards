# V5.4.2 正式音質重製紀錄

- 保留 V5.4.1 已核准的 variant、on/off、volume、rate、delay、BGM H 與蓄力手勢；只重製正式實際使用的 12 個 SFX 與 BGM H。
- OGG 與 AAC-LC／M4A 都直接由同一份原始來源各自產生，不再使用 OGG 成品轉 AAC。
- SFX：移除頭尾靜音、28 Hz high-pass、EBU R128 -18 LUFS、limiter、48 kHz；OGG Vorbis q7／AAC-LC 256 kbps。
- BGM：25 Hz high-pass、EBU R128 -24 LUFS、limiter、48 kHz；OGG Vorbis q7／AAC-LC 256 kbps。
- 完整 codec、取樣率、位元率、響度、真峰值與 SHA-256：`audio-v54/ANALYSIS-V5.4.2.json`。

| 正式檔 | 原始來源 |
|---|---|
| intro-i | `oga/combat150/04_magic_spells/Wind Spell Impact 1_s07.wav` |
| click-b | `open-game-sfx-index/audio/interface-sounds/click_001.ogg` |
| charge-f | `oga/combat150/04_magic_spells/Healing Spell Impact 2_s08.wav` |
| tear-c | `open-game-sfx-index/audio/casino-audio/cards-pack-open-2.ogg` |
| burst-f | `oga/combat150/04_magic_spells/Healing Spell Impact 5_s08.wav` |
| flip-b | `open-game-sfx-index/audio/casino-audio/card-place-2.ogg` |
| srcharge-c | `oga/combat150/04_magic_spells/Healing Spell Impact 11_s08.wav` |
| sr-b | `open-game-sfx-index/audio/interface-sounds/glass_004.ogg` |
| srfast-d | `open-game-sfx-index/audio/oga-rpg-pack/RPG Sound Pack/inventory/beads.wav` |
| inspect-b | `open-game-sfx-index/audio/casino-audio/card-slide-5.ogg` |
| book-a | `open-game-sfx-index/audio/rpg-audio/bookOpen.ogg` |
| next-d | `open-game-sfx-index/audio/casino-audio/cards-pack-take-out-2.ogg` |
| bgm-h | `moonshard-warden-public/src/assets/ambient/ludum-dare-32-05.ogg` |

原始套件只有 OGG 的項目直接以該原始 OGG 為來源；沒有宣稱或製造不存在的無損母帶。正式頁以 `v=5.4.2` 更新音訊快取鍵，避免手機沿用 V5.4.1 舊檔。
