# 繁字貓島 · Little Island Cat

海外／heritage 小孩學**繁體書面語**的識字遊戲，網址 [littleislandcat.com](https://littleislandcat.com)。吉祥物是黃貓**小島貓**。畫面跟 **Little Nature World** 主題：柔和 3D 玩具形、mint／sky／lemon 底、白色圓角卡片、陽光色主按鈕。象形卡通、粵拼、英文、粵語朗讀、米字格寫字。沒有普通話、沒有簡體、沒有帳號。

視覺與互動規範見 [docs/little-nature-world-ui.md](./docs/little-nature-world-ui.md)。練習音樂與配音見 [docs/practice-sound.md](./docs/practice-sound.md)。之後改 UI 請先讀 `.cursor/skills/little-nature-world/SKILL.md`。

## 小孩怎麼玩

1. 選一座島（天地、身體、動物、器物），點一個字。
2. **象形演變**：圖 → 古 → 今，再看這個字的生活卡通。
3. **認字**：書面語句子（目標字反黃）＋英文＋粵拼，可聽粵語。
4. **寫字**：在米字格裡按筆順描寫。
5. 遊戲：**看圖識字**、**每日三字加一詞**、**字字雙連**。

粵語朗讀用預錄音檔（香港女聲）。沒有檔案時按鈕會顯示「未能播放」，畫面仍顯示粵拼。練習頁有草地音樂和小島貓口語；課堂保持安靜。家長頁可關音樂或關貓聲。

進度存在這部裝置的 `localStorage`。家長頁有加法閘門。

## 本機開發

需要 Node 20+。

```bash
npm install
npm run dev
```

瀏覽器打開 <http://localhost:4317>。

## 正式版：Cloudflare Workers（$0）

這是全客戶端應用。`npm run build` 產出 `out/`，再以 Workers Static Assets 掛到：

- [littleislandcat.com](https://littleislandcat.com)
- [www.littleislandcat.com](https://www.littleislandcat.com)
- 預覽：[little-island-cat.caroom.workers.dev](https://little-island-cat.caroom.workers.dev)

本機用 Wrangler 模擬正式站：

```bash
npx wrangler login
npm run preview:cf
```

瀏覽器打開 <http://localhost:4331>。

發到 Cloudflare：

```bash
npm run deploy
```

也可以分開做：

```bash
npm run build
npx wrangler deploy
```

推到 GitHub `main` 時，`.github/workflows/cloudflare.yml` 會再部署一次。倉庫需要 GitHub Actions secret **`CLOUDFLARE_API_TOKEN`**（Account → Cloudflare Workers → Edit）。沒有這個 secret 時請用本機 `npm run deploy`。

免費流量足夠家庭使用。不需要資料庫、不需要 API key。

## GitHub Pages

同一個靜態站也會發到 GitHub Pages：<https://caroom-creative.github.io/little-island-cat/>。

推到 `main` 後，`.github/workflows/pages.yml` 會執行 `GITHUB_PAGES=true npm run build`（加上 `/little-island-cat` 路徑前綴）並發佈。正式網址仍是 [littleislandcat.com](https://littleislandcat.com)。

## 四十個字

天地：日 月 山 水 火 木 田 雨 石 川  
身體：人 口 目 手 耳 心 足 牙 毛 首  
動物：魚 鳥 馬 羊 牛 蟲 龜 鹿 犬 象  
器物：門 舟 車 刀 弓 井 禾 貝 衣 竹

授權與資料來源見 [NOTICE.md](./NOTICE.md)。
