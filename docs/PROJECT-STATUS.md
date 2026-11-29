# Phoenixes Cards｜V6.0.36 背景特效流暢度優化版

日期：2026-11-30（台灣時間）
狀態：使用者回報 V6.0.35 整體可接受，但飛卡時背景降幀明顯；授權直接發布 V6.0.36 供實機驗收，尚未指定本版 FINAL COMPLETE。V6.0.30 為可回復的已定案完成版。

## 1. 現行版本與回復點

| 項目 | 依據 |
| --- | --- |
| 正式入口 | [抽卡](https://phoenixes-marketing.github.io/phoenixes-cards/) ／ [指南](https://phoenixes-marketing.github.io/phoenixes-cards/guide.html) |
| 現行程式 | V6.0.36 |
| 上一個完成版快照 | [baseline/v6.0.30-final-complete](https://github.com/Phoenixes-Marketing/phoenixes-cards/tree/baseline/v6.0.30-final-complete) |
| 清理前完整封存 | [archive/v6.0.30-pre-cleanup](https://github.com/Phoenixes-Marketing/phoenixes-cards/tree/archive/v6.0.30-pre-cleanup) → `2bb6764710f398e8e9484b6b70bc8ae8c822e697` |
| V6.0.30 程式修改 commit | `fd26e5f291226a24ef75dadc39fb4d39d9ab294e` |
| index.html blob | `50b6ed38aa4f9a367cf9fd1198c58caef0b8f0ff` |
| guide.html blob | `1f0f635467d06a8fea0faa71e57289049a607b1e` |
| audio.js blob | `ca3f025d657908810a946569ab9c44df46fbb232` |
| preset.json blob | `43e7288a6e98da4c375cc1c97e5ff6bc3957fbd3` |
| 清理前 Pages | [成功 run 46282267157](https://github.com/Phoenixes-Marketing/phoenixes-cards/actions/runs/46282267157) |
| V6.0.36 Pages | 以 [最新 main Actions](https://github.com/Phoenixes-Marketing/phoenixes-cards/actions?query=branch%3Amain) 對應 commit 查核；不得以舊 run 推定成功。 |
| 正式資產與檢查 | [PRODUCTION-ASSETS.json](PRODUCTION-ASSETS.json)、[維護指南](REPOSITORY-GUIDE.md) |

完成版及 archive 分支按管理約定保留不動，未宣稱已設定 branch protection。舊版本 V6.0.28、V6.0.20、V5.4.6 等全部保留，見 [HISTORY](HISTORY.md)。

## 2. 最新變更與既有定案

- V6.0.36：只調整背景 WebGL 排程，移除開包／飛卡固定降幀與輪替繪製。五個可見圖層同步繪製；保留高／中／低基準間隔 60／90／130ms。以 rAF 畫格間隔、慢幀比例及 CPU 提交耗時，每約 500ms 估算負載；連續兩個過載視窗（或單次嚴重過載）加一級，連續三個健康視窗逐級恢復。額外間隔 0／20／40／70ms，總間隔上限 190ms。此非 GPU 精確計時；實際流暢度仍需裝置驗證。隱藏、圖鑑與檢視暫停；恢復不補繪錯過畫格。所有 CSS、解析度公式、紋理、著色器、開包爆發光線、音效及收藏皆不變。模擬測試已驗證各畫質同步、過載降頻、恢復及暫停／恢復。診斷見 window.phoenixesVfxStatus。

- V6.0.35：依使用者決策徹底移除**卡包開口冒出的金紫煙霧**（著色器分支、專用紋理上傳、逐幀進度及消散運算、舊空畫布與回呼）；不再新增煙霧備援，不恢復淘汰色帶。**背景底部煙霧及三道光流保留**。
- 背景採 V6.0.31 已由使用者回報改善破圖的預乘 Alpha 路徑，優先 highp；沿用 V6.0.32 時鐘與輪替更新修正、平板獨立像素預算；裝置降載優先調整更新頻率。背景素材、原始版面 CSS 不變。
- 開包爆發光線獨立成 burst-only WebGL；保留 V6.0.30 原始光線著色公式與固定種子紋理，僅在 tear 期間繪製，預計算縱向紋理因子；預乘 Alpha/highp 優先，無法建立或失去 WebGL 時使用既有 rays.webp 動畫備援。保留蓄力光芒、粒子、尺寸、飛卡、指南、收藏與音訊。V6.0.31–34 煙霧實驗未採用。
- V6.0.35 移除開口冒煙後使用者回報整體可接受；V6.0.36 為後續正式發布驗收版，實機畫質、iPad/Android/Safari/桌機飛卡與背景流暢度仍待確認。

- V6.0.30：撤回 V6.0.29 極簡光曜及 23 款 Button Lab；恢復 V6.0.28 金框按鈕與橫幅、指南回到頂端按鈕。暫停改按鈕外觀。
- 主要操作與導航使用指南 Cinzel / Noto Serif TC 600，桌機 15px、手機 13px／小螢幕 12px、開包 15–18px、字距 .05–.08em；戰場及戰鬥計算按鈕 500、.035em。維持原外框、功能與 serif fallback。
- V6.0.22–23 手機縮放、旋轉、圖層載入與記憶體保護；V6.0.27 回復預設 Web Audio、遵循手機靜音；V6.0.28 手機 Book A 10%、桌機 30%。
- 本次整理為 repo 維護：不升遊戲版本、不改正式執行程式、素材路徑、收藏鍵、卡牌資料或音訊混音。未引用舊檔及原型移出 main，完整留存封存分支。

## 3. 正式功能及不可破壞的規格

| 系統 | 維護基準 |
| --- | --- |
| 抽卡 | 40 張 ID，內部分類 SR 19 / N 21；UI 不顯示稀有度。每包 4 張，未收藏優先及循環不重複，收滿 40 張仍可繼續抽。 |
| 開包 | 卡包待機、向上拖曳蓄力、門檻與回彈、按鈕共用開包核心；按鈕蓄力 850ms、飛行名義 2350ms。保留蓄力光芒、金紫爆發光線與粒子；移除開口冒煙，保留背景煙霧。禁止恢復淘汰的金／紫 pack-band 色帶及 Canvas 曲線備援。 |
| 卡牌展示 | 四張卡背依序出場、懸浮、逐張翻面／全部揭曉；手動翻牌 550ms，快速 420ms／200ms 啟動間隔。人物卡火焰框、其他卡銀色能量框，效果就位後顯示。 |
| 檢視 | 600ms 進場、450ms 離場；先顯示預覽圖、非同步升級原圖，傾斜反光、滾輪與雙指縮放、拖移。正常尺寸水平拖曳達卡寬30%（至少48px）且水平位移大於垂直1.5倍，放手後靜音翻面；外框130ms淡出，210/240ms分段翻轉，側面換圖，160ms 延遲及1.2s漸亮。背面保留反光與外框；縮放或雙指不誤翻，重開回正面。 |
| 圖鑑 | 神殿背景、四邊流動光框、星塵；未解鎖問號、收藏數，開啟650ms／關閉450ms，手機降載。 |
| 開場 | 黑幕中央 Duel Start.，文字0–400ms淡入、1400–2000ms淡出、舞台2050–3050ms淡入，名義3200ms解除；素材等待上限2800ms、lead最多1200ms、8000ms fail-open、reduced motion 150ms。重新載入播放，開場音效關閉。 |
| UI／品牌 | 原金紫背景、Logo、金框、左下版本、中間收藏、右下 INTERNAL EDITION；title/description/favicon/OG/manifest 沿用。 |
| 導航／指南 | 抽卡、圖鑑、指南互通；同頁 iframe 預載、暗幕轉場、角色解碼與漸入；保持抽卡狀態、單一 BGM、收藏。指南無黏住的章節導覽。 |

收藏是同源 localStorage `phoenixes-portable`、`phoenixes-round`；不可換鍵、清除或讓測試污染。沒有登入、帳號後端、跨裝置同步或線上對戰。公開 Pages 的「內部限定」是用途定位，不代表存取控制；防右鍵／拖曳不是防下載或截圖的安全機制。

## 4. 遊玩指南定案

- 紫黑神殿、香檳金、七角色分層主視覺、漂浮卡背、固定前景光點；手機預設低尺寸立繪，桌機依裝置選擇較大圖，保留解碼分批、Canvas 上限、旋轉縮放保護及載入失敗備援。
- 三項特色：逆境翻盤、化敵為用、步步為營。快速入門六區：決鬥準備、認識卡牌、出勤規則、卡牌表示、認識戰場、開始決鬥；其後戰鬥計算、決定勝負及實體卡牌邀請。
- 實體玩法：相同40張固定牌組、8000生命值、起手5張；通常出勤每回合一次，四星以下免祭品，五至六星解放1個祭品，特殊出勤依效果無次數限制，唯一七星依效果特殊出勤。先攻抽牌但不可戰鬥。規則以實際指南文字為準，不自行調整。
- 術語：同仁、出勤、工作區、魔陷區、牌組區、休假區、辭退區、裏側；教學我方／對方。場地座標參考 `guide-ui/field/field-layout-v2.json`，不任意重排。
- 四步驟 WebP 輪播：抽牌、戰術部署、進入戰鬥、回合交替；滑動、拖曳、箭頭、圓點，不自動播放。部署插圖無匕首。
- 章節金色菱形分隔線、主區全寬1px、細線72%；桌機留白32/24/14px、手機22/16/10px。戰鬥計算三情境、ATK/DEF比較、LP變動；補充四項可收合。勝利條件：對方 LP 歸零或應抽牌時無牌可抽。
- 實體印製圖檔私下索取、自行印製；非官方二創內部交流。指南頁尾沿用抽卡字體500、暖金 #e4c99a。

## 5. 正式音訊 H

`audio-v54/preset.json` 與 `audio-v54/audio.js` 內嵌 preset 為精確設定（V5.4.5 是音訊混音母版，不是遊戲版本）。

| 音效 | 設定音量 | 素材 |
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
| Book | 桌機30%、手機10% | A |
| Next | 15% | D |
| Intro / Fly | 關閉 | I / B |

百分比為增益設定，非裝置實際音量。首次可信操作後 AudioContext 與 BGM 1.8s 漸入；手機 coarse pointer/no-hover 判斷，Charge/Tear/Burst 低通 4.5/5.5/6.5kHz、局部中高頻衰減及重疊總線1/0.78/0.62。桌機沿用原 EQ。分頁隱藏120ms淡出、160ms清除 SFX、返回320ms淡入，不主動 suspend/close。OGG 優先，AAC/M4A 備援；保留已選音檔、來源與授權。Fly B 為停用項，原 OGG 保留、無既有 AAC 版本；啟用時須補相容測試。

## 6. 驗收與限制

- V6.0.30 已定案；V6.0.35 經授權直接發布供驗收。V6.0.35 原始素材及音訊不變，靜態差異及內嵌 JavaScript 語法已檢查。Pages run 以實際 commit 核對；實際 WebGL 著色器編譯、Safari、實機旋轉／縮放／音訊、平板與 2K 畫質／效能另行驗證。
- 舊 V5.4.6／V6.0 的歷史測試證據保存在封存，不可推定最新版重新通過。
- 已知限制：iPhone 進出／滑掉瀏覽器偶有輕微「搭」聲，根因未確定；iOS 旋轉、極端縮放及長時間效能未完整實機回歸。暫不為此犧牲已定案音質或視覺。
- 修改前先讀本文件、維護指南及實際程式；建立候選、檢查及經使用者當次確認後發布。回復採正常新提交，不 force-push、不移動完成版／封存分支。
