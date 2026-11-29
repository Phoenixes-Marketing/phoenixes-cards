# 現行版本狀態｜V6.0.30（V6.0.28 FINAL COMPLETE 基準）

> **使用者最新指定 V6.0.28 為目前最佳完整版。** 原 V6.0.20 基準亦完整保留。 已完成正式分支提交、版本更新及完整程式快照保存。最新 Pages 部署與實際視覺驗收尚待確認；V6.0 原始整合的正式部署與 Chrome 測試結果屬歷史驗證。

更新：2026-11-30（台灣時間）
最新完整修改紀錄與維護規格：[V6.0.20 FINAL COMPLETE](HANDOFF-V6.0.20-FINAL.md)。下次接手先讀此文件，再讀實際正式程式；不要沿用舊版「待驗收」或「下一步」。

## V6.0.30｜恢復原金框與指南宋體按鈕文字（2026-11-30）

- 使用者不採用 V6.0.29 極簡光曜及 Button Lab 1–3 候選外觀，要求恢復原金框素材，暫停按鈕造型改版。兩頁移除 V6.0.29 專用 CSS，回到 V6.0.28 原按鈕、橫幅、指南回到頂端按鈕樣式；不改原始圖片。
- 新增兩頁 `v6030-guide-serif-buttons` 字體樣式。主要導航與操作按鈕沿用指南的 Cinzel / Noto Serif TC 字體組合，字重 600；導航桌機 15px、手機 13px／小螢幕 12px，開包 15–18px，字距 .05–.08em，適度調整水平內距、維持原按鈕外框尺寸與功能。指南戰場區域與戰鬥計算文字按鈕維持較輕的 500 字重，字距 .035em，原字級保留；圖示、圓點不修改。主頁另加 Noto Serif TC 600 字形子集（涵蓋動態按鈕標籤），既有頁尾 500 字重及指南字型載入不變。外部字型未載入時採 serif fallback。
- Button Lab 3 保留於 `button-lab.html`，共 23 款，未套用至正式版。所有測試頁成果、V6.0.28 FINAL COMPLETE 基準及 V6.0.20 舊基準均保留。V6.0.29 正式外觀回復點 `c84c8cf89aad609ed8d1a192646877996747e572`。
- 程式 commit `fd26e5f291226a24ef75dadc39fb4d39d9ab294e`；index blob `d1b24759fdc503a329be798e7e84c46243dfdf4f`；guide blob `d05346cfd8a06aa1c24fc169336e1f2c1721fba0`；audio.js blob `ca3f025d657908810a946569ab9c44df46fbb232`（V6.0.28 不變）。已比對確認 index/guide 所有原 JavaScript 完全不變；相對 V6.0.28 僅新增字體 CSS、主頁字型子集與更新兩頁版本。音訊、抽卡、指南縮放與旋轉保護均保留；實際字型載入、手機顯示及 Pages 部署待驗收。

## V6.0.29｜A 極簡光曜按鈕與橫幅（2026-11-29）

- 使用者確認 V6.0.28 為目前最佳版本，已保存完整基準分支 `baseline/v6.0.28-final-complete`（`fd5012ad6e4ea159ef30c308a616d04f88f00acc`），舊 V6.0.20 FINAL COMPLETE 不移動。
- 使用者選定簡約提案 A「極簡光曜」，授權套用。以純 CSS 疊合切角細框、深紫玻璃漸層、細緻斜光；主操作按鈕略亮，hover、active、focus-visible 與停用狀態獨立。保留原按鈕尺寸、字體、事件及手機導覽配置，不新增圖片、常駐動畫或 JavaScript。
- 抽卡/圖鑑共用主頁導航按鈕、開啟卡包按鈕，指南導航與回到頂端按鈕採用相同外觀。上下橫幅改成銀紫 1px 光線與低調中央光暈，保留既有橫幅幾何與 safe area；不修改教學區域內的操作按鈕、章節分隔、卡包、背景或立繪。舊按鈕圖檔仍保留。
- 樣式集中於兩頁 `v6029-minimal-lumina-ui` style block，index/guide 頁尾版本升至 V6.0.29，iframe 快取隨版本更新；audio.js 及音訊快取鍵維持 V6.0.28（手機 Book A 10%、電腦 30%）。
- 程式 commit `c84c8cf89aad609ed8d1a192646877996747e572`；index blob `257f662e98a992157325d7ef54ace685409229e7`；guide blob `7eb46cf306f547b0743edba5c0a97db56d0139b0`；audio.js blob `ca3f025d657908810a946569ab9c44df46fbb232`。已讀回核對，移除新增樣式並復原頁尾版本即可與 V6.0.28 HTML 逐字相同。CSS 屬依概念圖轉譯的實作，不是像素級重製；實際視覺、行動裝置及 Pages 部署待使用者測試。

