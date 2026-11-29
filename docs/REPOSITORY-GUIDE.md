# 專案結構、維護與發布指南

適用基準：V6.0.20 FINAL COMPLETE。先讀 [PROJECT-STATUS.md](PROJECT-STATUS.md) 與 [V6.0.20 最終交接](HANDOFF-V6.0.20-FINAL.md)。歷史測試與遊戲核心仍承接 V5.4.6；本文件舊測試預期須先核對。

## 1. Repository 地圖

目前是 GitHub Pages 靜態網頁，沒有必要的前端編譯流程。正式入口為根目錄 `index.html`（主要 HTML/CSS/JS 合一），不能拿測試頁替代。

| 路徑 | 分類 | 用途／維護規則 |
| --- | --- | --- |
| `index.html` | 正式 | 全部遊戲流程、視覺、互動及音訊事件。 |
| `guide.html`、`guide-ui/`、`phoenixes-hero-v3/` | 正式 | 遊玩指南及共用資產；目前指南規格見 V6.0.20 交接。 |
| `audio-v54/audio.js`, `preset.json`, `fallback/` | 正式 | H 音訊引擎、定案參數、AAC 相容備援。 |
| `audio-lab-b3/sfx/`, `bgm/` | **正式共用資產** | OGG 正式播放來源及候選素材，勿移動／刪除。 |
| `cards/`, `card-preview/` | 正式 | 卡牌原始圖及預覽圖；ID 對應、非同步解碼不得破壞。 |
| `assets/pack-v39/`, `assets/vfx-purple/`, `assets/ui-v4/`, `assets/ui/` | 正式／共用 | 卡包、背景、光流、按鈕、圖鑑、Logo、圖示、OG；有些內含歷史素材，不做未驗證的批量清理。 |
| `manifest.webmanifest`, `.nojekyll` | 正式 | 主畫面圖示、Pages 靜態部署。 |
| `audio-ios-test.html`, `audio-ios-lab/` | 歷史診斷 | A–H 比較；H 是正式音訊的來源，但此頁仍是原始實驗版本，不含最後 V5.4.5 音量及視覺修正。獨立收藏鍵 `phoenixes-ios-lab-portable`、`phoenixes-ios-lab-round`。 |
| `audio-lab-b3.html`, `audio-lab-b3/lab-b3.js` | 歷史診斷 | B3 候選試聽、混音參數匯出；保留其獨立收藏及設定鍵。 |
| `audio-lab/`, `audio-lab-v2.html` | 歷史診斷 | B1/B2 原型、測試素材、早期試聽。 |
| `pack-test.html`, `egyptian-seal.html`, `egyptian-polish.css`, `vfx-gallery.html`, `vfx/`, `relic/`, `v1.0/`, `baseline/v3.2/`, 其他舊 assets | 歷史／共用待查 | 舊原型、參考及回溯。不能僅憑名稱認定無依賴；先做引用及測試驗證才考慮移動。 |
| `docs/`, `README.md` | 文件 | 現行入口、維護指南與歷史交接，不是遊戲執行資源。 |
| `scripts/`, `tests/` | 工具 | 音訊分析、建置、靜態伺服器及回歸測試；部分是指定歷史版本。 |

**這次整理採文件分類與索引，不搬移、不刪除任何既有程式或素材。** GitHub Pages 是靜態站，repo 內的測試頁及文件路徑可能仍可直接存取；「內部限定」是用途定位，不代表已設置登入或存取控制。若要封存實體檔案、限制存取或清理分支，另行確認範圍與引用、保留回復點，再進行專門工作。

## 2. 文件與版本優先順序

1. [PROJECT-STATUS](PROJECT-STATUS.md)：當前完成版、約束、已知限制。
2. 正式 `index.html`、`audio-v54/audio.js`、`audio-v54/preset.json`：執行行為與精確設定。
3. 本文件：資料定位、測試及發布流程。
4. [HANDOFF-V5](HANDOFF-V5.md)、[HANDOFF-V4](HANDOFF-V4.md)：歷史開發紀錄，保留舊敘述供追溯。舊的待驗收狀態／現行版標題不取代現行狀態。
5. [iOS Lab](../audio-ios-lab/README.md)、[B3 Lab](../audio-lab-b3/README-B3.md)、[音效來源與授權](../audio-lab-b3/SOURCES.md)、[V5.4.2 音檔分析](../audio-v54/ANALYSIS-V5.4.2.json)、[V5.4.3 調音](../audio-v54/REFINEMENT-V5.4.3.md)：實驗／音檔來源追溯。B3 授權原文位於 `audio-lab-b3/licenses/`；來源紀錄不是本次重新驗證第三方授權的聲明。

## 3. 分支與基準

