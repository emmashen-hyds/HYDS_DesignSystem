# HYDS Design System — 給 AI 與開發者的設計規範

> 半年設計（HYDS）的設計語言。用 AI 工具（Claude、Cursor、v0、Lovable…）做畫面時，請把這份文件整份交給 AI。
> 版本：v0.1（初版規劃中，2026/12/23 更新）

## 0. 必須遵守

1. 在 `<head>` 載入兩個檔案，**只使用裡面的變數與 class**：
   ```html
   <link rel="stylesheet" href="https://emmashen-hyds.github.io/HYDS_DesignSystem/tokens.css">
   <link rel="stylesheet" href="https://emmashen-hyds.github.io/HYDS_DesignSystem/components.css">
   ```
2. 顏色只用語意變數 `var(--hy-…)`，**不要寫色碼**，也不要發明新顏色。
3. 字級、行高、字距用 `.hy-text-*` class 或下表數值，**不要自己訂字級**。
4. 間距與圓角只用 `--hy-spacing-*`、`--hy-radius-*`。
5. 有現成元件（`hy-btn`、`hy-chip`、`hy-input`…）就直接用，不要重做。

## 1. 視覺風格

- **主色是黑色**（`--hy-action-primary`）。主要按鈕、Checkbox、Toggle、Tab 底線、Segmented 選中都是黑色；Chip 和 Chip Card 選取是白底加淡陰影。
- **木質金是點綴**（wood 色系）：黑底上的圖示、強調文字、頭像。不要大面積使用，**Hover 不用木質金**。
- **乾淨、寬鬆、扁平**：資訊卡片 gray 50 底（`--hy-bg-card`）、**無邊框、無陰影**。不要用玻璃感（半透明＋模糊）、不要漸層按鈕。
- **有底色的元素不加同色系邊框**（Badge、提示框、面板）。只有白底小元件用 `--hy-border-subtle` 細框。
- 下拉選單、日曆、搜尋結果：白底＋`--hy-shadow-dropdown`，不加框。彈窗、抽屜：`--hy-bg-page` 底＋`--hy-shadow-overlay`，後面加 `--hy-bg-scrim` 遮罩。
- 背景層次：頁面 `--hy-bg-subtle` → 資訊卡片 `--hy-bg-card`（gray 50，**不要用全白**，白色按鈕、Chip、欄位才看得清楚）→ 卡片內次區塊 `--hy-bg-subtle` → 白色元件 `--hy-bg-surface`。
- 裝飾背景（選用）：`--hy-bg-subtle` 底加幾顆大型模糊圓（wood/100–300，`filter: blur(60px)`）。

## 2. 顏色（語意變數）

| 用途 | 變數 |
|---|---|
| 主要文字 / 次要 / 輔助 / 停用 | `--hy-text-primary` / `--hy-text-secondary` / `--hy-text-tertiary` / `--hy-text-disabled` |
| 深色底上的文字 | `--hy-text-inverse` |
| 金色強調文字 | `--hy-text-accent` |
| 資訊卡片 / 白色元件 / 次區塊 / 深色區塊 | `--hy-bg-card` / `--hy-bg-surface` / `--hy-bg-subtle` / `--hy-bg-inverse` |
| 木質金底色（點綴） | `--hy-bg-accent`、淡色 `--hy-bg-accent-subtle` |
| 滑過 / 輕的滑過 / 按下 / 遮罩（透明黑，可疊在任何底色） | `--hy-bg-hover`（8%）/ `--hy-bg-hover-subtle`（4%）/ `--hy-bg-pressed`（12%）/ `--hy-bg-scrim`（40%） |
| 邊框（由淺到深） | `--hy-border-subtle` / `--hy-border-default` / `--hy-border-strong` / `--hy-border-hover` / `--hy-border-primary`（全黑：選取、Focus） |
| 主要按鈕 | `--hy-action-primary`、Hover `--hy-action-primary-hover` |
| 次要按鈕 / 停用 | `--hy-action-secondary` / `--hy-action-disabled` |
| 圖示 | `--hy-icon-default`（白底）、`--hy-icon-on-inverse`（黑底，木質金）、`--hy-icon-disabled` |
| 狀態 | `--hy-status-{neutral,info,success,warning,danger}-{bg,bg-strong,icon,text}` |

