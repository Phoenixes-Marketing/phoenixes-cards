# 封王卡牌 — V5.0 開發交接

> 歷史開發紀錄（已封存為參考，不代表最新狀態）。目前正式完成版為 V5.4.5 FINAL COMPLETE；接手優先閱讀 [PROJECT-STATUS.md](PROJECT-STATUS.md) 與 [REPOSITORY-GUIDE.md](REPOSITORY-GUIDE.md)。原始段落保留，舊「現行」或「待驗收」敘述以當時情境解讀。

更新：2026-11-28

## V5.4.2｜行動裝置音質重製（2026-11-28）
- 使用者明確授權修正並部署正式站；獨立分支 `codex/v5.4.2-audio-quality`，正式實作 commit `f996771d4844bfb498acd88bcb0d8bdf4d6a28ba`，修改前回復點 `72e809d944eea3840b9d31bd04066be76ea0af66`。本次沒有修改開場互動／自動播放政策、遊戲規則、收藏鍵、美術或既有音效選擇。
- 保留 V5.4.1 全部 variant、on/off、volume、rate、delay、BGM H 與蓄力手勢。正式 12 個 SFX 和 BGM H 改由原始來源直接各自輸出 48 kHz OGG Vorbis q7 與 AAC-LC 256 kbps，不再 OGG 成品轉 AAC；28／25 Hz high-pass 清除無效超低頻，維持 SFX -18 LUFS、BGM -24 LUFS、limiter 安全餘裕。完整來源、規格及 SHA-256 在 `audio-v54/TRANSCODE-V5.4.2.md`、`audio-v54/ANALYSIS-V5.4.2.json`。
- 正式播放端只將低通截止由 tear/flip 11→13 kHz、click 8.5→10 kHz、其餘 12.5→16 kHz，減少手機上過度暗沉；原 volume 完全不變。`audio.js` 及每個音檔使用 `v=5.4.2` 快取鍵，避免手機繼續播放 V5.4.1 舊檔。
- 音檔驗證：13 組 OGG/AAC 全部 codec、48 kHz、時長、響度差與真峰值通過；最高真峰值仍低於 -2 dBFS。正式 preset 設定與 V5.4.1 深度比對完全相同，只有版本號更新。
- 本機與正式站 Chrome：桌面 1366×850、手機觸控模擬 390×844 的開包、蓄力、撕包、能量、翻牌、圖鑑、收藏保存、BGM 與 console/network 回歸通過；正式開包 2980ms、p95 7ms、worst 28ms、slow frames 0。自動播放允許與阻擋、首次操作恢復、intro/BGM 不重複及 13 個 OGG 解碼失敗後全數 AAC fallback 通過。
- GitHub Pages run `46149114739`、deployment `8129966209` 均 success。正式 `index.html` blob `a5643f47b55dfe286e0263bb9fd95430fcfd1f8e`、`audio-v54/audio.js` blob `9c6c7ff583b0da8f6fc1fa2c25b2dc1ff693eaca`，線上 intro/BGM OGG、M4A 的 bytes、SHA-256、MIME 與 commit 完全一致；正式網址 `https://phoenixes-marketing.github.io/phoenixes-cards/`。
- 未驗證：實體 iPhone／Android、Safari、藍牙耳機及真人聆聽。Playwright WebKit 執行檔仍不可用；手機 Chrome 測試是觸控模擬，不得描述成實機。使用者將以正式站實機聆聽後回報氛圍與音色。

## V5.4.1｜開場、音訊相容性與主畫面圖示（2026-11-28）
- 使用者已明確授權本次修正及正式部署；獨立工作分支 `codex/v5.4.1-compat-fix`，程式提交 `58438ae4ee02acb25ae215364d8096907b22be78`，修改前正式回復點 `9142692ebb49dd097c1c0cbef2e478d8c3f7d1a8`。既有 `codex/v5.4-audio-lab`、`baseline/v5.3.3-final-complete` 及其他成熟版分支未移動。
- 開場遮罩由按鈕改為 `aria-hidden` 非互動層，移除點擊、觸控與 Escape／Enter／Space 略過；維持 V5.3.4 的 3200ms 時序、素材等待、8000ms fail-open、reduced-motion 及主畫面淡入。開場自然操作只嘗試啟用音訊，不改變時間軸或觸發主畫面動作。
- 音訊採合法 best-effort 自動 `AudioContext.resume()`；懸置的 resume 以短逾時靜默返回，不阻塞開場。首次可信 pointer／touchend／click／keydown 會再次啟用；仍在開場時只從相符進度播放剩餘 intro，開場結束後不補播。BGM 啟動加上競速鎖，visibility／pageshow 恢復不重複建立循環音源。
- 依使用者追加決定，正式音量只改 `intro 30→40`、`click 20→35`、`inspect 20→30`；其餘 variant、on/off、音量、rate、delay、BGM H 與蓄力手勢完全不變，`audio-v54/audio.js` 與 `audio-v54/preset.json` 已同步。
- 正式 preset 實際選中的 12 個 SFX 與 BGM H 增加 AAC-LC／M4A 備援，只在 OGG 請求或解碼失敗後載入；來源、FFmpeg 指令與 SHA-256 記錄於 `audio-v54/TRANSCODE-V5.4.1.md`。Web Audio 仍以 decoded buffer 循環 BGM，測試確認重複 resume／pageshow 不會產生第二條 BGM。
- 沿用既有 Phoenixes Logo 製作 180、192、512 PNG 與 512 maskable safe-zone 圖示；新增相對路徑 manifest（`id`／`start_url`／`scope` 均為 `./`、`display: browser`）。保留原 favicon、title、description、OG，不新增 service worker、standalone 強制或快取策略，`phoenixes-portable`／`phoenixes-round` 鍵及內容不變。
- Chrome 實際瀏覽器引擎測試：允許自動播放時開場約 3298ms，intro／BGM 各一次；模擬自動播放封鎖時 resume 98ms 內返回 false，首次手機觸控後成功啟用且開場不略過、不重播。OGG 解碼失敗時 13 個正式音訊全部改用 M4A；manifest、PNG MIME／尺寸、maskable、收藏重載與無 service worker 通過，無程式／HTTP／請求錯誤。
- 完整桌面 1366×850、手機觸控模擬 390×844、矮螢幕、低品質、reduced-motion、鍵盤、N／SR 預覽與縮放回歸通過；開包 p95 均 7ms，桌面最慢 35ms／1 慢幀，手機最慢 21ms／0 慢幀。桌面及手機各十包均取得 40 ID／37 款，刷新後收藏保留，暫態物件 0、Canvas 9、文件 1。
- V5.4.1 程式與初版交接已由 main commit `59907b57a3cc6e1bbae6a8a2fdcaa27a0ac4606f` 部署；GitHub Pages run `46145960815`、deployment `8129549384` 均 success。正式站 `index.html` blob `d68def91073cc6abea258b573df8339c43821553`、`audio-v54/audio.js` blob `36127e2bee87a5b79efd2075e997a16cfc2a5244`、manifest blob `b13f6a1c5b5e57ca662dd7f844e0e2d86bf19995` 與提交一致；正式網址的 manifest、四張 PNG、M4A MIME 及桌面／手機相容性、音效、開包回歸再次通過。正式網路首次載入因保留素材等待，測得約 6015ms 才完成開場，仍低於 8000ms fail-open。
- 未驗證：實體 iPhone／Android、Safari、藍牙裝置、iOS 靜音開關及真人聆聽；本機缺少 Playwright WebKit 執行檔，因此不得把 Chromium 手機模擬描述為 Safari 或實機通過。瀏覽器可合法封鎖首次無手勢音訊，V5.4.1 只保證不阻塞、首次自然操作後恢復，不保證所有裝置首次開啟必定有聲。

## V5.4｜正式音訊整合（2026-11-28，待使用者實機聆聽驗收）
- 使用者明確授權將 Audio Lab B3 目前最滿意設定整合並部署正式版。固定設定保存在 `audio-v54/preset.json`：開場 I、按鈕 B、蓄力 F、撕包 C、能量擴散 F、飛出關閉、N 翻面 B、SR 蓄力 C、SR 揭曉 B、全部揭曉 SR D、檢視 B、圖鑑 A、下一包 D、BGM H／100%；完整音量、延後與速度值以該檔為準。
- 正式頁載入 `audio-v54/audio.js`，不顯示 Audio Lab 面板；保留正式 `phoenixes-portable`／`phoenixes-round` 收藏。Audio Lab B3 與 B1／B2 仍使用各自隔離的測試收藏及設定。
- 蓄力 F 每次手勢只從頭播放一次、不循環；音量、速度與明亮度仍隨拖曳百分比變化。停在中段直到音檔結束不會重播；快速拉滿、回彈或進入撕包都不呼叫 `stop()`，讓蓄力自然播完。其他 SFX 也不因動畫或動作結束被截斷；低於速度 1 的音效以實際播放長度安排淡出。
- BGM H 在瀏覽器首次允許音訊的使用者操作後開始循環。初次載入的開場音效仍受瀏覽器 autoplay 規則限制，不能保證未操作前播放；沒有加入強制開聲音遮罩或改動開場視覺。
- 保留 V5.3.4 開場時序、正式 CSS、素材、`v5Flight` 2350ms、按鈕蓄力 850ms、卡池與所有畫質。頁尾版本及字型子集更新為 V5.4；原 `baseline/v5.3.3-final-complete` 不移動。
- Chrome 桌面 1366×850 與手機觸控模擬 390×844 已驗證中段停住不重播、快速 100% 不截斷、撕包與能量擴散完整尾韻、BGM H、飛出關閉，無 console／網路錯誤。另各跑 10 包，共 40 張／37 款並重新整理驗證正式收藏。尚未測實體 iPhone／Android、Safari、藍牙設備或真人主觀聽感。

