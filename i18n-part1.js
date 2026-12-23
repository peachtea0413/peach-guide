/* i18n-part1.js — UI + 16 NPC full 4-lang dictionary
 * Merges into window.I18N_DICT
 * Offline: load before app uses setLang
 */
(function(global){
"use strict";
if (!global.I18N_DICT) global.I18N_DICT = { "zh-TW":{}, "zh-CN":{}, "en":{}, "ja":{} };
var UI = {
  "zh-TW": {
    "brand.name": "有毒多汁水蜜桃的星布谷地攻略",
    "search.ph": "全站搜尋：食譜、生物、家具、穿搭…",
    "btn.add": "➕ 新增圖鑑",
    "btn.bottomAdd": "➕ 偷塞新桃桃圖鑑",
    "btn.theme": "🌙 黑夜紫模式",
    "btn.theme.light": "☀️ 晝白紫模式",
    "btn.backup": "備份進度",
    "btn.restore": "還原進度",
    "privacy.btn": "私隱聲明",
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
    "hero.eyebrow": "🍑 非官方玩家攻略 · 圖鑑 · 小工具 · 可自定義",
    "hero.title1": "星布谷地",
    "hero.lead": "把食譜、友鄰、生物、花卉、樹木、家具、穿搭、兌換碼與每日清單通通收進同一個抽屜：可搜尋、可篩選、可備料計算，也能隨手新增自己的圖鑑筆記。以遊戲內正式資料與公開測試整理為準；所有進度只存在你的瀏覽器。",
    "guide.h2": "🍑 本該桃過的坑",
    "guide.sub": "· 前七天、抓蟹與避坑",
    "recipes.h2": "👨‍🍳 桃醉大廚神",
    "recipes.sub": "· 🍲 食譜查詢",
    "achievements.h2": "🎫 桃李滿門榮譽榜",
    "creatures.h2": "🦋 荒野大桃殺",
    "gifts.h2": "💌 桃好全星系NPC",
    "events.h2": "🎊 過期就爛限時活動",
    "codes.h2": "🎟️ 多汁禮包碼",
    "plants.h2": "🌱 桃心桃肺種花草",
    "wiki.h2": "📖 桃空心思百科",
    "islets.h2": "🪐 桃逛星嶼",
    "furniture.h2": "🪑 桃冶性情裝潢",
    "outfits.h2": "👗 桃氣滿分穿搭",
    "ingredients.h2": "🧺 桃之助找食材",
    "shops.h2": "🏪 桃價還價雜貨鋪",
    "daily.h2": "📝 蜜桃社畜打卡鐘",
    "progress.h2": "🏆 桃逃圖鑑",
    "ui.all": "全部",
    "ui.searchRecipe": "搜尋料理名稱或材料，例如：番茄、蛋糕、龍蝦",
    "ui.searchCreature": "搜尋生物名稱或遊戲編號（例如：095、95、翻車魨）",
    "ui.searchAchieve": "搜尋成就、稱號、足跡或獎勵…",
    "ui.recipesCount": "共 {n} 道料理",
    "ui.achieveCount": "共 {n} 項",
    "ui.creatureCount": "共 {n} 筆",
    "ui.prepTitle": "🧺 烹飪備料計算機",
    "ui.prepClear": "清空備料",
    "ui.prepAdd": "＋ 備料",
    "ui.stam": "恢復體力",
    "ui.cookLv": "廚藝等級",
    "ui.flavor": "調味",
    "ui.mats": "所需材料",
    "ui.effect": "特殊效果",
    "ui.obtain": "食譜取得",
    "ui.desc": "描述",
    "ui.cond": "取得條件",
    "ui.reward": "獎勵",
    "ui.pending": "資料待補充",
    "ui.loc": "出沒地點",
    "ui.timeWeather": "時段／天氣",
    "ui.size": "體長",
    "ui.fabJump": "快速跳頁",
    "ui.fabTop": "回到頂部",
    "ui.fabSheetTitle": "🧭 快速切換分頁",
    "ui.close": "關閉",
    "ui.clearFilters": "↺ 清空所有已選標籤",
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
    "npc.loves": "喜愛（+300%）",
    "npc.likes": "好感（+200%）",
    "npc.hates": "反感",
    "npc.normal": "平常推薦",
    "npc.quote": "送禮提醒",
    "npc.job": "職業",
    "npc.birthday": "生日"
  },
  "zh-CN": {
    "brand.name": "有毒多汁水蜜桃的星布谷地攻略",
    "search.ph": "全站搜索：食谱、生物、家具、穿搭…",
    "btn.add": "➕ 新增图鉴",
    "btn.bottomAdd": "➕ 偷塞新桃桃图鉴",
    "btn.theme": "🌙 黑夜紫模式",
    "btn.theme.light": "☀️ 昼白紫模式",
    "btn.backup": "备份进度",
    "btn.restore": "还原进度",
    "privacy.btn": "隐私声明",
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
    "hero.eyebrow": "🍑 非官方玩家攻略 · 图鉴 · 小工具 · 可自定义",
    "hero.title1": "星布谷地",
    "hero.lead": "把食谱、友邻、生物、花卉、树木、家具、穿搭、兑换码与每日清单通通收进同一个抽屉：可搜索、可筛选、可备料计算，也能随手新增自己的图鉴笔记。以游戏内正式资料与公开测试整理为准；所有进度只存在你的浏览器。",
    "guide.h2": "🍑 本该桃过的坑",
    "guide.sub": "· 前七天、抓蟹与避坑",
    "recipes.h2": "👨‍🍳 桃醉大厨神",
    "recipes.sub": "· 🍲 食谱查询",
    "achievements.h2": "🎫 桃李满门荣誉榜",
    "creatures.h2": "🦋 荒野大桃杀",
    "gifts.h2": "💌 桃好全星系NPC",
    "events.h2": "🎊 过期就烂限时活动",
    "codes.h2": "🎟️ 多汁礼包码",
    "plants.h2": "🌱 桃心桃肺种花草",
    "wiki.h2": "📖 桃空心思百科",
    "islets.h2": "🪐 桃逛星屿",
    "furniture.h2": "🪑 桃冶性情装潢",
    "outfits.h2": "👗 桃气满分穿搭",
    "ingredients.h2": "🧺 桃之助找食材",
    "shops.h2": "🏪 桃价还价杂货铺",
    "daily.h2": "📝 蜜桃社畜打卡钟",
    "progress.h2": "🏆 桃逃图鉴",
    "ui.all": "全部",
    "ui.searchRecipe": "搜索料理名称或材料，例如：番茄、蛋糕、龙虾",
    "ui.searchCreature": "搜索生物名称或游戏编号（例如：095、95、翻车鲀）",
    "ui.searchAchieve": "搜索成就、称号、足迹或奖励…",
    "ui.recipesCount": "共 {n} 道料理",
    "ui.achieveCount": "共 {n} 项",
    "ui.creatureCount": "共 {n} 笔",
    "ui.prepTitle": "🧺 烹饪备料计算器",
    "ui.prepClear": "清空备料",
    "ui.prepAdd": "＋ 备料",
    "ui.stam": "恢复体力",
    "ui.cookLv": "厨艺等级",
    "ui.flavor": "调味",
    "ui.mats": "所需材料",
    "ui.effect": "特殊效果",
    "ui.obtain": "食谱取得",
    "ui.desc": "描述",
    "ui.cond": "取得条件",
    "ui.reward": "奖励",
    "ui.pending": "资料待补充",
    "ui.loc": "出没地点",
    "ui.timeWeather": "时段／天气",
    "ui.size": "体长",
    "ui.fabJump": "快速跳页",
    "ui.fabTop": "回到顶部",
    "ui.fabSheetTitle": "🧭 快速切换分页",
    "ui.close": "关闭",
    "ui.clearFilters": "↺ 清空所有已选标签",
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
    "npc.loves": "喜爱（+300%）",
    "npc.likes": "好感（+200%）",
    "npc.hates": "反感",
    "npc.normal": "平常推荐",
    "npc.quote": "送礼提醒",
    "npc.job": "职业",
    "npc.birthday": "生日"
  },
  "en": {
    "brand.name": "Juicy Peach's Petit Planet Guide",
    "search.ph": "Search recipes, creatures, furniture, outfits…",
    "btn.add": "➕ Add Entry",
    "btn.bottomAdd": "➕ Add Custom Entry",
    "btn.theme": "🌙 Dark Purple Mode",
    "btn.theme.light": "☀️ Light Mode",
    "btn.backup": "Backup Progress",
    "btn.restore": "Restore Progress",
    "privacy.btn": "Privacy",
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
    "hero.eyebrow": "🍑 Unofficial player guide · Dex · Tools · Custom notes",
    "hero.title1": "Petit Planet",
    "hero.lead": "Recipes, neighbors, creatures, flowers, trees, furniture, outfits, gift codes and daily checklists in one place. Search, filter, prep ingredients, and keep notes. Progress is saved only in your browser.",
    "guide.h2": "🍑 Beginner Tips",
    "guide.sub": "· First 7 days & crab tips",
    "recipes.h2": "👨‍🍳 Recipes",
    "recipes.sub": "· Dish lookup",
    "achievements.h2": "🎫 Achievements & Titles",
    "creatures.h2": "🦋 Creature Dex",
    "gifts.h2": "💌 Neighbors",
    "events.h2": "🎊 Limited Events",
    "codes.h2": "🎟️ Gift Codes",
    "plants.h2": "🌱 Plants",
    "wiki.h2": "📖 Wiki",
    "islets.h2": "🪐 Islets",
    "furniture.h2": "🪑 Furniture",
    "outfits.h2": "👗 Outfits",
    "ingredients.h2": "🧺 Ingredients",
    "shops.h2": "🏪 Shops",
    "daily.h2": "📝 Daily Checklist",
    "progress.h2": "🏆 Collection",
    "ui.all": "All",
    "ui.searchRecipe": "Search dish or ingredient, e.g. tomato, cake, lobster",
    "ui.searchCreature": "Search name or dex No. (e.g. 095)",
    "ui.searchAchieve": "Search achievement, title, footprint or reward…",
    "ui.recipesCount": "{n} recipes",
    "ui.achieveCount": "{n} items",
    "ui.creatureCount": "{n} entries",
    "ui.prepTitle": "🧺 Cooking Prep Calculator",
    "ui.prepClear": "Clear Prep",
    "ui.prepAdd": "+ Prep",
    "ui.stam": "Stamina Restore",
    "ui.cookLv": "Cooking Lv.",
    "ui.flavor": "Flavor",
    "ui.mats": "Ingredients",
    "ui.effect": "Effect",
    "ui.obtain": "How to Unlock",
    "ui.desc": "Description",
    "ui.cond": "Condition",
    "ui.reward": "Reward",
    "ui.pending": "Data pending",
    "ui.loc": "Location",
    "ui.timeWeather": "Time / Weather",
    "ui.size": "Size",
    "ui.fabJump": "Quick Jump",
    "ui.fabTop": "Back to Top",
    "ui.fabSheetTitle": "🧭 Switch Tab",
    "ui.close": "Close",
    "ui.clearFilters": "↺ Clear filters",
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
    "npc.loves": "Loved (+300%)",
    "npc.likes": "Liked (+200%)",
    "npc.hates": "Hated",
    "npc.normal": "Daily picks",
    "npc.quote": "Gift tips",
    "npc.job": "Job",
    "npc.birthday": "Birthday"
  },
  "ja": {
    "brand.name": "ジューシーピーチのプチプラネット攻略",
    "search.ph": "レシピ・生物・家具・ファッションを検索…",
    "btn.add": "➕ 図鑑を追加",
    "btn.bottomAdd": "➕ カスタム図鑑を追加",
    "btn.theme": "🌙 ダークパープル",
    "btn.theme.light": "☀️ ライトモード",
    "btn.backup": "進捗をバックアップ",
    "btn.restore": "進捗を復元",
    "privacy.btn": "プライバシー",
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
    "hero.eyebrow": "🍑 非公式攻略 · 図鑑 · ツール · メモ対応",
    "hero.title1": "プチプラネット",
    "hero.lead": "レシピ、隣人、生物、花、木、家具、ファッション、ギフトコード、デイリーをひとつに。検索・絞り込み・材料計算・メモ対応。進捗はブラウザ内のみに保存されます。",
    "guide.h2": "🍑 初心者ガイド",
    "guide.sub": "· 最初の7日・カニ攻略",
    "recipes.h2": "👨‍🍳 レシピ",
    "recipes.sub": "· 料理検索",
    "achievements.h2": "🎫 実績＆称号",
    "creatures.h2": "🦋 生物図鑑",
    "gifts.h2": "💌 隣人NPC",
    "events.h2": "🎊 期間限定イベント",
    "codes.h2": "🎟️ ギフトコード",
    "plants.h2": "🌱 栽培",
    "wiki.h2": "📖 百科",
    "islets.h2": "🪐 星島",
    "furniture.h2": "🪑 家具",
    "outfits.h2": "👗 ファッション",
    "ingredients.h2": "🧺 食材",
    "shops.h2": "🏪 ショップ",
    "daily.h2": "📝 デイリー",
    "progress.h2": "🏆 コレクション",
    "ui.all": "すべて",
    "ui.searchRecipe": "料理名や材料で検索（例：トマト、ケーキ）",
    "ui.searchCreature": "生物名や図鑑番号で検索（例：095）",
    "ui.searchAchieve": "実績・称号・足跡・報酬で検索…",
    "ui.recipesCount": "全 {n} 種のレシピ",
    "ui.achieveCount": "全 {n} 件",
    "ui.creatureCount": "全 {n} 件",
    "ui.prepTitle": "🧺 料理材料計算機",
    "ui.prepClear": "準備をクリア",
    "ui.prepAdd": "＋ 準備",
    "ui.stam": "スタミナ回復",
    "ui.cookLv": "料理レベル",
    "ui.flavor": "味付け",
    "ui.mats": "材料",
    "ui.effect": "効果",
    "ui.obtain": "入手方法",
    "ui.desc": "説明",
    "ui.cond": "条件",
    "ui.reward": "報酬",
    "ui.pending": "データ未記載",
    "ui.loc": "出現場所",
    "ui.timeWeather": "時間帯／天気",
    "ui.size": "体長",
    "ui.fabJump": "クイック移動",
    "ui.fabTop": "先頭へ",
    "ui.fabSheetTitle": "🧭 タブ切替",
    "ui.close": "閉じる",
    "ui.clearFilters": "↺ フィルター解除",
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
    "npc.loves": "大好き（+300%）",
    "npc.likes": "好き（+200%）",
    "npc.hates": "嫌い",
    "npc.normal": "日常おすすめ",
    "npc.quote": "ギフトのヒント",
    "npc.job": "職業",
    "npc.birthday": "誕生日"
  }
};
var NPCS = {
  "蠻蠻": {
    "name": {
      "zh-TW": "蠻蠻",
      "zh-CN": "蛮蛮",
      "en": "Manman",
      "ja": "マンマン"
    },
    "job": {
      "zh-TW": "武打演員",
      "zh-CN": "武打演员",
      "en": "Action Actor",
      "ja": "アクション俳優"
    },
    "birthday": {
      "zh-TW": "2月22日",
      "zh-CN": "2月22日",
      "en": "Feb 22",
      "ja": "2月22日"
    },
    "loves": {
      "zh-TW": "桃林俠風木人樁、桃林俠風梅花樁、專業放映機",
      "zh-CN": "桃林侠风木人桩、桃林侠风梅花桩、专业放映机",
      "en": "Peach Forest Training Dummies, Professional Projector",
      "ja": "桃林の木人椿・梅の木人椿、プロ映写機"
    },
    "likes": {
      "zh-TW": "黑色、白色、含水果、拖鞋",
      "zh-CN": "黑色、白色、含水果、拖鞋",
      "en": "Black, White, Fruit dishes, Slippers",
      "ja": "黒・白、果物入り料理、スリッパ"
    },
    "hates": {
      "zh-TW": "淺黃資源回收箱、辣椒",
      "zh-CN": "浅黄资源回收箱、辣椒",
      "en": "Pale-yellow recycling bins, Chili",
      "ja": "薄い黄色の資源回収箱、唐辛子"
    },
    "normal": {
      "zh-TW": "含水果料理（水果茶／水果點心）、拖鞋、黑白配色服飾或家具。",
      "zh-CN": "含水果料理（水果茶／水果点心）、拖鞋、黑白配色服饰或家具。",
      "en": "Fruit dishes (fruit tea/snacks), slippers, black-and-white outfits or furniture.",
      "ja": "果物入り料理（フルーツティー／スイーツ）、スリッパ、白黒の服や家具。"
    },
    "quote": {
      "zh-TW": "平時可送含水果的料理、拖鞋或黑白配色的服飾／家具；切記別送辣椒（她怕上火）。",
      "zh-CN": "平时可送含水果的料理、拖鞋或黑白配色的服饰／家具；切记别送辣椒（她怕上火）。",
      "en": "Gift fruit dishes, slippers, or black-and-white outfits/furniture. Never gift chili—she hates the heat.",
      "ja": "果物入り料理、スリッパ、白黒の服や家具がおすすめ。唐辛子は絶対に贈らないこと。"
    }
  },
  "綿朵莉": {
    "name": {
      "zh-TW": "綿朵莉",
      "zh-CN": "绵朵莉",
      "en": "Miandoli",
      "ja": "ミアンドリ"
    },
    "job": {
      "zh-TW": "玩偶設計師",
      "zh-CN": "玩偶设计师",
      "en": "Doll Designer",
      "ja": "ぬいぐるみデザイナー"
    },
    "birthday": {
      "zh-TW": "7月5日",
      "zh-CN": "7月5日",
      "en": "Jul 5",
      "ja": "7月5日"
    },
    "loves": {
      "zh-TW": "雜草、眠月睡袍、雲朵小餅乾、絨毛天空玩偶",
      "zh-CN": "杂草、眠月睡袍、云朵小饼干、绒毛天空玩偶",
      "en": "Weeds, Moonlight Robe, Cloud Cookies, Fluffy Sky Plush",
      "ja": "雑草、眠月の寝間着、雲クッキー、ふわふわ空のぬいぐるみ"
    },
    "likes": {
      "zh-TW": "玩偶、藍色、白色、連身裙、含番茄、鮮花",
      "zh-CN": "玩偶、蓝色、白色、连身裙、含番茄、鲜花",
      "en": "Plushies, Blue, White, Dresses, Tomato dishes, Flowers",
      "ja": "ぬいぐるみ、青・白、ワンピース、トマト料理、花"
    },
    "hates": {
      "zh-TW": "金屬、海岸生物、含海鮮",
      "zh-CN": "金属、海岸生物、含海鲜",
      "en": "Metal, Shore creatures, Seafood dishes",
      "ja": "金属、海岸生物、海鮮料理"
    },
    "normal": {
      "zh-TW": "雜草（直接拔，300%）、藍／白色鮮花、含番茄料理。",
      "zh-CN": "杂草（直接拔，300%）、蓝／白色鲜花、含番茄料理。",
      "en": "Weeds (pick them, 300%), blue/white flowers, tomato dishes.",
      "ja": "雑草（抜くだけで300%）、青／白の花、トマト料理。"
    },
    "quote": {
      "zh-TW": "最省心！直接拔一根雜草就是指定喜愛（300%）；也可送藍／白色鮮花或含番茄的料理。怕金屬（靜電）。",
      "zh-CN": "最省心！直接拔一根杂草就是指定喜爱（300%）；也可送蓝／白色鲜花或含番茄的料理。怕金属（静电）。",
      "en": "Easiest gift: pull a weed for 300% love. Blue/white flowers or tomato dishes also work. Avoid metal (static).",
      "ja": "雑草を抜くだけで大好き（300%）。青／白の花やトマト料理も◎。金属は静電気で苦手。"
    }
  },
  "熱貝爾": {
    "name": {
      "zh-TW": "熱貝爾",
      "zh-CN": "热贝尔",
      "en": "Reber",
      "ja": "レバール"
    },
    "job": {
      "zh-TW": "寶石小匠",
      "zh-CN": "宝石小匠",
      "en": "Gem Crafter",
      "ja": "宝石職人"
    },
    "birthday": {
      "zh-TW": "2月9日",
      "zh-CN": "2月9日",
      "en": "Feb 9",
      "ja": "2月9日"
    },
    "loves": {
      "zh-TW": "流金石、轟炸大菇肉",
      "zh-CN": "流金石、轰炸大菇肉",
      "en": "Flowstone, Bomb Mushroom Meat",
      "ja": "流金石、爆撃大キノコ肉"
    },
    "likes": {
      "zh-TW": "綠色、石製、青色、葷菜、冰箱",
      "zh-CN": "绿色、石制、青色、荤菜、冰箱",
      "en": "Green, Stone items, Cyan, Meat dishes, Fridge",
      "ja": "緑、石製、青緑、肉料理、冷蔵庫"
    },
    "hates": {
      "zh-TW": "素菜、優雅復古、塑膠",
      "zh-CN": "素菜、优雅复古、塑料",
      "en": "Veggie dishes, Elegant vintage, Plastic",
      "ja": "野菜料理、優雅レトロ、プラスチック"
    },
    "normal": {
      "zh-TW": "流金石（挖礦，300%）、各類葷菜、石製／綠青色物件。",
      "zh-CN": "流金石（挖矿，300%）、各类荤菜、石制／绿青色物件。",
      "en": "Flowstone from mining (300%), meat dishes, stone/green-cyan items.",
      "ja": "採掘の流金石（300%）、肉料理、石製／緑青のアイテム。"
    },
    "quote": {
      "zh-TW": "挖礦產出的流金石直接命中喜愛（300%）；平時送各類葷菜或石製／綠青色物件都很穩，千萬別送素菜。",
      "zh-CN": "挖矿产出的流金石直接命中喜爱（300%）；平时送各类荤菜或石制／绿青色物件都很稳，千万别送素菜。",
      "en": "Flowstone from mining hits 300% love. Meat dishes or stone/green items are safe. Never gift veggie dishes.",
      "ja": "採掘で手に入る流金石は大好き（300%）。肉料理や石製アイテムも安定。野菜料理は厳禁。"
    }
  },
  "伊佐奇": {
    "name": {
      "zh-TW": "伊佐奇",
      "zh-CN": "伊佐奇",
      "en": "Izaki",
      "ja": "イザキ"
    },
    "job": {
      "zh-TW": "斗蟲訓練師",
      "zh-CN": "斗虫训练师",
      "en": "Bug Battler",
      "ja": "虫バトルトレーナー"
    },
    "birthday": {
      "zh-TW": "7月22日",
      "zh-CN": "7月22日",
      "en": "Jul 22",
      "ja": "7月22日"
    },
    "loves": {
      "zh-TW": "獨角仙、野趣犬屋、黃金大兜丸雕像、獨角仙米麵包",
      "zh-CN": "独角仙、野趣犬屋、黄金大兜丸雕像、独角仙米面包",
      "en": "Rhinoceros beetle, Rustic Doghouse, Golden Beetle Statue, Beetle Rice Bread",
      "ja": "カブトムシ、野趣の犬小屋、黄金カブト像、カブト米パン"
    },
    "likes": {
      "zh-TW": "甲蟲、黃色、戶外布置、運動冒險、木製",
      "zh-CN": "甲虫、黄色、户外布置、运动冒险、木制",
      "en": "Beetles, Yellow, Outdoor decor, Sporty adventure, Wood",
      "ja": "甲虫、黄色、アウトドア装飾、スポーツ冒険、木製"
    },
    "hates": {
      "zh-TW": "水生生物（魚類）、優雅復古",
      "zh-CN": "水生生物（鱼类）、优雅复古",
      "en": "Aquatic creatures (fish), Elegant vintage",
      "ja": "水生生物（魚類）、優雅レトロ"
    },
    "normal": {
      "zh-TW": "獨角仙（捕蟲，300%）、任意甲蟲、黃色鮮花。",
      "zh-CN": "独角仙（捕虫，300%）、任意甲虫、黄色鲜花。",
      "en": "Rhinoceros beetle from bug catching (300%), any beetle, yellow flowers.",
      "ja": "カブトムシ（虫取り、300%）、任意の甲虫、黄色い花。"
    },
    "quote": {
      "zh-TW": "捕蟲抓獨角仙即為喜愛（300%），其他任意甲蟲或黃色鮮花也有 200% 好感；嚴禁送魚！",
      "zh-CN": "捕虫抓独角仙即为喜爱（300%），其他任意甲虫或黄色鲜花也有 200% 好感；严禁送鱼！",
      "en": "Catch a rhinoceros beetle for 300% love. Any beetle or yellow flowers give 200%. Never gift fish!",
      "ja": "カブトムシを捕まえると大好き（300%）。他の甲虫や黄色い花も200%。魚は絶対に贈らない！"
    }
  },
  "雲果": {
    "name": {
      "zh-TW": "雲果",
      "zh-CN": "云果",
      "en": "Yunguo",
      "ja": "ユングオ"
    },
    "job": {
      "zh-TW": "種植家",
      "zh-CN": "种植家",
      "en": "Planter",
      "ja": "栽培家"
    },
    "birthday": {
      "zh-TW": "9月19日",
      "zh-CN": "9月19日",
      "en": "Sep 19",
      "ja": "9月19日"
    },
    "loves": {
      "zh-TW": "外婆菜飯、竹香蘋果冰、蘋果、竹子",
      "zh-CN": "外婆菜饭、竹香苹果冰、苹果、竹子",
      "en": "Grandma's Veggie Rice, Bamboo Apple Ice, Apples, Bamboo",
      "ja": "おばあちゃんの菜飯、竹香リンゴアイス、リンゴ、竹"
    },
    "likes": {
      "zh-TW": "農牧裝飾、綠色、紅色、肥料、竹製、神祕料理",
      "zh-CN": "农牧装饰、绿色、红色、肥料、竹制、神秘料理",
      "en": "Farm decor, Green, Red, Fertilizer, Bamboo items, Mystery dishes",
      "ja": "農牧装飾、緑・赤、肥料、竹製、神秘料理"
    },
    "hates": {
      "zh-TW": "黑色、塑膠",
      "zh-CN": "黑色、塑料",
      "en": "Black, Plastic",
      "ja": "黒、プラスチック"
    },
    "normal": {
      "zh-TW": "蘋果、竹子（採集，300%）、神祕料理、肥料。",
      "zh-CN": "苹果、竹子（采集，300%）、神秘料理、肥料。",
      "en": "Apples, bamboo (forage, 300%), mystery dishes, fertilizer.",
      "ja": "リンゴ・竹（採集で300%）、神秘料理、肥料。"
    },
    "quote": {
      "zh-TW": "超好養！直接摘蘋果或砍竹子就是喜愛（300%）；烹飪失敗做出的神祕料理和肥料她都很喜歡，別直接丟掉。",
      "zh-CN": "超好养！直接摘苹果或砍竹子就是喜爱（300%）；烹饪失败做出的神秘料理和肥料她都很喜欢，别直接丢掉。",
      "en": "Easy to please: pick apples or chop bamboo for 300%. Failed mystery dishes and fertilizer are welcome—don't trash them.",
      "ja": "リンゴを摘むか竹を切るだけで大好き（300%）。失敗した神秘料理や肥料も喜ぶので捨てないこと。"
    }
  },
  "多傑朗": {
    "name": {
      "zh-TW": "多傑朗",
      "zh-CN": "多杰朗",
      "en": "Duojierrang",
      "ja": "ドジェラン"
    },
    "job": {
      "zh-TW": "制帽師",
      "zh-CN": "制帽师",
      "en": "Hat Maker",
      "ja": "帽子職人"
    },
    "birthday": {
      "zh-TW": "5月2日",
      "zh-CN": "5月2日",
      "en": "May 2",
      "ja": "5月2日"
    },
    "loves": {
      "zh-TW": "冬蟲夏草煲、牧流雲製帽箱",
      "zh-CN": "冬虫夏草煲、牧流云制帽箱",
      "en": "Cordyceps Stew, Cloud Hatbox",
      "ja": "冬虫夏草鍋、牧流雲の帽子箱"
    },
    "likes": {
      "zh-TW": "紅色、橘色、浪漫幻想、藤草、含海鮮、燒烤、帽子",
      "zh-CN": "红色、橘色、浪漫幻想、藤草、含海鲜、烧烤、帽子",
      "en": "Red, Orange, Romantic fantasy, Rattan, Seafood, BBQ, Hats",
      "ja": "赤・オレンジ、ロマン幻想、籐、海鮮、BBQ、帽子"
    },
    "hates": {
      "zh-TW": "甲蟲、金屬",
      "zh-CN": "甲虫、金属",
      "en": "Beetles, Metal",
      "ja": "甲虫、金属"
    },
    "normal": {
      "zh-TW": "燒烤料理、含海鮮料理、紅／橘色鮮花、帽子。",
      "zh-CN": "烧烤料理、含海鲜料理、红／橘色鲜花、帽子。",
      "en": "BBQ dishes, seafood dishes, red/orange flowers, hats.",
      "ja": "BBQ料理、海鮮料理、赤／オレンジの花、帽子。"
    },
    "quote": {
      "zh-TW": "平時可送燒烤類料理、含海鮮料理、紅／橘色鮮花或帽子；注意他非常怕甲蟲（與伊佐奇正好相反）。",
      "zh-CN": "平时可送烧烤类料理、含海鲜料理、红／橘色鲜花或帽子；注意他非常怕甲虫（与伊佐奇正好相反）。",
      "en": "Gift BBQ, seafood, red/orange flowers, or hats. He hates beetles (opposite of Izaki).",
      "ja": "BBQ・海鮮・赤／オレンジの花・帽子がおすすめ。甲虫は大の苦手（イザキとは正反対）。"
    }
  },
  "薩飛里": {
    "name": {
      "zh-TW": "薩飛里",
      "zh-CN": "萨飞里",
      "en": "Safiri",
      "ja": "サフィリ"
    },
    "job": {
      "zh-TW": "探險向導",
      "zh-CN": "探险向导",
      "en": "Exploration Guide",
      "ja": "探検ガイド"
    },
    "birthday": {
      "zh-TW": "8月8日",
      "zh-CN": "8月8日",
      "en": "Aug 8",
      "ja": "8月8日"
    },
    "loves": {
      "zh-TW": "拾穗麥草堆、黃花仙人球盆栽、手作虎斑貓玩偶、驕陽橙運動鞋、落日原風滾草",
      "zh-CN": "拾穗麦草堆、黄花仙人球盆栽、手作虎斑猫玩偶、骄阳橙运动鞋、落日原风滚草",
      "en": "Wheat Straw Stack, Yellow Cactus Pot, Handmade Tabby Plush, Sunset Orange Sneakers, Prairie Tumbleweed",
      "ja": "麦わら山、黄花サボテン鉢、手づくりトラ猫ぬい、驕陽オレンジスニーカー、落日のタンブルウィード"
    },
    "likes": {
      "zh-TW": "燒烤、棕色、藤草",
      "zh-CN": "烧烤、棕色、藤草",
      "en": "BBQ, Brown, Rattan",
      "ja": "BBQ、茶色、籐"
    },
    "hates": {
      "zh-TW": "果蔬沙拉、浴缸、飲品",
      "zh-CN": "果蔬沙拉、浴缸、饮品",
      "en": "Fruit-veggie salad, Bathtub, Drinks",
      "ja": "野菜フルーツサラダ、浴槽、飲み物"
    },
    "normal": {
      "zh-TW": "燒烤料理（如烤魚）、藤草／棕色家具與物件。",
      "zh-CN": "烧烤料理（如烤鱼）、藤草／棕色家具与物件。",
      "en": "BBQ dishes (e.g. grilled fish), rattan/brown furniture and items.",
      "ja": "BBQ料理（焼き魚など）、籐／茶色の家具・アイテム。"
    },
    "quote": {
      "zh-TW": "日常推薦送各類燒烤料理或藤草／棕色家具與物件；別送飲料、浴缸與果蔬沙拉。",
      "zh-CN": "日常推荐送各类烧烤料理或藤草／棕色家具与物件；别送饮料、浴缸与果蔬沙拉。",
      "en": "Daily picks: BBQ dishes or rattan/brown furniture. Avoid drinks, bathtubs, and fruit-veggie salads.",
      "ja": "日常はBBQや籐／茶色家具がおすすめ。飲み物・浴槽・サラダは避ける。"
    }
  },
  "哈佩諾": {
    "name": {
      "zh-TW": "哈佩諾",
      "zh-CN": "哈佩诺",
      "en": "Hapeno",
      "ja": "ハペノ"
    },
    "job": {
      "zh-TW": "星海巡查員",
      "zh-CN": "星海巡查员",
      "en": "Star-Sea Patrol",
      "ja": "星海巡查員"
    },
    "birthday": {
      "zh-TW": "12月7日",
      "zh-CN": "12月7日",
      "en": "Dec 7",
      "ja": "12月7日"
    },
    "loves": {
      "zh-TW": "泊光啟航氛圍燈、卡拉紅醬燉肉、泊光充能書櫃、有電充電樁",
      "zh-CN": "泊光启航氛围灯、卡拉红酱炖肉、泊光充能书柜、有电充电桩",
      "en": "Docklight Atmosphere Lamp, Kara Red Sauce Stew, Docklight Charging Bookshelf, Power Charging Post",
      "ja": "泊光の雰囲気ランプ、カラ赤ソース煮込み、泊光充電書棚、給電スタンド"
    },
    "likes": {
      "zh-TW": "彩色、燉煮料理、木製、眼鏡",
      "zh-CN": "彩色、炖煮料理、木制、眼镜",
      "en": "Colorful items, Stews, Wood, Glasses",
      "ja": "カラフル、煮込み料理、木製、眼鏡"
    },
    "hates": {
      "zh-TW": "筆記型電腦、玻璃",
      "zh-CN": "笔记本电脑、玻璃",
      "en": "Laptops, Glass",
      "ja": "ノートPC、ガラス"
    },
    "normal": {
      "zh-TW": "卡拉紅醬燉肉（300%）、任意燉煮料理、彩色鮮花、木製物品。",
      "zh-CN": "卡拉红酱炖肉（300%）、任意炖煮料理、彩色鲜花、木制物品。",
      "en": "Kara Red Sauce Stew (300%), any stew, colorful flowers, wood items.",
      "ja": "カラ赤ソース煮込み（300%）、任意の煮込み、色とりどりの花、木製品。"
    },
    "quote": {
      "zh-TW": "可烹飪卡拉紅醬燉肉（300%）或其他任意燉煮料理（200%），也喜歡彩色鮮花／服飾與木製物品；切記避開玻璃材質與筆電。",
      "zh-CN": "可烹饪卡拉红酱炖肉（300%）或其他任意炖煮料理（200%），也喜欢彩色鲜花／服饰与木制物品；切记避开玻璃材质与笔电。",
      "en": "Cook Kara Red Sauce Stew (300%) or any stew (200%). Colorful flowers and wood items work. Avoid glass and laptops.",
      "ja": "カラ赤ソース煮込み（300%）や任意の煮込み（200%）が有効。色とりどりの花や木製品も◎。ガラスとノートPCは避ける。"
    }
  },
  "緹卡": {
    "name": {
      "zh-TW": "緹卡",
      "zh-CN": "缇卡",
      "en": "Tika",
      "ja": "ティカ"
    },
    "job": {
      "zh-TW": "農學生",
      "zh-CN": "农学生",
      "en": "Agri Student",
      "ja": "農学生"
    },
    "birthday": {
      "zh-TW": "8月16日",
      "zh-CN": "8月16日",
      "en": "Aug 16",
      "ja": "8月16日"
    },
    "loves": {
      "zh-TW": "酪梨、時尚黑貓眼墨鏡、百果甜甜圈、果果樂實驗箱",
      "zh-CN": "酪梨、时尚黑猫眼墨镜、百果甜甜圈、果果乐实验箱",
      "en": "Avocado, Fashion Black Cat-Eye Sunglasses, Fruit Donut, Fruit Lab Box",
      "ja": "アボカド、黒猫目サングラス、百果ドーナツ、果果ラボ箱"
    },
    "likes": {
      "zh-TW": "毛線、木製、綠色、水果、農牧裝飾、含水果",
      "zh-CN": "毛线、木制、绿色、水果、农牧装饰、含水果",
      "en": "Yarn, Wood, Green, Fruit, Farm decor, Fruit dishes",
      "ja": "毛糸、木製、緑、果物、農牧装飾、果物入り料理"
    },
    "hates": {
      "zh-TW": "雜草、學術用品",
      "zh-CN": "杂草、学术用品",
      "en": "Weeds, Academic supplies",
      "ja": "雑草、学用品"
    },
    "normal": {
      "zh-TW": "酪梨（300%）、任意水果、含水果料理。",
      "zh-CN": "酪梨（300%）、任意水果、含水果料理。",
      "en": "Avocado (300%), any fruit, fruit dishes.",
      "ja": "アボカド（300%）、任意の果物、果物入り料理。"
    },
    "quote": {
      "zh-TW": "直接送酪梨就是喜愛（300%）！其他任意水果或含水果料理也有 200% 好感。雖反感「學術用品」標籤，但指定喜愛果果樂實驗箱；千萬不要把雜草送給她。",
      "zh-CN": "直接送酪梨就是喜爱（300%）！其他任意水果或含水果料理也有 200% 好感。虽反感「学术用品」标签，但指定喜爱果果乐实验箱；千万不要把杂草送给她。",
      "en": "Avocado is 300% love! Any fruit or fruit dish gives 200%. She dislikes academic tags but loves the Fruit Lab Box. Never gift weeds.",
      "ja": "アボカドは大好き（300%）！果物や果物入り料理も200%。学用品タグは苦手だが果果ラボ箱は好き。雑草は贈らないこと。"
    }
  },
  "鶴玉": {
    "name": {
      "zh-TW": "鶴玉",
      "zh-CN": "鹤玉",
      "en": "Heyu",
      "ja": "ヘギョク"
    },
    "job": {
      "zh-TW": "温泉館老板",
      "zh-CN": "温泉馆老板",
      "en": "Hot Spring Host",
      "ja": "温泉館の主人"
    },
    "birthday": {
      "zh-TW": "2月15日",
      "zh-CN": "2月15日",
      "en": "Feb 15",
      "ja": "2月15日"
    },
    "loves": {
      "zh-TW": "鶴長生書法組、地三鮮、得閒茶爐、迎客松種子",
      "zh-CN": "鹤长生书法组、地三鲜、得闲茶炉、迎客松种子",
      "en": "Crane Calligraphy Set, Di San Xian, Leisure Tea Stove, Welcome Pine Seeds",
      "ja": "鶴長生の書セット、地三鮮、閑の茶炉、迎客松の種"
    },
    "likes": {
      "zh-TW": "白色、黑色、甜點、浴缸、水景",
      "zh-CN": "白色、黑色、甜点、浴缸、水景",
      "en": "White, Black, Desserts, Bathtub, Water features",
      "ja": "白・黒、デザート、浴槽、水景"
    },
    "hates": {
      "zh-TW": "葷菜",
      "zh-CN": "荤菜",
      "en": "Meat dishes",
      "ja": "肉料理"
    },
    "normal": {
      "zh-TW": "迎客松種子、地三鮮（300%）、甜點、白／黑色鮮花。",
      "zh-CN": "迎客松种子、地三鲜（300%）、甜点、白／黑色鲜花。",
      "en": "Welcome Pine seeds, Di San Xian (300%), desserts, white/black flowers.",
      "ja": "迎客松の種、地三鮮（300%）、デザート、白／黒の花。"
    },
    "quote": {
      "zh-TW": "直接送迎客松種子或烹飪地三鮮即可拿 300%；平時可送甜點或白／黑色鮮花與物件；吃素，切記別送葷菜。",
      "zh-CN": "直接送迎客松种子或烹饪地三鲜即可拿 300%；平时可送甜点或白／黑色鲜花与物件；吃素，切记别送荤菜。",
      "en": "Welcome Pine seeds or Di San Xian give 300%. Desserts or white/black flowers work daily. Vegetarian—never gift meat.",
      "ja": "迎客松の種や地三鮮で300%。日常はデザートや白／黒の花。菜食主義なので肉は厳禁。"
    }
  },
  "納蕾娜": {
    "name": {
      "zh-TW": "納蕾娜",
      "zh-CN": "纳蕾娜",
      "en": "Nalena",
      "ja": "ナレーナ"
    },
    "job": {
      "zh-TW": "譜曲師",
      "zh-CN": "谱曲师",
      "en": "Composer",
      "ja": "作曲家"
    },
    "birthday": {
      "zh-TW": "6月8日",
      "zh-CN": "6月8日",
      "en": "Jun 8",
      "ja": "6月8日"
    },
    "loves": {
      "zh-TW": "（遊戲內尚未公開）",
      "zh-CN": "（游戏内尚未公开）",
      "en": "(Not published in-game yet)",
      "ja": "（ゲーム内未公開）"
    },
    "likes": {
      "zh-TW": "（遊戲內尚未公開）",
      "zh-CN": "（游戏内尚未公开）",
      "en": "(Not published in-game yet)",
      "ja": "（ゲーム内未公開）"
    },
    "hates": {
      "zh-TW": "（遊戲內尚未公開）",
      "zh-CN": "（游戏内尚未公开）",
      "en": "(Not published in-game yet)",
      "ja": "（ゲーム内未公開）"
    },
    "normal": {
      "zh-TW": "遊戲內目前尚無公開送禮資料。",
      "zh-CN": "游戏内目前尚无公开送礼资料。",
      "en": "No public gift data is available in-game yet.",
      "ja": "ゲーム内に公開されたギフトデータはまだありません。"
    },
    "quote": {
      "zh-TW": "遊戲的送禮資料裡沒有納蕾娜，喜愛、好感、反感都還沒有資料。",
      "zh-CN": "游戏的送礼资料里没有纳蕾娜，喜爱、好感、反感都还没有资料。",
      "en": "Nalena is missing from the gift tables—love, like, and hate lists are empty for now.",
      "ja": "ギフト表にナレーナの記載がなく、好き・嫌いのデータは未登録です。"
    }
  },
  "幻雪": {
    "name": {
      "zh-TW": "幻雪",
      "zh-CN": "幻雪",
      "en": "Huanxue",
      "ja": "ゲンセツ"
    },
    "job": {
      "zh-TW": "神秘學研習生",
      "zh-CN": "神秘学研习生",
      "en": "Mystic Scholar",
      "ja": "神秘学の研究生"
    },
    "birthday": {
      "zh-TW": "9月9日",
      "zh-CN": "9月9日",
      "en": "Sep 9",
      "ja": "9月9日"
    },
    "loves": {
      "zh-TW": "（遊戲內尚未公開）",
      "zh-CN": "（游戏内尚未公开）",
      "en": "(Not published in-game yet)",
      "ja": "（ゲーム内未公開）"
    },
    "likes": {
      "zh-TW": "（遊戲內尚未公開）",
      "zh-CN": "（游戏内尚未公开）",
      "en": "(Not published in-game yet)",
      "ja": "（ゲーム内未公開）"
    },
    "hates": {
      "zh-TW": "（遊戲內尚未公開）",
      "zh-CN": "（游戏内尚未公开）",
      "en": "(Not published in-game yet)",
      "ja": "（ゲーム内未公開）"
    },
    "normal": {
      "zh-TW": "遊戲內目前尚無公開送禮資料。",
      "zh-CN": "游戏内目前尚无公开送礼资料。",
      "en": "No public gift data is available in-game yet.",
      "ja": "ゲーム内に公開されたギフトデータはまだありません。"
    },
    "quote": {
      "zh-TW": "遊戲的送禮資料裡沒有幻雪，喜愛、好感、反感都還沒有資料。",
      "zh-CN": "游戏的送礼资料里没有幻雪，喜爱、好感、反感都还没有资料。",
      "en": "Huanxue is missing from the gift tables—love, like, and hate lists are empty for now.",
      "ja": "ギフト表にゲンセツの記載がなく、好き・嫌いのデータは未登録です。"
    }
  },
  "莫白": {
    "name": {
      "zh-TW": "莫白",
      "zh-CN": "莫白",
      "en": "Mobai",
      "ja": "モハク"
    },
    "job": {
      "zh-TW": "生活協理員",
      "zh-CN": "生活协理员",
      "en": "Life Coordinator",
      "ja": "生活コーディネーター"
    },
    "birthday": {
      "zh-TW": "—",
      "zh-CN": "—",
      "en": "—",
      "ja": "—"
    },
    "loves": {
      "zh-TW": "待補充",
      "zh-CN": "待补充",
      "en": "TBA",
      "ja": "未記載"
    },
    "likes": {
      "zh-TW": "待補充",
      "zh-CN": "待补充",
      "en": "TBA",
      "ja": "未記載"
    },
    "hates": {
      "zh-TW": "待補充",
      "zh-CN": "待补充",
      "en": "TBA",
      "ja": "未記載"
    },
    "normal": {
      "zh-TW": "待補充",
      "zh-CN": "待补充",
      "en": "TBA",
      "ja": "未記載"
    },
    "quote": {
      "zh-TW": "星球生活協理員與友鄰調查員。",
      "zh-CN": "星球生活协理员与友邻调查员。",
      "en": "Planet life coordinator and neighbor investigator.",
      "ja": "惑星の生活コーディネーター兼隣人調査員。"
    }
  },
  "艾莎莎尼": {
    "name": {
      "zh-TW": "艾莎莎尼",
      "zh-CN": "艾莎莎尼",
      "en": "Aishashani",
      "ja": "アイシャシャニ"
    },
    "job": {
      "zh-TW": "星海飛車手",
      "zh-CN": "星海飞车手",
      "en": "Star-Sea Pilot",
      "ja": "星海パイロット"
    },
    "birthday": {
      "zh-TW": "—",
      "zh-CN": "—",
      "en": "—",
      "ja": "—"
    },
    "loves": {
      "zh-TW": "待補充",
      "zh-CN": "待补充",
      "en": "TBA",
      "ja": "未記載"
    },
    "likes": {
      "zh-TW": "待補充",
      "zh-CN": "待补充",
      "en": "TBA",
      "ja": "未記載"
    },
    "hates": {
      "zh-TW": "待補充",
      "zh-CN": "待补充",
      "en": "TBA",
      "ja": "未記載"
    },
    "normal": {
      "zh-TW": "待補充",
      "zh-CN": "待补充",
      "en": "TBA",
      "ja": "未記載"
    },
    "quote": {
      "zh-TW": "負責星海航行與星嶼探索接駁。",
      "zh-CN": "负责星海航行与星屿探索接驳。",
      "en": "Handles star-sea travel and islet exploration transfers.",
      "ja": "星海航行と星島探索の送迎を担当。"
    }
  },
  "格連": {
    "name": {
      "zh-TW": "格連",
      "zh-CN": "格连",
      "en": "Gelian",
      "ja": "ゲリアン"
    },
    "job": {
      "zh-TW": "商店老闆",
      "zh-CN": "商店老板",
      "en": "Shopkeeper",
      "ja": "商店の店主"
    },
    "birthday": {
      "zh-TW": "—",
      "zh-CN": "—",
      "en": "—",
      "ja": "—"
    },
    "loves": {
      "zh-TW": "待補充",
      "zh-CN": "待补充",
      "en": "TBA",
      "ja": "未記載"
    },
    "likes": {
      "zh-TW": "待補充",
      "zh-CN": "待补充",
      "en": "TBA",
      "ja": "未記載"
    },
    "hates": {
      "zh-TW": "待補充",
      "zh-CN": "待补充",
      "en": "TBA",
      "ja": "未記載"
    },
    "normal": {
      "zh-TW": "待補充",
      "zh-CN": "待补充",
      "en": "TBA",
      "ja": "未記載"
    },
    "quote": {
      "zh-TW": "經營格連商店，販售種子與日常道具。",
      "zh-CN": "经营格连商店，贩售种子与日常道具。",
      "en": "Runs Gelian Shop, selling seeds and daily supplies.",
      "ja": "ゲリアン商店を経営し、種と日用品を販売。"
    }
  },
  "墨爾斯": {
    "name": {
      "zh-TW": "墨爾斯",
      "zh-CN": "墨尔斯",
      "en": "Mors",
      "ja": "モルス"
    },
    "job": {
      "zh-TW": "生態學家",
      "zh-CN": "生态学家",
      "en": "Ecologist",
      "ja": "生態学者"
    },
    "birthday": {
      "zh-TW": "—",
      "zh-CN": "—",
      "en": "—",
      "ja": "—"
    },
    "loves": {
      "zh-TW": "待補充",
      "zh-CN": "待补充",
      "en": "TBA",
      "ja": "未記載"
    },
    "likes": {
      "zh-TW": "待補充",
      "zh-CN": "待补充",
      "en": "TBA",
      "ja": "未記載"
    },
    "hates": {
      "zh-TW": "待補充",
      "zh-CN": "待补充",
      "en": "TBA",
      "ja": "未記載"
    },
    "normal": {
      "zh-TW": "待補充",
      "zh-CN": "待补充",
      "en": "TBA",
      "ja": "未記載"
    },
    "quote": {
      "zh-TW": "負責萬象館生物捐贈與生態研究。",
      "zh-CN": "负责万象馆生物捐赠与生态研究。",
      "en": "Handles Myriad Hall creature donations and ecology research.",
      "ja": "万象館の生物寄付と生態研究を担当。"
    }
  }
};

["zh-TW","zh-CN","en","ja"].forEach(function(lang){
  if (!global.I18N_DICT[lang]) global.I18N_DICT[lang] = {};
  var pack = UI[lang] || {};
  Object.keys(pack).forEach(function(k){ global.I18N_DICT[lang][k] = pack[k]; });
});

global.I18N_NPC = NPCS;

/** Lookup UI key from merged dict */
global.i18nT = function(key, vars){
  var lang = "zh-TW";
  try {
    if (typeof state !== "undefined" && state.lang) lang = state.lang;
    else if (localStorage.getItem("pp_lang")) lang = localStorage.getItem("pp_lang");
  } catch(e){}
  var pack = (global.I18N_DICT && global.I18N_DICT[lang]) || {};
  var s = pack[key];
  if (s == null) s = (global.I18N_DICT["zh-TW"] || {})[key];
  if (s == null) s = key;
  if (vars && typeof vars === "object") {
    Object.keys(vars).forEach(function(k){
      s = String(s).split("{" + k + "}").join(String(vars[k]));
    });
  }
  return s;
};

/** NPC field by current lang */
global.i18nNpc = function(nameTw, field){
  var row = (global.I18N_NPC || {})[nameTw];
  if (!row) return "";
  var lang = "zh-TW";
  try {
    if (typeof state !== "undefined" && state.lang) lang = state.lang;
  } catch(e){}
  var cell = row[field];
  if (!cell) return "";
  if (typeof cell === "string") return cell;
  return cell[lang] || cell["zh-TW"] || "";
};

console.info("[i18n-part1] UI keys + 16 NPCs loaded");
})(typeof window !== "undefined" ? window : this);
