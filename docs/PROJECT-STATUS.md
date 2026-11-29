# 現行版本狀態｜V6.0.21（V6.0.20 FINAL COMPLETE 基準）

> **使用者指定 V6.0.20 為目前最佳完整版。** 已完成正式分支提交、版本更新及完整程式快照保存。最新 Pages 部署與實際視覺驗收尚待確認；V6.0 原始整合的正式部署與 Chrome 測試結果屬歷史驗證。

更新：2026-11-29（台灣時間）
最新完整修改紀錄與維護規格：[V6.0.20 FINAL COMPLETE](HANDOFF-V6.0.20-FINAL.md)。下次接手先讀此文件，再讀實際正式程式；不要沿用舊版「待驗收」或「下一步」。

## V6.0.21｜iOS 靜音模式相容性修正（2026-11-29）

- 使用者回報手機靜音時無聲、解除靜音即正常；前一天靜音模式仍可播放。原因尚未在實機確認，不認定為指南整合回歸。
- 使用者明確授權直接發布。於既有可信手勢解鎖事件、建立／恢復 Web Audio 前，對 iPhone/iPad/iPod（含 iPad 桌面 UA 判斷）且支援 Audio Session API 的瀏覽器請求 `navigator.audioSession.type = 'playback'`。只嘗試一次；不支援、例外或未套用時沿用原路徑。除錯資訊新增 audioSessionStatus。
- 音訊素材、H preset（含 master 90、BGM 110）、EQ、增益、OGG/AAC 備援、1.8s BGM 漸入、背景淡出及生命週期均未修改。Android、桌面不請求新模式。
- 版本與快取：index/guide V6.0.21，音訊 script cache key 6.0.21，音檔 cache key 5.4.2 不變。
- 實際模擬測試：iPhone、iPad 桌面 UA、Android、桌面 Mac、不支援 API、setter 例外、setter 未生效、重複觸控僅設定一次，8 項通過；嵌入 preset 與 preset.json settings 比對一致。非實體 iOS、非完整瀏覽器回歸。
- main 程式提交 `cc35e1a7f0a7b95e395e963cdcc0723841763f16`；index blob `98c6358cfd78189d8b9d1efd115e4c8dc6fdc28a`；guide blob `06b72e655dc7d780c48265e2f73b0b68fa774d89`；audio.js blob `a5a37cf760fda393d0d2886bda1a3e6f543a63ae`。已讀回核對。
- 待驗收：靜音模式首次觸控後是否發聲、切換 App／鎖屏／返回網頁、原有輕微爆音、與 Spotify／Apple Music 等其他媒體播放的互斥情況。Playback 可能中斷其他 App 音樂；不保證各 iOS 版本均能繞過靜音。正式 Pages 部署尚未獨立驗證。
- 回復點仍為 `baseline/v6.0.20-final-complete` → `b3db20cd0e4797efdda2280231a97ffd81df339c`；不移動或覆寫。V6.0.21 為相容性修正版，尚未取代使用者已指定的最佳完整版。

## 1. 版本識別與恢復依據

