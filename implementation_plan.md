# 拾光影像工作室（Shiguang Studio）技術實作計畫書（Implementation Plan）

> **文件依據**：[PRD.md](file:///C:/Users/chimi/.gemini/antigravity/scratch/shiguang-studio/PRD.md)  
> **模式狀態**：Planning Mode（規劃完成，等待審核確認後執行）  
> **部署目標**：標準現代瀏覽器（含本地雙擊開啟）與 GitHub Pages 純靜態託管  
> **技術紅線**：嚴格禁止 Vue、React、Next.js、Angular、Vite、Webpack、Tailwind CSS、Bootstrap、jQuery、`package.json` 或任何需要 Node.js / `npm` 編譯打包之工具鏈。

---

## 1. 專案多頁檔案目錄結構樹

全站採**根目錄扁平結構**，所有站內頁面跳轉、樣式表、原生腳本與圖片資源一律使用**相對路徑**（禁止 `/` 開頭根路徑或本機磁碟路徑），確保在 GitHub Pages 子路徑（如 `https://<user>.github.io/<repo>/`）及本機環境皆可正確載入。

```text
shiguang-studio/
├── index.html          # 首頁（Hero 三主題輪播、服務入口、9 張作品篩選與燈箱、數據亮點、4 步驟流程）
├── team.html           # 專業團隊（5 位成員卡片、三階段團隊協作分工流程）
├── services.html       # 服務項目（3 大主力標準方案比較、5 題常見問題 FAQ 手風琴）
├── contact.html        # 聯絡方式（工作室資訊、商業空間動態展開欄位、防呆驗證、一鍵複製詢價摘要）
├── style.css           # 全站共用樣式表（:root 色彩與字體變數、Flexbox / Grid、RWD 斷點）
├── script.js           # 全站共用原生 Vanilla JavaScript（含跨頁 DOM 存在性防呆檢查）
├── PRD.md              # 產品需求文件（已定稿）
└── img/                # 網站專屬圖片素材目錄（全站圖片皆以 img/... 相對路徑引用）
    ├── hero-portrait.jpg
    ├── hero-couple.jpg
    ├── hero-space.jpg
    ├── work-portrait-01.jpg
    ├── work-portrait-02.jpg
    ├── work-portrait-03.jpg
    ├── work-couple-01.jpg
    ├── work-couple-02.jpg
    ├── work-couple-03.jpg
    ├── work-space-01.jpg
    ├── work-space-02.jpg
    ├── work-space-03.jpg
    ├── team-ray.jpg
    ├── team-julia.jpg
    ├── team-lulu.jpg
    ├── team-ivy.jpg
    └── team-andy.jpg
```

> **合規確認**：目錄內**絕無** `package.json`、`package-lock.json`、`pnpm-lock.yaml`、`node_modules/`、`vite.config.*`、`tailwind.config.*` 或任何前端框架設定與建置檔案。

---

## 2. 全站色彩計畫、`style.css` `:root` 變數與 RWD 斷點規劃

### 2.1 `:root` 設計系統變數（Design Tokens）
依據 PRD §3.1–3.3「溫潤膠片自然光影風」與「人文雜誌感」定義核心變數，嚴禁導入高飽和糖果色、花邊裝飾或浮誇閃爍特效：

```css
:root {
  /* 核心 3 色票（PRD 鎖定） */
  --color-bg: #F7F4EF;           /* 主背景：暖宣紙白 */
  --color-text: #2C2623;         /* 主文字與深色區塊：深義式褐黑 */
  --color-accent: #B57C52;       /* CTA 強調色與重點點綴：赤陶暖棕 */

  /* 衍生層次（純由核心 3 色衍生明度與透明度） */
  --color-surface: #FFFFFF;
  --color-surface-warm: rgba(181, 124, 82, 0.08);
  --color-text-muted: rgba(44, 38, 35, 0.72);
  --color-text-subtle: rgba(44, 38, 35, 0.56);
  --color-border: rgba(44, 38, 35, 0.14);
  --color-accent-hover: #9E6841;
  --color-error: #B94A3E;

  /* 字體系統（Google Fonts CDN + 系統字體 Fallback） */
  --font-serif: 'Noto Serif TC', Georgia, 'Times New Roman', serif;
  --font-sans: 'Noto Sans TC', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;

  /* 微圓角與柔和陰影（PRD §3.3） */
  --radius-sm: 6px;
  --radius-md: 8px;
  --shadow-soft: 0 6px 20px rgba(44, 38, 35, 0.06);
  --shadow-hover: 0 12px 28px rgba(44, 38, 35, 0.11);

  /* 版面尺度 */
  --container-max: 1180px;
  --header-height: 76px;
  --transition-base: 0.28s ease;
}
```

### 2.2 RWD 響應式斷點與排版矩陣（Flexbox + CSS Grid）

| 裝置區間 | Media Query 斷點 | 網格欄數與版面配置 | 導覽列行為 |
| :--- | :--- | :--- | :--- |
| **桌機版（Desktop）** | 預設樣式（`≥ 1025px`） | 容器最大寬度 `1180px`；三大服務／作品集／團隊／方案採 `3 欄` Grid，數據亮點與 4 步驟流程採 `4 欄` Grid，聯絡頁採 `1fr 1.35fr` 雙欄 | 水平 Flexbox 展示 Logo + 4 頁連結 + 右側「預約檔期」CTA 按鈕 |
| **平板版（Tablet）** | `@media (max-width: 1024px)` | 多數多欄卡片（服務入口、9 張作品、團隊成員、方案定價、數據與流程、頁尾）收斂為 **`2 欄`**；三階段協作流程與聯絡頁轉為上下單欄 | 維持水平導覽列或適度縮減 `gap` |
| **手機版（Mobile）** | `@media (max-width: 768px)` | **強制全站單欄排版（`grid-template-columns: 1fr`）**；縮放標題字級（`clamp`）與區塊內距（`padding: 56px 0`）；確保 `overflow-x: hidden` 無水平捲軸；Hero 改為垂直堆疊漸層遮罩 | 隱藏桌機橫排導覽，顯示漢堡選單按鈕（`#menu-toggle`），點擊展開垂直抽屜式選單 |

---

## 3. 4 個分頁區塊拆解、跨頁導航架構與 `script.js` 規劃

### 3.1 跨頁導覽（Navbar）與全站共用 Footer 架構
全站 4 頁共用完全一致的語意化 `<header>` 與 `<footer>` 結構，僅依當前頁面調整 `aria-current="page"`：

- **Header（`<header class="site-header">` + `<nav class="site-nav">`）**
  - 左側 Brand Logo：`<a href="index.html">拾光影像工作室 / Shiguang Studio</a>`
  - 中間導覽連結清單（`<ul class="nav-list">`）：
    1. 首頁：`href="index.html"`
    2. 專業團隊：`href="team.html"`
    3. 服務項目：`href="services.html"`
    4. 聯絡方式：`href="contact.html"`
  - 右側獨立 CTA 按鈕：`<a href="contact.html" class="btn btn--primary header-cta">預約檔期</a>`
  - 手機版切換鍵：`<button id="menu-toggle" aria-expanded="false" aria-controls="site-nav">`
- **Footer（`<footer class="site-footer">`）**
  - 欄位 1（據點與時段）：台北市大同區／近捷運雙連站和中山站；週二至週日 10:00 – 19:00（週一公休｜外拍與商業專案依實際檔期彈性調整）。
  - 欄位 2（聯絡與社群）：Email `hello@shiguang-studio.tw`、Instagram `@shiguang.studio`、LINE 官方帳號 `@shiguang`、預約頁連結。
  - 欄位 3（接案與商業註記）：雙北以外車馬費規則（高鐵標準車廂實報實銷或自駕里程補貼、跨夜另報住宿）、正式報價單／勞報單／三聯式發票（稅外加 5%）說明。

### 3.2 四個分頁之 `<main>` `<section>` 階層拆解

#### 頁面一：`index.html`（首頁）
1. `<section class="hero-section">`：**Hero 三大服務主題輪播**（職場形象照／情侶寫真／商業空間，左下角柔和襯底文字不遮擋照片主體，主 CTA 連往 `services.html`、次 CTA 連往 `contact.html`）。
2. `<section class="section">`：**三大服務快速入口**（3 張入口卡片摘要受眾與起跳價，各自連往 `services.html#plan-*`）。
3. `<section class="section section--alt">`：**精選作品展示與互動區**（`全部`／`形象照`／`情侶寫真`／`商業空間` 篩選列 + 9 張作品卡片 + 全域 `#lightbox` 燈箱 Modal）。
4. `<section class="section">`：**服務數據亮點（信任背書）**（`8 年`實戰經驗、`650+ 組`累計服務客戶、`98.5%`客戶滿意度、`120+ 件`商業空間合作案例）。
5. `<section class="section section--alt">`：**標準化拍攝流程預覽**（`STEP 01` 線上預約與需求對齊 → `STEP 02` 妝髮與風格定調 → `STEP 03` 現場光影引導拍攝 → `STEP 04` 調色精修準時交片）。
6. `<section class="section">`：**底部轉換 CTA 橫幅**（引導前往 `contact.html`）。

#### 頁面二：`team.html`（專業團隊）
1. `<section class="page-hero">`：**內頁標題導言**（闡述攝影師、妝髮、燈光與後期的團隊分工價值）。
2. `<section class="section">`：**核心與協作夥伴介紹**（5 張成員卡片：RAY 8 年、Julia 6 年、Lulu 5 年、Ivy 5 年、Andy 6 年；必含姓名職稱、資歷專長、負責環節、給客戶的話）。
3. `<section class="section section--alt">`：**開拍前、中、後三階段協作分工**（`01 PRE-PRODUCTION`、`02 ON-SET PRODUCTION`、`03 POST-PRODUCTION`，標註參與角色與具體工作界線）。
4. `<section class="section">`：**底部引導橫幅**（連往 `services.html` 查看方案規格）。

#### 頁面三：`services.html`（服務項目）
1. `<section class="page-hero">`：**內頁標題導言**（透明標價與交付工作天說明）。
2. `<section class="section">`：**三大主力標準方案比較**（依 PRD §4.4 決策**不設 Tab 切換**，直接並排 3 張方案卡片：01 個人職人形象照 `NT$ 4,800 / 人`、02 情侶生活感寫真 `NT$ 8,500 起 / 組`、03 商業空間與品牌攝影 `NT$ 16,000 / 案`；附雙北外車馬費與稅外加 5% 註記欄）。
3. `<section class="section section--alt">`：**常見問題 FAQ 手風琴**（5 題標準規則：Q1 訂金 30% 與天候/個人改期退費、Q2 商業空間一律非營業時間淨空拍攝原因、Q3 發票稅外加 5% 與 30%/70% 請款節奏、Q4 雙北外高鐵/自駕車馬費與住宿、Q5 精修 2 次免費微調與不提供 RAW 檔規範）。

#### 頁面四：`contact.html`（聯絡方式）
1. `<section class="page-hero">`：**內頁標題導言**（說明預先填寫預算與日期，產出摘要後可一鍵複製轉傳 LINE `@shiguang`）。
2. `<section class="section">`：**左右雙欄聯絡與預約區**（手機版自動轉單欄）：
   - 左側 `<aside class="contact-info-card">`：地址捷運資訊、營業時間、LINE `@shiguang`、Email、IG、提前預約建議時程與商業淨空提醒。
   - 右側 `<div class="contact-form-card">`：諮詢表單 `#contact-form`（含 `#commercial-fields` 商業空間動態展開區塊）+ 送出後顯示 `#booking-summary`（格式化摘要文本、一鍵複製按鈕、次要 `mailto:hello@shiguang-studio.tw` 連結）。

### 3.3 外部共用 `script.js` 模組與基礎導覽列選單開合規劃
所有頁面皆於 `</body>` 前載入 `<script src="script.js"></script>`，於 `DOMContentLoaded` 執行以下 5 個獨立函式，且**每個函式開頭必先檢查 DOM 節點是否存在**（避免跨頁拋錯）：

1. **`initMobileNav()`（全站基礎導覽列選單開合核心）**：
   - 選取 `#menu-toggle` 與 `#site-nav`，若任一不存在則提前 `return`。
   - 點擊 `#menu-toggle` 時反轉 `aria-expanded`（`'true'` / `'false'`）並切換 `.site-nav.is-open` 類別，控制手機版垂直選單展開與收合，同時連動漢堡圖示三條線轉為 `×` 關閉符號。
   - 額外防呆：點擊選單內任一導覽連結、按下 `Escape` 鍵，或視窗寬度 resize 回 `> 768px` 時，自動將 `aria-expanded` 重設為 `'false'` 並移除 `.is-open`，避免切換螢幕方向時選單卡在開啟狀態。
2. **`initHeroCarousel()`（僅 `index.html` 作用）**：檢查 `#hero-carousel`，控制 3 張投影片自動輪播（`5.5 秒`）、左右按鈕、底部圓點與鍵盤左右方向鍵切換；滑鼠移入或聚焦時暫停計時器。
3. **`initGalleryFilterAndLightbox()`（僅 `index.html` 作用）**：檢查 `.filter-btn`、`.gallery-item` 與 `#lightbox`，控制 `all` / `portrait` / `couple` / `space` 篩選顯示，並實作燈箱開啟、焦點管理、關閉鈕／遮罩點擊／`ESC` 鍵關閉。
4. **`initFaqAccordion()`（僅 `services.html` 作用）**：檢查 `.faq-question`，實作單一展開（手風琴互斥收合）與 `max-height` 平滑展開及 `aria-expanded` 同步。
5. **`initContactForm()`（僅 `contact.html` 作用）**：檢查 `#contact-form`，載入時動態寫入 `#shoot-date` 的 `min` 為系統當日（`YYYY-MM-DD`）；讀取網址 `?service=` 參數預選方案；監聽 `#service-type` 切換 `#commercial-fields` 顯隱與必填；驗證通過後組裝摘要文字、提供 Clipboard API（含 `textarea` fallback）一鍵複製與動態 `mailto:` 連結。

---

## 4. 網站專屬圖片素材清單（共 17 張，置於 `img/`）

所有圖片採一致的**溫潤膠片自然光影風（Warm Editorial / Kodak Portra 自然色調、暖宣紙與大地色系穿搭、柔和自然窗光與建築線條）**，禁止過度飽和色調或浮水印文字。

### 4.1 首頁 Hero 輪播主視覺（3 張｜長寬比 `16:9`）

| 檔名 | 用途位置 | 畫面描述 | 長寬比 |
| :--- | :--- | :--- | :--- |
| `img/hero-portrait.jpg` | 首頁 Hero Slide 01（職場形象照） | 35 歲台灣女性外商主管身穿米杏色亞麻西裝外套，立於採光極佳的暖白攝影棚窗邊，午後柔和側逆光勾勒自然輪廓與自信微笑，畫面左側保留微幅留白供標語閱讀，膠片自然顆粒感。 | `16:9` |
| `img/hero-couple.jpg` | 首頁 Hero Slide 02（情侶寫真） | 30 歲左右台灣情侶穿著大地色系針織與棉麻便服，在台北大稻埕安靜老宅騎樓與樹影下並肩散步大笑，金色夕陽餘暉灑落髮絲，抓拍自然不擺拍的親密生活感，左側預留視覺呼吸空間。 | `16:9` |
| `img/hero-space.jpg` | 首頁 Hero Slide 03（商業空間） | 台北極簡侘寂風精品咖啡廳與選物店實景，溫潤橡木長桌、石灰岩吧台、手作陶器與乾燥枝葉，午後斜射陽光在米白礦物漆牆面投射清晰幾何光影，建築垂直線條筆直俐落（無人入鏡）。 | `16:9` |

### 4.2 首頁精選作品集（9 張｜長寬比 `4:3`）

| 檔名 | 分類標籤 | 畫面描述 | 長寬比 |
| :--- | :--- | :--- | :--- |
| `img/work-portrait-01.jpg` | 形象照 | 企業顧問男性穿著深炭灰襯衫與卡其西褲坐於原木高腳椅，窗光從側面柔和打亮眼神，呈現沉穩且具親和力的專業氣場。 | `4:3` |
| `img/work-portrait-02.jpg` | 形象照 | 獨立生活風格品牌女性創辦人半身肖像，搭配日系透亮裸妝與微捲髮絲，暖棕背景襯托溫暖知性氣質。 | `4:3` |
| `img/work-portrait-03.jpg` | 形象照 | 高階主管於深義式褐黑背景棚內低調布光，單側柔和主光凸顯立體五官與俐落西裝質感，展現權威與信任度。 | `4:3` |
| `img/work-couple-01.jpg` | 情侶寫真 | 情侶在黃昏街道光影下牽手回眸互動，暖琥珀色逆光包裹肩膀，自然捕捉眼神交會的瞬間。 | `4:3` |
| `img/work-couple-02.jpg` | 情侶寫真 | 兩人在自然光攝影棚亞麻布沙發上赤腳依偎聊天，穿著純白與燕麥色棉麻居家服，營造安靜日常溫度。 | `4:3` |
| `img/work-couple-03.jpg` | 情侶寫真 | 紀念日海岸輕婚紗，女生著簡約緞面輕禮服、男生著米白亞麻襯衫，海風輕拂髮絲的自然紀實構圖。 | `4:3` |
| `img/work-space-01.jpg` | 商業空間 | 獨立咖啡廳圓拱門廊與木質卡座，清晨柔和光線穿透落地玻璃，突顯空間通透感與材質肌理。 | `4:3` |
| `img/work-space-02.jpg` | 商業空間 | 花藝與香氛設計師工作室陳列長桌特寫，玻璃香氛瓶、手工花束與亞麻布在自然側光下呈現細膩層次。 | `4:3` |
| `img/work-space-03.jpg` | 商業空間 | 室內設計竣工住宅客廳全景，移軸鏡頭校正垂直線條，呈現木地板、布藝沙發與窗外綠意的尺度平衡。 | `4:3` |

### 4.3 專業團隊頁成員肖像（5 張｜長寬比 `4:5`，或生圖引擎採 `3:4` 裁切適配）

| 檔名 | 成員角色 | 畫面描述 | 長寬比 |
| :--- | :--- | :--- | :--- |
| `img/team-ray.jpg` | RAY（創辦人兼主攝影師） | 35 歲台灣男性攝影師於暖光攝影棚內，穿深灰亞麻工裝襯衫手持復古旁軸相機，神情專注而沉穩溫和。 | `4:5` |
| `img/team-julia.jpg` | Julia（資深造型妝髮師） | 32 歲台灣女性造型師，穿米白絲質襯衫手持軟毛刷具，置身明亮柔光化妝鏡旁，呈現日系輕透專業氣質。 | `4:5` |
| `img/team-lulu.jpg` | Lulu（資深造型妝髮師） | 29 歲台灣女性造型師，柔和微捲長髮搭配赤陶暖棕針織衫，於質感灰白牆面前露出親切自然微笑。 | `4:5` |
| `img/team-ivy.jpg` | Ivy（燈光執導） | 31 歲台灣女性燈光執導，著深橄欖色工作服站在大型柔光布（Scrim）與燈架旁調整角度，金色側光凸顯空間層次。 | `4:5` |
| `img/team-andy.jpg` | Andy（影像後期與調色師） | 32 歲台灣男性修圖調色師，戴細框眼鏡穿深咖色針織衫，坐於溫暖檯燈與校色螢幕前，呈現細膩專注的工作神態。 | `4:5` |

---

## 5. 待確認的規格細節提問（Open Questions）

在正式動工修改或重構檔案前，請協助確認以下 **5 個細節問題**，以確保實作階段零歧義：

1. **圖片目錄命名與現有工作區檔案遷移（`img/` vs `images/`）**
   - `PRD.md` §5.1 原紀錄為 `images/`，工作區內目前也已存在前次產出的 `images/*.svg` 與 4 個 HTML 檔案；但本次規劃依您的新指令改為 `img/`。請確認執行階段是否將目錄統一更名為 `img/`，並全面覆寫更新現有的 4 個 HTML、`style.css` 與 `script.js`？
2. **專屬圖片的實際產出方式（AI 生圖 vs 實拍圖 vs SVG 佔位）**
   - 上述第 4 節共 17 張圖片已規劃為攝影風格描述與 `.jpg` 檔名。由於先前系統內建生圖服務曾出現 HTTP 503 容量滿載錯誤，若執行當下生圖仍暫時無法使用，您希望：
     - **選項 A**：改以「暖調膠片色票 SVG 向量視覺圖（`img/*.svg`）」作為可離線顯示的精緻佔位，待您放入實拍照片後再替換路徑；或
     - **選項 B**：嚴格保留 HTML 內的 `img/*.jpg` 路徑，由您後續自行補齊實拍照片？
3. **Hero 輪播的預設自動播放節奏**
   - `PRD.md` §4.2 僅定義支援自動與手動切換，未指定秒數。計畫書暫定為每 `5.5 秒` 自動切換一次，且滑鼠懸停或鍵盤聚焦時自動暫停；請問此秒數與互動是否符合預期？
4. **從 `services.html` 帶參數跳轉 `contact.html` 時的預選範圍**
   - 當訪客從「01 / 02 / 03 方案卡片」點擊預約前往 `contact.html?service=...` 時，除了自動預選「預約服務類別」（並於選擇商業空間時自動展開公司／統編欄位）外，是否需要一併自動預選對應的「預算區間」下拉選單？
5. **`contact.html` 預約摘要區塊的 LINE 官方帳號外連方式**
   - 目前表單送出後會顯示「一鍵複製完整詢價內容」按鈕並提示搜尋 `@shiguang`。是否要在複製按鈕旁或下方直接附上 LINE 加好友超連結（如 `https://line.me/R/ti/p/@shiguang`）以便手機訪客直接跳轉貼上？