## 現行最完整成熟版：V5.3.3 FINAL COMPLETE（2026-11-28 使用者確認）
- 使用者確認新版網站識別效果良好，指定目前版本為最完整成熟版；主要開發階段結束，後續僅做小改動與必要修正。不另更改遊戲內版本號 V5.3.3 或 INTERNAL EDITION。
- 最新封存分支：`baseline/v5.3.3-final-complete`，應保留完整 repository snapshot，禁止覆寫、移動或刪除。已部署且使用者確認的程式快照 commit `92cc08272698ea523a10e38c5ed8aea06cfcb2fe`，index.html blob `4c6703b750ce7b7f1c7f1b25c50b98e47284a52c`；GitHub Pages workflow [46106719797](https://github.com/Phoenixes-Marketing/phoenixes-cards/actions/runs/46106719797) 已 success。本次封存紀錄僅改文件，不改程式或素材。
- 原 `baseline/v5.3.3-final`（commit `ef605a170b9c32a0428c149979e6b1a483a3d9d2`）及所有歷史基準完整保留，不得移動。舊版 V5.3.3 FINAL 章節為歷史驗收依據；後續以本節最新完整版本為基準。
- 網頁 title：「Draw! Duel Start! — Phoenixes: Internal Edition」；description：「一款以封王日常為靈感的非官方二創卡牌收藏遊戲。開啟卡包、揭曉未知卡牌，完成你的專屬收藏。」；favicon `assets/ui/phoenixes-favicon-v1.svg` 內嵌基礎款 Logo，原 WebP fallback 保留。網頁 title 不再附版本號。
- 鎖定既有畫質、美術、開場、開包、卡牌出場與翻面、粒子、場景轉場、圖鑑、預覽縮放及所有抽卡收藏規則。任何後續小改動先確認範圍，再從本版比較，禁止無故重做或降畫質，保留 localStorage 收藏。每次程式更新獨立記錄及驗收；版本名稱 FINAL COMPLETE 僅用於封存紀錄。
- 尚未完成的技術驗證：本版完整自動化回歸、最新幀時間/長時間記憶體量測、實體手機與 Safari 相容性；2K 輕微卡頓、神殿素材壓縮及分享 OG 圖為非阻斷的後續選項，不視為已承諾或必做。舊版測試數據不得冒稱本版實測；本次使用者接受不等於全平台驗證。
- 下次接手先核對 main 與最新封存分支差異，閱讀本節及歷史 FINAL 章節；若沒有明確新需求或實際問題，不主動重構。正式更新需使用者當次授權。

## V5.3.3 FINAL COMPLETE 後續識別微調（2026-11-28）
- 使用者確認將遊戲名稱的末尾驚嘆號改為英文句號，正式網頁 title 為「Draw! Duel Start. — Phoenixes: Internal Edition」。原標題修正提交 `16eb034438eebf7520f4d9f39ca71ecb15edca47`。
- 使用者驗收分享封面並手動上傳 `assets/ui/og-cover-v2.jpg`；上傳後查驗 JPEG 1200×630、446314 bytes、blob `2837b481338c2c06a16ce14b9193a653da5613df`，上傳 commit `448719aecee8f52e0bdac57d67638b26e10fe2b0`。封面採使用者提供的原始卡背合成版本。
- 本次僅在 HTML meta 加入 Open Graph 及 Twitter large-image 分享標題、描述、絕對網址、圖片資訊及替代文字；不新增遊戲畫面元素或圖片預載。網頁描述、favicon、遊戲內版本 V5.3.3、所有玩法與收藏均維持。
- 最新正式 main 較 `baseline/v5.3.3-final-complete` 多出上述識別微調；原成熟版與歷史備份不移動。後續應保留最新句號標題與 OG 設定。本節優先於前文舊標題及「OG 尚未客製」描述。
- 正式部署及各平台實際抓取、快取狀態需另行確認；不宣稱已完成平台分享測試或新版效能測試。

## V5.3.4｜開場文字先退場（2026-11-28，待使用者實機驗收）
- 使用者要求黑場中央 Duel Start. 先漸入、停留閱讀、完整漸出後才揭示抽卡主畫面。原 V5.3.3 舞台 1200–2400ms 與文字 2100–2800ms 淡出重疊，改為正常時間軸：文字 0–400ms 漸入、400–1400ms 停留、1400–2000ms 淡出，黑場 2000–2050ms，整體舞台 2050–3050ms 漸亮，3200ms 解除遮罩及開放操作。
- 原本並行素材解碼等待最多 2800ms、lead 最多 1200ms 保留；lead 起算改為遮罩掛載（而非 HTML 起始），避免前置載入消耗文字閱讀時間。慢速載入可能延長黑場；原 8000ms fail-open、略過、reduced-motion 150ms 及站內不重播保持不變。
- 只修改開場時間軸及版本顯示 V5.3.4（頁尾及字型子集）；網頁 title「Draw! Duel Start. — Phoenixes: Internal Edition」、描述、favicon、OG Image、素材、抽卡、收藏、其餘動畫及畫質不變。原 `baseline/v5.3.3-final-complete` 不移動。修改前正式含 OG 快照 `35d583873640be8ac5e6a02c5471a71c9863a909`。
- 以精確文字替換反向比對確認其餘 HTML 不變，並對 lead 0、100、400、800、1200ms 靜態檢查文字退場先於舞台漸亮、舞台結束先於解除遮罩。尚未實際瀏覽器測試、效能量測或使用者驗收；若不滿意可正常 revert 本次提交。

## 歷史穩定基準：V5.2.5 FINAL（使用者實際操作驗收完成）
- 使用者於 2026-11-28 確認 V5.2.5 效果很好，指定為新的穩定基準。當時後續修改從這版延續；現為歷史紀錄。
- 保存分支：`baseline/v5.2.5-final`，鎖定程式 commit `7e31ea1e8ef3b4e1b96466c92739aa9a8dab1d44`；`index.html` blob `13c8c497985f6ec483244e0bb7e1584d6fa9e734`。不得覆寫、刪除或移動此分支；舊 `baseline/v5.2.2-final` 亦保留。
- 鎖定已驗收煙霧上升／回拉淡出、圖鑑 650／450ms、卡牌檢視 600／450ms、原有拖曳旋轉速度、最新提示、畫質、美術、抽卡及收藏機制。之後在 main 或新開發分支修改並與本版比對。
- 本次只保存版本及更新交接，網站程式、素材與收藏資料不變。使用者已實際驗收；其裝置及瀏覽器未指定，不擴大宣稱為完整跨裝置驗證。

## 基準與狀態
- V4.0.14 已由使用者實機驗收，指定目前最成功版本；灰底已消失。V5.0.9 已提交 main，正式網站部署及使用者驗收待確認。
- Repo Phoenixes-Marketing/phoenixes-cards，main，核心 index.html。正式網站 https://phoenixes-marketing.github.io/phoenixes-cards/ 。
- 鎖定 commit efbafccca714d4d0353df39bdd9ece03397d2c6d；備份 baseline/v4.0.14-final-ui，不覆寫。完整歷史 docs/HANDOFF-V4.md。

## V5 範圍（使用者指定）
卡牌抽出後的文字、預覽、漂浮感、卡牌跳出動畫、卡面展示效果。具體風格、時序、文字、互動待使用者確認。建議先盤點既有四卡扇形、翻牌、全部揭曉、N/SR 展示、放大預覽與下一包銜接，再逐項設計；不是已批准的新規格。

## 不可任意改動
- V4 滿版舞台、透明橫幅、金紫按鈕（hero-glass-clean-v14.webp）、圖鑑版面與四邊框光、桌面32/手機12光粒、問號40% opacity。
- 開包前卡包高度、滑動回彈及按鈕共用開包流程、魔法陣、金紫能量、雙背景主光流及主開包解析度策略。
- 40張卡、N/SR、每包四張、每輪不重複、現有機率、localStorage phoenixes-portable / phoenixes-round。不可擅改卡池、收藏、增加音效。
- 卡圖 cards/、預覽 card-preview/；既有素材優先。保持手機與桌面體驗及效能。

## 接手流程
1. 讀本文件、HANDOFF-V4.md、main/index.html，核對版本及現有 reveal/preview/scene 相關程式。先做現況盤點，不直接改碼。
2. 與使用者確認 V5.0 第一項設計及完成標準，取得當前提交授權後才修改 GitHub。每次同步 title/footer、commit 與交接紀錄。
3. 分小版本驗收：卡牌出場、文字、漂浮、翻牌/預覽、N/SR 展示及下一包銜接；桌面/手機連續抽卡回歸測試。
4. 不將提交視為部署成功；由使用者實機驗收。FPS 未獨立量測、神殿壓縮與預載未完成，灰底根因未獨立驗證；非 V5 必做項目。

## V5.0.1（待驗收）
- 使用者同意直接更新 main，不另建測試站。修改 commit 23d04b9dd82e1ddc57232b2402451f83c37b36ff；修改前 main 與基準分支 index.html blob 均為 84afb4a80781743fa28e4ccf777a6064ce816760。
- C 方案：垂直抽離、左右螺旋式曲線、右上離場、右側回歸；CSS transform 關鍵影格 2.28 秒，125ms 列隊間隔，由右側位置先定位，依序往左補齊。未翻牌 body 浮動 5px，4.1–5.39 秒，低品質及 reduced motion 停用。
- 未新增粒子、Canvas、素材；保留開包與抽卡邏輯。title/footer 同步 V5.0.1。軌跡為分段 CSS 插值，連續性、卡牌重疊、手機/桌面與 FPS 尚未實機驗證。使用者不滿意可 revert 上述修改 commit，基準分支不覆寫。

## V5.0.2（待驗收）
- 使用者批准直接更新 main。程式 commit 4cd6e358d7a154a35487891db6b90b34009f3563；上一版復原點 23d04b9dd82e1ddc57232b2402451f83c37b36ff。
- 五段切線方向連續的 cubic Bezier，預算 97 個 transform keyframes/卡，WAAPI 播放 2380ms、145ms 間隔；卡頂追蹤切線、角度展開、最後16%轉正，縮放最遠 .42。段間速度仍需實測。
- 未翻牌 body 使用獨立 translate 漂浮，hover transform 上抬15px/1.04倍；低品質與 reduced motion 保留停止漂浮。未增加粒子、Canvas 或逐幀 JS 迴圈。title/footer V5.0.2。部署、FPS、實際視覺及回歸待驗收。

## V5.0.3（待驗收）
- 使用者批准直接更新 main。程式 commit 5c7ea6a32f3e5d3b4da270f1fc7259c8ae0a6c52；上一版復原點 4cd6e358d7a154a35487891db6b90b34009f3563。
- 簡化為右側升空、上方單一大弧、左側回歸；四段 cubic Bezier 預取樣弧長，梯形速度曲線（19%加速、51%巡航、30%減速），81個預算 transform keyframes/卡，1950ms、130ms間隔，由左至右定位。保留切線朝向、最後24%轉正、遠近縮放及 V5.0.2 hover/float。
- 未增加 Canvas、粒子或逐幀 JS；title/footer V5.0.3。正式部署、實際速度、重疊、FPS、手機/桌面回歸待驗收。V4.0.14 基準不覆寫。

## V5.0.4 H（待驗收）
- 使用者批准直接套用 H 模擬至 main。程式 commit b54bc872dd4d2e35e2abdb8538d7141ed37e832d；上一版復原點 5c7ea6a32f3e5d3b4da270f1fc7259c8ae0a6c52。
- 垂直抽離300ms、畫面外轉向140ms、右下單向景深滑翔1200ms、定位回正400ms；每張間隔150ms。初始俯仰46度、側身34度、細微側傾4度、回正1.5度上限。預算 WAAPI transform，無新增逐幀 JS、Canvas 或粒子。
- 保留既有正式扇形定位（9度間距）及 hover，依卡序懸浮3–4.5px、4.1–5.39秒；揭曉前以 CSS 強制隱藏 slot/hero 正面，open 後沿用既有翻牌。未改卡池、收藏及 SR 流程。title/footer V5.0.4。
- 正式舞台尺寸與模擬不同，採響應式座標與既有扇形；不是逐像素移植。實際部署、正面保護、手機/桌面動作、連抽及 FPS 待驗收。基準分支不覆寫。

## V5.0.5–V5.0.7（待驗收）
- 使用者批准三項修改，要求低效能負擔。V5.0.5 commit 66b1166c780a92676dc1aa93b1a23172398adf1f：場外轉向140→450ms，總單卡2350ms，其他飛行參數不變。
- V5.0.6 commit 29938c0efaa3a029077ceb4d0902f4af9b98b82b：按住未揭曉卡橫掃，12px水平門檻，事件式命中與去重佇列，N沿用 reveal，SR清空佇列並進入原揭曉流程；取消/放開/失焦處理，保留單點及全部揭曉。手機 pan-y，待實機驗證。
- V5.0.7 commit 32dabcae23d7284006162803f1583f0fbcb42319：既有兩片封口素材加入進度連動的 CSS 3D 彎折姿態及撕離中間影格；非真正多段網格物理捲曲。保留向上開包、原回彈、能量及素材。未移植 PRISM 程式碼或資產，僅參考概念；未新增常駐迴圈、Canvas、粒子或依賴。
- 各版本獨立 commit，V5.0.4 復原點 b54bc872dd4d2e35e2abdb8538d7141ed37e832d。部署、JS瀏覽器執行、手機/桌面、橫掃SR中斷、連抽、FPS均待驗收；V4基準不覆寫。

## V5.0.8（待驗收）
- 使用者確認 V5.0.5 飛入時間差改善；V5.0.6 橫掃未成功且 SR 頻繁中斷，V5.0.7 鋁箔受力不明顯，要求先撤回兩項。以 V5.0.5 index.html 為基礎恢復，保留450ms場外轉向及原開包效果。
- commit c415b0535bfe882f7c339f2c31a69cc0a3117ecf。漂浮選擇器移除 :not(.open)，翻牌前後持續 CSS translate；hover 同樣適用。桌面幅度10–14.5px、依卡寬上限8.5%響應式縮減；週期3.4–4.81秒。低品質幅度5–6.5px、5.6秒；reduced motion 停用，圖鑑開啟暫停。無新增常駐JS或素材。
- title/footer V5.0.8；V5.0.7 復原點 32dabcae23d7284006162803f1583f0fbcb42319。部署、漂浮/翻牌/SR回歸、FPS待實機驗收。V4基準不覆寫。

## V5.0.9（待驗收）
- 使用者確認 V5.0.8 卡牌漂浮效果可接受，回報定位後背景視覺斷差。保留卡牌及開包動畫。
- commit 1c220a04862b507a181f1a4ec2e48ed7aae82058：背景 WebGL 各圖層改用獨立渲染時鐘，暫停時不累積時間，恢復每次最多前進60ms；保留原更新頻率、開包/低品質圖層跳過策略。開包期間活躍圖層相位推進較慢，無新增渲染迴圈或素材。此為程式推定原因，實機斷差及FPS待驗證。
- V5.0.8 復原點 c415b0535bfe882f7c339f2c31a69cc0a3117ecf。

## V5.0.10（已部署正式站）
- 2026-11-27 從遠端 main 的交接 commit 7a77de1dbc1ad72d18d46f20e9e4385b09ab18c2 建立本機復原點 `baseline/v5.0.9-pre-optimization`，未覆寫 V4 基準；工作分支 `codex/v5.0.10-quality-calibration`。
- 程式、測試與初版交接 commit 846a1c6b5cd7667d024eaf35b6233004cba66981；正式 main 最終 commit 5f1c37ae3ab3431a359da5ba1f553e0339cfefd9，後者只補正式站重新整理時可取消背景卡面預載的 QA 判定，不改網站畫面或流程。
- 單卡預覽改依頂部品牌列、SR 標題、底部操作說明、頁尾、安全區與可用 viewport 計算；桌面 N/SR 上限 460/430px，行動裝置另受 78/74vw 限制。保留完整比例、原圖、縮放、平移、雙擊與關閉操作。SR 標題與卡面、品牌列不再重疊，操作說明移至頁尾上方。
- `foil-mask.webp` preload 補上匿名跨來源模式，消除瀏覽器因憑證模式不符而放棄預載的警告。title/footer 同步 V5.0.10。未改四抽、十包、卡池、機率、收藏、localStorage、V4 UI、開包、450ms 場外轉向、卡牌漂浮、背景渲染策略或任何特效素材。
- `tests/pack-opening.cjs` 校正至現行共用開包流程及實際拖曳距離，新增 N/SR 預覽安全區、縮放、首次/重複載入、十包後 DOM/動畫/記憶體回收量測。桌面 1366×850、觸控模擬 390×844、矮螢幕 480×568、低品質 320×568、reduced-motion 及鍵盤流程皆通過；Chrome 158 無 console、HTTP 或請求錯誤。
- 開包前後量測：桌面 p95 7ms、最慢 7ms；390×844 p95 7ms、最慢 14ms，皆 0 個 >34ms 慢幀。十包桌面與觸控模擬皆取得 40 ID／37 款並於刷新後保留收藏；暫態粒子物件歸零、Canvas 固定 9、文件固定 1。垃圾回收後 JS heap：桌面 1.41→3.19MB，刷新並顯示 40 張圖鑑後 1.96MB；手機 1.45→3.22MB，刷新後 1.99MB，未見持續累積證據。
- 有快取的本機伺服器首次載入約 0.8 秒／約 4.57MB 傳輸；同分頁重載約 0.18 秒／19 個資源全數命中快取、資源傳輸 0KB。完整 PNG 1000×1450，預覽未裁切、未拉伸；未用降解析度或隱藏特效換取數據。
- 本機證據位於工作目錄外 `C:\Users\xxian\Documents\ChatGPT\phoenixes-cards-qa-v510-final`；正式站證據位於 `C:\Users\xxian\Documents\ChatGPT\phoenixes-cards-qa-v510-production`。GitHub Pages run 45990124408、deployment 8108543463 成功；正式 title/footer 為 V5.0.10，線上 index blob 與提交一致。正式站桌面／手機模擬／矮螢幕／低品質／reduced-motion／鍵盤及各十包 40 ID／37 款回歸通過，無 console、HTTP 或請求錯誤。手機仍為 Chromium 觸控模擬及 463×574 可視瀏覽器檢查，不代表實體手機或 Safari；使用者實機驗收待確認。

## V5.0.11（待驗收）
- 以 Work 優化後 V5.0.10 blob d31cb865a4fd6e36c0f047ed3994411a864a974d 為基礎。使用者要求 Chat 微調 SR 翻面及一般預覽尺寸斷差。
- commit 442c3e0a70b80dcead8b4ad465d05dbf6f9deb5a：SR蓄力終點由104%改100%，heroTransition等待WAAPI finished後取消，單調無超越緩動，預覽250→300ms，SR返回重新測量浮動卡片位置。保留Work預覽尺寸、縮放、抽卡及其他特效。無新增常駐迴圈。部署與實機驗收待確認。

## V5.0.12（待驗收）
- 使用者確認 SR 揭曉改善，一般預覽仍有尺寸回跳。commit 4612e00580dd6bf160fb30ecb9424fe537e07f8b：一般預覽改固定最終尺寸220ms淡入，延後初始滑鼠透視至實際移動；保留 SR 揭曉、縮放與其他效果。透視為推定原因，實機待確認。V5.0.11 復原點 442c3e0a70b80dcead8b4ad465d05dbf6f9deb5a。

## V5.0.13（待驗收）
- commit d3119f6af94371e6ff9c3fc5e6e66d62779cd8d6。定位到 Work 的 syncPreviewLayout 由 class/message MutationObserver 延後重算，manual() 才填說明造成尺寸變動。改進場前填文字並同步測量，移除該 observer，保留 resize/visualViewport resize；N 不預留隱藏 SR 標題。手機 footer 左側至少24px且考慮安全區，右側至少16px。保留 V5.0.12 固定尺寸淡入及 SR 動畫。實機待確認；V5.0.12 復原點 4612e00580dd6bf160fb30ecb9424fe537e07f8b。

## V5.0.14（待驗收）
- 使用者確認 V5.0.13 預覽改善，2K 全螢幕效能暫不處理。使用者上傳 assets/ui/phoenixes-logo.webp（30268 bytes），要求替換左上文字並將 INTERNAL EDITION 移至右下。
- commit 4518371fa8546428fabec64c3ae3ae60682147ed：Logo 桌面108×48、手機88×44 CSS 容器，contain 等比例，維持按鈕與 header 高度；footer 左版本收藏、右 edition，手機左右至少24px安全邊距。無新增動畫。V5.0.13 復原點 d3119f6af94371e6ff9c3fc5e6e66d62779cd8d6。部署與實機待驗收。

## V5.0 FINAL — 使用者驗收完成
- V5.0.14 為使用者指定的最終穩定基準，保留全部現有開包、飛行、漂浮、預覽、縮放、Logo、footer、收藏與抽卡邏輯。2K 全螢幕輕微卡頓暫不處理；V5.0.10 自動化量測不等同 V5.0.14 實測。
- V5.1 先獨立模擬卡牌材質：厚度、clearcoat、N 霧面、SR 選擇性全息、文字保護；不先改正式動畫或卡池。參考 Lone3m-tech/prism-holo-pack，保留 MIT 署名如採用程式碼，不使用其專有品牌素材。

## V5.1.1（待驗收）
- 使用者實驗台 A：厚度3px、亮膜18%（N為其30%）、SR雷射66%、閃粉0%、雙軸傾斜40°、基準折射161°。保留原圖矩形輪廓，SR遮罩插畫區 x12.2% y18.4% w75.6% h51.8%，縮放時隱藏材質。僅 hero 預覽及共用 SR 大卡揭曉，無新常駐迴圈；四張手牌與抽卡不改。厚度層置於 tilt 後方。使用者要求未來實驗台文字與底色高對比。commit e898f180550ffc66f3a5bf441efc017680d5f10c；正式部署與實機待驗收。復原 baseline/v5.0.14-final。

## V5.1.1 驗收未通過，撤回至 V5.0.14 FINAL
- 使用者回報灰色外框、厚度不隨翻轉、載入頓挫；虹彩可見但整體缺點大於優點。厚度層與混合合成為可能原因，未量測確認。
- 完整還原 baseline/v5.0.14-final 的 index.html，不保留 V5.1.1 材質層或傾斜改動。還原 commit cc364739ef0dd16abb084610938b60da18d2993c。後續改自製輕量特效，先獨立測試；不再套用該開源材質方案。正式部署待使用者驗收。

## V5.1.2（待驗收）
- 從 V5.0.14 FINAL 直接開始，自製 SR 手牌正反面靜態金色 drop-shadow；解除 SR face 裁切，光暈附著圖片，隨既有翻面、飛行、漂浮。低品質單層光暈；不增加外框、厚度、動畫迴圈、粒子。N、hero、抽卡與其他流程不變。保留原有 SR 揭曉環境效果。commit 03a47a6b29439a45c071b01d94225d22d7a13fab；部署、翻面與效能待實機驗收。

## V5.1.3（待驗收）
- 使用者已上傳三個 WebP，Git tree 確認存在。SR 正反 face 附著靜態火焰圖，初始 inset -8%，白金核心 drop-shadow；移除舊 SR 手牌環境動畫，標章於 commit 後顯示並跟隨 body 漂浮，寬40% 高16%卡寬。footer 三欄同字級同色，收藏置中，手機安全邊距。無新動畫迴圈。火焰貼合與素材實際視覺比例、部署及效能待實機驗收。commit 7ceb7372b0b308814f331470f46856ca0c766a70

## V5.1.4（待驗收）
- 使用者確認 v3 四張 AI 美術素材，Git tree 確認 assets/ui/{rarity-n-v3,rarity-sr-v3,n-edge-v3,sr-flame-v3}.webp 存在。N銀紫、SR金紫 face-local 靜態圖，初始貼合比例 N121×117%、SR133×124%，移除舊 drop-shadow；SR漂浮時僅 opacity 2.8s 呼吸，低品質及 reduced-motion 停用，並非真實火焰流動。標章左下角同 CSS 高度15.5%卡寬，無副標；頁尾三欄保留，Cinzel + Noto Serif TC 以 Google Fonts 字元子集非阻塞載入，具本機 fallback。未改開包或抽卡。commit f8c3477c7faea07cecf26e5a82433b16df095cce；貼合、實際字型載入、手機與效能及部署待驗收。回退 V5.1.3 index blob 247f33f899015f9390c217821948594207fece42。

## V5.1.5（待驗收）
- 保留 v3 素材，N外光116×112%、SR126×119%，face::after 固定細光沿原始直角 face；SR 外光 SVG turbulence/displacement scale9、3.6s，僅桌面>800px正常品質、已開包、當前正/反面，低品質/手機/reduced motion不套變形。保留既有明暗動畫。標章高度20%卡寬，左下各外移3%；footer桌面32px、手機28px最低安全邊距。未改抽卡及開包。SVG實際相容性、效能及光框貼合待實機驗收，若頓挫優先移除SVG filter。commit 78128bfc1d085eee765db72b81ca0aae5a6a57c5；回退 V5.1.4 blob e3c5c428f7b2eb343753d45f22110431d1c502f6。

## V5.1.6（待驗收）
- 手牌取消 N/SR 標章；保留內部 rank、抽卡及收藏邏輯，現有 1–19 SR、20–40 N 分組作為視覺類型代理。N 移除不貼合的 WebP，改用 face 精準銀白輪廓；SR 保留外側金紫圖，縮至 inset -7% -9%，固定白金輪廓，SVG scale18/2.8s，高品質桌面才使用，其他品質以 CSS 2.8s 位移伸縮持續動態，reduced motion 停用。圖鑑及預覽稀有度標題未改。外側素材實際貼合、動畫與效能待驗收。commit 594190bd487cb7dec000b3cc22522770a23900bd；回退 V5.1.5 blob 9995d712b1d023c277f59610269ae341431b9912。

## V5.1.7（待驗收）
- 實際檢視 sr-flame-v3.webp 640×928，目視核心直線約 x77–558、y105–854，依此校正外擴 left16%、right17%、top14%、bottom9.9%，非等比例置中。能量移至 face 前景 z4，screen 混合，保留原動態及固定輪廓。素材圓角與直角仍可能有落差，實際混合、貼合及效能待驗收。其他不變。commit d481bc4ad23e48cc5d36cfaec589cb8a3f939717；回退 V5.1.6 blob 4e86ed28e46cf4d41cbb0a96ce8d2c6114024da3。

## V5.1.8（待驗收）
- 使用者要求直接更新正式站，由使用者測試回饋。取消整層 scale/skew，保留 face-local 前置 screen；根據既有素材核心 x77–558、y105–854 計算，定位 left−13.37%、right−14.37%、top−11.12%、bottom−6.59%，核心目標左右內縮2%、上2.2%、下2.8%，固定金線同位置。SVG 單 octave，baseFrequency 2.8s 與 scale 12–17 / 3.7s 無限循環；移除品質等級切斷，所有裝置在非 reduced-motion 且已就定位、未開圖鑑時只對當前人物卡面啟用。飛行中所有輪廓透明、不套 filter，等待現有 opening 的全部 flights finished → zone.spent 後漸入 0.85s（輪廓0.65s）；不改飛行或抽卡流程。原圖內嵌光線仍可能局部扭曲；實際貼合、動畫連續及多卡效能待使用者實測。commit 3f17158264ec297735d222a5f058687c0b80b003；回退 V5.1.7 blob 153e7df17cd9d40dd8908d4e2f8a790e88480e4b。

## V5.1.9（待驗收）
- 使用者確認 V5.1.8 改善，要求人物/魔法陷阱光框左右內縮1%、上下2%；沿用素材核心座標校正前置光圖 left−14.69%、right−15.71%、top−11.46%、bottom−7.48%，固定細光 inset 2% 1%。以柔邊 CSS mask 收斂火焰外擴；SVG stitchTiles/feTile/feOffset 將位移雜訊單方向向上平移一個週期(.25 bbox)，1.85s 線性無限循環，scale .023 bbox，不再來回變頻/變幅。實際瀏覽器無縫程度及效能待驗收。hero manual 就位後 aura-ready 漸入，zoom>1 隱藏並停用 filter，關閉先移除 aura-ready，手牌在預覽遮蔽時不跑 SVG。未改開包、抽卡、收藏、既有頁尾。commit d81d2ebb9fa04e48460f9436532633025b5439b2；回退 V5.1.8 blob 6fd18655cf1a12cc48aecb7f72ee54e5d52bc5ca。

## V5.1.10（待驗收）
- 使用者認可 V5.1.9 整體方向，回報人物光效磨砂感及銀線太細。SVG noise baseFrequency 7/16→3/8，displacement scale .023→.014，保留 stitchTiles、單向1.85s循環及柔邊遮罩；磨砂原因為推測。雙類型固定光框四側 inset .5%；SR 素材依既有目視核心校正 left−15.35%、right−16.37%、top−13.38%、bottom−9.28%。銀線1→2px，提亮白色及冷紫外暈，SR 固定線維持原強度。手牌與 hero 共用；飛行不顯示、就位漸入、zoom>1 隱藏皆保留。未改其他機制。commit 0a40cd22d2c20d6e497fd24678a43ec1e8dce0a1；回退 V5.1.9 blob 003da51a577090e20abc7d90defdb81cccb8c24d。實際質感、貼合、循環及效能待使用者驗收。

## V5.1.11（待驗收）
- 使用者要求固定輪廓上下內縮1%、左右0.3%，銀白與白金核心皆3px，預覽不顯示 SR/N。沿用素材核心 x77–558/y105–854 對應定位，left -15.61%、right -16.65%、top -12.74%、bottom -8.68%。
- 將噪聲位移替換為內嵌32×32週期平滑正弦雙通道 PNG（無額外請求），SVG feImage/feTile/feOffset 單向1.85s循環、GaussianBlur .009/.006、scale .016；目標減少磨砂，實際 SVG 相容性及效果未驗證。保留原圖及遮罩、飛行後漸入、zoom>1隱藏、背景手牌暫停運算。預覽標題 visibility:hidden + aria-hidden，保留原預覽幾何，圖鑑未改。commit 064c8b3aad89e6666f16c0ba341fd64be0881c32；回退 V5.1.10 blob ef60bb6660fdbc6463f5325731fedcb3007f6c2f。

## V5.1.12（待驗收）
- 使用者肯定 V5.1.11 平滑火焰效果。兩類型固定輪廓線 3→2.5px，四角 radius 0→3px，銀白泛光 3/7→4/9px，白金泛光 4/7→5/9px；既有顏色及透明度不變，內縮上下1%、左右0.3%不變。僅修改共用固定輪廓 pseudo-element；原始卡面不裁切、原始火焰素材與波形位移及漸入均不改，預覽仍無稀有度標題。commit 9cf30c65b3ca1024d1744333f32bce7d83659b66；回退 V5.1.11 blob f6848e200aea1346c08cfc7148e31e6c4a1ab8a0。實際視覺及部署待驗收。

## V5.1.13（待驗收）
- 使用者確認 V5.1.12 金框效果差不多定案；只微調魔法/陷阱卡銀框。核心2.5→2px，銀紫 rgba(222,215,239,.65)，內層泛光5px rgba(233,225,255,.48)，外層12px rgba(196,174,255,.52)。金框完整保留，兩類型 inset 1% .3%、radius3px 不變，手牌及預覽共用。無新增素材或動畫。commit 1dfdaf69ee609a46b8b163eb9d524ca99658e231；回退 V5.1.12 blob fa8fdf3ec1adff2f1933983fdcfd70da85ce3e30。實際銀框質感及部署待驗收。

## V5.1.14（待驗收）
- 使用者明確認可 V5.1.13 為截至當時最佳效果，保留為視覺基準：程式 commit 1dfdaf69ee609a46b8b163eb9d524ca99658e231 / blob 279bc9daf9262383846592c20712df1e82114dab。金框及平滑火焰已獲正面回饋，後續不動。銀框維持2px、radius3px、inset 1% .3%，核心改 rgba(242,236,255,.84)、近光3px rgba(249,245,255,.68)、外光12px rgba(194,172,255,.60)，改善灰筆刷感且不新增圖層。金框、動畫、預覽及抽卡機制完全保留。commit e956251d872bd4f589c986a0a3dd4895af6a7065；回退 V5.1.13 blob 如上。後續規劃人物卡展示背景（rays/halo/ribbon），尚未修改。實際銀框與部署待驗收。

## V5.1.15（緊急修正，待實機驗收）
- 使用者回報 V5.1.14 預覽轉動嚴重卡頓、返回手牌顯示背面。可能原因為 SVG filter/混合與雙面 3D 合成衝突，未獨立重現。settleHandFace 於 commit/summon 回程固定 open+revealed-flat；已揭曉 slot 直接顯示前面、隱藏背面，不再使用 180° 雙面合成；preview/manual 同樣固定 preview-flat，保留外層 tilt；preview finally 依 seen 恢復正面。close 清除待執行 RAF/光效計時；修正被註解吞掉的 resize listener。
- 保留 v3 紋理/輪廓與漸入，前景 aura 改正常 alpha 混合；高品質桌面已就定位才跑 SVG 波形，預覽操作期間暫停位移 280ms，手牌在預覽中暫停漂浮與 filter；手機/低中品質使用靜態紋理、手機停用舊 preview sweep/spectrum/metal，取捨流動動畫以保操作穩定。未量測 FPS。手機 header 68px/footer 42px、頁尾左右38px（窄機30px）與 safe area、按鈕/Logo垂直置中，操作按鈕上移避免 footer，保留字體及抽卡邏輯。commit d4233c0b6a8a9495aa57b18ad0c27309e2f44dce；回退 V5.1.14 blob a274024a4cf6e768190b841555915555510dffc2。手機 Safari 與桌面實際正面恢復、旋轉、畫質和部署均待驗收，V5.2 暫停。

## V5.1.16（待驗收）
- 使用者確認 V5.1.15 手機預覽卡頓/返回卡背問題與上下欄均已改善，接受手機靜態光效。新回報：手機 N 翻牌先看到背面翻轉再瞬間換正面。推測原本 ordinary 雙面3D 到 commit 固定正面的銜接與瀏覽器合成有關，未獨立重現。
- 僅修改 ordinary：coarse/no-hover/<=600px 使用單平面兩段 WAAPI scaleX 1→.025，於最窄時明確隱藏背面顯示正面，再 .025→1；45/55%分段保留總時長550/320ms，完成後 commit 固定正面，異常 fallback 亦 commit；reduced-motion 直接正面。桌面原翻面、SR、光框、手機 UI、機率與收藏不變。commit 00a3fc4287de29cec9d0987e25a78dc1de647800；回退 V5.1.15 blob b9ee77ee2d29e4784b6129301be6e4a728971a6f。手機單張/全部揭曉及返回預覽待實機驗收。

## V5.1.17（待驗收）
- 使用者確認 V5.1.16 暫無重大問題，作為穩定基準（commit 00a3fc4287de29cec9d0987e25a78dc1de647800 / blob 43596a7301d29a11abc2c0c1c53a89db1e34176b）。回報預覽鏡面反光消失或溢出。程式確認 face overflow visible、舊 spectrum/metal inset−70%，且 V5.1.15 interaction/mobile 停用舊材質。
- 僅 preview card(c,true) 換為獨立 card-reflection 裁切容器（inset0/overflow hidden/z2），單層銀白或暖白線性漸層，沿既有 track RAF 的 --fx/fy/fr 移動、tracking 時淡入 .62、停止追蹤淡出；不使用 mix-blend、SVG filter 或自動 sweep，不加動畫迴圈。手機/桌面皆可用，zoom>1 隱藏，外側光框不裁切。保留單面修正、手機 N 翻面、光效效能策略、UI 及抽卡收藏；V5.2 背景尚未修改。commit dfaab1e095514342e46550737d73002fe34c889e；回退 V5.1.16 blob 如上。反光質感、實機裁切及效能待驗收。

## V5.1.18（品質模式一致性，待驗收）
- 使用者已接受 V5.1.17 鏡面反光；回報品質降低後背景跳動、人物光框疑似回舊版。確認現有品質 CSS 隱藏 pv-c/stars/near mist，低品質 WebGL 跳過後續圖層，SR SVG 僅高品質啟用；無法確認舊火焰動畫實際復現。
- 統一所有品質使用 V5.1.17 已核可的 v3 靜態 alpha 金紫紋理與固定輪廓，移除即時位移 SVG/選擇器及互動計時，明確停用歷史 SR body/label 動畫。桌面也暫停火焰流動，保留外觀、漸入、浮動及鏡面反光。背景全部品質同一圖層構圖，停止歷史 CSS 光流動畫；WebGL 保留 drawing buffer，正常/中/低 60/90/130ms，開包次要層保留最後畫面，層時鐘連續；個別 context lost 使用同張靜態紋理而不切換整組，非正常 GPU context loss 仍可能出現畫面差異。低品質保持原浮動振幅/週期，回升判斷6→18秒；保留粒子數降級。未改抽卡/收藏、手機翻面、預覽或 V5.2 背景。commit 6adb986ae49fe16032c8f2b626bfcb14fa95a8ca；回退 V5.1.17 blob b59592363315594b3b6dd6399e9b36787854e5f5。實際強制各品質、GPU context loss、效能/視覺待驗收。

## V5.2.0（檢視背景，待驗收）
- 使用者確認簡約方案：原場景72%暗化、靜態聚焦光暈（人物金紫/魔陷銀紫），停用舊放射線、虛線圓環、ribbon/motes；不新增背景或濾鏡。人物揭曉不再切換 srworld，保留既有進出場時間及 burst。預覽尺寸/位置、金銀框、鏡面反光、單面修正及手機N翻面保留。光塵在 view-ready 才啟用，24/12桌面、12/8手機，高/中/低僅調數量，沿卡片周圍漂浮、少量柔光點；zoom>1 或關閉時停止，reduced motion 隱藏。WebGL 檢視期間停止、保留最後幀，scene class observer 恢復；圖鑑背景 CSS 動畫亦暫停。無新素材或動畫 JS 迴圈。五段 script 語法檢查通過；實機視覺、粒子分布、效能與部署待驗收。commit 6aded88a9e0dede7a0f89c17868f06f88ff31b40；回退 V5.1.18 blob debd861399e9b5e68f649625bf6a7b45e76b3317。

## V5.2.1（待驗收）
- 使用者回報光塵不明顯、圖鑑未解鎖格遮蔽背景。檢視光塵桌面40/24、手機24/16（人物/魔陷），中28/18、低16/10（手機取較低上限）；週期4.5–7.9s、位移60px、提高核心可見度與粒徑。圖鑑既有32粒改輕量單向漂浮、手機/中上限24、低16，預覽/隱藏分頁暫停、reduced motion靜態。圖鑑 grid底色 alpha .22、未解鎖 tile底色 .08、細框 .23、問號 .43；已解鎖卡片不改。保留V5.2.0暗化、聚焦、金銀框、反光、翻面、收藏與效能一致性。五段script語法通過，實機質感及效能待驗收。commit 3733597f5b10f9d51d526bfdbb09a18b0f9f879a；回退V5.2.0 blob 2d0b490fef0ce4812b01c1e0957b149bcec13352。

## V5.2.2（全站粒子風格統一，已驗收）
- 共用 particleShape/Size/Markup、CSS unifiedDust522 與快取 Canvas sprite；細星塵75%、尖星芒20%、柔光5%，4–5px光點/6px星芒/7px柔光含光暈，金白/銀紫，漂浮3.4–5.32s、向上108–168px含起點，約20–49px/s；預覽每四顆一顆低亮度跨過卡面。高品質桌面待機40、手牌48、人物60、魔陷40、圖鑑60；手機24/28/36/24/36；中低品質降低顆數。CSS粒子預建重用，Canvas使用快取小圖、不新增迴圈；開包爆發/聚能保留既有物理與節奏，只統一粒子形態並縮小尺寸。圖鑑、預覽、手牌等互斥或暫停非當前動態；保留既有背景貼圖內星光（非獨立粒子）、金銀框、反光、翻面與收藏。五段script語法通過，未實測FPS、手機卡頓、粒子實際密度與效果。commit a5a9b151a0f74aa016d873c17048f2b5e741434b；回退 V5.2.1 blob 0172db2c61e24b1dee70bebb06c3f77e5d0a47dc。

- V5.2.2 最終微修：修正粒子形態索引，20 顆完整週期確為細塵15、星芒4、柔光1；最終程式 commit d531da4f1675ceeac516d8a61dc51c483a7ddff5 / blob 4079053a593215ce1fe816167a9417f20993df48；五段 script 語法通過。

## V5.2.2 FINAL｜正式完成版（2026-11-27，使用者已驗收）
- 使用者明確確認本版為目前最完整、最佳效果版本，後續所有開發以此為基準，不回到早期版本重做。
- 正式網站：https://phoenixes-marketing.github.io/phoenixes-cards/ 。已確認 GitHub Pages workflow 46019689965 success（部署 commit 02a44616cd35ae407a862c141af5cc290a249f32）。最終程式 commit d531da4f1675ceeac516d8a61dc51c483a7ddff5；index.html blob 4079053a593215ce1fe816167a9417f20993df48。
- 完成版保存分支：baseline/v5.2.2-final。後續只在 main 或新開發分支修改，不覆寫、刪除或移動此基準分支。回歸測試應以此版比對，任何風格或功能大幅變更須先確認。
- 鎖定成果：金紫宇宙舞台及開包演出、卡片漂浮及翻面、人物/魔陷金銀光框、鏡面反光、手機單面翻牌及返回修正、檢視半透明背景與聚焦光暈、圖鑑透明未解鎖卡格、全站共用星塵/星芒/柔光粒子、效能模式一致性、既有抽卡與收藏機制及手機介面。不要恢復舊 SVG 即時火焰變形或歷史降級美術。
- 驗收依據：使用者實際檢視後明確接受；未取得量化 FPS 或完整跨裝置回歸報告，不宣稱已通過所有測試。此記錄不修改 index.html、素材或正式頁面版本。

## V5.2.5（2026-11-28 煙霧回拉與過場節奏）
- 使用者授權測試通過直接發布。WebGL 煙霧高度與透明度分離，回拉保持既有高度並上移淡出，取消後停止，重新上拉可喚醒；沿用現有紋理。圖鑑開／關 650／450ms，預覽開／關 600／450ms。拖曳旋轉縮放速度、抽卡及收藏不變。
- 操作提示與無障礙名稱移除三分之一說明，提示為「左右旋轉 · 向上滑動或點擊開包」。新增桌面／手機模擬煙霧回拉測試，驗證高度不縮、透明度下降、上移、取消清理及收藏不變。實體 Safari 尚未驗證；回退前版 `3a9945d`，基準分支不動。

## V5.2.4（2026-11-28 過場節奏微調）
- 使用者授權測試通過後直接發布。圖鑑開啟 400ms、關閉 300ms，卡牌檢視開啟 380ms、返回 280ms；同步離場計時，保留輸入隔離。reduced-motion 不播放這些過場。拖曳、旋轉、縮放、開包與收藏邏輯不變；回退前版為 `1a89ecb`，V5.2.2 FINAL 保存分支不動。

## V5.2.3（最終品質版，2026-11-28 已正式部署）
- 2026-11-28 從遠端 `main` 建立本機分支 `codex/v5.2.3-final-quality`；建立時 `main` 與 `baseline/v5.2.2-final` 都是 commit `97bc9f6b9057752e79a60c3e9bbf0bc80fa7401d`，`index.html` blob 均為 `4079053a593215ce1fe816167a9417f20993df48`。未覆寫、移動或刪除 V5.2.2 FINAL 保存分支。
- 畫質精修：高品質模式的 WebGL flow 提高至最高 1024×512、mist 最高 1024×384，2K 開包光線 1280×720、卡包出口火花最高 1920×1080、印記粒子最高約 1440px；Power-of-two 紋理啟用 mipmap，並在視窗尺寸變更時重算畫布。中低品質仍使用相同最新美術，只調整解析度與更新頻率，未恢復舊 SVG 火焰、舊光流或舊 SR 特效。
- 互動精修：圖鑑開關採 200ms 淡入淡出與 6–8px 緩動，卡牌檢視返回採 180ms 淡出；`prefers-reduced-motion` 直接完成。卡牌檢視開啟期間預先建立 tilt／鏡面反光合成圖層，避免第一次滑動才建立圖層造成單幀停頓；卡包僅拖曳期間提示合成。完整卡面先完成 decode 再進入檢視，沒有降低卡面解析度。
- 版面精修：viewport 加入 `viewport-fit=cover`；header、footer、圖鑑返回區補齊 safe-area 邊距。Logo、收藏按鈕、頁尾三欄、卡包、四張手牌、預覽與圖鑑維持 V5.2.2 的已驗收比例，未改卡面、Logo、粒子外觀、背景或玩法。
- 自動化證據（本機 Chrome 158.0.8127.38；全部是 Chromium 模擬，不代表實體 iPhone/Safari）：1920×1080、2560×1440、720×900、390×844 直式觸控、844×390 橫式觸控五種畫面通過。最終五畫面開包 p95 均 7ms、最差 7–28ms、慢幀 0；卡牌檢視 p95 7.1ms、最差 7.1–7.5ms、慢幀 0。桌面 1080p 修正前可重現單一 62.5–83.3ms 慢幀，修正後連續兩次針對性重測最差 7.2ms／13.9ms、慢幀 0。
- 操作回歸：桌面滑鼠傾斜、手機雙指縮放、touchcancel 指標清空、返回維持正面、圖鑑開關、下一包、動態視窗高度及 reduced-motion 均通過；手機 pinch 測得 zoom 2.333、取消後 pointers 0、drag false。所有版面截圖均無卡片、按鈕或頁尾裁切。
- 資源與生命週期：2K 開包後主要畫布為 flow 1024×512、mist 1024×384、opening rays 1280×720、mouth sparks 1920×1080、sigil 1440×219。桌面連續 8 次卡牌檢視＋圖鑑開關，listener 維持 131、canvas 維持 9、暫態粒子回到 0，強制回收後 JS heap 2.95→3.05MB；沒有 console、HTTP 或失敗請求。
- 十包隔離測試：桌面與手機模擬皆抽滿 10 包、40 個 ID／37 個名稱，重新整理後仍保存 40 張；桌面 heap 1.69→3.30→2.03MB，手機 1.73→3.34→2.28MB，canvas 皆維持 9、暫態物件 0，無網路或主控台錯誤。測試只使用隔離瀏覽器內容，未清除或改動使用者收藏。
- 正式部署：使用者於 2026-11-28 明確授權發布，程式 commit `cff112bd3ef3c962b6ceab7efe8d3d1a1845b6df` 已推送 `main`。GitHub Pages workflow `46031883563` 與 deployment `8114388611` 成功；正式 HTML blob `f7f0c9fe44bc26243f0645cab3ab46a69a7b6074` 與該提交完全一致。正式站桌面 1366×850 與手機觸控模擬 390×844 操作回歸通過，開包 p95 7ms、最差 28ms、慢幀 0，無 console、HTTP 或失敗請求。
- 未驗證：實體 iPhone Safari、其他實體手機／GPU及長時間背景分頁。回退應在最新 `main` 對 V5.2.3 提交使用 `git revert` 並正常推送；`baseline/v5.2.2-final` 保持原位不動。

## V5.2.6（2026-11-28 全部揭曉節奏，待實機驗收）
- 使用者回報 V5.2.5 自動翻牌 SR 停頓、N 流暢。原因為 revealAll 遇 SR 先等待 pending，再執行完整 summon（含放大、蓄光、等待及返回），而 N 使用 320ms 快速翻面、140ms 啟動間隔。
- 全部揭曉統一使用 ordinary(i,true)，保留原 N 節奏及重疊翻牌，SR 不再中途進入單張登場檢視；人物卡金框與魔陷銀框、單獨點擊 SR 的完整召喚動畫及高解析度預覽不變。手機沿用單平面中點切面，reduced-motion 仍適用，commit/seen/收藏不變。沿用最新 V5.2.5，不回退 Work 畫質精修。5段 script 語法與混合、全 SR、部分已揭曉三組模擬流程檢查通過；未實際瀏覽器測量。程式 commit 1819c1a53ae338e3b0c9f97dc4391da933dc86e6 / blob 460dd01a1d24e4303ee409b4c8d9ab3c8662726a；回退 V5.2.5 blob 13c8c497985f6ec483244e0bb7e1584d6fa9e734；V5.2.2 FINAL 保存分支不動。

## V5.2.7（2026-11-28 翻面節奏與 SR 即時登場，待實機驗收）
- 全部揭曉統一翻面 420ms、啟動間隔 200ms（原 320/140ms）；單張 N 仍 550ms，桌面與手機共用 duration，手機單平面翻面與收藏不變。
- 單張 SR 登場前原先 await warmFull(c.id) 會阻塞，移除這個 await；init 已使用快取/預覽圖並非同步解碼升級原始高畫質 PNG，因此立即開始原有 400ms 登場動畫，後續蓄光、翻面、返回保留。一般已揭曉卡片檢視的預解碼策略不改。未降低畫質或調整粒子、背景、GPU 設定；解碼改與登場重疊，實際慢幀影響需實測。
- 五段 script 語法檢查與未完成解碼時立即觸發登場動畫的模擬測試通過。未測實際瀏覽器。程式 commit 6ecd65a577139d77a666ced84123705973d10c20 / blob b6e44e14cff2e2e79e88c2914448a795b4f17fc7；回退 V5.2.6 blob 460dd01a1d24e4303ee409b4c8d9ab3c8662726a；V5.2.2 FINAL 保存分支不動。

## V5.3.0（2026-11-28，正式開場動畫）
- 使用者確認所有網頁初次開啟與重新整理均採 2.3 秒原型；圖鑑、預覽、下一包、切回分頁不重播。沿用 V5.2.7，不改卡牌、粒子、畫質、機率及收藏。參考原型 codex/intro-2.3s-prototype commit 37c9187028fd7662a51595fa346bceb371c51130。
- 開場先遮罩防閃白，並行預載背景、Logo、按鈕、卡包正面／光澤、卡背；正常 2.3 秒時間軸、素材等待最多 2800ms、6500ms fail-open 保險。原有暗場透光、印記、卡包上浮、UI 浮現順序；點擊或 Escape/Enter/空白略過，main inert 防穿透，結束取消開場動畫、移除遮罩及鍵盤事件。Reduced motion 150ms 淡入。未新增持續渲染或外部素材。
- 隔離測試分支 codex/v5.3.0-intro-integration，候選 commit 93fa829a831e7541da49a8e9a7a5fc9b01970199，GitHub Actions 46039478262 已 success，實際 Chromium 159 桌面1366×850與手機觸控模擬390×844：首進含素材等待 3667.4/2346.9ms；重入、點擊略過、鍵盤略過、圖鑑、抽卡皆通過、pageerror 0；reduced motion、延遲3500ms且背景載入失敗 fail-open 亦通過。八段 script 語法通過。測試使用隔離收藏資料。實體 iPhone Safari、視覺細節及新開場 FPS 未實測。
- 使用者授權測試通過後正式發布；main 程式 commit 059411f92fd444fe9324bbbda8ce8de2ae09c1a7 / blob 9f7dcda57e1dbcd57bf6e3ea5cd8bccc2a0c7176，與已測候選完全一致。測試腳本及獨立 CI 保留於候選分支，未加入 main。回退 V5.2.7 blob b6e44e14cff2e2e79e88c2914448a795b4f17fc7；V5.2.2 FINAL 與 V5.2.5 保存分支不動。

## V5.3.1（2026-11-28 開場文字及非阻塞卡片檢視，待實機驗收）
- 開場原先「點一下略過／載入舞台中」改為固定 `Duel Start.`，暖金色 Georgia serif 17–23px，保留點擊／鍵盤略過、ARIA、2.3秒時間軸、素材等待上限及 reduced motion。不新增動畫或素材。
- 已揭曉卡片（手牌及圖鑑共用 preview）移除登場前 await warmFull；init 直接使用既有預覽圖或快取原圖，非同步解碼完成再切換完整 PNG。既有 600ms 入場及 450ms 返回、旋轉縮放、SR 手動登場、自動揭曉 420/200ms、畫質、收藏及快取上限不變。原圖未快取時入場期間可能短暫顯示預覽圖；解碼與入場並行的實際慢幀需實測。
- 八段 script 語法檢查通過；未完成解碼時立即觸發 600ms transition 的模擬測試通過。未執行本版真實瀏覽器回歸或實機測量。程式 commit 9fa698eabd2eea5546e47dd9d0bf56d55c9b236e / blob c6d9d1116c2db5d8fd9a39630ceb389d486ff6a8；回退 V5.3.0 blob 9f7dcda57e1dbcd57bf6e3ea5cd8bccc2a0c7176；完成基準分支不動。

## V5.3.2（2026-11-28 開場節奏延長，待實機驗收）
- 使用者接受 V5.3.1 並確認延長開場至約 3.5 秒；只調整開場節奏，保留既有暖金 Duel Start. 字體及位置。文字 0–500ms 淡入、停留至 1500ms、1500–2200ms 淡出；舞台及印記 1500–2200ms、卡包 2200–3000ms、介面 3000–3500ms。開場每次載入/重新整理播放，站內操作不重播。
- 沿用素材解碼等待上限 2800ms、lead 最多350ms、點擊/鍵盤略過及 reduced-motion 150ms；因延長正常時間軸，總 fail-open 保險由6500增至8000ms，非正常播放時長。實際進入時間可能因素材載入延長。沒有新增持續運算或修改卡圖、光效、抽卡、收藏及檢視非阻塞策略。
- 八段 script 語法檢查及時間軸靜態檢查通過；未實際瀏覽器回歸測試。程式 commit 734b919322b8aceb33f4ab43bfb73888173d3e04 / blob d564c05851eb15db757dc30e7fee9bfd3fd00a39；回退 V5.3.1 blob c6d9d1116c2db5d8fd9a39630ceb389d486ff6a8。保存基準分支不動。

## V5.3.3（2026-11-28 中央 Duel Start. 與整體場景交錯淡入，使用者已驗收）
- 使用者不滿意 V5.3.2 分段進場，明確授權直接修改正式站供實機驗收。開場純黑遮罩、獨立 backdrop 與中央暖金 Georgia 24–36px 文字（微光）；文字 0–400ms 淡入，舞台黑色遮罩 1200–2400ms 漸退，文字保持至 2100ms 再於 2100–2800ms 淡出，3200ms 開放操作。移除開場個別卡包上浮、印記及 UI 延遲進場；整個既有舞台同步浮現。文字與遮罩獨立避免背景亮起時文字過早透明。
- 沿用素材等待上限 2800ms、8000ms fail-open、點擊/鍵盤略過及 reduced-motion 150ms；素材等待可計入前1200ms黑場，慢網路仍可能延長總時長。動畫結束移除遮罩、動畫及專用事件；無新增持續渲染或修改卡包、卡圖、抽卡、收藏、非阻塞檢視。
- 八段 script 語法與時間軸靜態檢查通過，未執行真實瀏覽器回歸，實際視覺/效能由使用者驗收。程式 commit 11a563c58bcff4e6535774ae40983c101851be58 / blob 25a05ae54f499f78f988edcc57cbc13ca83db7b6；回退 V5.3.2 blob d564c05851eb15db757dc30e7fee9bfd3fd00a39；完成基準分支不動。

## V5.3.3 FINAL｜正式完整版與後續開發基準（2026-11-28）

### 驗收、保存與還原
- 使用者已實際體驗並明確確認：「這版請紀錄成正式完整版 這是目前最好的版本」，本階段完成，後續優化一律從此版本或經使用者確認的更新開始。
- 正式網址：https://phoenixes-marketing.github.io/phoenixes-cards/ ；GitHub Pages workflow 46041564089 已 success（部署 commit 5f4ba24c18933c1d660799964fcb19bc9dda415a）。已驗收程式 commit 11a563c58bcff4e6535774ae40983c101851be58，index.html blob 25a05ae54f499f78f988edcc57cbc13ca83db7b6。
- 保存完整 repository snapshot 的基準分支：baseline/v5.3.3-final。不得覆寫、移動或刪除；既有 baseline/v5.2.2-final、baseline/v5.2.5-final 等亦不動。需要回退時以保存分支比對並建立正常還原提交，不強制改寫 main 歷史。
- 本次只記錄驗收及保存基準，不改 index.html、素材、抽卡、收藏或版本顯示。

### 已完成的功能與視覺基準
- 舞台：保留 V4.0.14/V5.2.2 的金紫背景、光流、卡包印記、開包撕裂、煙霧回拉、卡片四張飛出、浮動與金銀光框，統一星塵風格；品質調整不得恢復歷史 SVG 火焰或其他淘汰美術。高畫質優先、保留原始卡圖及既有 WebGL/Canvas 快取與生命週期。
- 操作：V5.2.5 的圖鑑開/關 650/450ms、檢視入/退 600/450ms；全部揭曉 SR/N 共用 420ms 翻面、200ms 啟動間隔；手動 N 550ms，SR 點擊立即啟動完整登場，已揭曉卡片檢視立即淡入；高解析度 PNG 非同步解碼後升級，勿重新引入點擊前 await 阻塞。保留卡面反光、傾斜、雙指縮放、平移與手機單面翻牌/返回正面修正。
- UI：桌面與手機已核可比例、Logo、收藏按鈕、頁尾、安全區、圖鑑半透明背景、檢視聚焦光暈；未解鎖格透明度及粒子分布依現行設計。開場統一每次頁面載入/重新整理播放，純黑底中央 Duel Start. 暖金微光 24–36px，0–400ms 文字淡入，1200–2400ms 整個舞台漸亮，2100–2800ms 文字淡出，名義 3200ms 解除遮罩；素材解碼等待最多2800ms，計入前1200ms黑場，8000ms fail-open，點擊/鍵盤略過與 reduced-motion 150ms 保留。站內切換不重播。不要恢復卡包/介面分段入場。
- 遊戲資料：40 個卡牌 ID，每包4張、既有抽卡機率與不重複規則不改；保留 localStorage phoenixes-portable、phoenixes-round。不得清除既有使用者收藏。

### 測試證據與未來方向
- V5.2.3 已有桌面/手機 Chromium 五尺寸回歸、效能及十包收藏測試；V5.3.0 GitHub Actions 46039478262 已通過桌面/手機觸控模擬、重播、略過、圖鑑、抽卡、慢速載入失敗、reduced-motion。V5.3.1–V5.3.3 為後續小改動，各版語法/局部邏輯檢查及使用者實際體驗驗收為主，不能把舊測試宣稱為 V5.3.3 全套測試。
- V5.3.3 正式站已由使用者接受，但完整跨瀏覽器回歸、實體 Safari、最新開場/檢視幀時間及長時間記憶體未獨立重新量測。未來若需優化，先以此版做基準比較，先量測後修改，逐項驗收，保持當前美術、畫質及操作節奏；不擅自新增功能或重做已驗收設計。
- 下次接手先讀本節，再讀 V5.2.3 之後各版本及對應測試證據，確認 main 是否仍等於已驗收基準。新修改可採 V5.3.4 起或依實際範圍另定；發布遵照使用者當次授權。


## V5.4.4｜H 音效正式整合（2026-11-28）
- iPhone 實機試聽由使用者確認 G 版最符合需求，H 保留 G 音色，進出瀏覽器仍有輕微短促爆音，原因未確定。使用者明確接受剩餘問題並授權正式部署 H；最後總音量由 100 改 90%。
- 正式音量 master 90、BGM 100、click 35、charge 40、tear 45、burst 50、flip 30、srcharge 40、sr 30、srfast 30、inspect 30、book 30、next 25；intro/fly 關閉。所有素材、variant、播放速度及延遲不變。手機沿用 H 局部 EQ 與開包重疊控制，桌面沿用 V5.4.3 EQ/訊號路徑，兩者皆採核准音量及 H 生命週期。裝置選擇以 coarse pointer/no-hover 判斷，非實際揚聲器偵測。
- 首次可信使用者操作後才建立 AudioContext，前置只下載音檔；BGM 1.8s 漸入，輸出閘門離開 120ms 淡出、回到 320ms 淡入；不主動 suspend/close，OS 仍可能強制中斷或導致爆音，背景靜音循環也可能略耗電。保留原本 3200ms 開場與不略過設定、卡面動畫、收藏鍵、OG、manifest 與圖示。僅頁尾版本字串、字型子集及 audio.js cache key 更新；A–H 測試頁不變。
- 回復點 main db889294584e2cd6cd45980c28e4486a26acd4d6（正式 V5.4.3、A–H 測試頁皆在），V5.4.3 分支仍保留。程式語法與模擬測試不代表真實瀏覽器或實機驗收；實體 iPhone/Android、桌面聆聽及完整 Playwright 回歸仍待確認。舊測試腳本已更新預期，不宣稱已執行。


## V5.4.5｜開包舊色帶移除、檢視外框漸入與音量微調（2026-11-28）
- 使用者明確授權直接修正正式站。V5.4.4 回復點 5eb7dc499d1ce947f5601ce323233c481d1b9478。查到仍存在兩個 pack-band purple/amber DOM、charge/tear 動畫及舊 Canvas fallback 金紫曲線；移除色帶 DOM/CSS，停用曲線備援及 WebGL 煙霧未就緒時誤用爆發 shader 的分支。保留 pack-energy 的定位盒、既有光暈/煙霧/爆發光線/粒子及背景。WebGL 不可用時只保留原有其他效果，不復活舊色帶。
- 卡牌檢視外框的 aura-ready 與操作 readiness 分離：一般檢視進場即建立初始透明樣式後觸發，延遲 160ms 後以 1.2s 漸亮（先前等 600ms 進場完成，再以銀框 650ms/火焰 850ms 漸入）；手動 SR 揭曉在翻開時觸發同樣漸亮，不提前露出背面。維持原有 600ms 進場/450ms 離場、縮放及卡面種類/框樣式，reduced-motion 不加延遲。手牌外框不改。數值為本次試調，待使用者實機驗收。
- next 25→15、BGM 100→110（依百分點解讀，總音量 90 不變；BGM 原增益 0.42→0.462），其他 preset、H EQ/重疊、首次點擊 1.8s BGM fade、音檔及背景生命週期均不變。audio.js 和 preset.json 一致。只更新正式頁及測試版本預期，音訊診斷頁 A–H 保持原始比較設定。語法及靜態驗證通過；未實際瀏覽器渲染/聆聽，待驗收。
