# Phoenixes Cards｜V6.0.20 FINAL COMPLETE

日期：2026-11-29（台灣時間）
狀態：使用者指定本階段最佳完整版，已提交 main 並建立獨立完整程式快照。最新版本實際 Pages 部署與畫面驗收仍待確認。

## 1. 正式版本及回復點
- 正式入口：https://phoenixes-marketing.github.io/phoenixes-cards/
- 指南：https://phoenixes-marketing.github.io/phoenixes-cards/guide.html
- 本次完整程式基準：`baseline/v6.0.20-final-complete` → `b3db20cd0e4797efdda2280231a97ffd81df339c`（已讀回核對）。
- index.html blob：`b6751da7b3e9af74419cae89094dfb629ef80728`；guide.html blob：`dde9b7d26530328c840d7e7444ccdd38b8dbc2f5`。
- 修改前 V6.0.19 main：`8824ef55cca8ffbc6ea3a455e957a31068d117c8`。
- 保留原 V6.0 正式基準 `baseline/v6.0-final` → `9380017fa95fcc6fe1832ab43b5a41eb9e883086`、V5.4.6 完成版 `baseline/v5.4.6-final-complete` → `bcae55b2e0a5791105fb8c66a5511fa2d8a49379`，均已讀回確認，未移動。
- audio-v54/audio.js blob：`009ea8a9f1621e161b707fafa566d6cde68a6b2b`；preset.json blob：`43e7288a6e98da4c375cc1c97e5ff6bc3957fbd3`。與 V6.0 原正式文件所記音訊 blob 一致。
- 回復以新提交還原完整快照（先核對差異、避免覆蓋後續新增資料）；不可 force-push 或移動、刪除 baseline。此快照保存程式與素材，後續本紀錄文件另提交 main，不改快照指向。

## 2. V6.0 階段修改摘要
| 版本 | 內容 |
| --- | --- |
| V6.0 | 正式整合指南，沿用 V5.4.6 抽卡、圖鑑、卡牌檢視、收藏與 H 音訊。 |
| V6.0.1–.3 | 三頁統一頂部兩顆互通按鈕；阻止一般圖片右鍵選單、拖曳、複製；預載指南與暗幕轉場；圖鑑導航集中至頂部。圖片限制僅為前端防誤操作，無法防止截圖、開發者工具或直接請求素材。 |
| V6.0.4–.6 | 場地底部留白縮減；快速入門六區、出勤規則、版本化指南快取；手機細分隔線縮短、移除多餘 CTA；認識卡牌改為左圖右文。 |
| V6.0.7–.9 | 統一金色菱形主分隔線、修正右側漸層方向；移除重複大標題，恢復 DUEL PREPARATION／決鬥準備。 |
| V6.0.10–.12 | 四張 WebP 決鬥插圖輪播（手指滑動、滑鼠拖曳、方向箭頭與圓點）；圖縮至85%、左右呼吸光提示；中文步驟文案；收緊進度圓點。 |
| V6.0.13–.15 | 戰鬥計算三種情境直接比較及結果，不顯示重複算式；神殿背景降低遮罩、手機16顆光點／週期縮短20%；修正場地按鈕點擊重疊，章節識別；第四步回合交替。 |
| V6.0.16 | 立繪載入與進入指南漸入解耦，維持 iframe 預載尺寸，停用隱藏時的動畫；移除黏住的三章導覽。 |
| V6.0.17–.18 | 特色介紹／快速入門分隔線只保留中文；戰鬥計算前回歸一般菱形線；手機背景置中；其他戰鬥情況改可收合箭頭與四條補充；移除卡牌效果與回應；勝負條件對稱排版；場地說明去重複標題並置中；統一分隔線與間距。 |
| V6.0.19 | 收尾 DUEL START.，收藏只是序章，決鬥才是開始。實體卡牌圖檔私下索取、自行印製；非官方二創內部交流；頁尾置中僅留專案名稱與版本。 |
| V6.0.20 | 指南頁尾沿用抽卡頁 Cinzel / Noto Serif TC 字型、500 字重、暖金色 #e4c99a、對應桌機與手機字級與字距；兩頁版本號及指南 cache key 更新。 |