## V6.0.28｜手機 Book A 音量微調（2026-11-29）

- 使用者要求所有手機 Book A 音效由 20% 降至 10%；電腦維持 30%。在既有 mobileMix 音量分支只調整此數值，指南操作與頁面切換共用；其他音效、預設音訊模式、EQ、背景音樂、版面及功能均不變。preset.json 不變。
- 程式 commit `8a08e223e0d1ac182072c76e6d0daefe0943ae7c`；audio.js blob `ca3f025d657908810a946569ab9c44df46fbb232`；index blob `a92798bd15f4ae75ab4f3abd0452e4a1b3610b14`；guide blob `daf1c66885e173e0bea4aaa803af71b6210a6e01`。兩頁版本與音訊快取鍵更新。Pages 部署及手機聽感待確認。V6.0.27 回復點 `c9d2795b75718334b4c8cb0c0e017471d3eaa0ac`；V6.0.20 FINAL COMPLETE 保留。

## V6.0.27｜恢復預設音訊模式與統一手機 Book A 音量（2026-11-29）

- 使用者同意取消 V6.0.21 強制 iOS Audio Session Playback 設定，恢復 V6.0.20 預設 Web Audio 行為，遵循手機靜音模式；不再強制繞過靜音。移除相關設定與診斷欄位。原先的可信操作解鎖、前背景生命週期與淡入淡出均保留。系統媒體播放提示是否消失及重開瀏覽器後音訊穩定性仍須實機驗證。
- 所有 Book A 播放（含指南按鈕、頁面切換與其他觸發情境）統一在音訊引擎依既有 mobileMix 使用手機 20%、電腦 30%；取消 V6.0.26 指南專用 emitGuideControl。Book A 原始素材、速率 0.8、EQ、其他音效、Master 90、BGM 110 及 preset.json 不變。
- 驗證：移除先前相容性設定及指南專用覆寫後，音訊引擎與 V6.0.20 baseline 完全相同；僅新增 Book A 手機增益判斷。26 項音效／裝置音量邏輯模擬通過，原 preset 內容一致。手機縮放／旋轉修正、版面、指南與其他遊戲功能保留。
- 程式 commit `c9d2795b75718334b4c8cb0c0e017471d3eaa0ac`；audio.js blob `7b9173d09632a88327c9e6182226eb8535e1fbb6`；index blob `b6b3fa29102d0d616ad29c5a4a9452f577052692`；guide blob `7d4fc7d19f6e7a5469191ca9f5047bba269529e9`。版本與音訊快取鍵更新。已讀回核對；尚未進行手機實機聆聽與 Pages 部署驗證。
- 回復點 V6.0.26 `0da0dde4756a71706321affaa0975bca7efe70be`；V6.0.20 FINAL COMPLETE 保留。

## V6.0.26｜指南手機／電腦獨立點擊音量（2026-11-29）

- 指南操作沿用 Book A，依既有 mobileMix 分別使用手機 20%、電腦 30% 單次播放增益。頁面切換仍 30%，普通 Click B 35%，原 preset、音檔及其他功能不變。
- 使用者另回報 iOS 強制 Playback 模式重開瀏覽器後偶爾無聲，以及不喜歡系統媒體播放提示。本次未更動 Playback 設定；建議另經確認後恢復遵循手機靜音模式的預設 Web Audio 行為，不保證媒體提示完全消失。
- 程式 commit `0da0dde4756a71706321affaa0975bca7efe70be`；audio.js blob `aaddcea428d6a5090d4c5945f63ed92081db47cf`；index blob `04a16ea63e40a13df0febe4b417bba81682953d3`；guide blob `f672d2f48016cc343e2849398a1aaa7b6fa73dc8`。兩頁版本及音訊快取鍵同步更新，原 preset 比對一致。實機音量及 Pages 部署待驗證。V6.0.20 FINAL COMPLETE 保留。

## V6.0.25｜指南操作與頁面切換音效統一（2026-11-29）