狀態意義：neutral 草稿、info 已送出、warning 待確認、success 已成交、danger 未成交／錯誤。
狀態標籤：底色用 `bg-strong`、文字用 `text`、圓點用 `icon`（亮色），不加邊框。

## 3. 文字

- 字體：`var(--hy-font-primary)`（Sora＋Noto Sans TC）；數字、金額用 `var(--hy-font-number)`（Sora）。
- 字距：**16px 以上 6%、16px 以下 4%**（`letter-spacing: .06em / .04em`）。
- **Body 內文**：閱讀用段落，行高寬。**Label 標籤**：按鈕、標籤、表單標題等短文字，行高緊。
- 可點的文字（按鈕、Chip、表單標籤）用 **medium（600）**；標題用 bold（700）。

| class | 字級 / 行高 | 字重 | 用途 |
|---|---|---|---|
| `.hy-text-display-lg` | 48 / 60 | 700 | 封面大標 |
| `.hy-text-heading-h1` | 32 / 44 | 700 | 頁面標題 |
| `.hy-text-heading-h2` | 28 / 38 | 700 | 區塊標題 |
| `.hy-text-heading-h3` | 24 / 34 | 700 | 卡片標題 |
| `.hy-text-heading-h4` | 20 / 30 | 700 | 小節標題 |
| `.hy-text-heading-h5` | 18 / 28 | 600 | 小標 |
| `.hy-text-body-16-regular` | 16 / 24 | 400 | 一般內文 |
| `.hy-text-body-14-regular` | 14 / 22 | 400 | 表格、表單內文 |
| `.hy-text-body-12-regular` | 12 / 18 | 400 | 註解 |
| `.hy-text-label-16-medium` | 16 / 20 | 600 | 大按鈕、頁籤 |
| `.hy-text-label-14-medium` | 14 / 18 | 600 | 按鈕、表單標籤 |
| `.hy-text-label-12-medium` | 12 / 16 | 600 | 小標籤、徽章 |
| `.hy-text-number-lg` | 24 / 34 | 600 | 重點金額 |

（Body／Label 都有 regular、medium、bold 三種，名稱規則 `.hy-text-body-{18|16|14|12}-{regular|medium|bold}`。）

## 4. 間距、圓角、陰影

- 黑色透明度：`--hy-black-alpha-` `4`、`8`、`12`、`20`、`30`、`40`、`50`、`60`、`70`、`80`（黑色 4%～80%）。疊在任何底色上都會深一階，用在沒有底色元件的 Hover／按下、遮罩。一般介面優先用語意色，這組只在需要「疊加變深」時使用。
- 間距：`--hy-spacing-` `3xs 2`、`2xs 4`、`2xs-plus 6`（小元件內距）、`xs 8`、`xs-plus 10`、`sm 12`、`sm-plus 14`（輸入欄位上下內距）、`md 16`、`md-plus 18`（按鈕左右內距）、`lg 20`、`xl 24`、`2xl 32`、`3xl 40`、`4xl 48`、`5xl 64`、`6xl 80`（px）。
- 圓角：`--hy-radius-` `xs 4`、`xs-plus 6`（Checkbox、sm Tag）、`sm 8`（小元件）、`sm-plus 10`（sm 按鈕、sm 欄位）、`md 12`（按鈕、輸入框、Chip Card）、`md-plus 14`（sm Chip）、`lg 16`（卡片、lg 按鈕）、`lg-plus 20`（Chip）、`xl 24`（大區塊）、`full`（Badge、頭像、Segmented）。
- 動態：只有兩種速度 `--hy-duration-normal 0.2s`（Hover 換色、Toggle、展開箭頭）、`--hy-duration-slow 0.4s`（Tab 底線滑動、輪播切換），一律搭配 `--hy-easing-default`（cubic-bezier(0.59, 0.25, 0.12, 1.17)，結尾帶一點回彈）。寫法：`transition: background-color var(--hy-duration-normal) var(--hy-easing-default);`。不要自己寫秒數，也不要超過 0.4 秒。
- 微互動（components.css 已內建，直接用 class 就有）：Secondary／Tertiary／文字／Icon 按鈕滑過時透明黑底從滑鼠進來的位置擴散成大圓、滑走時往離開的位置收回（slow 0.4s；需要在 pointerover／pointerout 時把滑鼠位置寫進 CSS 變數 --hy-hover-x、--hy-hover-y，沒寫的話從中間擴散）、按下縮小（.hy-btn 97%、.hy-text-btn 95%、.hy-icon-btn 90%）；按鈕滑過時圖示動一下（→、›往右 2px，‹ 往左，下載往下，外連往右上，＋ 轉 90 度，× 不轉）；Chip Card 選取時勾勾彈出；Toggle 按住時圓鈕拉長。使用者開啟「減少動態」時會自動關掉。
- 陰影：按鈕預設狀態用 `--hy-shadow-button-primary`、`--hy-shadow-button-secondary`，Hover 時移除。下拉選單、日曆用 `--hy-shadow-dropdown`；彈窗、抽屜、需要浮起的卡片（例如文件預覽）用 `--hy-shadow-overlay`。一般卡片不加陰影。
- **標題內縮 8px**：標題下方緊接圓角區塊時，標題左右 `padding: 0 var(--hy-spacing-xs)`，對齊圓角內側。表單欄位的標籤與提示文字也一樣。

