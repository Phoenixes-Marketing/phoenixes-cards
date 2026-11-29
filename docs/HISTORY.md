# 版本里程碑、歷史文件與清理紀錄

本文件是歷史索引，不取代 [PROJECT-STATUS](PROJECT-STATUS.md)。所有詳細紀錄、素材、舊測試頁與原始程式完整保存在 [archive/v6.0.30-pre-cleanup](https://github.com/Phoenixes-Marketing/phoenixes-cards/tree/archive/v6.0.30-pre-cleanup)（`2bb6764710f398e8e9484b6b70bc8ae8c822e697`）。

## 1. 主要里程碑

| 版本／階段 | 內容／保留點 |
| --- | --- |
| V1–V3 | 早期埃及神殿、卡包與特效原型；V3.2 動畫母版。 |
| V3.11.18 | [最終開包特效](https://github.com/Phoenixes-Marketing/phoenixes-cards/tree/baseline/v3.11.18-final-opening) |
| V4.0.14 | [最終 UI](https://github.com/Phoenixes-Marketing/phoenixes-cards/tree/baseline/v4.0.14-final-ui)，金框、背景與圖鑑。 |
| V5.0–5.3 | 出場、檢視、圖鑑、開場與逐階段基準。 |
| V5.4.5 | H 音效定案、淘汰色帶、卡框時序。 |
| V5.4.6 | [FINAL COMPLETE](https://github.com/Phoenixes-Marketing/phoenixes-cards/tree/baseline/v5.4.6-final-complete)，正背面翻面與檢視。 |
| V6.0 | [指南正式整合](https://github.com/Phoenixes-Marketing/phoenixes-cards/tree/baseline/v6.0-final)，同頁 iframe。 |
| V6.0.1–20 | 三頁導航、指南六區、四步驟輪播、場地、戰鬥計算、分隔線、勝利條件與頁尾。[V6.0.20 FINAL COMPLETE](https://github.com/Phoenixes-Marketing/phoenixes-cards/tree/baseline/v6.0.20-final-complete) |
| V6.0.21–28 | iOS 音訊試驗後回復預設、手機縮放／旋轉保護、Book A 手機10%。[V6.0.28 FINAL COMPLETE](https://github.com/Phoenixes-Marketing/phoenixes-cards/tree/baseline/v6.0.28-final-complete) |
| V6.0.29 | 極簡光曜 UI、Button Lab 1–3；未採用，實驗成果封存。 |
| V6.0.30 | 恢復金框、統一按鈕宋體；使用者定案 FINAL COMPLETE；整理主分支與資產，不改遊戲功能。 |
| V6.0.31–34 | iPad Pro 回報特效破圖；預乘 Alpha 改善破圖，煙霧備援／原著色器合成試驗未達原始質感，測試分支保留不合併。 |
| V6.0.35 | 使用者決定移除卡包開口冒煙；保留背景霧、光流、蓄力、粒子與原始爆發光線，改用 burst-only 路徑及相容備援。使用者回報整體可接受。 |
| V6.0.36 | 取消飛卡期間背景固定降幀與輪替更新，改同步繪製及負載自適應節奏；保留畫質、素材、功能。使用者回報可接受。 |
| V6.0.37 | 一般／快速／SR／檢視翻面單面透明交界修正；指南桌機主視覺依視窗放大、閱讀欄維持原寬。使用者回報整體可接受。 |
| V6.0.38 | 指南勝利光暈自然淡出、細分隔線固定閱讀欄72%、同型單卡展示尺度統一。[FINAL COMPLETE](https://github.com/Phoenixes-Marketing/phoenixes-cards/tree/baseline/v6.0.38-final-complete)，使用者授權發布與定案。 |

既有 baseline、codex、archive 分支全部保留；舊分支不是現行開發入口。

## 2. 原始歷史文件及素材

- [清理前完整 PROJECT-STATUS](https://github.com/Phoenixes-Marketing/phoenixes-cards/blob/archive/v6.0.30-pre-cleanup/docs/PROJECT-STATUS.md) — V6.0.21–30 細節、commit 與驗收。
- [V4 交接](https://github.com/Phoenixes-Marketing/phoenixes-cards/blob/archive/v6.0.30-pre-cleanup/docs/HANDOFF-V4.md)、[V5 交接](https://github.com/Phoenixes-Marketing/phoenixes-cards/blob/archive/v6.0.30-pre-cleanup/docs/HANDOFF-V5.md)、[V5.4.6 翻面](https://github.com/Phoenixes-Marketing/phoenixes-cards/blob/archive/v6.0.30-pre-cleanup/docs/INSPECTION-FLIP-V5.4.6.md)。
- [V6 指南草稿版本史](https://github.com/Phoenixes-Marketing/phoenixes-cards/blob/archive/v6.0.30-pre-cleanup/docs/GUIDE-VERSION-HISTORY.md)、[V6 正式整合](https://github.com/Phoenixes-Marketing/phoenixes-cards/blob/archive/v6.0.30-pre-cleanup/docs/HANDOFF-V6-RELEASE.md)、[V6.0.20 完整交接](https://github.com/Phoenixes-Marketing/phoenixes-cards/blob/archive/v6.0.30-pre-cleanup/docs/HANDOFF-V6.0.20-FINAL.md)。
- [Button Lab 3](https://github.com/Phoenixes-Marketing/phoenixes-cards/blob/archive/v6.0.30-pre-cleanup/button-lab.html)、[B3 試聽](https://github.com/Phoenixes-Marketing/phoenixes-cards/blob/archive/v6.0.30-pre-cleanup/audio-lab-b3.html)、[iOS 診斷](https://github.com/Phoenixes-Marketing/phoenixes-cards/blob/archive/v6.0.30-pre-cleanup/audio-ios-test.html) — 原始程式；需執行時從封存另建測試分支。
- [美術原檔與主視覺](https://github.com/Phoenixes-Marketing/phoenixes-cards/tree/archive/v6.0.30-pre-cleanup/phoenixes-hero-v3)、[歷史 UI](https://github.com/Phoenixes-Marketing/phoenixes-cards/tree/archive/v6.0.30-pre-cleanup/assets)、[早期原型](https://github.com/Phoenixes-Marketing/phoenixes-cards/tree/archive/v6.0.30-pre-cleanup/v1.0)、[舊測試](https://github.com/Phoenixes-Marketing/phoenixes-cards/tree/archive/v6.0.30-pre-cleanup/tests)。
- [音訊原始資料與分析](https://github.com/Phoenixes-Marketing/phoenixes-cards/tree/archive/v6.0.30-pre-cleanup/audio-lab-b3)、[正式音效來源與授權](../audio-lab-b3/SOURCES.md)、[歷史音檔處理](https://github.com/Phoenixes-Marketing/phoenixes-cards/tree/archive/v6.0.30-pre-cleanup/audio-v54)。第三方授權為歷史紀錄，本次未重新驗證來源網頁。

## 3. 2026-11-30 主分支清理

清理前 559 個檔案，原始大小 158.89 MB（十進位、Git tree blob 大小加總，非 Git pack 或配額）。移出 349 個舊檔案，原始大小 65.96 MB；另新增／更新文件及工具。

| 類別 | 移出檔案數 | 大小 MB |
| --- | ---: | ---: |
| `audio-lab-b3` | 80 | 20.82 |
| `v1.0` | 40 | 15.91 |
| `relic` | 18 | 9.99 |
| `phoenixes-hero-v3` | 18 | 6.17 |
| `assets` | 91 | 5.10 |
| `vfx` | 13 | 3.56 |
| `guide-ui` | 26 | 2.91 |
| `根目錄` | 8 | 0.64 |
| `audio-lab` | 29 | 0.59 |
| `docs` | 9 | 0.11 |
| `tests` | 6 | 0.07 |
| `audio-ios-lab` | 3 | 0.03 |
| `baseline` | 1 | 0.02 |
| `scripts` | 4 | 0.02 |
| `audio-v54` | 3 | 0.01 |

盤點方法：讀取正式 HTML/CSS/JS、manifest 與 preset，比對直接引用，保留動態卡牌、卡包、光流、優化立繪、選定音檔／AAC 與來源授權、必要場地座標、索引及測試候選。直接引用與 Git blob 比對是靜態檢查，實際瀏覽器與部署另行確認。未使用素材不永久刪除，不重寫歷史，不修改正式執行檔。

[封存到完成基準的差異](https://github.com/Phoenixes-Marketing/phoenixes-cards/compare/archive/v6.0.30-pre-cleanup...baseline/v6.0.30-final-complete)；需要取回單檔時，從封存確認原路徑與 blob，核對現行依賴再恢復。