- 使用者回報 V6.0.24 指南 Click B 即使提高至 80%，手機仍偏小聲，要求與頁面切換音效及音量一致。
- 指南操作改用與頁面切換相同的 `emit('book')`，直接沿用 H preset Book A、30%、播放速率 0.8、延遲 0；同一音效素材、EQ 及播放路徑。移除 V6.0.24 獨立音量覆寫，audio.js 恢復至 V6.0.23 完全相同內容，保留 iOS playback 修正。
- 普通 Click B 仍 35%，Master 90、BGM 110，其他音效及前版縮放、橫向修正均不變。音訊 script cache key、index/guide 版本更新至 V6.0.25；音檔與 preset.json 不變。
- 程式 commit `06ed8498444a13588f26a22c593d3c6e2c93c397`；audio.js blob `a5a37cf760fda393d0d2886bda1a3e6f543a63ae`；index blob `8d2d55a515dd33a5c661385f5d251487b45d5cc8`；guide blob `823701db6d588491589f8cc2dbe0f087869a20ac`。已讀回核對，實際手機聽感與 Pages 部署尚待驗證。
- 回復點 V6.0.24 `0776979fd0c025ea61183ebf17481edc2c464515`；V6.0.20 FINAL COMPLETE 保留。

## V6.0.24｜指南點擊音量調整（2026-11-29）

- 使用者回報 V6.0.23 暫時可接受，但新增指南按鈕音效偏小，要求試調至 80%。
- 既有 Click B 音檔、EQ、速率、淡入淡出及 H 混音不變；新增獨立 `emitGuideClick()`，單次播放音量覆寫為 80%。抽卡頁的一般 Click 維持 35%；指南頁間導航仍沿用原 book 音效。Master 90、BGM 110 與其餘音效不變。
- 僅內嵌指南操作音效提高；直接開啟獨立指南的音訊行為不變。音訊 script cache key 與兩頁版本更新至 V6.0.24，音檔快取不變。原 V6.0.22/.23 縮放及橫向修正保留。
- 內嵌 preset 與 preset.json settings 比對一致，GitHub 程式已讀回核對。尚未實際聆聽、測量音量／峰值或確認 Pages 部署。80% 是播放增益設定，不代表手機實際音量。
- 程式 commit `0776979fd0c025ea61183ebf17481edc2c464515`；audio.js blob `85b96c4d8de10f29fad7fa0c23a42920e36156a0`；index blob `1cdfbe55ab049dae7582518e2eef8f47311c9e36`；guide blob `1e22a9d911c41c8ecdbd78e31930498ba6618e2b`。回復點 V6.0.23 `c5e64d8adcbc5a0ab9e426126f22e13dc7c1e720`；V6.0.20 FINAL COMPLETE 不動。

## V6.0.23｜手機橫向構圖、旋轉恢復與指南按鈕音效（2026-11-29）

- 使用者確認 V6.0.22 有改善，但手機直轉橫時立繪歪移、動畫停止；授權繼續在正式版修正 Bug，暫緩按鈕美術改版。
- 手機橫向獨立 CSS：立繪場景最大寬 460px、主視覺高度 400–430px，置中並保留手機人物比例及卡背位置；沿用手機星空背景與光點上限。直向、桌機原設定不變。橫向尺寸為本次選定的實作值，實際構圖仍待使用者確認。
- 旋轉與雙指縮放獨立狀態：父子頁監聽 orientation/resize，旋轉暫停後於版面停止變動約 450ms 復原，重新判斷立繪可見性與 Canvas 大小；父頁於旋轉後補同步。縮放同時檢查 scale > 1.04 及可視寬度是否小於正常版面 96%，避免只因旋轉 scale 值偏差而誤判；實際仍放大時保留 V6.0.22 低負載保護。既有圖片重試、延遲載入及底層舞台隱藏保留。
- 指南內嵌按鈕與可點擊說明使用既有 Click B 音效（35%，原 H preset）；使用可信 click 事件同步呼叫父頁既有音訊引擎，原 postMessage 保留作相容備援，避免兩路重複播放。指南頁間導覽保持原 book 音效。滑動、捲動、停用按鈕不另外播放。直接獨立開啟 guide.html 的音訊行為未變，這次修正範圍是正式入口內嵌指南。
- 音訊引擎、音檔、音量、iOS playback 設定及素材未修改，不新增音源；index/guide 版本與 iframe 快取更新至 V6.0.23。
- 7 項 viewport 判斷邏輯案例通過，並核對既有手機 15 個素材來源與版本號、音訊引擎 blob 不變。未完成真實瀏覽器/iPhone 旋轉、縮放、音效與 Pages 驗證；不能保證崩潰完全排除。
- 程式 commit `c5e64d8adcbc5a0ab9e426126f22e13dc7c1e720`；index blob `9df7452fbda38dbcb5ecdfff358f67c09c3bf217`；guide blob `2bdaaf8dda88a3cfae0407d3321ab20abb423567`，均已讀回核對。V6.0.22 回復點 `97d29f00801ddecc7b07761e488d639d31b267d8`；V6.0.20 FINAL COMPLETE 基準維持不動。

