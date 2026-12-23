"""從 Figma 匯出的 Token 資料產生 tokens.css 與 tokens.json。
改 Token 時：改下面的資料 → 執行 python3 scripts/build_tokens.py"""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

SCALES = {
 "gray": {"50":"#f9f9f9","100":"#f0f0f0","200":"#dddddd","300":"#c4c4c4","400":"#a6a6a6","500":"#888888","600":"#686868","700":"#484848","800":"#2e2e2e","900":"#1a1a1a"},
 "wood": {"50":"#fdf7ec","100":"#f3ead8","200":"#eadabb","300":"#d8c59f","400":"#baa57e","500":"#9d8766","600":"#806d51","700":"#66553f","800":"#4e402f","900":"#372c20"},
 "green-muted": {"50":"#ecfcf6","100":"#d8f3ea","200":"#bbeada","300":"#9ed5c3","400":"#7ab6a3","500":"#619886","600":"#4d7b6d","700":"#416056","800":"#314840","900":"#20322c"},
 "blue-muted": {"50":"#effaff","100":"#d8eaf3","200":"#bbdaea","300":"#9ed0e8","400":"#7bb0cb","500":"#6192aa","600":"#4e768a","700":"#415c6a","800":"#314650","900":"#203038"},
 "orange-muted": {"50":"#fff6f0","100":"#fde7d9","200":"#fbd5bd","300":"#ffb486","400":"#e4905c","500":"#c17544","600":"#9d5e36","700":"#794b2e","800":"#583a28","900":"#3e281a"},
 "red-muted": {"50":"#fff5f4","100":"#ffe5e3","200":"#ffd1ce","300":"#f1b6b3","400":"#d39593","500":"#b27a77","600":"#906260","700":"#6f4e4d","800":"#543b3a","900":"#3b2827"},
 "green": {"50":"#ecfbf3","100":"#d5f6e4","200":"#b7efd2","300":"#89e4b8","400":"#59dca3","500":"#0fd392","600":"#00a974","700":"#008157","800":"#005b3c","900":"#003823"},
 "blue": {"50":"#eff8ff","100":"#dbf0ff","200":"#c1e5ff","300":"#86caf8","400":"#55b4ef","500":"#17a0e4","600":"#0083bd","700":"#006695","800":"#004b6f","900":"#00324b"},
 "orange": {"50":"#fff4ef","100":"#ffe7db","200":"#ffd6c0","300":"#ffb790","400":"#ff9b64","500":"#ff812f","600":"#d3630f","700":"#a54a01","800":"#773300","900":"#4c1e00"},
 "red": {"50":"#fff4f2","100":"#ffe6e3","200":"#ffd4ce","300":"#ffa398","400":"#fd776b","500":"#f0534a","600":"#ca3d37","700":"#a12e29","800":"#78221e","900":"#521613"},
}

# 黑色透明度：疊在任何底色上都會深一階（沒有底色元件的 Hover／按下、遮罩）
BLACK_ALPHA = {"4":"#0000000a","8":"#00000014","12":"#0000001f","20":"#00000033","30":"#0000004d","40":"#00000066","50":"#00000080","60":"#00000099","70":"#000000b3","80":"#000000cc"}

