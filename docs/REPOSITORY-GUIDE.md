# 專案結構與維護手冊｜V6.0.38 FINAL COMPLETE

唯一正式工作入口：`main`。先讀 [PROJECT-STATUS](PROJECT-STATUS.md)，核對 main 與最新 Pages run；歷史資料只作追溯。

## 1. 正式目錄

| 路徑 | 職責 |
| --- | --- |
| `index.html` | 抽卡、圖鑑、檢視、開場、Canvas/WebGL、導航、收藏、音訊事件；HTML/CSS/JS 合一。 |
| `guide.html` | 遊玩指南、七角色主視覺、教學與互動、戰鬥計算。 |
| `cards/`、`card-preview/` | 00–40 共41張原 PNG、41張預覽 WebP（含卡背）；按 ID 動態載入，不可刪除未被字面引用的卡。 |
| `assets/pack-v39/`、`assets/vfx-purple/` | 卡包、能量、光流、煙霧；動態路徑，整組保留。 |
| `assets/ui-v4/`、`assets/ui/` | 現行金框、神殿、Logo、火焰框、favicon、OG/PWA。 |
| `guide-ui/` | 現用指南元件、戰場與四張流程圖；v2 座標及精簡素材 manifest。 |
| `phoenixes-hero-v3/` | 桌機／手機優化圖層與必要舊背景／光暈；美術原檔在封存。 |
| `audio-v54/` | 正式音訊引擎、H preset、AAC 備援、歷史分析證據。 |
| `audio-lab-b3/` | **正式 OGG 依賴**，保留已選音檔、來源與授權；lab 為歷史路徑，不是可刪除的測試資料夾。 |
| `manifest.webmanifest`、`.nojekyll` | Pages 靜態部署與主畫面資訊。 |
| `docs/` | 現行規格、維護手冊、歷史索引、正式資產索引。 |
| `scripts/serve-static.cjs`、`tests/` | 本機靜態伺服器、資產／版本檢查與歷史衍生的瀏覽器測試候選。 |

[PRODUCTION-ASSETS.json](PRODUCTION-ASSETS.json) 是正式依賴及保守動態群組清單，含 Git blob SHA-1、大小。原素材、舊測試頁、原始交接文件可從 [完整封存](https://github.com/Phoenixes-Marketing/phoenixes-cards/tree/archive/v6.0.30-pre-cleanup) 取回。不要在 main 建立多份素材副本。更換資產時核對 CSS、srcset、JS 動態名稱，同步維護索引、授權與測試。

## 2. 開發與檢查

- 從 repo 根目錄執行 `node scripts/serve-static.cjs`；正式入口 http://127.0.0.1:8394/ ，不得以 file:// 或舊 lab 當正式入口。
- `node tests/verify-production.cjs`：使用 Node 內建模組，檢查資產清單、直接引用、動態卡牌／音效、版本與內嵌 JS 語法。
- `node tests/verify-production.cjs --baseline`：另比對現行資產索引的 Git blob SHA-1。修改後需更新資產清單與版本。
- `node tests/v6-release.cjs`、`node tests/audio-v54-production.cjs`：既有測試衍生候選（調整已知版本與入口，其餘歷史斷言可能需調整，**尚未重跑**）。另需 Node、Playwright、Chromium、伺服器；可用 PHOENIXES_URL、PHOENIXES_VERSION、PLAYWRIGHT_PATH、CHROMIUM_PATH、PHOENIXES_QA_DIR。
- 本機測試產物與 node_modules 不提交。保留正式網址、卡牌 ID、localStorage、音檔格式與素材相對路徑。
- 舊測試頁 URL 不再保證可用；從封存另建測試分支。實驗性素材不要回灌 main。

## 3. 特效維護原則

開口冒煙已正式移除，勿恢復任何煙霧 CPU 重建、紋理上傳或手勢逐幀煙霧運算。背景底部霧與光流仍需 `assets/vfx-purple/` 完整素材。`.pack-energy` 是原始卡包嘴部光線及粒子的幾何定位錨點，不能刪除該空容器或調整尺寸。開包 WebGL 只在 `.tear` 觸發，原始光線配色／曲線不變，無法使用 WebGL 時以既有 rays.webp 備援。調整畫質先核對像素預算與更新頻率，不改原始美術或卡包版面。背景 V6.0.36 不再按開包狀態強制降幀；五層同步，以畫格間隔及繪製提交耗時決定 cadence，保持時間尺度與解析度公式。修改前應測試高／中／低、過載、恢復、隱藏及返回。V6.0.37 翻面須使用單面透明交界，保留原時長與收藏 commit，避免重新引入雙面 90° 合成；桌機指南只擴張主視覺，不改閱讀欄與觸控版面，需檢查大視窗、短視窗、初始窄視窗再放大及橫向溢出。V6.0.38 指南短分隔線參考 main 內容查詢容器（72cqw），勿改用 viewport；三欄單卡教學使用 --guide-demo-card-width 與 guide-demo-card-art 共同槽位，保留旋轉後的寬度預留。光暈應於自身區塊邊界前自然淡出，不裁切文字陰影。不得將模擬流程測試寫成真實 GPU 或實機驗收。

## 4. 發布與回復流程

1. 確認需求與影響；讀現行規格與原程式，記錄 main SHA；以獨立候選分支進行。
2. 檢查差異，避免跨範圍重構；依賴、語法、版本、素材、preset 與收藏鍵核對。以隔離 browser context 執行。
3. 實際確認桌機1080P/2K、手機直橫向、Safari；首次開場與音訊、拖曳開包與回彈、翻牌、卡牌正背面檢視及縮放、外框、圖鑑與收藏、指南導覽／立繪／戰場／計算、reduced motion、WebGL 備援。紀錄已測與未測。
4. 使用者當次明確授權後正常 fast-forward 或合併 main。只有實際遊戲變更才升版／調 cache key，純文件與清理不升版。
5. 核對 Pages run 對應 commit 及結論，確認正式網站版本；部署成功與實機驗收分開記錄。
6. 使用者定案時建立 `baseline/vX.Y.Z-final-complete`，不移動歷史基準。回復使用正常新提交，先比對差異，避免強推或覆蓋其他工作。

## 5. 清理政策

正式依賴按實際引用及動態路徑保留；不可單憑名稱判斷。保留原卡、預覽、選定 OGG、既有 AAC、來源／授權、必要裝置素材。舊原型、測試頁、候選音檔、未引用 UI／美術原檔、過期測試與交接資料封存，不永久刪除、不 force-push、不重寫 Git history、不擅自清空收藏。唯一現行規格為 PROJECT-STATUS；歷史集中 HISTORY。減少 main 檔案不會使 public repo 舊檔變成私密，也不代表 Git 儲存配額下降。
