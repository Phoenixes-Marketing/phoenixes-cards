# Phoenixes Cards — 封王卡牌收藏遊戲

**V6.0.38 FINAL COMPLETE｜2026-11-30（台灣時間）**

非官方二創、公司內部娛樂用途；抽卡收藏及實體卡牌遊玩指南，非線上對戰遊戲。

- [正式遊戲](https://phoenixes-marketing.github.io/phoenixes-cards/)
- [遊玩指南](https://phoenixes-marketing.github.io/phoenixes-cards/guide.html)
- [現行規格、版本、已知限制](docs/PROJECT-STATUS.md) — 新 session 第一份必讀文件。
- [專案結構、修改與測試流程](docs/REPOSITORY-GUIDE.md) — 修改前必讀。
- [正式資產索引](docs/PRODUCTION-ASSETS.json) — 檔案與基準雜湊。
- [歷史里程碑與封存索引](docs/HISTORY.md) — 舊版本、測試頁、原始素材與交接資料。
- [V6.0.38 FINAL COMPLETE](https://github.com/Phoenixes-Marketing/phoenixes-cards/tree/baseline/v6.0.38-final-complete) — 本次定案基準，後續修改須另升版。
- [V6.0.30 FINAL COMPLETE](https://github.com/Phoenixes-Marketing/phoenixes-cards/tree/baseline/v6.0.30-final-complete) — 定案基準，保留不動。
- [清理前完整封存](https://github.com/Phoenixes-Marketing/phoenixes-cards/tree/archive/v6.0.30-pre-cleanup) — 所有原始檔案與紀錄仍可取回。

## 開發起點

正式入口 `index.html`，指南 `guide.html`；靜態 HTML/CSS/JS，無必要編譯流程。從 repo 根目錄執行：

```sh
node tests/verify-production.cjs --baseline
node scripts/serve-static.cjs
```

預覽 http://127.0.0.1:8394/ 。瀏覽器測試需另安裝 Playwright，詳見維護指南。

V6.0.38 完成指南光暈、細分隔線與同型卡面尺度統一。沿用 V6.0.37 翻面交界與桌機指南主視覺尺寸修正，保留 V6.0.36 取消飛卡時背景固定降幀的設定，改實際負載自適應同步繪製；沿用 V6.0.35 移除卡包開口冒煙及保留背景、蓄力與爆發光線；原素材、卡包尺寸、指南內容、音訊程式與收藏鍵不變。上一完成版 V6.0.30 保留不動。歷史檔案從 main 移出但保留於 Git 封存與歷史；不是重寫 Git 歷史，也不宣稱 GitHub 儲存配額已下降。公開 Pages 不具登入或權限防護。
