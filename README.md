# HYDS Design System 網站

半年設計 HYDS 的設計系統說明網站（初版）。純靜態網頁，不需要安裝任何東西，可以直接放在 GitHub Pages。

## 檔案

| 檔案 | 說明 |
|---|---|
| `index.html` | 說明網站 |
| `tokens.css` | 所有 Token 的 CSS 變數與文字樣式 class（自動產生） |
| `tokens.json` | 結構化的 Token 資料（自動產生） |
| `components.css` | 元件樣式（Button、Chip、Badge、表單、Select Menu、Slider、Scroll Bar、Dialog…） |
| `HYDS_DesignFoundation.md` | 給 AI 工具讀的設計規範 |
| `assets/icons.js` | 96 個圖示（從 Figma 匯出） |
| `scripts/build_tokens.py` | 產生 tokens.css / tokens.json 的腳本 |

## 本機預覽

```bash
python3 -m http.server 8000
```

然後打開 http://localhost:8000

## 更新 Token

1. 修改 `scripts/build_tokens.py` 裡的資料（來源是 Figma 變數）
2. 執行 `python3 scripts/build_tokens.py`

## 注意

這個網站會公開。報價工具與報價資料不要放進來（只限 @hyds.tw 登入使用）。