# 語意色：(名稱, 對應的原色 或 直接色碼, 說明)
SEMANTIC = [
 ("text/primary","gray/900","主要文字"),("text/secondary","gray/700","次要文字"),("text/tertiary","gray/600","輔助說明"),
 ("text/disabled","gray/500","停用文字"),("text/inverse","white","深色底上的文字"),("text/accent","wood/700","金色系強調文字"),
 ("text/highlight","wood/500","重點提示文字，例如日曆的今天"),
 ("bg/page","gray/50","淺灰底色；資訊卡片請用 bg/card"),("bg/card","gray/50","資訊卡片底色，裡面的白色元件才看得清楚"),("bg/surface","white","白色元件底色：按鈕、Chip、輸入欄位、浮層、日曆"),("bg/subtle","gray/100","次要區塊底色"),
 ("bg/inverse","black","深色區塊"),("bg/accent","wood/200","品牌強調、選取、Hover"),("bg/accent-subtle","wood/100","淺金底色"),
 ("bg/range","#eadabb8c","日期區間色帶（wood/200 55%）"),("bg/glass","#ffffff66","半透明白（白 40%），輸入欄位預設底色"),
 ("bg/hover","black-alpha/8","滑過：疊 8% 黑，任何底色都會深一階"),("bg/hover-subtle","black-alpha/4","較輕的滑過：Checkbox、Radio、下拉選項"),
 ("bg/pressed","black-alpha/12","按下"),("bg/scrim","black-alpha/40","彈窗後面的遮罩"),
 ("border/subtle","gray/100","最淺的邊框，白底小元件（Chip 預設）"),("border/default","gray/200","一般邊框、分隔線"),
 ("border/strong","gray/300","較明顯的邊框、輸入框"),("border/hover","gray/500","滑過時加深的邊框"),("border/accent","wood/300","金色系邊框、選取外框"),("border/primary","black","全黑邊框：選取、Focus 外框"),
 ("icon/default","gray/700","一般圖示（白底、淺色底）"),("icon/on-inverse","wood/300","黑底上的圖示，木質金"),("icon/disabled","gray/400","停用圖示"),
 ("shadow/default","#504d480f","預設陰影色（暖灰 #504D48、6%），用在 shadow/overlay"),("shadow/dropdown-color","#514d491f","下拉選單陰影色（暖灰、12%）；Figma 變數名稱是 shadow/dropdown"),
 ("action/primary","black","主要按鈕"),("action/primary-hover","gray/800","主要按鈕 Hover"),
 ("action/secondary","white","次要按鈕"),("action/secondary-hover","gray/100","次要按鈕 Hover"),("action/disabled","gray/100","停用按鈕、選項底色"),
]
STATUS = {"neutral":("中性（草稿）","gray/50","gray/100","gray/200","gray/500","gray/700"),
          "success":("成功（已成交）","green-muted/50","green-muted/100","green-muted/200","green/500","green-muted/700"),
          "info":("資訊（已送出）","blue-muted/50","blue-muted/100","blue-muted/200","blue/500","blue-muted/700"),
          "warning":("提醒（待確認）","orange-muted/50","orange-muted/100","orange-muted/200","orange/500","orange-muted/700"),
          "danger":("錯誤（未成交）","red-muted/50","red-muted/100","red-muted/200","red/500","red-muted/700")}
for k,(label,bg,bgs,bd,ic,tx) in STATUS.items():
    SEMANTIC += [(f"status/{k}/bg",bg,f"{label} 提示底色"),(f"status/{k}/bg-strong",bgs,f"{label} 標籤底色"),
                 (f"status/{k}/border",bd,f"{label} 邊框（特別設計時才用）"),(f"status/{k}/icon",ic,f"{label} 圖示、狀態圓點"),
                 (f"status/{k}/text",tx,f"{label} 文字")]

SPACING = {"none":0,"3xs":2,"2xs":4,"2xs-plus":6,"xs":8,"xs-plus":10,"sm":12,"sm-plus":14,"md":16,"md-plus":18,"lg":20,"xl":24,"2xl":32,"3xl":40,"4xl":48,"5xl":64,"6xl":80}
RADIUS = {"none":0,"xs":4,"xs-plus":6,"sm":8,"sm-plus":10,"md":12,"md-plus":14,"lg":16,"lg-plus":20,"xl":24,"2xl":32,"3xl":40,"full":999}

