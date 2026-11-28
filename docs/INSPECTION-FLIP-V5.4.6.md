# V5.4.6｜卡牌檢視雙面展示
- 使用者授權直接發布；V5.4.5 FINAL COMPLETE 不移動。正式 Pages run 46158183700 已成功；使用者於 2026-11-28 確認 V5.4.6 為 FINAL COMPLETE。
- 正常大小檢視：單指／按住滑鼠水平拖曳，放手時水平位移達卡寬 30%（最低48px）且大於垂直位移1.5倍才翻面。小幅移動保留原傾斜及反光，純 hover 不翻面。放大、雙指手勢、取消事件不翻面。
- 正反面單面渲染：130ms 外框淡出等待，210ms 轉至側面、切換可見面、240ms 轉回正視；翻面完成後沿用原 160ms 延遲與1.2s 外框漸亮。背面使用現有 card-preview/00.webp，保留對應卡種外框及反光，無新增音效。尊重 reduced motion。關閉後重開恢復正面；手動 SR 展示若從背面關閉，先靜音翻回正面再執行原回手牌動畫。
- 不修改開包、抽卡、收藏、音檔、preset 或音訊引擎。音訊 preset.version 仍為 V5.4.5（音訊定案版本）；頁尾為 V5.4.6。
- 語法與模擬檢視手勢／翻面狀態測試；使用者已確認正式版本；獨立 Safari 渲染與完整跨瀏覽器回歸未另行執行。不得將模擬視為真實渲染。
- 回復基準：baseline/v5.4.5-final-complete，d6eb243896d906206da5eacd8d8195666a821294。前一 main 04a4217b60401be6bae0daf3761669580a708e36。

## 結案
- 最新已驗收完整快照：`baseline/v5.4.6-final-complete`，commit `bcae55b2e0a5791105fb8c66a5511fa2d8a49379`。
- 正式部署：[46158183700](https://github.com/Phoenixes-Marketing/phoenixes-cards/actions/runs/46158183700) success。
- 文件結案不更動遊戲、音訊、素材或收藏；V5.4.5 基準永久保留。
