/* i18n-ui.js — Petit Planet guide UI dictionary (zh-TW / zh-CN / en / ja)
   Full-sentence translations only. No partial string replace.
   Offline-safe: load via <script src="i18n-ui.js"> before app logic. */
(function (global) {
"use strict";

var LANGS = ["zh-TW", "zh-CN", "en", "ja"];
var LANG_LABELS = { "zh-TW": "繁體中文", "zh-CN": "简体中文", "en": "English", "ja": "日本語" };

var UI = {
  "zh-TW": {
    "brand.name": "有毒多汁水蜜桃的星布谷地攻略",
    "search.ph": "全站搜尋：食譜、生物、家具、穿搭…",
    "btn.add": "➕ 新增圖鑑",
    "btn.theme": "🌙 黑夜紫模式",
    "btn.theme.light": "☀️ 日間模式",
    "btn.backup": "備份進度",
    "btn.restore": "還原進度",
    "btn.bottomAdd": "➕ 偷塞新桃桃圖鑑",
    "privacy.btn": "私隱聲明",
    "lang.label": "繁體中文",
    "hero.eyebrow": "🍑 非官方玩家攻略 · 圖鑑 · 小工具 · 可自定義",
    "hero.title1": "星布谷地",
    "hero.lead": "把食譜、友鄰、生物、花卉、樹木、家具、穿搭、兌換碼與每日清單通通收進同一個抽屜：可搜尋、可篩選、可備料計算，也能隨手新增自己的圖鑑筆記。以遊戲內正式資料與公開測試整理為準；所有進度只存在你的瀏覽器。",
    "tab.guide": "本該桃過的坑",
    "tab.events": "過期就爛限時活動",
    "tab.codes": "多汁禮包碼",
    "tab.gifts": "桃好全星系NPC",
    "tab.shops": "桃價還價雜貨鋪",
    "tab.creatures": "荒野大桃殺",
    "tab.plants": "桃心桃肺種花草",
    "tab.recipes": "桃醉大廚神",
    "tab.ingredients": "桃之助找食材",
    "tab.wiki": "桃空心思百科",
    "tab.islets": "桃逛星嶼",
    "tab.furniture": "桃冶性情裝潢",
    "tab.outfits": "桃氣滿分穿搭",
    "tab.achievements": "桃李滿門榮譽榜",
    "tab.daily": "蜜桃社畜打卡鐘",
    "tab.progress": "桃逃圖鑑",
    "recipes.h2": "👨‍🍳 桃醉大廚神 · 食譜查詢",
    "recipes.lead": "可依工具、分類、關鍵字篩選；點「＋備料」可加入烹飪備料計算機。",
    "ui.recipesCount": "共 {n} 道料理",
    "ui.prepTitle": "🧺 烹飪備料計算機",
    "ui.prepClear": "清空備料",
    "ui.prepHint": "點卡片「＋備料」即可加入烹飪備料計算機",
    "ui.prepAdd": "＋ 備料",
    "ui.stamRestore": "恢復體力",
    "ui.cookLv": "廚藝等級",
    "ui.flavor": "調味",
    "ui.mats": "所需材料",
    "ui.effect": "特殊效果",
    "ui.obtain": "食譜取得",
    "ui.desc": "描述",
    "ui.pending": "待補充",
    "ui.lucky": "運氣好變成",
    "ui.searchRecipe": "搜尋料理名稱或材料，例如：番茄、蛋糕、龍蝦",
    "ui.all": "全部",
    "ui.clearFilters": "↺ 清空所有已選標籤",
    "filter.tool": "烹飪工具",
    "filter.cat": "料理分類",
    "tool.pot": "烹飪鍋",
    "tool.oven": "烤箱",
    "tool.juicer": "榨汁機",
    "tool.counter": "料理台",
    "cat.staple": "主食",
    "cat.soup": "羹湯",
    "cat.dessert": "甜點",
    "cat.drink": "飲品",
    "cat.fried": "炸物",
    "cat.grill": "燒烤",
    "cat.stir": "熱炒",
    "cat.stew": "燉煮",
    "sort.default": "預設排序",
    "sort.stamDesc": "體力 高 → 低",
    "sort.stamAsc": "體力 低 → 高",
    "sort.priceDesc": "售價 高 → 低",
    "sort.priceAsc": "售價 低 → 高",
    "sort.lvAsc": "廚藝等級 低 → 高",
    "achievements.h2": "🎫 桃李滿門榮譽榜 · 成就與稱號",
    "achievements.lead": "稱號分前綴／後綴；可依足跡分類與關鍵字篩選。",
    "ui.achieveCount": "共 {n} 項",
    "ui.cond": "取得條件",
    "ui.reward": "獎勵",
    "ui.searchAchieve": "搜尋成就、稱號、足跡或獎勵…",
    "ui.noAchieve": "沒有符合的成就／稱號。",
    "path.life": "生活之路",
    "path.memory": "拾光之路",
    "path.adventure": "冒險之路",
    "path.collect": "收集之路",
    "path.social": "社交之路",
    "path.cooking": "廚藝之路",
    "creatures.h2": "🦋 荒野大桃殺 · 生物圖鑑",
    "creatures.lead": "魚類、昆蟲、趕海生物；可搜尋名稱或遊戲編號。",
    "ui.searchCreature": "搜尋生物名稱或遊戲編號（例如：095、95、翻車魨、Blue Crab）",
    "ui.loc": "出沒地點",
    "ui.timeWeather": "時段／天氣",
    "ui.size": "體長",
    "type.fish": "魚類",
    "type.insect": "昆蟲",
    "type.sea": "趕海生物",
    "season.spring": "春季",
    "season.summer": "夏季",
    "season.autumn": "秋季",
    "season.winter": "冬季",
    "season.all": "全年",
    "time.day": "白天",
    "time.night": "夜晚",
    "time.all": "全天",
    "weather.any": "任意天氣",
    "weather.rain": "雨天",
    "weather.snow": "下雪",
    "gifts.h2": "💌 桃好全星系NPC · 友鄰圖鑑",
    "gifts.lead": "喜好菜餚、禮物偏好與背景介紹。",
    "npc.planet": "居住星球",
    "npc.likes": "喜歡的禮物",
    "npc.loves": "最愛的禮物",
    "npc.favDish": "喜好菜餚",
    "npc.bio": "性格與背景",
    "npc.birthday": "生日",
    "ui.fabJump": "快速跳頁",
    "ui.fabTop": "回到頂部",
    "ui.fabSheetTitle": "🧭 快速切換分頁",
    "ui.close": "關閉",
    "ui.collected": "已收集",
    "ui.markCollected": "標記已收集",
    "ui.empty": "沒有符合的項目。",
    "ui.loading": "載入中…",
    "guide.h2": "🍑 本該桃過的坑 · 新手攻略",
    "guide.lead": "常見卡關、實用技巧與活動注意事項。",
    "events.h2": "🎊 過期就爛限時活動",
    "codes.h2": "🎟️ 多汁禮包碼",
    "shops.h2": "🏪 桃價還價雜貨鋪",
    "plants.h2": "🌱 桃心桃肺種花草",
    "ingredients.h2": "🧺 桃之助找食材",
    "wiki.h2": "📖 桃空心思百科",
    "islets.h2": "🪐 桃逛星嶼",
    "furniture.h2": "🪑 桃冶性情裝潢",
    "outfits.h2": "👗 桃氣滿分穿搭",
    "daily.h2": "⏰ 蜜桃社畜打卡鐘",
    "progress.h2": "📦 桃逃圖鑑 · 收集進度",
    "rank.common": "普通",
    "rank.fine": "優質",
    "rank.rare": "珍稀",
    "rank.premium": "特等",
    "miracle": "奇蹟"
  },
  "zh-CN": {
    "brand.name": "有毒多汁水蜜桃的星布谷地攻略",
    "search.ph": "全站搜索：食谱、生物、家具、穿搭…",
    "btn.add": "➕ 新增图鉴",
    "btn.theme": "🌙 黑夜紫模式",
    "btn.theme.light": "☀️ 日间模式",
    "btn.backup": "备份进度",
    "btn.restore": "还原进度",
    "btn.bottomAdd": "➕ 偷塞新桃桃图鉴",
    "privacy.btn": "隐私声明",
    "lang.label": "简体中文",
    "hero.eyebrow": "🍑 非官方玩家攻略 · 图鉴 · 小工具 · 可自定义",
    "hero.title1": "星布谷地",
    "hero.lead": "把食谱、友邻、生物、花卉、树木、家具、穿搭、兑换码与每日清单通通收进同一个抽屉：可搜索、可筛选、可备料计算，也能随手新增自己的图鉴笔记。以游戏内正式资料与公开测试整理为准；所有进度只存在你的浏览器。",
    "tab.guide": "本该桃过的坑",
    "tab.events": "过期就烂限时活动",
    "tab.codes": "多汁礼包码",
    "tab.gifts": "桃好全星系NPC",
    "tab.shops": "桃价还价杂货铺",
    "tab.creatures": "荒野大桃杀",
    "tab.plants": "桃心桃肺种花草",
    "tab.recipes": "桃醉大厨神",
    "tab.ingredients": "桃之助找食材",
    "tab.wiki": "桃空心思百科",
    "tab.islets": "桃逛星屿",
    "tab.furniture": "桃冶性情装潢",
    "tab.outfits": "桃气满分穿搭",
    "tab.achievements": "桃李满门荣誉榜",
    "tab.daily": "蜜桃社畜打卡钟",
    "tab.progress": "桃逃图鉴",
    "recipes.h2": "👨‍🍳 桃醉大厨神 · 食谱查询",
    "recipes.lead": "可按工具、分类、关键字筛选；点「＋备料」可加入烹饪备料计算器。",
    "ui.recipesCount": "共 {n} 道料理",
    "ui.prepTitle": "🧺 烹饪备料计算器",
    "ui.prepClear": "清空备料",
    "ui.prepHint": "点卡片「＋备料」即可加入烹饪备料计算器",
    "ui.prepAdd": "＋ 备料",
    "ui.stamRestore": "恢复体力",
    "ui.cookLv": "厨艺等级",
    "ui.flavor": "调味",
    "ui.mats": "所需材料",
    "ui.effect": "特殊效果",
    "ui.obtain": "食谱取得",
    "ui.desc": "描述",
    "ui.pending": "待补充",
    "ui.lucky": "运气好变成",
    "ui.searchRecipe": "搜索料理名称或材料，例如：番茄、蛋糕、龙虾",
    "ui.all": "全部",
    "ui.clearFilters": "↺ 清空所有已选标签",
    "filter.tool": "烹饪工具",
    "filter.cat": "料理分类",
    "tool.pot": "烹饪锅",
    "tool.oven": "烤箱",
    "tool.juicer": "榨汁机",
    "tool.counter": "料理台",
    "cat.staple": "主食",
    "cat.soup": "羹汤",
    "cat.dessert": "甜点",
    "cat.drink": "饮品",
    "cat.fried": "炸物",
    "cat.grill": "烧烤",
    "cat.stir": "热炒",
    "cat.stew": "炖煮",
    "sort.default": "默认排序",
    "sort.stamDesc": "体力 高 → 低",
    "sort.stamAsc": "体力 低 → 高",
    "sort.priceDesc": "售价 高 → 低",
    "sort.priceAsc": "售价 低 → 高",
    "sort.lvAsc": "厨艺等级 低 → 高",
    "achievements.h2": "🎫 桃李满门荣誉榜 · 成就与称号",
    "achievements.lead": "称号分前缀／后缀；可按足迹分类与关键字筛选。",
    "ui.achieveCount": "共 {n} 项",
    "ui.cond": "取得条件",
    "ui.reward": "奖励",
    "ui.searchAchieve": "搜索成就、称号、足迹或奖励…",
    "ui.noAchieve": "没有符合的成就／称号。",
    "path.life": "生活之路",
    "path.memory": "拾光之路",
    "path.adventure": "冒险之路",
    "path.collect": "收集之路",
    "path.social": "社交之路",
    "path.cooking": "厨艺之路",
    "creatures.h2": "🦋 荒野大桃杀 · 生物图鉴",
    "creatures.lead": "鱼类、昆虫、赶海生物；可搜索名称或游戏编号。",
    "ui.searchCreature": "搜索生物名称或游戏编号（例如：095、95、翻车鲀、Blue Crab）",
    "ui.loc": "出没地点",
    "ui.timeWeather": "时段／天气",
    "ui.size": "体长",
    "type.fish": "鱼类",
    "type.insect": "昆虫",
    "type.sea": "赶海生物",
    "season.spring": "春季",
    "season.summer": "夏季",
    "season.autumn": "秋季",
    "season.winter": "冬季",
    "season.all": "全年",
    "time.day": "白天",
    "time.night": "夜晚",
    "time.all": "全天",
    "weather.any": "任意天气",
    "weather.rain": "雨天",
    "weather.snow": "下雪",
    "gifts.h2": "💌 桃好全星系NPC · 友邻图鉴",
    "gifts.lead": "喜好菜肴、礼物偏好与背景介绍。",
    "npc.planet": "居住星球",
    "npc.likes": "喜欢的礼物",
    "npc.loves": "最爱的礼物",
    "npc.favDish": "喜好菜肴",
    "npc.bio": "性格与背景",
    "npc.birthday": "生日",
    "ui.fabJump": "快速跳页",
    "ui.fabTop": "回到顶部",
    "ui.fabSheetTitle": "🧭 快速切换分页",
    "ui.close": "关闭",
    "ui.collected": "已收集",
    "ui.markCollected": "标记已收集",
    "ui.empty": "没有符合的项目。",
    "ui.loading": "加载中…",
    "guide.h2": "🍑 本该桃过的坑 · 新手攻略",
    "guide.lead": "常见卡关、实用技巧与活动注意事项。",
    "events.h2": "🎊 过期就烂限时活动",
    "codes.h2": "🎟️ 多汁礼包码",
    "shops.h2": "🏪 桃价还价杂货铺",
    "plants.h2": "🌱 桃心桃肺种花草",
    "ingredients.h2": "🧺 桃之助找食材",
    "wiki.h2": "📖 桃空心思百科",
    "islets.h2": "🪐 桃逛星屿",
    "furniture.h2": "🪑 桃冶性情装潢",
    "outfits.h2": "👗 桃气满分穿搭",
    "daily.h2": "⏰ 蜜桃社畜打卡钟",
    "progress.h2": "📦 桃逃图鉴 · 收集进度",
    "rank.common": "普通",
    "rank.fine": "优质",
    "rank.rare": "珍稀",
    "rank.premium": "特等",
    "miracle": "奇迹"
  },
  "en": {
    "brand.name": "Juicy Peach's Petit Planet Guide",
    "search.ph": "Search recipes, creatures, furniture, outfits…",
    "btn.add": "➕ Add Entry",
    "btn.theme": "🌙 Dark Purple Mode",
    "btn.theme.light": "☀️ Light Mode",
    "btn.backup": "Backup Progress",
    "btn.restore": "Restore Progress",
    "btn.bottomAdd": "➕ Add Custom Entry",
    "privacy.btn": "Privacy",
    "lang.label": "English",
    "hero.eyebrow": "🍑 Unofficial player guide · Dex · Tools · Custom notes",
    "hero.title1": "Petit Planet",
    "hero.lead": "Recipes, neighbors, creatures, flowers, trees, furniture, outfits, gift codes and daily checklists in one place. Search, filter, prep ingredients, and keep your own notes. Data is based on in-game info and public tests; all progress stays in your browser only.",
    "tab.guide": "Beginner Tips",
    "tab.events": "Limited Events",
    "tab.codes": "Gift Codes",
    "tab.gifts": "Neighbors",
    "tab.shops": "Shops",
    "tab.creatures": "Creature Dex",
    "tab.plants": "Plants",
    "tab.recipes": "Recipes",
    "tab.ingredients": "Ingredients",
    "tab.wiki": "Wiki",
    "tab.islets": "Islets",
    "tab.furniture": "Furniture",
    "tab.outfits": "Outfits",
    "tab.achievements": "Achievements",
    "tab.daily": "Daily Checklist",
    "tab.progress": "Collection",
    "recipes.h2": "👨‍🍳 Recipes",
    "recipes.lead": "Filter by tool, category, or keyword. Tap “+ Prep” to add to the cooking prep list.",
    "ui.recipesCount": "{n} recipes",
    "ui.prepTitle": "🧺 Cooking Prep Calculator",
    "ui.prepClear": "Clear Prep",
    "ui.prepHint": "Tap “+ Prep” on a card to add ingredients",
    "ui.prepAdd": "+ Prep",
    "ui.stamRestore": "Stamina Restore",
    "ui.cookLv": "Cooking Lv.",
    "ui.flavor": "Flavor",
    "ui.mats": "Ingredients",
    "ui.effect": "Effect",
    "ui.obtain": "How to Unlock",
    "ui.desc": "Description",
    "ui.pending": "TBA",
    "ui.lucky": "Lucky upgrade",
    "ui.searchRecipe": "Search dish or ingredient, e.g. tomato, cake, lobster",
    "ui.all": "All",
    "ui.clearFilters": "↺ Clear filters",
    "filter.tool": "Cooking Tool",
    "filter.cat": "Category",
    "tool.pot": "Cooking Pot",
    "tool.oven": "Oven",
    "tool.juicer": "Juicer",
    "tool.counter": "Prep Counter",
    "cat.staple": "Staple",
    "cat.soup": "Soup",
    "cat.dessert": "Dessert",
    "cat.drink": "Drink",
    "cat.fried": "Fried",
    "cat.grill": "Grill",
    "cat.stir": "Stir-fry",
    "cat.stew": "Stew",
    "sort.default": "Default order",
    "sort.stamDesc": "Stamina high → low",
    "sort.stamAsc": "Stamina low → high",
    "sort.priceDesc": "Price high → low",
    "sort.priceAsc": "Price low → high",
    "sort.lvAsc": "Cooking Lv. low → high",
    "achievements.h2": "🎫 Achievements & Titles",
    "achievements.lead": "Titles use prefix/suffix. Filter by footprint path or keyword.",
    "ui.achieveCount": "{n} items",
    "ui.cond": "Condition",
    "ui.reward": "Reward",
    "ui.searchAchieve": "Search achievement, title, footprint or reward…",
    "ui.noAchieve": "No matching achievements or titles.",
    "path.life": "Life Path",
    "path.memory": "Memory Path",
    "path.adventure": "Adventure Path",
    "path.collect": "Collection Path",
    "path.social": "Social Path",
    "path.cooking": "Cooking Path",
    "creatures.h2": "🦋 Creature Dex",
    "creatures.lead": "Fish, insects, and shore creatures. Search by name or dex number.",
    "ui.searchCreature": "Search name or dex No. (e.g. 095, Blue Crab)",
    "ui.loc": "Location",
    "ui.timeWeather": "Time / Weather",
    "ui.size": "Size",
    "type.fish": "Fish",
    "type.insect": "Insects",
    "type.sea": "Shore Creatures",
    "season.spring": "Spring",
    "season.summer": "Summer",
    "season.autumn": "Autumn",
    "season.winter": "Winter",
    "season.all": "All Year",
    "time.day": "Day",
    "time.night": "Night",
    "time.all": "All Day",
    "weather.any": "Any Weather",
    "weather.rain": "Rain",
    "weather.snow": "Snow",
    "gifts.h2": "💌 Neighbors",
    "gifts.lead": "Favorite dishes, gift preferences, and bios.",
    "npc.planet": "Home Planet",
    "npc.likes": "Liked Gifts",
    "npc.loves": "Loved Gifts",
    "npc.favDish": "Favorite Dish",
    "npc.bio": "Personality & Background",
    "npc.birthday": "Birthday",
    "ui.fabJump": "Quick Jump",
    "ui.fabTop": "Back to Top",
    "ui.fabSheetTitle": "🧭 Switch Tab",
    "ui.close": "Close",
    "ui.collected": "Collected",
    "ui.markCollected": "Mark collected",
    "ui.empty": "No matching items.",
    "ui.loading": "Loading…",
    "guide.h2": "🍑 Beginner Tips",
    "guide.lead": "Common pitfalls, practical tips, and event notes.",
    "events.h2": "🎊 Limited Events",
    "codes.h2": "🎟️ Gift Codes",
    "shops.h2": "🏪 Shops",
    "plants.h2": "🌱 Plants",
    "ingredients.h2": "🧺 Ingredients",
    "wiki.h2": "📖 Wiki",
    "islets.h2": "🪐 Islets",
    "furniture.h2": "🪑 Furniture",
    "outfits.h2": "👗 Outfits",
    "daily.h2": "⏰ Daily Checklist",
    "progress.h2": "📦 Collection Progress",
    "rank.common": "Common",
    "rank.fine": "Fine",
    "rank.rare": "Rare",
    "rank.premium": "Premium",
    "miracle": "Miracle"
  },
  "ja": {
    "brand.name": "ジューシーピーチのプチプラネット攻略",
    "search.ph": "レシピ・生物・家具・ファッションを検索…",
    "btn.add": "➕ 図鑑を追加",
    "btn.theme": "🌙 ダークパープル",
    "btn.theme.light": "☀️ ライトモード",
    "btn.backup": "進捗をバックアップ",
    "btn.restore": "進捗を復元",
    "btn.bottomAdd": "➕ カスタム図鑑を追加",
    "privacy.btn": "プライバシー",
    "lang.label": "日本語",
    "hero.eyebrow": "🍑 非公式攻略 · 図鑑 · ツール · メモ対応",
    "hero.title1": "プチプラネット",
    "hero.lead": "レシピ、隣人、生物、花、木、家具、ファッション、ギフトコード、デイリーリストをひとつに。検索・絞り込み・材料計算・独自メモも可能。データはゲーム内情報と公開テストに基づき、進捗はブラウザ内のみに保存されます。",
    "tab.guide": "初心者ガイド",
    "tab.events": "期間限定イベント",
    "tab.codes": "ギフトコード",
    "tab.gifts": "隣人NPC",
    "tab.shops": "ショップ",
    "tab.creatures": "生物図鑑",
    "tab.plants": "栽培",
    "tab.recipes": "レシピ",
    "tab.ingredients": "食材",
    "tab.wiki": "百科",
    "tab.islets": "星島",
    "tab.furniture": "家具",
    "tab.outfits": "ファッション",
    "tab.achievements": "実績＆称号",
    "tab.daily": "デイリー",
    "tab.progress": "コレクション",
    "recipes.h2": "👨‍🍳 レシピ一覧",
    "recipes.lead": "道具・分類・キーワードで絞り込み。「＋準備」で材料リストに追加できます。",
    "ui.recipesCount": "全 {n} 種のレシピ",
    "ui.prepTitle": "🧺 料理材料計算機",
    "ui.prepClear": "準備をクリア",
    "ui.prepHint": "カードの「＋準備」で材料リストに追加",
    "ui.prepAdd": "＋ 準備",
    "ui.stamRestore": "スタミナ回復",
    "ui.cookLv": "料理レベル",
    "ui.flavor": "味付け",
    "ui.mats": "材料",
    "ui.effect": "効果",
    "ui.obtain": "入手方法",
    "ui.desc": "説明",
    "ui.pending": "未記載",
    "ui.lucky": "幸運時に変化",
    "ui.searchRecipe": "料理名や材料で検索（例：トマト、ケーキ、ロブスター）",
    "ui.all": "すべて",
    "ui.clearFilters": "↺ フィルター解除",
    "filter.tool": "調理道具",
    "filter.cat": "料理分類",
    "tool.pot": "調理鍋",
    "tool.oven": "オーブン",
    "tool.juicer": "ジューサー",
    "tool.counter": "調理台",
    "cat.staple": "主食",
    "cat.soup": "スープ",
    "cat.dessert": "デザート",
    "cat.drink": "ドリンク",
    "cat.fried": "揚げ物",
    "cat.grill": "BBQ",
    "cat.stir": "炒め",
    "cat.stew": "煮込み",
    "sort.default": "デフォルト",
    "sort.stamDesc": "スタミナ 高 → 低",
    "sort.stamAsc": "スタミナ 低 → 高",
    "sort.priceDesc": "売価 高 → 低",
    "sort.priceAsc": "売価 低 → 高",
    "sort.lvAsc": "料理レベル 低 → 高",
    "achievements.h2": "🎫 実績＆称号",
    "achievements.lead": "称号は接頭／接尾に分類。足跡カテゴリやキーワードで絞り込み可能。",
    "ui.achieveCount": "全 {n} 件",
    "ui.cond": "条件",
    "ui.reward": "報酬",
    "ui.searchAchieve": "実績・称号・足跡・報酬で検索…",
    "ui.noAchieve": "該当する実績／称号がありません。",
    "path.life": "生活の道",
    "path.memory": "思い出の道",
    "path.adventure": "冒険の道",
    "path.collect": "収集の道",
    "path.social": "交流の道",
    "path.cooking": "料理の道",
    "creatures.h2": "🦋 生物図鑑",
    "creatures.lead": "魚類・昆虫・潮干狩り生物。名前や図鑑番号で検索できます。",
    "ui.searchCreature": "生物名や図鑑番号で検索（例：095、Blue Crab）",
    "ui.loc": "出現場所",
    "ui.timeWeather": "時間帯／天気",
    "ui.size": "体長",
    "type.fish": "魚類",
    "type.insect": "昆虫",
    "type.sea": "潮干狩り生物",
    "season.spring": "春",
    "season.summer": "夏",
    "season.autumn": "秋",
    "season.winter": "冬",
    "season.all": "通年",
    "time.day": "昼間",
    "time.night": "夜間",
    "time.all": "終日",
    "weather.any": "天気不問",
    "weather.rain": "雨",
    "weather.snow": "雪",
    "gifts.h2": "💌 隣人NPC",
    "gifts.lead": "好きな料理・贈り物の好み・背景紹介。",
    "npc.planet": "居住惑星",
    "npc.likes": "好きな贈り物",
    "npc.loves": "大好きな贈り物",
    "npc.favDish": "好きな料理",
    "npc.bio": "性格と背景",
    "npc.birthday": "誕生日",
    "ui.fabJump": "クイック移動",
    "ui.fabTop": "先頭へ",
    "ui.fabSheetTitle": "🧭 タブ切替",
    "ui.close": "閉じる",
    "ui.collected": "収集済",
    "ui.markCollected": "収集済みにする",
    "ui.empty": "該当する項目がありません。",
    "ui.loading": "読み込み中…",
    "guide.h2": "🍑 初心者ガイド",
    "guide.lead": "よくある詰まりどころ、実用テク、イベント注意点。",
    "events.h2": "🎊 期間限定イベント",
    "codes.h2": "🎟️ ギフトコード",
    "shops.h2": "🏪 ショップ",
    "plants.h2": "🌱 栽培",
    "ingredients.h2": "🧺 食材",
    "wiki.h2": "📖 百科",
    "islets.h2": "🪐 星島",
    "furniture.h2": "🪑 家具",
    "outfits.h2": "👗 ファッション",
    "daily.h2": "⏰ デイリーチェック",
    "progress.h2": "📦 コレクション進捗",
    "rank.common": "普通",
    "rank.fine": "優質",
    "rank.rare": "珍稀",
    "rank.premium": "特等",
    "miracle": "ミラクル"
  }
};


function currentLang() {
  try {
    if (typeof state !== "undefined" && state.lang) return state.lang;
    var saved = localStorage.getItem("pp_lang");
    if (saved && UI[saved]) return saved;
  } catch (e) {}
  return "zh-TW";
}

/** Translate UI key. Optional vars: {n: 12} replaces {n} in string. */
function t(key, vars) {
  var lang = currentLang();
  var pack = UI[lang] || UI["zh-TW"] || {};
  var s = pack[key];
  if (s == null) s = (UI["zh-TW"] || {})[key];
  if (s == null) s = key;
  if (vars && typeof vars === "object") {
    Object.keys(vars).forEach(function (k) {
      s = String(s).split("{" + k + "}").join(String(vars[k]));
    });
  }
  return s;
}

function tFmt(key, n) {
  return t(key, { n: n });
}

/** Localized field from a multi-lang object: { "zh-TW": "...", "en": "..." } */
function tField(obj, fallbackKey) {
  if (obj == null) return fallbackKey ? t(fallbackKey) : "";
  if (typeof obj === "string") return obj;
  var lang = currentLang();
  if (obj[lang] != null && obj[lang] !== "") return obj[lang];
  if (obj["zh-TW"] != null) return obj["zh-TW"];
  if (obj["en"] != null) return obj["en"];
  return fallbackKey ? t(fallbackKey) : "";
}

/** Build search haystack from a multi-lang string or object (all 4 langs). */
function searchHay(obj) {
  var parts = [];
  if (obj == null) return "";
  if (typeof obj === "string") {
    parts.push(obj);
  } else if (typeof obj === "object") {
    LANGS.forEach(function (lang) {
      if (obj[lang]) parts.push(String(obj[lang]));
    });
  }
  return parts.join(" ").toLowerCase();
}

/** Apply all [data-i18n] / [data-i18n-placeholder] in document. */
function applyI18n() {
  var lang = currentLang();
  try {
    document.documentElement.lang =
      lang === "zh-CN" ? "zh-Hans" : lang === "zh-TW" ? "zh-Hant" : lang;
  } catch (e) {}
  try {
    var label = document.getElementById("langLabel");
    if (label) label.textContent = LANG_LABELS[lang] || lang;
  } catch (e) {}
  try {
    document.querySelectorAll("#langMenu button").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang") === lang);
    });
  } catch (e) {}
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    var key = el.getAttribute("data-i18n");
    if (!key) return;
    if (el.querySelector("#reverseCount") || key === "reverse.count") return;
    var html = t(key);
    if (html === key && key.indexOf(".") !== -1 && !(UI["zh-TW"] || {})[key]) return;
    el.textContent = html;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
    var key = el.getAttribute("data-i18n-placeholder");
    if (key) el.placeholder = t(key);
  });
  // Named placeholders
  try {
    var map = {
      globalSearch: "search.ph",
      "recipe-local-search-input": "ui.searchRecipe",
      creatureSearch: "ui.searchCreature",
      achieveSearch: "ui.searchAchieve"
    };
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.placeholder = t(map[id]);
    });
  } catch (e) {}
  // FAB
  try {
    var fj = document.getElementById("fabJumpBtn");
    if (fj) {
      var lab = fj.querySelector(".fab-label");
      if (lab) lab.textContent = " " + t("ui.fabJump");
      fj.title = t("ui.fabJump");
      fj.setAttribute("aria-label", t("ui.fabJump"));
    }
    var ft = document.getElementById("fabTopBtn");
    if (ft) {
      ft.title = t("ui.fabTop");
      ft.setAttribute("aria-label", t("ui.fabTop"));
    }
    var fst = document.getElementById("fabSheetTitle");
    if (fst) fst.textContent = t("ui.fabSheetTitle");
  } catch (e) {}
  // Theme button
  try {
    var themeBtn = document.getElementById("themeBtn");
    if (themeBtn && typeof state !== "undefined") {
      themeBtn.textContent =
        state.theme === "dark" ? t("btn.theme.light") : t("btn.theme");
    }
  } catch (e) {}
}