| 項目 | 已確認 |
| --- | --- |
| 正式入口 | [遊戲網站](https://phoenixes-marketing.github.io/phoenixes-cards/) |
| 指南入口 | [遊玩指南](https://phoenixes-marketing.github.io/phoenixes-cards/guide.html) |
| main 程式頁尾版本 | V6.0.21 |
| 最佳完整版快照 | [baseline/v6.0.20-final-complete](https://github.com/Phoenixes-Marketing/phoenixes-cards/tree/baseline/v6.0.20-final-complete) |
| 最佳完整版程式 commit | `b3db20cd0e4797efdda2280231a97ffd81df339c` |
| 正式分支 index.html blob | `98c6358cfd78189d8b9d1efd115e4c8dc6fdc28a` |
| 正式分支 guide.html blob | `06b72e655dc7d780c48265e2f73b0b68fa774d89` |
| audio-v54/audio.js blob | `a5a37cf760fda393d0d2886bda1a3e6f543a63ae`（V6.0.21 iOS 相容性修正） |
| audio-v54/preset.json blob | `43e7288a6e98da4c375cc1c97e5ff6bc3957fbd3`（與 V6.0 相同） |
| 本次 Pages 部署 | main 已提交；外部讀取失敗，部署狀態及實際畫面待確認 |
| 修改前 V6.0.19 | `8824ef55cca8ffbc6ea3a455e957a31068d117c8` |
| 原 V6.0 正式快照 | `baseline/v6.0-final` → `9380017fa95fcc6fe1832ab43b5a41eb9e883086` |
| V5.4.6 完成版快照 | `baseline/v5.4.6-final-complete` → `bcae55b2e0a5791105fb8c66a5511fa2d8a49379` |

以上三個基準均已讀回核對。基準分支是管理約定下的唯讀快照，不得移動、覆寫或刪除；不宣稱已設定 branch protection。V6.0.20 的後續文件更新另提交 main，不變更完整程式快照。原始 V6.0 Pages run 46250338972 與部署 8143419676 的成功記錄見 [HANDOFF-V6-RELEASE.md](HANDOFF-V6-RELEASE.md)，不代表最新版本已部署。

本階段已定案指南：七角色主視覺、三項特色、六區快速入門、三情境戰鬥計算、勝利條件、實體卡牌邀請及統一分隔線。尚未選定的紫色魔法風按鈕造型列下一階段，不改本版素材。網站僅抽卡收藏與實體卡牌指南，沒有線上對戰系統。

## 2. 原有遊戲功能與視覺維護基準

以下抽卡、檢視及音訊規格承接原 V5.4.6／V6.0 驗收；最新指南及導航優先以 V6.0.20 交接文件為準，不宣稱已重跑全部測試。

| 子系統 | 已完成內容／保留規則 |
| --- | --- |
| 遊戲 | 40 張 ID（程式內部 SR 19 / N 21，視覺不顯示稀有度標籤）；每包 4 張，既有未收藏優先／循環不重複機制，收藏滿 40 張後可繼續抽；不改抽卡規則及卡牌 ID。 |
| 開包 | 卡包旋轉、向上拖曳及回彈；按鈕蓄力 850ms，與拖曳共用開包核心；卡片飛行名義 2350ms。保留煙霧、金紫背景、能量爆發、粒子及既有卡包素材。**禁止恢復淘汰的金／紫 pack-band 色帶及 Canvas 曲線備援**；V5.4.5 已移除可觸發路徑，舊 keyframes／等待相容碼仍屬歷史殘留，不是有效特效。 |
| 卡牌展示 | 四張卡背出場、懸浮、逐張翻面、全部揭曉；手動一般翻牌 550ms，快速翻牌 420ms／200ms 啟動間隔。人物卡金色火焰外框，其他卡銀色能量框。沿用現有 N／SR 內部分類，不在 UI 顯示稀有度。 |
| 卡牌檢視 | 600ms 進場、450ms 離場；立即以預覽圖進入，非同步升級原圖，傾斜反光、滾輪、雙指縮放、拖移及空白處關閉。V5.4.5 外框提前（進場／SR 翻開後延遲 160ms）並以 1.2s 漸亮；不改手牌框、縮放或互動 readiness。V5.4.6 正常尺寸水平拖曳達卡寬30%（最低48px）且水平位移大於垂直1.5倍，放手後靜音翻至另一面；外框先淡出130ms，再以210/240ms分段翻轉，於側面切換單面圖層。卡背同樣保留反光及對應外框，完成後原160ms延遲與1.2s漸亮；放大／雙指操作不翻面，重開檢視恢復正面。 |
| 圖鑑 | 神殿背景、四邊流動光框及星塵；未解鎖問號、收藏計數、開啟 650ms／關閉 450ms；維持安全區及手機降載。 |
| 開場 | 黑幕中央 Duel Start.；文字 0–400ms 淡入、1400–2000ms 淡出；2050–3050ms 舞台淡入，名義 3200ms 解除遮罩。素材等待上限 2800ms、lead 最多1200ms、8000ms fail-open、reduced motion 150ms。每次重新載入播放，不略過；開場音效關閉。 |
| UI／識別 | 維持現行 Logo、金紫按鈕、左下版本、中央收藏數、右下 INTERNAL EDITION；title/description、favicon、OG、主畫面圖示與 manifest 沿用，不任意改動。 |
| 遊玩指南 | 抽卡／圖鑑／指南三頁互通；同頁 iframe 預載、暗幕轉場、角色解碼後漸入；取消固定章節導航，保留頂部雙按鈕。完整規格見 [V6.0.20 交接](HANDOFF-V6.0.20-FINAL.md)。背景音樂及收藏生命週期依原設計，最新回歸待測。 |

收藏資料為同源瀏覽器的 localStorage：`phoenixes-portable`（收藏計數）與 `phoenixes-round`（循環紀錄）。不可刪除、換鍵或由測試頁讀寫正式收藏；不宣稱有跨裝置同步或帳號後端。

## 3. 音訊正式定案（H）

唯一當前音訊設定依據：[`audio-v54/preset.json`](../audio-v54/preset.json) 與 [`audio-v54/audio.js`](../audio-v54/audio.js) 內嵌 preset，兩者必須一致。音訊混音基準為 V5.4.5，V6.0.21 僅加入 iOS Audio Session 相容性設定；遊戲正式分支版本為 V6.0.21。A–H 測試頁與 B3 候選面板屬歷史實驗，不是正式設定。

| 音效 | 設定音量 | 版本素材 |
| --- | ---: | --- |
| Master | 90% | — |
| BGM | 110% | H |
| Click | 35% | B |
| Charge | 40% | F |
| Tear | 45% | C |
| Burst | 50% | F |
| Flip | 30% | B |
| SR Charge | 40% | C |
| SR | 30% | B |
| SR Fast | 30% | D |
| Inspect | 30% | B |
| Book | 30% | A |
| Next | 15% | D |
| Intro / Fly | 關閉 | I / B（保留素材） |

百分比是設定值，不是裝置音量或真峰值。BGM 基礎增益為 110% × 0.42 = 0.462，另受總線及 EQ 影響。首次可信操作後才建立 AudioContext，背景音樂 1.8s 漸入；前置只下載音檔。手機以 coarse pointer/no-hover 判斷（非實際喇叭偵測），針對 Charge/Tear/Burst 4.5/5.5/6.5kHz 低通及局部中高頻衰減；三音效重疊總線 1／0.78／0.62，其他音效不套用局部 EQ。電腦維持 V5.4.3 EQ，兩者套用上述音量及 H 生命週期。保留原素材、延遲與速率。OGG 優先，AAC/M4A 備援；實際音檔存於 `audio-lab-b3/sfx/`、`audio-lab-b3/bgm/` 與 `audio-v54/fallback/`，**不得因資料夾名稱含 lab 而移除**。

分頁隱藏 120ms 輸出淡出、160ms 清除舊 SFX、返回 320ms 淡入，不主動 suspend/close；保留單一 BGM 音源。這是目前定案策略，不保證 OS 強制關閉時完全無聲。

## 4. 歷史驗收證據與已知限制

下表為 V5.4.6 及較早版紀錄。V6.0 的測試另見 [HANDOFF-V6-RELEASE](HANDOFF-V6-RELEASE.md)；V6.0.20 只做局部靜態核對與保存快照，Pages 與完整回歸待確認。

| 類型 | 狀態 |
| --- | --- |
| V5.4.6 正式部署 | 歷史正式部署成功，使用者已驗收；原始證據見歷史交接文件。 |
| 使用者體驗 | 2026-11-28 明確確認 V5.4.6「讚 5.4.6才是真正的 FINAL COMPLETE」。這是本階段結案依據；V5.4.5 先前驗收歷史保留。 |
| 程式檢核 | V5.4.5 JS 語法、preset 一致、舊色帶路徑移除、檢視外框時序與收藏鍵靜態檢查通過；V5.4.4 手機／桌面 Web Audio 模擬通過；V5.4.6 JS 語法、翻面狀態及門檻模擬、素材／音訊及收藏鍵不變比對通過。 |
| 尚未驗證 | V5.4.6 完整 Playwright 跨瀏覽器回歸、獨立 Safari 渲染及實體 Android、多裝置長時間效能及記憶體未重新量測。既有歷史測試報告不等於此版全套測試。 |
| 已接受的已知問題 | iPhone 進出／滑掉瀏覽器時偶有輕微「搭」聲；根因未確定，可能與 OS 音訊裝置切換有關，不宣稱是手機喇叭故障或無解。背景保持靜音音源可能增加少量耗電。 |
| 未排入工作 | 不主動犧牲已驗收音質以追求完全消除「搭」聲；2K 桌面效能、極端 WebGL 故障等只在有具體問題及新需求時進一步量測。 |

## 5. 下一次接手

從本文件、[V6.0.20 FINAL COMPLETE](HANDOFF-V6.0.20-FINAL.md) 及 [REPOSITORY-GUIDE](REPOSITORY-GUIDE.md) 開始，核對 main、正式部署與最新 baseline 快照；不要從舊測試頁或歷史版本覆蓋現行程式。確定單次修改範圍後由獨立分支測試，正式部署需使用者當次明確確認。日後新增功能／細部優化應保留本版完成基準，不動舊分支。

## 6. 歷史紀錄：V6 HOW TO PLAY 獨立測試分支（2026-11-29）

以下保留原始草稿開發紀錄；已被 V6.0.20 正式基準取代，不是現行待辦。

- 分支 `codex/v6.0-how-to-play-draft`，入口 `guide.html`，最新候選 Draft 05.6，程式 commit `e79deddfa55b04c6634f033b1bfee4fe389f4344`；回復點 Draft 05.5 `dc2c93e3142eb84dae554dd919c0a1cf8cf23608`。固定預覽：https://raw.githack.com/Phoenixes-Marketing/phoenixes-cards/e79deddfa55b04c6634f033b1bfee4fe389f4344/guide.html 。此分支未部署正式站。
- 目標：04 固定雙方各40張、8000 LP、起手5張、先攻首回合抽牌但不可戰鬥。術語：同仁、出勤、工作區、魔陷區、休假區、辭退。保留快速入門、場地互動、回合與戰鬥示範。
- 主視覺：Hero V3 紅藍對抗、中央王中立紫黑；使用 phoenixes-hero-v3/optimized/desktop 與 mobile 素材、整體漸入、光流與粒子離屏暫停。使用者已肯定輕量化後畫質，勿任意回退。
- 特色：戰術的無限可能；三張已選定根目錄 WebP（comeback.webp、card-combination.webp、mind-game.webp），4:3，分別女王逆轉王者、心變控制葉、明啊遭緊急停止。Draft 05.5 已套用；示範卡牌使用 card-preview/19、01、25、03、02、36.webp，特色區不提供放大。其他教學區保留原有互動。示範縮圖未另外二次壓縮。
- Draft 05.6：依使用者提供文案更新三特色；插畫最大寬405px、手機340px，徑向透明遮罩融入背景；手機示範卡牌置中；導覽使用不透明背景、動態量測 header/nav 高度與 scroll-margin，按章節位置更新 active。主視覺、正式 index.html、收藏及音訊不變。
- 驗證：所有 inline JS 語法檢查通過；尚未實際瀏覽器或手機渲染驗收。下一步由使用者確認圖片融合、大小、手機導覽不重疊、卡牌置中及三特色文案，再繼續快速入門／對戰示範打磨。正式發布必須另行取得當次明確確認。

### Draft 05.7（2026-11-29）
- 使用者肯定 05.6 圖文比例，保留尺寸與文案；四邊改為相交線性透明遮罩，避免橢圓遮罩留下直線。左右各13%、上下各15%淡出。
- 依使用者要求移除主視覺紅藍光流 picture 及 WebGL 光流 canvas／shader／計時器；保留人物、光暈、粒子、霧及整體漸入。原素材保留於 repo，測試頁不再引用光流圖片。
- 程式 commit `7ce8033241fdb46cd1ef155004966140f0be06f2`；預覽 https://raw.githack.com/Phoenixes-Marketing/phoenixes-cards/7ce8033241fdb46cd1ef155004966140f0be06f2/guide.html 。回復點 05.6 `e79deddfa55b04c6634f033b1bfee4fe389f4344`。inline JS 語法及光流引用靜態檢查通過；實際畫面、下載量及效能待使用者驗收。正式站不變。