# 文字樣式：(名稱, 字重, 字級, 行高, 字距%, 用途)
TEXT = [
 ("display/lg",700,48,60,6,"大標題、封面"),("display/md",700,40,52,6,"大標題"),
 ("heading/h1",700,32,44,6,"頁面標題"),("heading/h2",700,28,38,6,"區塊標題"),("heading/h3",700,24,34,6,"卡片標題"),
 ("heading/h4",700,20,30,6,"小節標題"),("heading/h5",600,18,28,6,"小標"),("heading/h6",600,16,24,6,"最小標題"),
]
for sz,lh,ls,use in [(18,28,6,"強調內文"),(16,24,6,"一般內文"),(14,22,4,"表格、表單內文"),(12,18,4,"註解、說明")]:
    for w,wn in [(400,"regular"),(600,"medium"),(700,"bold")]:
        TEXT.append((f"Body 內文/{sz}/{wn}",w,sz,lh,ls,use))
for sz,lh,ls,use in [(16,20,6,"大按鈕、頁籤"),(14,18,4,"按鈕、表單標籤"),(12,16,4,"小標籤、徽章")]:
    for w,wn in [(400,"regular"),(600,"medium"),(700,"bold")]:
        TEXT.append((f"Label 標籤/{sz}/{wn}",w,sz,lh,ls,use))
TEXT += [("number/xl",600,32,44,6,"總金額"),("number/lg",600,24,34,6,"重點金額"),("number/md",600,16,24,6,"表格金額"),("number/sm",400,14,22,4,"編號、日期")]

SHADOW = {
 "button-primary":("0 8px 32px rgba(0,0,0,.16)","主要按鈕預設狀態"),
 "button-secondary":("0 8px 32px rgba(0,0,0,.06)","次要按鈕預設狀態"),
 "selected":("0 4px 24px rgba(0,0,0,.32)","選取的黑色圓點（日曆）"),
 "knob":("0 2px 6px rgba(0,0,0,.16)","Toggle 圓鈕"),
 "slider-knob":("2px 0 10px rgba(0,0,0,.24)","Slider 圓鈕"),
 "tab-indicator":("0 6px 10px rgba(0,0,0,.24)","Tab 選中的底線"),
 "dropdown":("0 12px 64px var(--hy-shadow-dropdown-color)","下拉選單、日曆、搜尋結果"),
 "overlay":("0 12px 64px var(--hy-shadow-default)","彈窗、抽屜、需要浮起的卡片（例如文件預覽）"),
}
MOTION = {
 "duration/normal":("0.2s","一般互動：Hover 換色、Toggle、展開箭頭"),
 "duration/slow":("0.4s","位移與切換：Tab 底線滑動、輪播淡入淡出"),
 "easing/default":("cubic-bezier(0.59, 0.25, 0.12, 1.17)","全站共用緩動，結尾帶一點回彈"),
}
BREAKPOINTS = [("mobile",0,767,4,20,16,None),("tablet",768,1023,8,40,20,None),("laptop",1024,1279,12,40,24,None),("desktop",1280,None,12,80,24,1280)]

def css_name(n): return n.replace("/","-").replace(" ","-").lower()
def text_slug(n):
    return n.replace("Body 內文","body").replace("Label 標籤","label").replace("/","-")
def resolve(ref):
    if ref.startswith("#"): return ref
    if ref == "white": return "#ffffff"
    if ref == "black": return "#000000"
    s,step = ref.split("/"); return BLACK_ALPHA[step] if s == "black-alpha" else SCALES[s][step]
def ref_var(ref):
    if ref.startswith("#"): return ref
    if ref in ("white","black"): return f"var(--hy-{ref})"
    return f"var(--hy-{css_name(ref)})"

css = ["/* HYDS Design Tokens — 由 scripts/build_tokens.py 產生，請勿手動修改 */",
       "@import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&family=Noto+Sans+TC:wght@400;500;700&display=swap');",
       ":root {", "  /* 原色 Primitives */", "  --hy-white: #ffffff;", "  --hy-black: #000000;"]
for s,steps in SCALES.items():
    for k,v in steps.items(): css.append(f"  --hy-{s}-{k}: {v};")