## V6.0.22｜手機指南縮放穩定性修正（2026-11-29）

- 使用者回報指南上方立繪雙指放大時整頁閃退、重載破圖。已檢視實際程式及 WebP 標頭：王者手機立繪 460×690、桌面 760×1140；原 srcset 可能依高 DPR 選到桌面素材。圖層、Canvas、底層抽卡舞台共同造成渲染／記憶體壓力為推論，未取得 iOS crash log，不能確認單一根因。
- 15 個角色／漂浮卡背 img 改以手機來源為預設，桌面依裝置判斷切回既有桌面檔；高 DPR 手機不自動升級這些素材。星光 picture 增加粗指標裝置判斷；不修改原圖檔及構圖。
- 原生雙指縮放仍允許：子頁 touch/gesture 與父頁 visualViewport 協調，在多指手勢期間或 scale > 1.04 時進入低負載狀態，停止立繪呼吸、卡背漂浮、Canvas 與前景粒子；卡背暫用平面變形及取消陰影。縮回正常大小後恢復。
- 進入指南時隱藏底層 main 的繪製並暫停 CSS 動畫，保留原幾何及既有 stage paused 機制；退出恢復。不是銷毀 WebGL／圖片或保證回收全部 GPU 記憶體。iframe 若單獨重載，在 ready 時重新同步可見狀態。
- 手機 hero 解碼依兩張一組排程，等待有時間上限，避免每次進入重新解碼；Canvas 寬高均有上限，尺寸未變不重建，縮放時不重新分配。四張決鬥流程圖改 lazy loading（初次滑至該區可能短暫等待）。同源 img 載入失敗最多重新請求一次，裝飾性 hero 圖仍失敗則隱藏，避免破圖符號；不是無限重試或保證原圖恢復。
- 正式分支版本 index/guide V6.0.22；guide iframe 快取隨版本更新。音訊引擎 V6.0.21 保持 blob `a5a37cf760fda393d0d2886bda1a3e6f543a63ae`，音效、收藏、卡牌資料不改。
- 程式 commit `97d29f00801ddecc7b07761e488d639d31b267d8`；index blob `36d7931b9d71eff7d22045161341f754efd22dfa`；guide blob `8e45826abac096c580bfdbc1391f57eaa17e4a6b`，已讀回核對。修改前程式回復點 V6.0.21 `cc35e1a7f0a7b95e395e963cdcc0723841763f16`；原 V6.0.20 FINAL COMPLETE baseline 保留。
- 本次檢查範圍：來源、15 個 hero img、4 個流程圖、版本／快取、導航與音訊引用的靜態核對；尚未實際 iOS pinch zoom、瀏覽器回歸、GPU 量測或 Pages 部署驗證。使用者需測試連續放大／縮小、直橫轉向、指南進出、立繪與插畫、聲音。若仍閃退，下一階段考慮手機靜態合成主視覺，需另行驗證，不先改正式美術。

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
| main 程式頁尾版本 | V6.0.30 |
| 最佳完整版快照 | [baseline/v6.0.20-final-complete](https://github.com/Phoenixes-Marketing/phoenixes-cards/tree/baseline/v6.0.20-final-complete) |
| 最佳完整版程式 commit | `b3db20cd0e4797efdda2280231a97ffd81df339c` |
| 正式分支 index.html blob | `d1b24759fdc503a329be798e7e84c46243dfdf4f` |
| 正式分支 guide.html blob | `d05346cfd8a06aa1c24fc169336e1f2c1721fba0` |
| audio-v54/audio.js blob | `ca3f025d657908810a946569ab9c44df46fbb232`（V6.0.28 手機 Book A 10%） |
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

唯一當前音訊設定依據：[`audio-v54/preset.json`](../audio-v54/preset.json) 與 [`audio-v54/audio.js`](../audio-v54/audio.js) 內嵌 preset，兩者必須一致。音訊混音基準為 V5.4.5，V6.0.27 取消 V6.0.21 強制 Playback，恢復原本預設 Web Audio 模式；V6.0.28 所有 Book A 手機 10%、電腦 30%，普通 Click 35%。遊戲正式分支版本為 V6.0.30。A–H 測試頁與 B3 候選面板屬歷史實驗，不是正式設定。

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
