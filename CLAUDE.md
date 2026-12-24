# App 總站

使用者個人做的每個新 PWA，上線後都要加進這個總站（https://my-app-hub.pages.dev/）。

新增 App：
1. 在 `apps.js` 的 `window.APPS` 加一筆：`id`、`name`、`cat`（投資／語言／修行／遊戲／生活／閱讀，或新分類）、`icon`（該 App 線上的 192px 圖示網址；沒有就用 `emoji`）、`color`、`url`、`desc`。
2. `sw.js` 的 `CACHE` 版本號加一（例如 `hub-v6` → `hub-v7`）。
3. Commit 後推到 `main`。GitHub Actions（`.github/workflows/deploy.yml`）會自動部署到 Cloudflare Pages；`CLOUDFLARE_API_TOKEN`、`CLOUDFLARE_ACCOUNT_ID` secrets 已設好。

保持 `app.js` 為 ES5（支援 BOOX 電子紙閱讀器的舊瀏覽器）。