## 5. 版面

| 斷點 | 寬度 | 欄 | 邊距 | 欄間距 |
|---|---|---|---|---|
| Mobile | 0–767 | 4 | 20 | 16 |
| Tablet | 768–1023 | 8 | 40 | 20 |
| Laptop | 1024–1279 | 12 | 40 | 24 |
| Desktop | 1280+ | 12 | 80 | 24（內容最大 1280 置中） |

長段落每行最多約 720px。

## 6. 元件（components.css）

```html
<!-- 按鈕：一個畫面只有一個 Primary -->
<button class="hy-btn hy-btn--primary">送出</button>
<button class="hy-btn hy-btn--secondary">取消</button>
<button class="hy-btn hy-btn--tertiary">稍後再說</button>   <!-- 透明黑底、無陰影，更次要的動作 -->
<button class="hy-btn hy-btn--primary hy-btn--sm">小按鈕</button>   <!-- 大按鈕用 hy-btn--lg -->
<button class="hy-btn hy-btn--primary hy-btn--icon-left"><svg class="hy-icon">…</svg>新增</button>   <!-- 圖示在右用 hy-btn--icon-right -->
<button class="hy-text-btn">查看全部</button>   <!-- 小尺寸 hy-text-btn--sm；有圖示加 hy-text-btn--icon-left 或 --icon-right -->
<button class="hy-icon-btn" aria-label="關閉"><svg class="hy-icon">…</svg></button>

<!-- 選項 -->
<button class="hy-chip" aria-pressed="false">品牌識別</button>
<button class="hy-chip" aria-pressed="true">已選</button>

<!-- 卡片選項（標題＋一行說明，不放圖示） -->
<button class="hy-chip-card" aria-pressed="false"><span class="hy-chip-card__text"><div class="hy-chip-card__title">品牌識別設計</div><div class="hy-chip-card__meta">視覺設計</div></span></button>

<!-- 狀態 -->
<span class="hy-badge hy-badge--success">已成交</span>   <!-- --info / --warning / --danger，預設 neutral -->

<!-- 勾選 -->
<label class="hy-check"><input type="checkbox">開立發票</label>
<label class="hy-check"><input type="radio" name="pay">一次付清</label>
<label class="hy-check hy-toggle"><input type="checkbox" role="switch">顯示含稅價</label>

<!-- 欄位（錯誤時外層加 hy-field--error） -->
<div class="hy-field">
  <label class="hy-field__label">客戶名稱 <small>必填</small></label>
  <input class="hy-input" placeholder="請輸入">
  <div class="hy-field__hint">提示文字</div>
</div>
<select class="hy-select">…</select>   <!-- 小尺寸加 hy-select--sm -->
<textarea class="hy-textarea"></textarea>
<div class="hy-search"><svg class="hy-icon">…search…</svg><input class="hy-input" placeholder="搜尋"></div>   <!-- 小尺寸加 hy-search--sm -->

<!-- 下拉選單：選中的加 aria-selected="true"；選項多時加 hy-menu--scroll hy-scroll -->
<div class="hy-menu" role="listbox"><button class="hy-menu__option" role="option" aria-selected="true">分兩期<svg class="hy-icon">…check…</svg></button></div>

<!-- 滑桿：用原生 range，JS 把 0–1 的進度寫進外層的 --hy-slider-value -->
<label class="hy-slider" style="--hy-slider-value:.4"><span class="hy-slider__label">縮放</span><span class="hy-slider__track"><input class="hy-slider__input" type="range" min="0" max="100" value="40"></span><output class="hy-slider__value">40%</output></label>

<!-- 數量（小尺寸加 hy-quantity--sm） -->
<div class="hy-quantity"><button aria-label="減少">−</button><span class="hy-quantity__value"><output>2</output><small>次</small></span><button aria-label="增加">＋</button></div>

<!-- 捲軸：任何會捲動的容器加上 hy-scroll -->
<div class="hy-scroll" style="max-height:240px;overflow-y:auto">…</div>

<!-- 分段切換：2–5 個互斥的檢視方式 -->
<div class="hy-segmented" role="group"><button class="hy-segmented__item" aria-pressed="true">網頁<span class="hy-segmented__count">2</span></button><button class="hy-segmented__item" aria-pressed="false">影像</button></div>

<!-- 分頁（小尺寸加 hy-tabs--sm） -->
<div class="hy-tabs" role="tablist">
  <button class="hy-tab" role="tab" aria-selected="true">總覽</button>
  <button class="hy-tab" role="tab" aria-selected="false">檔案</button>
  <button class="hy-tab" role="tab" disabled>封存</button>
</div>

<!-- 分頁加數量：<button class="hy-tab">草稿<span class="hy-tab__count">3</span></button>；可捲動＋底線滑動：外層加 hy-tabs--slide（需 site.js） -->

<!-- 表格 -->
<div class="hy-table-wrap"><table class="hy-table">
  <thead><tr><th>專案</th><th class="is-num">頁數</th><th>狀態</th><th></th></tr></thead>
  <tbody><tr><td class="is-strong">品牌識別</td><td class="is-num">12</td><td><span class="hy-badge hy-badge--info">進行中</span></td><td class="is-action"><button class="hy-text-btn">查看</button></td></tr></tbody>
</table></div>

<!-- 標籤（Chip 是可選的選項；Tag 是分類或屬性，可移除） -->
<span class="hy-tag">燙金</span>
<span class="hy-tag">霧面<button class="hy-tag__remove" aria-label="移除">×</button></span>
<button class="hy-tag hy-tag--add">＋ 新增</button>   <!-- md 高 32、圓角 8；小尺寸加 hy-tag--sm：高 28、圓角 xs-plus 6 -->
<input class="hy-tag hy-tag--input" placeholder="輸入標籤">   <!-- 點「新增」後原地換成這個輸入框：白底黑框；Enter 新增（重複或空白不加）、Esc 取消、點外面時有字就新增 -->

<!-- 時間軸：左側 2px 細線串起，目前階段加 is-current（黑線），其他淺灰線 -->
<ol class="hy-timeline">   <!-- 已完成加 is-past；目前這一步加 is-current（黑線）；不加的是還沒到的步驟（淺灰線、內容 50% 透明度） -->
  <li class="hy-timeline__item is-past"><div class="hy-timeline__body"><div class="hy-timeline__title">提案</div><div class="hy-timeline__meta">12/01</div></div></li>
  <li class="hy-timeline__item is-current"><div class="hy-timeline__body"><div class="hy-timeline__title">設計中</div><div class="hy-timeline__meta">12/08</div><p class="hy-timeline__desc">說明文字</p></div></li>
</ol>

<!-- 日期選擇：欄位＋下方日曆（白底＋shadow/dropdown）。日期格 .hy-day 加 is-today / is-selected / is-range-start / is-range-mid / is-range-end / is-outside -->
<div class="hy-datefield"><label class="hy-field__label">交件日期</label><button class="hy-input hy-datefield__trigger">2026/12/19（六）<svg class="hy-icon">…chevron-down…</svg></button><div class="hy-calendar">…</div></div>

<!-- 展開與收合：卡片式（行內式加 hy-accordion--inline），用原生 details -->
<div class="hy-accordion-group">
  <details class="hy-accordion" open><summary class="hy-accordion__head">製作流程需要多久？<svg class="hy-icon hy-accordion__icon">…chevron-down…</svg></summary><div class="hy-accordion__body">說明文字</div></details>
</div>

<!-- 輪播：卡片 hy-carousel（__track 內放 __card）、圖片 hy-carousel-image（__stage 內放 img.is-active）；圓點 hy-dots > hy-dot.is-active -->

<!-- 其他 -->
<span class="hy-avatar">HY</span>   <!-- 多人：外層 hy-avatar-group，最後一個 hy-avatar--more 寫 +2 -->
<div class="hy-dialog"><div class="hy-dialog__text"><h4 class="hy-dialog__title">確定送出？</h4><p class="hy-dialog__desc">說明文字</p></div><div class="hy-dialog__actions"><button class="hy-btn hy-btn--secondary">取消</button><button class="hy-btn hy-btn--primary">確定</button></div></div>
<div class="hy-toast">已儲存 <button>復原</button></div>
<div class="hy-card">資訊卡片（gray 50）</div>
```