| 分支 | 角色 |
| --- | --- |
| `main` | 正式 Pages 來源；僅發布已確認修改。 |
| `baseline/v6.0.20-final-complete` | 使用者指定最佳完整版 `b3db20cd0e4797efdda2280231a97ffd81df339c`，不得移動；最新視覺與部署待驗證。 |
| `baseline/v6.0-final` | 原始指南整合快照 `9380017fa95fcc6fe1832ab43b5a41eb9e883086`，不得移動。 |
| `baseline/v5.4.6-final-complete` | 先前已驗收完整快照 `bcae55b2e0a5791105fb8c66a5511fa2d8a49379`，不得移動。 |
| `baseline/v5.4.5-final-complete` | 上一階段已驗收快照 `d6eb243896d906206da5eacd8d8195666a821294`，不得移動。 |
| `baseline/v5.3.3-final-complete`, `baseline/v5.3.3-final`, `baseline/v5.2.5-final`, `baseline/v5.2.2-final`, `baseline/v5.0.14-final` | 歷史視覺與互動基準。 |
| `baseline/v4.0.14-final-ui`, `baseline/v3.11.18-final-opening` 等更早 baseline | 歷史 UI／開包及特效母版。 |
| `codex/v5.4-audio-lab`, `codex/v5.4.1-compat-fix`, `codex/v5.4.2-audio-quality`, `codex/v5.4.3-audio-refinement` | 歷史音訊實驗與回退參照。 |
| 其餘 `codex/*`、`archive/*` | 原型與歷史保存；不視為新開發入口。 |

以上為用途分類，不刪除、不改名、不移動歷史分支。新增需求以目前 main（先比對正式基準）建立如 `codex/v5.4.7-<scope>`；重大新功能可另定版本，不自動升版。完成版快照以使用者驗收的程式 commit 為準，不需重複將文件 commit 當作新版本。

## 4. 本機／候選測試

- 靜態預覽：從 repo 根目錄執行 `node scripts/serve-static.cjs`，**明確開啟 http://127.0.0.1:8394/index.html**。該歷史伺服器的 `/` 預設指向 B3，而非正式遊戲。不要使用 file://。
- Playwright 需要本機已安裝 Node.js、Playwright 與瀏覽器（repo 未提供鎖定依賴的 package.json）。依測試腳本讀取 `PHOENIXES_URL`、`PLAYWRIGHT_PATH`、`CHROMIUM_PATH` 等環境變數，從候選分支與隔離瀏覽器 context 執行，避免污染正式收藏。
- `tests/audio-v54-production.cjs`：正式音訊 preset、開包、收藏、桌面／手機；V5.4.6 版本預期已更新。 `tests/v5.4.1-compat.cjs`：首次互動、OGG/AAC、開場及圖示相容性；含歷史假設，需先檢查。 `tests/pack-opening.cjs`、`final-quality.cjs`、`smoke-rebound.cjs`、`audio-lab-b3.cjs` 為歷史專項測試，修改前先核對適用版本、舊色帶與舊開場期待。不得把存在的腳本描述為已通過最新版。
- `scripts/verify-audio-v54-production.cjs` 需要 FFmpeg/FFprobe，採 Windows NUL 路徑，且會寫入歷史 `ANALYSIS-V5.4.2.json`；不要在 main 直接執行後覆蓋原始分析報告。 `scripts/build-audio-lab-b3.cjs` 綁定舊版 blob，不能用它生成目前正式頁。
- 真實瀏覽器、手機音質及 WebGL 渲染驗收需分別記錄；語法檢查、mock、Pages success 不代表完整回歸或實際聆聽。

## 5. 新增功能／修正的工作流程

1. 明確讀取目前狀態與實際程式；若新需求與已定案規則衝突，先說明影響及取得確認。
2. 保存修改前 main SHA；建立獨立候選，限定檔案範圍，避免重新使用過時測試頁。正式與測試 localStorage 鍵、卡圖 ID、URL、品牌資產、音效素材位置不得任意變動。
3. 做差異審查與實際可執行的測試。最低確認項目：開場不略過、首次互動後 BGM 淡入、拖曳/按鈕開包與回彈、四張卡揭曉與下一包、檢視/縮放與外框、正背面翻轉（小幅反光、大幅拖曳翻面、放大／雙指不誤翻、重開正面）、圖鑑和收藏持久化、手機／桌面音訊設定、WebGL 正常及失敗備援（不得回復舊色帶）、reduced motion。
4. 先讓使用者確認候選效果；只有當次明確授權才推送正式 main（正常 fast-forward 或合併，不強推）。只為實際遊戲變更調整頁尾版本、cache key 與相關 preset，不為純文件變更升版。
5. 核對 Pages run 是否對應指定 commit，完成後確認正式入口及版本；未完成須標示排程中/部署中。紀錄已實測、待測及回復點。回復時用已驗收基準建立正常還原提交，不改寫 main 歷史。
6. 更新 PROJECT-STATUS 及必要歷史紀錄，保持根 README 為唯一快速入口；不要追加一堆重複的「目前版本」文檔。新功能若跨版本，另建必要規格文件並從本索引連結，避免無索引的零散紀錄。

## 6. 本次整理的安全邊界

2026-11-28 的整理只新增 README／兩份現行文件、在 V4/V5 歷史文件加導讀。正式程式、音檔、圖檔、收藏及所有歷史測試頁皆不修改；既有快照完整保留。文件提交到 main 可能觸發 Pages 重新發布相同程式，這不是功能更新。若 Pages 發布失敗，需如實回報，不直接改動正式頁解決文件問題。