## 3. 最終指南規格與維護約束
- 網站定位為抽卡收藏與實體卡牌玩法指南，沒有線上對戰系統、帳號後端或跨裝置收藏同步。實體牌組印製由同仁自行決定，圖檔不設公開下載入口；公開 Pages 不等於有存取控制。
- 主視覺為半寫實厚塗、紫黑神殿與香檳金；保留七角色分層、卡背漂浮、原插圖與淡入效果；不重新引入舊光流或額外高負載特效。
- 特色三項：逆境翻盤、化敵為用、步步為營。快速入門順序：決鬥準備、認識卡牌、出勤規則、卡牌表示、認識戰場、開始決鬥。其後戰鬥計算與決定勝負、收尾。
- 實體玩法：相同40張固定牌組、8000生命值、起手5張；通常出勤一回合一次，四星以下不需祭品，五至六星解放1個祭品；特殊出勤依效果、無次數限制。唯一七星依效果特殊出勤。先攻抽牌但不可戰鬥的規則沒有改動，只移除快速入門的額外文字。術語用同仁、出勤、工作區、魔陷區、牌組區、休假區、辭退區及裏側；規則教學用我方／對方，情境文案保留對手。
- 四張輪播素材：`guide-ui/duel-steps/01-draw.webp`、`02-deploy.webp`、`03-battle.webp`、`04-end.webp`；抽牌、戰術部署、進入戰鬥、回合交替；沿用確認素材，部署圖無匕首，不再加入鳳凰元素。輪播不自動播放。
- 分隔線：章節與主區塊內容全寬、1px、金色菱形漸層；區塊內細線為 main 內容寬度72%、1px。章節／主區塊／細線上下留白桌機 32/24/14px、手機22/16/10px。功能性按鈕底線及介面邊框獨立。
- 戰鬥計算保留攻擊表示／守備表示／直接攻擊三情境、ATK／DEF 比較、生命值變動與簡短結果；補充預設收合、四項及備註。勝利條件生命值歸零、應抽牌時無牌可抽。保留現行程式與卡牌資料，不擅自更改規則。
- 三頁互通、原收藏 localStorage、開包、圖鑑、卡片檢視、正背面翻轉、H 音訊與背景音樂生命週期仍為維護基準。測試前需核對實際程式與舊版測試期待。
- 頁尾只改文字樣式；本次不改按鈕素材。下一階段：待使用者選定霧面秘銀／星霧玻璃／符文刻印或新方案後，再替換全站按鈕素材並檢查尺寸、對比、hover/active、觸控與效能。方向為紫色、神秘、魔法、減少黃金及寶石；勿把概念圖直接當成正式素材。

## 4. 驗證範圍與未完成事項
- V6.0.20 已確認 GitHub 正式分支內容、版本字串、主要指南 cache key、保存快照與原基準指向。僅局部靜態核對，不宣稱已跑完整瀏覽器測試。
- V6.0 原始發布的自動化與 Pages 成功證據見 [HANDOFF-V6-RELEASE](HANDOFF-V6-RELEASE.md)，不得當作 V6.0.20 回歸測試。
- 本次外部讀取 Pages 未成功（fetch/cache miss），因此不能確認 V6.0.20 已完成正式部署或畫面渲染。請使用者確認左下角版本、指南頁尾、首次進入指南立繪淡入、手機與桌機操作；後續 Work/Codex 可驗證實際 Pages run、五尺寸回歸、Safari 實機與效能。
- 「最佳完整版」為使用者指定保存里程碑，非跨瀏覽器驗收通過聲明；未選定的按鈕設計保留下一階段。