元件狀態規則：
- Hover：用透明黑 `--hy-bg-hover` 疊上去（Secondary 按鈕、Tab、Segmented、Icon Button、Text Button、Tag），任何底色都會深一階；Checkbox、Radio、下拉選項用更淡的 `--hy-bg-hover-subtle`；Accordion、Toggle 用 `--hy-bg-subtle`。例外：Primary 按鈕變 `--hy-action-primary-hover`、文字與圖示 80% 透明；Tertiary 按鈕 4% → 8%；Chip 只把框加深成 `--hy-border-strong`。按鈕的陰影在 Hover 時移除。
- 按鈕尺寸：lg 高 56、文字 18、左右 24、圓角 16；md 高 48、文字 16、左右 18、圓角 12；sm 高 38、文字 14、左右 12、圓角 10。有圖示那一側內距少 4。
- 文字按鈕：md 高 40、文字 16、左右 14；sm 高 34、文字 14、左右 12。有圖示那一側少 4。
- Selected：Chip、Chip Card 白底＋`--hy-shadow-button-secondary`、不加框（請放在淺灰底上），Chip Card 右側加勾勾；Tab 用黑色底線（lg 3px、sm 2px）＋`--hy-shadow-tab-indicator`；Segmented 黑底白字。
- Disabled：`--hy-action-disabled` 底＋`--hy-text-disabled` 字，不加邊框、不加陰影。
- 輸入欄位（Input／Select／Textarea／Search）：高 54、內距 `sm-plus 14`／`lg 20`。Select、Search 另有 sm：高 44、文字 14。預設 Input 用半透明白 `--hy-bg-glass`、Search 用 `--hy-bg-card`、Textarea 無底色＋1px `--hy-border-subtle`；Hover 白底＋1px `--hy-border-default`；Focus 只把邊框換成 1.5px `--hy-border-primary`，不加外圈或陰影；填寫後白底細框；錯誤 `--hy-status-danger-bg` 底＋1.5px `--hy-status-danger-icon` 框。標題、欄位、提示文字間距 8。

## 7. 圖示

- 20×20、線寬 1.75、圓角端點與轉角、`stroke="currentColor"`、無填色。
- 網站提供 `assets/icons.js`：`hydsIcon('search')` 回傳 SVG 字串。也可以用 Lucide 圖示庫補充，但要把線寬設成 1.75。
- 顏色：白底 `--hy-icon-default`、黑底 `--hy-icon-on-inverse`、停用 `--hy-icon-disabled`。

## 8. 不要做

- ❌ 寫死色碼、用 Tailwind 預設色（blue-500 等）或其他品牌色
- ❌ 一般卡片加陰影或邊框、玻璃感、漸層；自己調陰影顏色或模糊值
- ❌ 有底色的元素加同色系邊框
- ❌ 一個畫面放多個黑色 Primary 按鈕
- ❌ Focus 加藍色外圈
- ❌ 自訂字級（例如 15px、13px）或字重 500
