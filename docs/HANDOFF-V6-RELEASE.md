# Phoenixes Cards — V6.0 Release Handoff
日期：2026-11-29
狀態：V6.0 正式整合、部署與正式站驗收完成。

## 基準與範圍
- Repo: Phoenixes-Marketing/phoenixes-cards
- 指南測試分支：codex/v6.0-how-to-play-draft
- 已提交指南 Draft 08.3：d6db1e0fad9dcbfe6d459abb51cd32c23ea8b007，guide.html。
- 預覽：https://raw.githack.com/Phoenixes-Marketing/phoenixes-cards/d6db1e0fad9dcbfe6d459abb51cd32c23ea8b007/guide.html
- 正式抽卡基準：使用者確認 V5.4.6 FINAL COMPLETE。實際 main SHA、既有 tag、部署方式須重新核對；不可假設已備份。
- 使用者於本次對話明確授權 V6.0 正式部署，前提為完整整合及驗收。此次文件提交不修改 main。

## 指南現況
Draft 08.3 已將決鬥準備、認識卡牌、認識戰場、開始決鬥統一置中，保留大章節「洞悉戰場法則」較大字級。使用 Cinzel / Noto Serif TC，金色細線、菱形大章節分隔、深紫神殿、固定前景光點。卡槽已改 CSS，守備虛線、區域點擊及示範卡牌依 field-layout-v2.json 定位；魔法陣背景使用 field-background-v2.webp 及漸層遮罩，不再使用 overlay。辭退區直向居左，休假與牌組居右，中央五工作及五魔陷。卡牌表示方式新增小標題並縮緊，保留反轉範例。四步驟教學維持，正式六階段可展開。使用者已提供 08.3 截圖，場地上方空白仍偏大；未完成跨裝置 QA。

## 本次正式整合
1. 已縮減「認識戰場」標題與場地間距；只移動整個場地容器，不改 field-layout-v2.json 的卡槽、卡牌、守備虛線、文字及點擊座標。
2. 正式抽卡頁在收藏圖鑑旁新增「遊玩指南」。指南以同頁全螢幕層開啟，返回抽卡不重新載入遊戲，因此收藏、目前抽卡狀態與音訊生命週期全部保留。
3. guide.html 更新為 V6.0 正式標示，保留 Draft 08.3 的字體、按鈕、色彩、分隔線、規則原文及「裏側」用字；直接開啟 guide.html 也可返回正式抽卡頁。
4. 指南互動聲透過父頁既有音訊引擎播放；背景音樂保持單一來源，往返指南實測只啟動一次，不重播、不雙重播放。瀏覽器 autoplay 規則及 H 音訊 preset 不變。
5. V5.4.6 原有抽卡、收藏、翻面、卡包動畫、卡框、儲存鍵與音訊檔案不變；頁尾版本更新為 V6.0。

## QA 結果（正式部署前）
- `tests/v6-release.cjs`：Chrome 桌面 1920×1080、2560×1440，手機觸控模擬 390×844、360×800、844×390 全部通過。指南無破圖、404、console/page error 或橫向溢出；場地、階段、戰鬥與返回操作通過；`phoenixes-portable`、`phoenixes-round` 往返前後完全一致；BGM 啟動次數為 1。
- `tests/final-quality.cjs`：五尺寸抽卡、全部揭曉、卡牌檢視、圖鑑、下一包、動態視窗及收藏循環通過。2K、窄視窗與手機直橫慢幀為 0；1080p 單次取樣有 1 個約 35ms 邊界幀，其餘 p95 約 7ms，無穩定卡頓證據。
- `tests/audio-v54-production.cjs`：桌面滑鼠與手機觸控的 charge / tear / burst、BGM、收藏寫入、OGG 音檔及既有 H preset 通過；無網路或程式錯誤。
- `tests/v5.4.1-compat.cjs`：允許 autoplay、封鎖後手勢解鎖及 OGG 失敗轉 AAC/M4A 備援通過；BGM 各情境只啟動一次。
- 未測：實體 iPhone／Android、Safari 實機、長時間 GPU／記憶體。此環境未安裝 Playwright WebKit，不能宣稱 Safari 已驗證。
- QA 截圖與 JSON 證據保存在 repo 外相鄰資料夾 `phoenixes-cards-v6-release-qa`、`phoenixes-cards-v6-final-quality`、`phoenixes-cards-v6-audio-qa`、`phoenixes-cards-v6-compat-qa`，不發布到網站。

## 版本與回復
- 發布前 main：`d218edd3b7ffb91cc3aa5bcf9eb89597ae016470`。
- 前一個穩定基準：`baseline/v5.4.6-final-complete` → `bcae55b2e0a5791105fb8c66a5511fa2d8a49379`；保持不動。
- V6.0 通過測試後建立 `baseline/v6.0-final`，不得移動、覆寫或刪除。
- 若 V6.0 上線後需完整回退，在最新 main 建新回復分支，對 V6.0 整合 merge commit 執行 `git revert -m 1`，再以正常 push 發布；不得 force-push 或移動任何 baseline。

## 正式部署結果
- V6.0 整合／正式基準 commit：`9380017fa95fcc6fe1832ab43b5a41eb9e883086`；`main`、`codex/v6.0-release`、`baseline/v6.0-final` 已同步指向此提交。舊 `baseline/v5.4.6-final-complete` 仍指向 `bcae55b2e0a5791105fb8c66a5511fa2d8a49379`。
- GitHub Pages workflow [46250338972](https://github.com/Phoenixes-Marketing/phoenixes-cards/actions/runs/46250338972) success；deployment `8143419676` success。
- 正式網址：https://phoenixes-marketing.github.io/phoenixes-cards/ ；指南：https://phoenixes-marketing.github.io/phoenixes-cards/guide.html 。兩者 HTTP 200，場地 WebP HTTP 200／`image/webp`。
- 正式 index.html blob `4f63febe2be70ad1c4204b7afcb4c08fd9637bb3`、guide.html blob `bf52b381b341ffe0fabf630c1115a445d88eb018`，均和 release commit 完全一致。
- 正式站再跑 `tests/v6-release.cjs` 五尺寸全部通過：無破圖、404、console/page error 或橫向溢出；指南互動、返回、收藏保留及單一 BGM 正常。

## 接手方式
Work/Codex 先讀本文件及 repo 既有 HANDOFF 文件。V6.0 後續變更一律從 `baseline/v6.0-final` 或更新後的 main 開新分支，既有 baseline 不移動。