function setLang(lang) {
  if (!UI[lang]) lang = "zh-TW";
  try {
    if (typeof state !== "undefined") state.lang = lang;
    localStorage.setItem("pp_lang", lang);
  } catch (e) {}
  applyI18n();
  try {
    if (typeof renderTab === "function" && typeof state !== "undefined") {
      renderTab(state.activeTab || "guide");
    }
  } catch (e) {}
}

global.UI = UI;
global.LANGS = LANGS;
global.LANG_LABELS = LANG_LABELS;
global.t = t;
global.tFmt = tFmt;
global.tField = tField;
global.searchHay = searchHay;
global.applyI18n = applyI18n;
global.setLang = setLang;
global.currentLang = currentLang;
// Back-compat aliases used by older renderers
global.tText = function (s) {
  if (s == null) return "";
  if (typeof s === "object") return tField(s);
  return String(s);
};
global.tRecipeName = function (s) {
  if (s && typeof s === "object") return tField(s);
  return String(s || "");
};
global.tNpcName = function (s) {
  if (s && typeof s === "object") return tField(s);
  return String(s || "");
};
global.L = function (text) {
  // Prefer exact UI value match reverse-lookup is expensive; treat as already-localized key fallback
  return String(text || "");
};
global.I18N = UI; // legacy name

})(typeof window !== "undefined" ? window : this);
