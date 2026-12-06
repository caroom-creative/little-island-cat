# 繁字貓島 · Little Island Cat — 資料來源與授權

本專案執行期不呼叫任何付費 API。課程資料寫進倉庫。

## 粵拼

- 來源：[rime-cantonese](https://github.com/rime/rime-cantonese) `jyut6ping3.chars.dict.yaml`
- 授權：CC BY 4.0
- 用法：40 個字及詞的粵拼已核對後寫入 `src/data/characters.ts`

## 筆順與字形輪廓

- 來源：[hanzi-writer-data](https://www.npmjs.com/package/hanzi-writer-data)（Make Me a Hanzi／Arphic）
- 授權：Arphic Public License（見 `ARPHICPL.TXT`）
- 用法：40 字 JSON 內嵌於 `src/data/strokes/`，正式版不打 CDN
- 寫字課跟香港小學筆順。外形 JSON 來自 Make Me a Hanzi。已核對火、心、門、馬、鳥、魚、象：現有次序已是港課常見寫法（門左豎起筆）。舟改為長橫最後。龜、蟲維持 18 筆外形，沒有重畫。港台衝突跟香港。

## 象形分類

- 來源：[Make Me a Hanzi](https://github.com/skishore/makemeahanzi) `dictionary.txt`
- 「象」在該庫標為形聲，本課仍當象形來教
- v1 去掉「網」（形聲），改用象形字「竹」

## 原創內容

兒童書面語句子、英文對照、生活畫面解說、SVG 卡通、繁字貓島標誌與小島貓造型均為原創。畫面風格參考幼兒動畫的圓形、粗線條與明亮色塊，沒有複製智象、Koala、Baby Shark 或 Cocomelon 的角色。

沒有搬用香港教育局《小學學習字詞表》全文。