## 5. 實際提交歷程（V6.0 至 V6.0.20）
- `9380017fa95fcc6fe1832ab43b5a41eb9e883086` — Release Phoenixes Cards V6.0 guide integration
- `cd89c6973f2dfbc930d1bb110390a503fa2d35ef` — Record Phoenixes Cards V6.0 production release
- `b6cba04c1f56868433228d5967e0b4f8e509bab0` — V6.0.1 unify three-page navigation and guide transitions
- `fea0b5de92546aea8f869ab4cb2b1d84f4c57efb` — V6.0.1 unify three-page navigation and guide transitions
- `09bdbdd9de1207b51ed8f884e3887d93f215debf` — V6.0.1 discourage image saving and native dragging
- `0cb9e33f1eb6cb8803676169500771acd3523f08` — V6.0.1 discourage image saving and native dragging
- `a96635c9280a62d328ab1e6a0fb5741b217f55d9` — V6.0.2 unified dark curtain transitions and idle guide preload
- `866f3cd069ddd5c539a3fe1e0fc731b0fd58bc78` — V6.0.3 consolidate collection navigation into top header
- `f2644711a748cf3a9c0d42f9d0914e8e9aa03fb1` — Tighten battlefield bottom spacing without changing field geometry
- `43e3261fca3a5a904e8e410104bbeff5844dcd25` — Reorganize quick start into six consistent sections and simplify attendance rules
- `879c5295e75adf6f940dd8369221c274a645f7a5` — V6.0.4 version guide iframe URL to invalidate stale browser cache
- `11f8359b05c09f0c545033dbb255abf3ba5672a4` — V6.0.5 shorten mobile internal divider and remove battle CTA
- `9013c099f61200d2f3cbb2f71ec144c843c1f383` — Bump official version to V6.0.5 and invalidate guide cache
- `25bc1cc5e27006a928ae1a506c559aefbfce48ec` — V6.0.6 compact mobile card basics with side-by-side layout
- `84dcc6ebb1641b0efb2ea3a1e39f7e44dd3fbbe4` — Bump official version to V6.0.6
- `83d8c1a44a53ef49472d3b1035cfd3ee42c01d53` — V6.0.7 unify guide major diamond dividers
- `82c20d78262e49ad1e509f9cfdc39c10271cbcce` — Bump official version to V6.0.7
- `3a15897783df91837c115026c09735f2ed729e15` — V6.0.8 fix mirrored divider and consolidate quick start heading
- `fa51080aa8a5bb0d74c3696947d600bb2ec7c42d` — Bump official version to V6.0.8
- `4fac900a0dc8c3389827b5dfc3f04480e809a903` — V6.0.9 restore duel preparation and normalize mobile internal dividers
- `52e2fafb426c5bf154eb328eb66f74438272bda9` — Bump official version to V6.0.9
- `d31d8909f84470c693f2b4089b96f613b46251d4` — Add files via upload
- `38d433b7a92bb39a2d03c4b03f26f27fd2c8cd56` — V6.0.10 add swipeable illustrated duel tutorial
- `bce035f47089726901cd8da68b171858b1ccedec` — Bump official version to V6.0.10 and refresh guide cache
- `02ba0cd38dfe35cee7f06c08d0b7fa0a56256329` — V6.0.11 refine duel step art, floating navigation and copy
- `ddd070ddf31eb35464608072d5e23a5bd314d1b7` — V6.0.11 bump official release and guide cache key
- `fe220e71c99c6794f52a953f22f369d461190b84` — V6.0.12 tighten duel carousel pagination spacing
- `b02f465f7dec1cdf5fd79b8d7ca0e09460c0d10e` — V6.0.12 bump official version and guide cache key
- `6cf097e2386eb5af7b4b5516eac0e82ff9c3cf5d` — V6.0.13 simplify battle calculation and reveal temple ambience
- `7c0f42f176c7b8645eeb5ee9cbe225049e50e0fe` — V6.0.13 bump official version and guide cache key
- `66e6406a052afad82e9baf8117ae93cae43da85d` — V6.0.14 fix battlefield zone tab hit targets and distinguish guide chapters
- `7fb49859dc09e5476afb079b984b67b224f8d6aa` — V6.0.14 bump official version and guide cache key
- `bdf81adaa2fa0b9b14e3c232af53452b39122e9d` — V6.0.15 rename final duel step to turn alternation
- `ca96da6f48db0165996ba40648d284e98e96c0aa` — V6.0.15 bump official version and guide cache key
- `e202d2a4f3a6f8b3639a58853f870d090e64223d` — V6.0.16 coordinate hero reveal with guide entry and replace section navigation
- `887fc0c0fb436998e4982ca6a0d13822416f15b0` — V6.0.16 coordinate responsive guide preloading and page curtain
- `08feb5077da304510c39ae4c4b0b9b9b263da760` — V6.0.17 simplify chapter markers, center mobile backdrop, polish battle rules and victory finale
- `9c56d25fc3969acb0fcea8dc4fe42a81401286ef` — V6.0.17 bump official version and guide cache key
- `def45ea232f531c59af62639fc73a094b7a77652` — V6.0.18 unify guide divider rhythm and refine field, combat rules and victory conditions
- `f06a22f0184a23f225ae7596d7553956b397b32f` — V6.0.18 bump official version and guide cache key
- `57b6b9dcd5f7d20bef82aac8c54029e8f38c52aa` — V6.0.19 finalize physical card invitation and centered guide footer
- `8824ef55cca8ffbc6ea3a455e957a31068d117c8` — V6.0.19 bump official version and guide cache key
- `cf24b3163f41b60b615e42daa539e1b2b773b8cb` — V6.0.20 match guide footer typography to draw page
- `b3db20cd0e4797efdda2280231a97ffd81df339c` — V6.0.20 bump official version and guide cache key