css.append("\n  /* 黑色透明度 Black alpha */")
for k,v in BLACK_ALPHA.items(): css.append(f"  --hy-black-alpha-{k}: {v};")
css.append("\n  /* 語意色 Semantic — 做畫面時用這一層 */")
for n,ref,_ in SEMANTIC: css.append(f"  --hy-{css_name(n)}: {ref_var(ref)};")
css.append("\n  /* 間距 Spacing */")
for k,v in SPACING.items(): css.append(f"  --hy-spacing-{k}: {v}px;")
css.append("\n  /* 圓角 Radius */")
for k,v in RADIUS.items(): css.append(f"  --hy-radius-{k}: {v}px;")
css.append("\n  /* 陰影 Shadow */")
for k,(v,_) in SHADOW.items(): css.append(f"  --hy-shadow-{k}: {v};")
css.append("\n  /* 動態 Motion */")
for k,(v,_) in MOTION.items(): css.append(f"  --hy-{k.replace('/','-')}: {v};")
css += ["\n  /* 字體 Font */",
        "  --hy-font-primary: 'Sora', 'Noto Sans TC', system-ui, sans-serif;",
        "  --hy-font-number: 'Sora', system-ui, sans-serif;",
        "  --hy-container-max: 1280px;", "}"]
css.append("\n/* 文字樣式 Text styles：class 名稱 .hy-text-<名稱> */")
for n,w,sz,lh,ls,_ in TEXT:
    fam = "var(--hy-font-number)" if n.startswith("number") else "var(--hy-font-primary)"
    css.append(f".hy-text-{text_slug(n)} {{ font-family: {fam}; font-weight: {w}; font-size: {sz}px; line-height: {lh}px; letter-spacing: {ls/100}em; }}")
open(os.path.join(ROOT,"tokens.css"),"w").write("\n".join(css)+"\n")

data = {
 "$description": "HYDS Design Tokens（半年設計 Design System）。顏色請優先使用 semantic，primitive 只在特殊情況使用。",
 "color": {
   "primitive": {"white":"#ffffff","black":"#000000", **{s:steps for s,steps in SCALES.items()}, "black-alpha": BLACK_ALPHA},
   "semantic": {n:{"value":resolve(ref),"ref":ref,"css":f"var(--hy-{css_name(n)})","description":d} for n,ref,d in SEMANTIC},
 },
 "spacing": {k:{"value":f"{v}px","css":f"var(--hy-spacing-{k})"} for k,v in SPACING.items()},
 "radius": {k:{"value":f"{v}px","css":f"var(--hy-radius-{k})"} for k,v in RADIUS.items()},
 "shadow": {k:{"value":v,"css":f"var(--hy-shadow-{k})","description":d} for k,(v,d) in SHADOW.items()},
 "motion": {k:{"value":v,"css":f"var(--hy-{k.replace('/','-')})","description":d} for k,(v,d) in MOTION.items()},
 "typography": {
   "fontFamily": {"primary":"Sora（英數）＋ Noto Sans TC（中文）","number":"Sora"},
   "letterSpacingRule": "16px 以上 6%，16px 以下 4%",
   "styles": {n:{"fontWeight":w,"fontSize":f"{sz}px","lineHeight":f"{lh}px","letterSpacing":f"{ls}%","class":f"hy-text-{text_slug(n)}","usage":u} for n,w,sz,lh,ls,u in TEXT},
 },
 "layout": {b:{"min":mn,"max":mx,"columns":c,"margin":f"{m}px","gutter":f"{g}px","containerMax":f"{cm}px" if cm else None} for b,mn,mx,c,m,g,cm in BREAKPOINTS},
}
open(os.path.join(ROOT,"tokens.json"),"w").write(json.dumps(data,ensure_ascii=False,indent=2))
# 網站用：把資料也輸出成 JS
open(os.path.join(ROOT,"assets","tokens-data.js"),"w").write("window.HYDS_TOKENS = "+json.dumps(data,ensure_ascii=False)+";\n")
print("ok", len(SEMANTIC), "semantic,", len(TEXT), "text styles")
