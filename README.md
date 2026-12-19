# 我的 App 總站

把所有個人 PWA 集中在一個入口的 PWA（純靜態，不需要建置）。

- 分類篩選、搜尋、「最近使用」（存在本機 localStorage）
- 可安裝到主畫面，離線也能開啟總站本身
- 新增 App：在 `apps.js` 加一筆（icon 直接用該 App 線上的圖示網址），並把 `sw.js` 的 `CACHE` 版本號加一

部署：Cloudflare Pages 專案 `my-app-hub`（https://my-app-hub.pages.dev）。
