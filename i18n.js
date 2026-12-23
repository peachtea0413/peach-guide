/* i18n.js — 全站多語系字典與切換邏輯（離線可用） */
(function(global){
"use strict";
const I18N = {
  'zh-TW': {
    
    'brand.name': '有毒多汁水蜜桃的星布谷地攻略',
    'brand': '有毒多汁水蜜桃的星布谷地攻略',
    'guide.h2': '🍑 本該桃過的坑',
    'guide.newbieTitle': '🧭 新手開荒攻略',
    'guide.sub': '前七天、抓蟹與避坑',
    'hero.eyebrow': '🍑 非官方玩家攻略 · 圖鑑 · 小工具 · 可自定義',
    'hero.title1': '星布谷地',
    'hero.title2': '',
    'hero.lead': '把食譜、友鄰、生物、花卉、樹木、家具、穿搭、兌換碼與每日清單通通收進同一個抽屜：可搜尋、可篩選、可備料計算，也能隨手新增自己的圖鑑筆記。以遊戲內正式資料與公開測試整理為準；所有進度只存在你的瀏覽器。',
    'stat.recipes': '道食譜',
    'stat.crops': '類作物',
    'stat.fish': '種魚類',
    'stat.creatures': '種生物',
    'stat.npcs': '位友鄰',
    'stat.furniture': '件家具',
    'stat.outfits': '件穿搭',
    'btn.add': '➕ 新增圖鑑',
    'btn.bottomAdd': '➕ 偷塞新桃桃圖鑑',
    'btn.theme': '🌙 黑夜紫模式',
    'btn.theme.light': '☀️ 晝白紫模式',
    'tab.guide': '本該桃過的坑',
    'tab.wiki': '桃空心思百科',
    'tab.codes': '多汁禮包碼',
    'tab.events': '過期就爛限時活動',
    'tab.recipes': '桃醉大廚神',
    'tab.gifts': '桃好全星系NPC',
    'tab.shops': '桃價還價雜貨鋪',
    'tab.achievements': '桃李滿門榮譽榜',
    'tab.creatures': '荒野大桃殺',
    'tab.islets': '桃逛星嶼',
    'tab.plants': '桃心桃肺種花草',
    'plants.jump.fertilizer': '🧪 肥料專區',
    'plants.jump.cropsTrees': '🌾 農作物異變',
    'plants.jump.flowersHybrids': '🌸 花與雜交',
    'plants.jump.materials': '🔍 搜尋與綜合圖鑑',
    'cropGuide.title': '🧬 純農作物種植與異變培育全攻略',
    'cropGuide.badge': '豐碩・奇異・夢幻果王',
    'cropGuide.sec1': '一、農作物推薦（開荒衝等與賺錢首選）',
    'cropGuide.sec2': '二、農作物「異變」培育機制總覽',
    'cropGuide.sec3': '三、種田擺位示意圖',
    'cropGuide.sec4': '四、必知種田流程與防坑技巧',
    'tab.furniture': '桃冶性情裝潢',
    'tab.outfits': '桃氣滿分穿搭',
    'tab.boat': '在劫難桃抽卡池戰',
    'tab.ingredients': '桃之助找食材',
    'tab.daily': '蜜桃社畜打卡鐘',
    'tab.progress': '桃逃圖鑑',
    'gifts.title': '💌 桃好全星系NPC · 友鄰／居民／送禮／反查',
    'gifts.desc': '喜愛 +300%、好感 +200%、反感會被退回；每天每位友鄰可送一次禮物。下方融合「桃色交易反查」。',
    'reverse.title': '🔄 桃色交易反查 · 手上有東西不知道送誰？',
    'reverse.desc': '輸入物品或標籤，例如：木製、雜草、甲殼；立刻看出誰喜愛、誰反感。',
    'reverse.ph': '手上有東西不知道送誰？輸入物品或標籤',
    'reverse.count': '共 {n} 筆',
    'reverse.col1': '物品／標籤',
    'search.ph': '全站搜尋：食譜、生物、家具、穿搭…',
    'hero.eyebrow': '🍑 非官方玩家攻略 · 圖鑑 · 小工具 · 可自定義',
    'hero.lead': '把食譜、友鄰、生物、花卉、樹木、家具、穿搭、兌換碼與每日清單通通收進同一個抽屜：可搜尋、可篩選、可備料計算，也能隨手新增自己的圖鑑筆記。'
  },
  'zh-CN': {
    
    'brand.name': '有毒多汁水蜜桃的星布谷地攻略',
    'brand': '有毒多汁水蜜桃的星布谷地攻略',
    'guide.h2': '🍑 本该桃过的坑',
    'guide.sub': '前七天、抓蟹与避坑',
    'hero.eyebrow': '🍑 非官方玩家攻略 · 图鉴 · 小工具 · 可自定义',
    'hero.title1': '星布谷地',
    'hero.title2': '',
    'hero.lead': '把食谱、友邻、生物、花卉、树木、家具、穿搭、兑换码与每日清单通通收进同一个抽屉：可搜索、可筛选、可备料计算，也能随手新增自己的图鉴笔记。以游戏内正式资料与公开测试整理为准；所有进度只存在你的浏览器。',
    'stat.recipes': '道食谱',
    'stat.crops': '类作物',
    'stat.fish': '种鱼类',
    'stat.creatures': '种生物',
    'stat.npcs': '位友邻',
    'stat.furniture': '件家具',
    'stat.outfits': '件穿搭',
    'btn.add': '➕ 新增图鉴',
    'btn.bottomAdd': '➕ 偷塞新桃桃图鉴',
    'btn.theme': '🌙 黑夜紫模式',
    'btn.theme.light': '☀️ 昼白紫模式',
    'tab.guide': '本该桃过的坑',
    'tab.wiki': '桃空心思百科',
    'tab.codes': '多汁礼包码',
    'tab.events': '过期就烂限时活动',
    'tab.recipes': '桃醉大厨神',
    'tab.gifts': '桃好全星系NPC',
    'tab.creatures': '荒野大桃杀',
    'tab.islets': '桃逛星屿',
    'tab.plants': '桃心桃肺种花草',
    'plants.jump.fertilizer': '🧪 肥料专区',
    'plants.jump.cropsTrees': '🌾 农作物异变',
    'plants.jump.flowersHybrids': '🌸 花与杂交',
    'plants.jump.materials': '🔍 搜索与综合图鉴',
    'cropGuide.title': '🧬 纯农作物种植与异变培育全攻略',
    'cropGuide.badge': '丰硕・奇异・梦幻果王',
    'cropGuide.sec1': '一、农作物推荐（开荒冲等与赚钱首选）',
    'cropGuide.sec2': '二、农作物「异变」培育机制总览',
    'cropGuide.sec3': '三、种田摆位示意图',
    'cropGuide.sec4': '四、必知种田流程与防坑技巧',
    'tab.furniture': '桃冶性情装潢',
    'tab.outfits': '桃气满分穿搭',
    'tab.boat': '在劫难桃抽卡池战',
    'tab.ingredients': '桃之助找食材',
    'tab.daily': '蜜桃社畜打卡钟',
    'tab.progress': '桃逃图鉴',
    'gifts.title': '💌 桃好全星系NPC · 友邻／居民／送礼／反查',
    'gifts.desc': '喜爱 +300%、好感 +200%、反感会被退回；每天每位友邻可送一次礼物。下方融合「桃色交易反查」。',
    'reverse.title': '🔄 桃色交易反查 · 手上有东西不知道送谁？',
    'reverse.desc': '输入物品或标签，例如：木制、杂草、甲壳；立刻看出谁喜爱、谁反感。',
    'reverse.ph': '手上有东西不知道送谁？输入物品或标签',
    'reverse.count': '共 {n} 笔',
    'reverse.col1': '物品／标签',
    'search.ph': '全站搜索：食谱、生物、家具、穿搭…',
    'hero.eyebrow': '🍑 非官方玩家攻略 · 图鉴 · 小工具 · 可自定义',
    'hero.lead': '把食谱、友邻、生物、花卉、树木、家具、穿搭、兑换码与每日清单通通收进同一个抽屉：可搜索、可筛选、可备料计算，也能随手新增自己的图鉴笔记。'
  },
  'en': {
    
    'brand.name': 'Toxic Juicy Peach · Petit Planet Guide',
    'brand': 'Toxic Juicy Peach · Petit Planet Guide',
    'guide.h2': '🍑 Starter Pitfalls',
    'guide.sub': 'First 7 days · Crab tips',
    'hero.eyebrow': '🍑 Unofficial Fan Guide · Compendium · Tools · Customizable',
    'hero.title1': 'Petit Planet',
    'hero.title2': '',
    'hero.lead': 'Recipes, neighbors, creatures, flowers, trees, furniture, outfits, codes and daily list in one place. Searchable, filterable, with prep tools and notes. Based on public-beta / data; progress stays in your browser only.',
    'stat.recipes': 'recipes',
    'stat.crops': 'crops',
    'stat.fish': 'fish',
    'stat.creatures': 'creatures',
    'stat.npcs': 'neighbors',
    'stat.furniture': 'furniture',
    'stat.outfits': 'outfits',
    'btn.add': '➕ Add Entry',
    'btn.bottomAdd': '➕ Add New Peach Entry',
    'btn.theme': '🌙 Night Purple',
    'btn.theme.light': '☀️ Day Purple',
    'tab.guide': 'Peach Pitfalls Guide',
    'tab.wiki': 'Peach Wiki',
    'tab.codes': 'Juicy Gift Codes',
    'tab.events': 'Limited Events',
    'tab.recipes': 'Master Peach Chef',
    'tab.gifts': 'Galaxy NPCs',
    'tab.creatures': 'Wild Peach Catch',
    'tab.islets': 'Star Islets',
    'tab.plants': 'Peach Garden',
    'plants.jump.fertilizer': '🧪 Fertilizer',
    'plants.jump.cropsTrees': '🌾 Crop Mutations',
    'plants.jump.flowersHybrids': '🌸 Flowers & Crossbreeding',
    'plants.jump.materials': '🔍 Search & Encyclopedia',
    'cropGuide.title': '🧬 Crops & Mutation Breeding Guide',
    'cropGuide.badge': 'Bumper · Strange · Dream Fruit King',
    'cropGuide.sec1': '1. Crop Picks for Leveling & Profit',
    'cropGuide.sec2': '2. Mutation Breeding Overview',
    'cropGuide.sec3': '3. Field Layout Blueprints',
    'cropGuide.sec4': '4. Field Routine & Pitfall Tips',
    'tab.furniture': 'Peachy Decor',
    'tab.outfits': 'Peach Style',
    'tab.boat': 'Star Sea Gacha',
    'tab.ingredients': 'Peach Ingredients',
    'tab.daily': 'Peach Daily Checklist',
    'tab.progress': 'Escape Dex',
    'gifts.title': '💌 Neighbor Gifts · Quick Chart',
    'gifts.desc': 'Love +300%, Like +200%, Hate returns gift. One gift per neighbor daily. Reverse lookup below.',
    'reverse.title': '🔄 Reverse Gift Lookup',
    'reverse.desc': 'Type an item or tag (wood, weed, shell) to see who loves or hates it.',
    'reverse.ph': 'Item or tag, e.g. wood, weed, shell',
    'reverse.count': '{n} results',
    'reverse.col1': 'Item / Tag',
    'search.ph': 'Search recipes, creatures, furniture, outfits…',
    'hero.eyebrow': '🍑 Unofficial Fan Guide · Compendium · Tools · Customizable',
    'hero.lead': 'Recipes, neighbors, creatures, flowers, trees, furniture, outfits, codes and daily list in one drawer: searchable, filterable, prep calculator, and custom notes.'
  },
  'ja': {
    
    'brand.name': '有毒多汁水蜜桃の星布谷地攻略',
    'brand': '有毒多汁水蜜桃の星布谷地攻略',
    'guide.h2': '🍑 初心者の落とし穴',
    'guide.sub': '最初の7日・カニ攻略',
    'hero.eyebrow': '🍑 非公式ファン攻略・図鑑・ツール・カスタマイズ可能',
    'hero.title1': '星布谷地',
    'hero.title2': '',
    'hero.lead': 'レシピ・隣人・生物・花・木・家具・コーデ・コード・デイリーを一つに。検索・フィルタ・材料計算・メモ対応。公測／準拠。進捗はこのブラウザのみに保存。',
    'stat.recipes': 'レシピ',
    'stat.crops': '作物',
    'stat.fish': '魚類',
    'stat.creatures': '生物',
    'stat.npcs': '隣人',
    'stat.furniture': '家具',
    'stat.outfits': 'コーデ',
    'btn.add': '➕ 図鑑追加',
    'btn.bottomAdd': '➕ 新しい桃図鑑を追加',
    'btn.theme': '🌙 夜紫モード',
    'btn.theme.light': '☀️ 昼紫モード',
    'tab.guide': '桃の落とし穴攻略',
    'tab.wiki': '桃の百科',
    'tab.codes': 'ジューシーギフトコード',
    'tab.events': '期間限定イベント',
    'tab.recipes': '桃の料理マスター',
    'tab.gifts': '桃のプレゼント',
    'tab.creatures': '荒野の桃ハント',
    'tab.plants': '桃のガーデニング',
    'plants.jump.fertilizer': '🧪 肥料エリア',
    'plants.jump.cropsTrees': '🌾 作物変異',
    'plants.jump.flowersHybrids': '🌸 花と交配',
    'plants.jump.materials': '🔍 検索・総合図鑑',
    'cropGuide.title': '🧬 純作物の栽培と変異育成ガイド',
    'cropGuide.badge': '豊作・異形・夢幻果王',
    'cropGuide.sec1': '1. おすすめ作物（育成と稼ぎ）',
    'cropGuide.sec2': '2. 変異育成の仕組み',
    'cropGuide.sec3': '3. 畑の配置図',
    'cropGuide.sec4': '4. 畑仕事の手順と注意点',
    'tab.furniture': '桃のインテリア',
    'tab.outfits': '桃ファッション',
    'tab.boat': '星海ガチャ',
    'tab.ingredients': '桃の食材',
    'tab.daily': '桃のデイリーリスト',
    'tab.progress': '桃のコレクション',
    'gifts.title': '💌 隣人プレゼント早見表',
    'gifts.desc': '大好き+300%、好き+200%、嫌いだと返却。1日1回。下に逆引きあり。',
    'reverse.title': '🔄 プレゼント逆引き',
    'reverse.desc': 'アイテムやタグ（木製・雑草・甲殻など）で誰が好むか確認。',
    'reverse.ph': 'アイテムやタグを入力',
    'reverse.count': '{n} 件',
    'reverse.col1': 'アイテム／タグ',
    'search.ph': 'レシピ・生物・家具・コーデを検索…',
    'hero.eyebrow': '🍑 非公式ファン攻略・図鑑・ツール・カスタマイズ可能',
    'hero.lead': 'レシピ・隣人・生物・花・木・家具・コーデ・コード・デイリーを一つの引き出しに。検索・フィルタ・材料計算・カスタムメモ対応。'
  }
};

const LANG_LABELS = { 'zh-TW':'繁體中文', 'zh-CN':'简体中文', 'en':'English', 'ja':'日本語' };

// 簡易繁→簡對照（常用字，覆蓋 UI 與玩家自訂中文）
const T2S_MAP = {
  '圖鑑':'图鉴','綜':'综','導':'导','覽':'览','頁':'页','篩':'筛','選':'选','級':'级','獲':'获','獲':'获',
  '得':'得','時':'时','間':'间','為':'为','與':'与','從':'从','這':'这','還':'还','會':'会','裡':'里',
  '後':'后','來':'来','對':'对','說':'说','請':'请','開':'开','關':'关','長':'长','頭':'头','點':'点',
  '過':'过','經':'经','發':'发','現':'现','種':'种','類':'类','質':'质','價':'价','錢':'钱','幣':'币',
  '碼':'码','禮':'礼','包':'包','動':'动','態':'态','態':'态','實':'实','際':'际','準':'准','備':'备',
  '註':'注','意':'意','事項':'事项','級':'级','獲':'获','取':'取','途':'途','徑':'径','標':'标','籤':'签',
  '愛':'爱','感':'感','退':'退','回':'回','每':'每','天':'天','位':'位','友':'友','鄰':'邻','居':'居',
  '民':'民','可':'可','送':'送','一':'一','次':'次','禮':'礼','物':'物','輸':'输','入':'入','例':'例',
  '如':'如','木':'木','製':'制','雜':'杂','草':'草','殼':'壳','立':'立','刻':'刻','看':'看','出':'出',
  '誰':'谁','喜':'喜','歡':'欢','反':'反','感':'感','搜':'搜','尋':'寻','全':'全','站':'站','食':'食',
  '譜':'谱','生':'生','物':'物','家':'家','具':'具','穿':'穿','搭':'搭','兌':'兑','換':'换','每':'每',
  '日':'日','清':'清','單':'单','進':'进','度':'度','備':'备','份':'份','還':'还','原':'原','下':'下',
  '載':'载','複':'复','製':'制','刪':'删','除':'除','記':'记','錄':'录','自':'自','訂':'订','新':'新',
  '增':'增','分':'分','類':'类','名':'名','稱':'称','必':'必','填':'填','取':'取','消':'消','儲':'储',
  '存':'存','到':'到','夜':'夜','黑':'黑','紫':'紫','模':'模','式':'式','晝':'昼','白':'白','語':'语',
  '言':'言','繁':'繁','體':'体','中':'中','文':'文','簡':'简','英':'英','日':'日','本':'本','語':'语',
  '偷':'偷','塞':'塞','桃':'桃','桃':'桃','圖':'图','鑑':'鉴'
};
function tradToSimp(str){
  if (!str) return str;
  let out = '';
  for (const ch of String(str)) out += T2S_MAP[ch] || ch;
  // phrase level
  out = out.replace(/圖鑑/g,'图鉴').replace(/綜合/g,'综合').replace(/導覽/g,'导览')
    .replace(/篩選/g,'筛选').replace(/等級/g,'等级').replace(/獲得/g,'获得')
    .replace(/時間/g,'时间').replace(/注意事項/g,'注意事项').replace(/友鄰/g,'友邻')
    .replace(/兌換碼/g,'兑换码').replace(/收集進度/g,'收集进度').replace(/備料/g,'备料')
    .replace(/繁體中文/g,'繁体中文').replace(/簡體中文/g,'简体中文');
  return out;
}

/* 動態資料卡片詞彙（食譜等）── 併入 I18N，隨右上角語言切換 */
const CARD_I18N = {
  'en': {
    'card.mat':'Ingredients', 'card.stamina':'Stamina', 'card.price':'Sell price',
    'card.obtain':'Obtained via', 'card.effect':'Effect', 'card.tool':'Cookware',
    'card.pending':'Data pending', 'card.level':'Chef Lv.',
    'cat.簡單':'Easy', 'cat.招牌':'Signature', 'cat.宴客':'Banquet', 'cat.秘製':'Secret recipe', 'cat.什錦':'Assorted',
    'kind.食譜':'Recipe', 'kind.煮鍋':'Cooking pot', 'kind.烤箱':'Oven', 'kind.榨汁機':'Juicer', 'kind.料理台':'Prep station'
  },
  'zh-CN': {
    'card.mat':'材料', 'card.stamina':'基础体力', 'card.price':'售价', 'card.obtain':'取得',
    'card.effect':'效果', 'card.tool':'厨具', 'card.pending':'资料待补充', 'card.level':'厨师 Lv.',
    'cat.簡單':'简单', 'cat.招牌':'招牌', 'cat.宴客':'宴客', 'cat.秘製':'秘制', 'cat.什錦':'什锦',
    'kind.食譜':'食谱', 'kind.煮鍋':'煮锅', 'kind.烤箱':'烤箱', 'kind.榨汁機':'榨汁机', 'kind.料理台':'料理台'
  },
  'ja': {
    'card.mat':'材料', 'card.stamina':'体力', 'card.price':'売価', 'card.obtain':'入手方法',
    'card.effect':'効果', 'card.tool':'調理器具', 'card.pending':'データ未確認', 'card.level':'シェフ Lv.',
    'cat.簡單':'簡単', 'cat.招牌':'看板', 'cat.宴客':'饗宴', 'cat.秘製':'秘伝',
    'kind.食譜':'レシピ', 'kind.煮鍋':'鍋', 'kind.烤箱':'オーブン', 'kind.榨汁機':'ジューサー'
  }
};
Object.keys(CARD_I18N).forEach(l => { I18N[l] = Object.assign(I18N[l] || {}, CARD_I18N[l]); });


const EXTRA_I18N = {
  'zh-TW': {
    'tab.gather':'桃採素材', 'gather.title':'🍃 桃採素材',
    'gather.sub':'共 37 項：6 種兌換券與活動代幣，加上 31 種純採集材料（木材、礦石、黏著劑與野草／海灘／特殊素材）。不含食譜、農作物、食材與活體動植物。',
    'gather.ph':'搜尋素材名稱、取得地點或用途，例如：原木、礦脈、兌換券',
    'gather.countPrefix':'共', 'gather.countSuffix':'項素材',
    'kind.木材':'木材','kind.礦石':'礦石','kind.黏著劑':'黏著劑','kind.海灘':'海灘','kind.野草':'野草',
    'kind.特殊素材':'特殊素材','kind.食材':'食材','kind.兌換券與活動代幣':'兌換券與活動代幣',
    'kind.定居友鄰':'定居友鄰','kind.工作人員':'工作人員','kind.奇季友鄰':'奇季友鄰','kind.訪客':'訪客',
    'kind.星嶼':'星嶼','kind.常駐商品':'常駐商品','kind.節日活動':'節日活動','kind.成長成就':'成長成就',
    'kind.每日必做':'每日必做','kind.圖鑑總覽':'圖鑑總覽','kind.限時有效':'限時有效','kind.已過期':'已過期',
    'kind.永久有效':'永久有效','kind.百科':'百科','kind.食譜':'食譜','kind.料理台':'料理台',
    'gather.all':'全部', 'tab.shops':'桃價還價雜貨舖', 'tab.achievements':'桃李滿門榮譽榜', 'tab.progress':'桃逃圖鑑'
  },
  'zh-CN': {
    'tab.gather':'桃采素材', 'gather.title':'🍃 桃采素材',
    'gather.sub':'共 37 项：6 种兑换券与活动代币，加上 31 种纯采集材料（木材、矿石、黏着剂与野草／海滩／特殊素材）。不含食谱、农作物、食材与活体动植物。',
    'gather.ph':'搜索素材名称、获取地点或用途，例如：原木、矿脉、兑换券',
    'gather.countPrefix':'共', 'gather.countSuffix':'项素材',
    'kind.木材':'木材','kind.礦石':'矿石','kind.黏著劑':'黏着剂','kind.海灘':'海滩','kind.野草':'野草',
    'kind.特殊素材':'特殊素材','kind.食材':'食材','kind.兌換券與活動代幣':'兑换券与活动代币',
    'kind.定居友鄰':'定居友邻','kind.工作人員':'工作人员','kind.奇季友鄰':'奇季友邻','kind.訪客':'访客',
    'kind.星嶼':'星屿','kind.常駐商品':'常驻商品','kind.節日活動':'节日活动','kind.成長成就':'成长成就',
    'kind.每日必做':'每日必做','kind.圖鑑總覽':'图鉴总览','kind.限時有效':'限时有效','kind.已過期':'已过期',
    'gather.all':'全部', 'tab.shops':'桃价还价杂货铺', 'tab.achievements':'桃李满门荣誉榜', 'tab.progress':'桃逃图鉴'
  },
  'en': {
    'tab.gather':'Gather Materials', 'gather.title':'🍃 Gather Materials',
    'gather.sub':'37 entries: 6 vouchers & event tokens plus 31 pure crafting materials (wood, ore, adhesive, weeds, beach finds, special materials). Recipes, crops, ingredients and living creatures are excluded.',
    'gather.ph':'Search a material, its source or use — e.g. log, ore vein, voucher',
    'gather.countPrefix':'', 'gather.countSuffix':'entries',
    'kind.木材':'Wood','kind.礦石':'Ore','kind.黏著劑':'Adhesive','kind.海灘':'Beach find','kind.野草':'Weed',
    'kind.特殊素材':'Special material','kind.食材':'Ingredient','kind.兌換券與活動代幣':'Voucher / event token',
    'kind.定居友鄰':'Resident neighbor','kind.工作人員':'Staff','kind.奇季友鄰':'Season neighbor','kind.訪客':'Visitor',
    'kind.星嶼':'Star islet','kind.常駐商品':'Regular stock','kind.節日活動':'Festival event','kind.成長成就':'Progression',
    'kind.每日必做':'Daily routine','kind.圖鑑總覽':'Collection','kind.限時有效':'Limited time','kind.已過期':'Expired',
    'kind.永久有效':'Permanent','kind.百科':'Wiki','kind.食譜':'Recipe','kind.料理台':'Prep station',
    'gather.all':'All', 'tab.shops':'General Store', 'tab.achievements':'Honor Roll', 'tab.progress':'Escape Dex'
  },
  'ja': {
    'tab.gather':'素材集め', 'gather.title':'🍃 素材集め',
    'gather.sub':'全 37 件：引換券・イベント通貨 6 種と、純粋な採取素材 31 種（木材・鉱石・接着剤・草花／ビーチ／特殊素材）。レシピ・作物・食材・生物は含みません。',
    'gather.ph':'素材名・入手場所・用途で検索（例：原木、鉱脈、引換券）',
    'gather.countPrefix':'全', 'gather.countSuffix':'件',
    'kind.木材':'木材','kind.礦石':'鉱石','kind.黏著劑':'接着剤','kind.海灘':'ビーチ','kind.野草':'草',
    'kind.特殊素材':'特殊素材','kind.食材':'食材','kind.兌換券與活動代幣':'引換券・イベント通貨',
    'kind.定居友鄰':'住民','kind.工作人員':'スタッフ','kind.奇季友鄰':'季節の友','kind.訪客':'訪問者',
    'kind.星嶼':'星の島','kind.常駐商品':'常時商品','kind.節日活動':'季節イベント','kind.成長成就':'成長実績',
    'kind.每日必做':'デイリー','kind.圖鑑總覽':'図鑑','kind.限時有效':'期間限定','kind.已過期':'期限切れ',
    'gather.all':'すべて', 'tab.shops':'雜貨店', 'tab.achievements':'榮誉榜', 'tab.progress':'図鑑'
  }
};
Object.keys(EXTRA_I18N).forEach(l => { I18N[l] = Object.assign(I18N[l] || {}, EXTRA_I18N[l]); });
Object.assign(I18N['zh-TW']||(I18N['zh-TW']={}),{'recipes.h2':'👨‍🍳 桃醉大廚神 · 🍲 食譜查詢','r2.sub':'關鍵字、廚具、分類、廚師等級、效果、我有材料一次篩到底；還能加入備料計算機。','r2.tool':'廚具','r2.cat':'分類','r2.lv':'廚師等級','r2.effect':'效果','r2.mine':'我有材料','r2.more':'更多'});
Object.assign(I18N['zh-CN']||(I18N['zh-CN']={}),{'recipes.h2':'👨‍🍳 桃醉大厨神 · 🍲 食谱查询','r2.sub':'关键字、厨具、分类、厨师等级、效果、我有材料一次筛到底；还能加入备料计算器。','r2.tool':'厨具','r2.cat':'分类','r2.lv':'厨师等级','r2.effect':'效果','r2.mine':'我有材料','r2.more':'更多'});
Object.assign(I18N['en']||(I18N['en']={}),{'recipes.h2':'👨‍🍳 Master Peach Chef · 🍲 Recipe Finder','r2.sub':'Filter by keyword, cookware, dish type, chef level, effect and your pantry — then add dishes to the prep calculator.','r2.tool':'Cookware','r2.cat':'Dish type','r2.lv':'Chef level','r2.effect':'Effect','r2.mine':'My ingredients','r2.more':'More'});
Object.assign(I18N['ja']||(I18N['ja']={}),{'recipes.h2':'👨‍🍳 桃酔シェフ · 🍲 レシピ検索','r2.sub':'キーワード・調理器具・分類・シェフレベル・効果・手持ち食材で一度に絞り込み。仕込み計算機にも追加できます。','r2.tool':'調理器具','r2.cat':'分類','r2.lv':'シェフLv','r2.effect':'効果','r2.mine':'手持ち食材','r2.more':'その他'});



/* ---- Runtime label dictionary for filter chips (keeps data-v in zh-TW) ---- */
const LABEL_I18N = {
  'zh-TW': {},
  'zh-CN': {
    '全部':'全部','不限':'不限','清空所有已選標籤':'清空所有已选标签','↺ 清空所有已選標籤':'↺ 清空所有已选标签',
    '煮鍋':'煮锅','烤箱':'烤箱','榨汁機':'榨汁机','料理台':'料理台','通用':'通用',
    '簡單':'简单','招牌':'招牌','宴客':'宴客','秘製':'秘制','祕製':'秘制','什錦':'什锦','奇蹟':'奇迹',
    '大力敲伐':'大力敲伐','大力播灑':'大力播洒','快速翻土':'快速翻土','輕盈潛行':'轻盈潜行','釣魚之力':'钓鱼之力','快樂傳遞':'快乐传递','神祕的味道':'神秘的味道',
    '只看特優（紫）':'只看特优（紫）','只看頂級（金）':'只看顶级（金）','隨機推薦料理':'随机推荐料理',
    '更多食材':'更多食材','預設排序':'默认排序','體力 高 → 低':'体力 高 → 低','體力 低 → 高':'体力 低 → 高',
    '售價 高 → 低':'售价 高 → 低','售價 低 → 高':'售价 低 → 高','廚師等級 低 → 高':'厨师等级 低 → 高',
    '共':'共','道料理':'道料理','魚類':'鱼类','昆蟲':'昆虫','趕海生物':'赶海生物','金色品質':'金色品质','紫色品質':'紫色品质','白色品質':'白色品质',
    '河流':'河流','近海':'近海','潮間帶':'潮间带','瀑布下':'瀑布下','山地湖泊':'山地湖泊','平原湖泊':'平原湖泊',
    '空中':'空中','地上':'地上','樹木':'树木','花叢':'花丛','草地':'草地','私隱聲明':'隐私声明',
    '最後更新時間（香港時間）':'最后更新时间（香港时间）',
    '非生物／食材／食譜才會進百科':'非生物／食材／食谱才会进百科',
    '小麥':'小麦','水果類':'水果类','蔬菜類':'蔬菜类','奶':'奶','穀物':'谷物','稻米':'稻米','魚':'鱼','肉':'肉','菇類':'菇类','番茄':'番茄','蛋':'蛋','海鮮':'海鲜','素菜/葷菜':'素菜/荤菜','貝類':'贝类','馬鈴薯':'马铃薯','辣椒':'辣椒',
    '竹筍':'竹笋','龍蝦':'龙虾','蝦':'虾','蟹類':'蟹类','胡蘿蔔':'胡萝卜','大蒜':'大蒜','鳳梨':'凤梨','草莓':'草莓','黃色水果':'黄色水果','紅色水果':'红色水果','黃瓜':'黄瓜','甜瓜':'甜瓜','鮮花':'鲜花','捲心菜':'卷心菜','淡水魚':'淡水鱼','藍莓':'蓝莓','茄子':'茄子','蘋果':'苹果','芒果':'芒果','海魚':'海鱼','無固定食材':'无固定食材','綠色水果':'绿色水果','海膽':'海胆','綠色蔬菜':'绿色蔬菜',
    '烹飪備料計算機':'烹饪备料计算机','清空備料':'清空备料','道':'道',
    '搜尋料理名稱或材料，例如：番茄、蛋糕、龍蝦':'搜索料理名称或材料，例如：番茄、蛋糕、龙虾',
    '食譜名錄與材料、體力、效果為站內整理；未公開數值以遊戲內為準。':'食谱名录与材料、体力、效果为站内整理；未公开数值以游戏内为准。',
    '全部友鄰':'全部友邻','金色':'金色','紫色':'紫色','白色':'白色','特等':'特等','珍稀':'珍稀','普通':'普通'
  },
  'en': {
    '全部':'All','不限':'Any','清空所有已選標籤':'Clear All Filters','↺ 清空所有已選標籤':'↺ Clear All Filters',
    '煮鍋':'Pot','烤箱':'Oven','榨汁機':'Juicer','料理台':'Counter','通用':'Any',
    '簡單':'Simple','招牌':'Signature','宴客':'Banquet','秘製':'Secret','祕製':'Secret','什錦':'Mixed','奇蹟':'Miracle',
    '大力敲伐':'Heavy Chop','大力播灑':'Heavy Water','快速翻土':'Quick Till','輕盈潛行':'Light Sneak','釣魚之力':'Fishing Power','快樂傳遞':'Joy Share','神祕的味道':'Mystery Taste',
    '只看特優（紫）':'💜 Purple only','只看頂級（金）':'💛 Gold only','隨機推薦料理':'🎲 Random recipe',
    '更多食材':'More ingredients','預設排序':'Default sort','體力 高 → 低':'Stamina high→low','體力 低 → 高':'Stamina low→high',
    '售價 高 → 低':'Price high→low','售價 低 → 高':'Price low→high','廚師等級 低 → 高':'Chef level low→high',
    '共':'','道料理':'recipes','魚類':'Fish','昆蟲':'Insects','趕海生物':'Tide creatures','金色品質':'Gold','紫色品質':'Purple','白色品質':'White',
    '河流':'River','近海':'Near sea','潮間帶':'Intertidal','瀑布下':'Under waterfall','山地湖泊':'Mountain lake','平原湖泊':'Plains lake',
    '空中':'Air','地上':'Ground','樹木':'Trees','花叢':'Flower bed','草地':'Grass','私隱聲明':'Privacy Policy',
    '最後更新時間（香港時間）':'Last Updated (HKT)',
    '非生物／食材／食譜才會進百科':'Non-creatures / ingredients / recipes go into Peach Wiki',
    '小麥':'Wheat','水果類':'Fruits','蔬菜類':'Veggies','奶':'Milk','穀物':'Grains','稻米':'Rice','魚':'Fish','肉':'Meat','菇類':'Mushrooms','番茄':'Tomato','蛋':'Egg','海鮮':'Seafood','素菜/葷菜':'Veg/Meat','貝類':'Shellfish','馬鈴薯':'Potato','辣椒':'Chili',
    '竹筍':'Bamboo shoot','龍蝦':'Lobster','蝦':'Shrimp','蟹類':'Crab','胡蘿蔔':'Carrot','大蒜':'Garlic','鳳梨':'Pineapple','草莓':'Strawberry','黃色水果':'Yellow fruit','紅色水果':'Red fruit','黃瓜':'Cucumber','甜瓜':'Melon','鮮花':'Flower','捲心菜':'Cabbage','淡水魚':'Freshwater fish','藍莓':'Blueberry','茄子':'Eggplant','蘋果':'Apple','芒果':'Mango','海魚':'Sea fish','無固定食材':'Any ingredient','綠色水果':'Green fruit','海膽':'Urchin','綠色蔬菜':'Green veg',
    '烹飪備料計算機':'Cooking Prep Calculator','清空備料':'Clear prep','道':'',
    '搜尋料理名稱或材料，例如：番茄、蛋糕、龍蝦':'Search dish or ingredient, e.g. tomato, cake, lobster',
    '食譜名錄與材料、體力、效果為站內整理；未公開數值以遊戲內為準。':'Recipe names, mats, stamina and effects are compiled in-site; unpublished values follow the game.',
    '全部友鄰':'All neighbors','金色':'Gold','紫色':'Purple','白色':'White','特等':'Premium','珍稀':'Rare','普通':'Common',
    '💜 只看特優（紫）':'💜 Purple only','💛 只看頂級（金）':'💛 Gold only','🎲 隨機推薦料理':'🎲 Random recipe'
  },
  'ja': {
    '全部':'すべて','不限':'指定なし','清空所有已選標籤':'フィルターをリセット','↺ 清空所有已選標籤':'↺ フィルターをリセット',
    '煮鍋':'鍋','烤箱':'オーブン','榨汁機':'ジューサー','料理台':'調理台','通用':'共通',
    '簡單':'簡単','招牌':'看板','宴客':'おもてなし','秘製':'秘伝','祕製':'秘伝','什錦':'ミックス','奇蹟':'奇跡',
    '大力敲伐':'力強い伐採','大力播灑':'力強い水やり','快速翻土':'素早い耕し','輕盈潛行':'軽い忍び足','釣魚之力':'釣りの力','快樂傳遞':'喜びを届ける','神祕的味道':'神秘の味',
    '只看特優（紫）':'紫のみ','只看頂級（金）':'金のみ','隨機推薦料理':'ランダム料理',
    '更多食材':'食材をもっと','預設排序':'標準並び','體力 高 → 低':'スタミナ 高→低','體力 低 → 高':'スタミナ 低→高',
    '售價 高 → 低':'売価 高→低','售價 低 → 高':'売価 低→高','廚師等級 低 → 高':'料理Lv 低→高',
    '共':'','道料理':'品','魚類':'魚','昆蟲':'昆虫','趕海生物':'潮干狩り','金色品質':'金色','紫色品質':'紫色','白色品質':'白色',
    '河流':'川','近海':'近海','潮間帶':'潮間帯','瀑布下':'滝つぼ','山地湖泊':'山地の湖','平原湖泊':'平野の湖',
    '空中':'空中','地上':'地上','樹木':'木','花叢':'花畑','草地':'草地','私隱聲明':'プライバシーポリシー',
    '最後更新時間（香港時間）':'最終更新（香港時間）',
    '非生物／食材／食譜才會進百科':'生物以外／食材／レシピは百科へ',
    '小麥':'小麦','水果類':'果物類','蔬菜類':'野菜類','奶':'乳','穀物':'穀物','稻米':'米','魚':'魚','肉':'肉','菇類':'キノコ','番茄':'トマト','蛋':'卵','海鮮':'海鮮','素菜/葷菜':'菜/肉','貝類':'貝','馬鈴薯':'じゃがいも','辣椒':'唐辛子',
    '竹筍':'たけのこ','龍蝦':'ロブスター','蝦':'エビ','蟹類':'カニ','胡蘿蔔':'にんじん','大蒜':'にんにく','鳳梨':'パイナップル','草莓':'いちご','黃色水果':'黄色い果物','紅色水果':'赤い果物','黃瓜':'きゅうり','甜瓜':'メロン','鮮花':'花','捲心菜':'キャベツ','淡水魚':'淡水魚','藍莓':'ブルーベリー','茄子':'なす','蘋果':'りんご','芒果':'マンゴー','海魚':'海の魚','無固定食材':'指定なし','綠色水果':'緑の果物','海膽':'ウニ','綠色蔬菜':'緑の野菜',
    '烹飪備料計算機':'料理の準備計算機','清空備料':'準備をクリア','道':'',
    '搜尋料理名稱或材料，例如：番茄、蛋糕、龍蝦':'料理名や材料で検索（例：トマト、ケーキ、ロブスター）',
    '食譜名錄與材料、體力、效果為站內整理；未公開數值以遊戲內為準。':'レシピ名・材料・スタミナ・効果は当サイト整理。未公開数値はゲーム内に準拠。',
    '全部友鄰':'すべての住民','金色':'金色','紫色':'紫色','白色':'白色','特等':'特等','珍稀':'珍しい','普通':'普通',
    '💜 只看特優（紫）':'💜 紫のみ','💛 只看頂級（金）':'💛 金のみ','🎲 隨機推薦料理':'🎲 ランダム'
  }
};
// zh-TW identity
Object.keys(LABEL_I18N.en).forEach(function(k){ LABEL_I18N['zh-TW'][k] = k; });

function L(text){
  if (text == null || text === '') return '';
  const lang = (typeof state !== 'undefined' && state.lang) ? state.lang : 'zh-TW';
  const dict = LABEL_I18N[lang] || LABEL_I18N['zh-TW'];
  if (dict[text] != null) return dict[text];
  // strip leading emoji/symbols for lookup
  const m = String(text).match(/^([💜💛🎲↺\s]*)(.+)$/);
  if (m && dict[m[2]] != null) return (m[1] || '') + dict[m[2]];
  // fall through to GAME_TERMS / simplified
  if (typeof tTerms === 'function') return tTerms(text);
  return text;
}
window.L = L;
window.LABEL_I18N = LABEL_I18N;


function t(key, vars){
  const lang = state.lang || 'zh-TW';
  const dict = I18N[lang] || I18N['zh-TW'];
  let s = dict[key] || I18N['zh-TW'][key] || key;
  if (vars) Object.keys(vars).forEach(k => { s = s.replace('{'+k+'}', vars[k]); });
  return s;
}
const T = t;   // 別名：卡片與篩選器統一呼叫

/* 額外：NPC 與食譜名稱／關鍵欄位翻譯表（繁→簡／英／日） */
var NPC_NAME_I18N = {
  "蠻蠻": {"zh-CN":"蠻蠻","en":"Manman","ja":"蠻蠻"},
  "綿朵莉": {"zh-CN":"绵朵莉","en":"Miandoli","ja":"綿朵莉"},
  "熱貝爾": {"zh-CN":"热贝爾","en":"Reber","ja":"熱貝爾"},
  "伊佐奇": {"zh-CN":"伊佐奇","en":"Isaki","ja":"伊佐奇"},
  "雲果": {"zh-CN":"云果","en":"Yunguo","ja":"雲果"},
  "多傑朗": {"zh-CN":"多傑朗","en":"Dozeran","ja":"多傑朗"},
  "薩飛里": {"zh-CN":"薩飞里","en":"Safiri","ja":"薩飛里"},
  "哈佩諾": {"zh-CN":"哈佩诺","en":"Hapeno","ja":"哈佩諾"},
  "緹卡": {"zh-CN":"缇卡","en":"Tika","ja":"緹卡"},
  "鶴玉": {"zh-CN":"鹤玉","en":"Heyu","ja":"鶴玉"},
  "納蕾娜": {"zh-CN":"纳蕾娜","en":"Narena","ja":"納蕾娜"},
  "幻雪": {"zh-CN":"幻雪","en":"Huansue","ja":"幻雪"},
  "莫白": {"zh-CN":"莫白","en":"Mobai","ja":"莫白"},
  "艾莎莎尼": {"zh-CN":"艾莎莎尼","en":"Aishasani","ja":"艾莎莎尼"},
  "格連": {"zh-CN":"格連","en":"Glen","ja":"格連"},
  "墨爾斯": {"zh-CN":"墨爾斯","en":"Mors","ja":"墨爾斯"}
};

var RECIPE_NAME_I18N = {
  "三色果米製糕點": {"zh-CN":"三色果米製糕点","en":"三色果米製糕點","ja":"三色果米製糕點"},
  "三色蔬焗飯": {"zh-CN":"三色蔬焗饭","en":"三色蔬焗飯","ja":"三色蔬焗飯"},
  "健康金玉沙拉": {"zh-CN":"健康金玉沙拉","en":"健康金玉沙拉","ja":"健康金玉沙拉"},
  "冬蟲夏草煲": {"zh-CN":"冬虫夏草煲","en":"冬蟲夏草煲","ja":"冬蟲夏草煲"},
  "刺鍋海膽蒸蛋": {"zh-CN":"刺锅海膽蒸蛋","en":"刺鍋海膽蒸蛋","ja":"刺鍋海膽蒸蛋"},
  "卡拉紅醬燉肉": {"zh-CN":"卡拉紅酱炖肉","en":"卡拉紅醬燉肉","ja":"卡拉紅醬燉肉"},
  "原香醇麥蛋糕": {"zh-CN":"原香醇麥蛋糕","en":"原香醇麥蛋糕","ja":"原香醇麥蛋糕"},
  "和煦花果茶": {"zh-CN":"和煦花果茶","en":"和煦花果茶","ja":"和煦花果茶"},
  "四季蔬果湯": {"zh-CN":"四季蔬果汤","en":"四季蔬果湯","ja":"四季蔬果湯"},
  "地三鮮": {"zh-CN":"地三鲜","en":"地三鮮","ja":"地三鮮"},
  "塔法果昔": {"zh-CN":"塔法果昔","en":"塔法果昔","ja":"塔法果昔"},
  "外婆菜飯": {"zh-CN":"外婆菜饭","en":"外婆菜飯","ja":"外婆菜飯"},
  "多彩萃蔬汁": {"zh-CN":"多彩萃蔬汁","en":"多彩萃蔬汁","ja":"多彩萃蔬汁"},
  "多果流彩撈飯": {"zh-CN":"多果流彩撈饭","en":"多果流彩撈飯","ja":"多果流彩撈飯"},
  "夢幻三仙過海魚": {"zh-CN":"梦幻三仙过海鱼","en":"夢幻三仙過海魚","ja":"夢幻三仙過海魚"},
  "夢幻什錦燒烤": {"zh-CN":"梦幻什錦燒烤","en":"夢幻什錦燒烤","ja":"夢幻什錦燒烤"},
  "夢幻什錦砂鍋": {"zh-CN":"梦幻什錦砂锅","en":"夢幻什錦砂鍋","ja":"夢幻什錦砂鍋"},
  "夢幻什錦飲品": {"zh-CN":"梦幻什錦飲品","en":"夢幻什錦飲品","ja":"夢幻什錦飲品"},
  "夢幻全家福塔可": {"zh-CN":"梦幻全家福塔可","en":"夢幻全家福塔可","ja":"夢幻全家福塔可"},
  "夢幻奇蹟蒜龍蝦": {"zh-CN":"梦幻奇蹟蒜龙蝦","en":"夢幻奇蹟蒜龍蝦","ja":"夢幻奇蹟蒜龍蝦"},
  "夢幻捲心仙春捲": {"zh-CN":"梦幻捲心仙春捲","en":"夢幻捲心仙春捲","ja":"夢幻捲心仙春捲"},
  "夢幻星莓漫遊派": {"zh-CN":"梦幻星莓漫游派","en":"夢幻星莓漫遊派","ja":"夢幻星莓漫遊派"},
  "夢幻水果烤蝦拼盤": {"zh-CN":"梦幻水果烤蝦拼盘","en":"夢幻水果烤蝦拼盤","ja":"夢幻水果烤蝦拼盤"},
  "夢幻流心火蛋糕": {"zh-CN":"梦幻流心火蛋糕","en":"夢幻流心火蛋糕","ja":"夢幻流心火蛋糕"},
  "夢幻流心鳳梨塔": {"zh-CN":"梦幻流心鳳梨塔","en":"夢幻流心鳳梨塔","ja":"夢幻流心鳳梨塔"},
  "夢幻海岸蝦魚筵": {"zh-CN":"梦幻海岸蝦鱼筵","en":"夢幻海岸蝦魚筵","ja":"夢幻海岸蝦魚筵"},
  "夢幻海膽叢林筵": {"zh-CN":"梦幻海膽叢林筵","en":"夢幻海膽叢林筵","ja":"夢幻海膽叢林筵"},
  "夢幻海貝海鮮燴": {"zh-CN":"梦幻海贝海鲜燴","en":"夢幻海貝海鮮燴","ja":"夢幻海貝海鮮燴"},
  "夢幻熗爆辣鮮飯": {"zh-CN":"梦幻熗爆辣鲜饭","en":"夢幻熗爆辣鮮飯","ja":"夢幻熗爆辣鮮飯"},
  "夢幻甜瓜莓夢汁": {"zh-CN":"梦幻甜瓜莓梦汁","en":"夢幻甜瓜莓夢汁","ja":"夢幻甜瓜莓夢汁"},
  "夢幻番茄湯麵": {"zh-CN":"梦幻番茄汤面","en":"夢幻番茄湯麵","ja":"夢幻番茄湯麵"},
  "夢幻百香溢滿杯": {"zh-CN":"梦幻百香溢滿杯","en":"夢幻百香溢滿杯","ja":"夢幻百香溢滿杯"},
  "夢幻胡蘿蔔濃湯": {"zh-CN":"梦幻胡蘿蔔濃汤","en":"夢幻胡蘿蔔濃湯","ja":"夢幻胡蘿蔔濃湯"},
  "夢幻舒身沙拉": {"zh-CN":"梦幻舒身沙拉","en":"夢幻舒身沙拉","ja":"夢幻舒身沙拉"},
  "夢幻茄鯗丸子宴": {"zh-CN":"梦幻茄鯗丸子宴","en":"夢幻茄鯗丸子宴","ja":"夢幻茄鯗丸子宴"},
  "夢幻草莓奶油蛋糕": {"zh-CN":"梦幻草莓奶油蛋糕","en":"夢幻草莓奶油蛋糕","ja":"夢幻草莓奶油蛋糕"},
  "夢幻蒜蓉海鮮咖哩": {"zh-CN":"梦幻蒜蓉海鲜咖哩","en":"夢幻蒜蓉海鮮咖哩","ja":"夢幻蒜蓉海鮮咖哩"},
  "夢幻蒜辣蟹肉煲": {"zh-CN":"梦幻蒜辣蟹肉煲","en":"夢幻蒜辣蟹肉煲","ja":"夢幻蒜辣蟹肉煲"},
  "夢幻衝擊馬鈴薯派": {"zh-CN":"梦幻衝擊馬鈴薯派","en":"夢幻衝擊馬鈴薯派","ja":"夢幻衝擊馬鈴薯派"},
  "夢幻金玉滿堂飯": {"zh-CN":"梦幻金玉滿堂饭","en":"夢幻金玉滿堂飯","ja":"夢幻金玉滿堂飯"},
  "夢幻錦繡香蔬宴": {"zh-CN":"梦幻錦繡香蔬宴","en":"夢幻錦繡香蔬宴","ja":"夢幻錦繡香蔬宴"},
  "夢幻雙色升魚筵": {"zh-CN":"梦幻雙色升鱼筵","en":"夢幻雙色升魚筵","ja":"夢幻雙色升魚筵"},
  "夢幻魚鮮壽司": {"zh-CN":"梦幻鱼鲜壽司","en":"夢幻魚鮮壽司","ja":"夢幻魚鮮壽司"},
  "夢幻麥千層漢堡": {"zh-CN":"梦幻麥千層漢堡","en":"夢幻麥千層漢堡","ja":"夢幻麥千層漢堡"},
  "天然沙拉": {"zh-CN":"天然沙拉","en":"天然沙拉","ja":"天然沙拉"},
  "奇蹟盛宴串炸碗": {"zh-CN":"奇蹟盛宴串炸碗","en":"奇蹟盛宴串炸碗","ja":"奇蹟盛宴串炸碗"},
  "奇蹟盛宴大串燒": {"zh-CN":"奇蹟盛宴大串燒","en":"奇蹟盛宴大串燒","ja":"奇蹟盛宴大串燒"},
  "奇蹟盛宴大鍋燉": {"zh-CN":"奇蹟盛宴大锅炖","en":"奇蹟盛宴大鍋燉","ja":"奇蹟盛宴大鍋燉"},
  "奇蹟盛宴暢飲桶": {"zh-CN":"奇蹟盛宴暢飲桶","en":"奇蹟盛宴暢飲桶","ja":"奇蹟盛宴暢飲桶"},
  "奇蹟盛宴極火炒": {"zh-CN":"奇蹟盛宴極火炒","en":"奇蹟盛宴極火炒","ja":"奇蹟盛宴極火炒"},
  "奇蹟盛宴瓦罐湯": {"zh-CN":"奇蹟盛宴瓦罐汤","en":"奇蹟盛宴瓦罐湯","ja":"奇蹟盛宴瓦罐湯"},
  "奇蹟盛宴甜點塔": {"zh-CN":"奇蹟盛宴甜点塔","en":"奇蹟盛宴甜點塔","ja":"奇蹟盛宴甜點塔"},
  "奇蹟盛宴豐年飯": {"zh-CN":"奇蹟盛宴丰年饭","en":"奇蹟盛宴豐年飯","ja":"奇蹟盛宴豐年飯"},
  "家常什錦燒烤": {"zh-CN":"家常什錦燒烤","en":"家常什錦燒烤","ja":"家常什錦燒烤"},
  "家常什錦砂鍋": {"zh-CN":"家常什錦砂锅","en":"家常什錦砂鍋","ja":"家常什錦砂鍋"},
  "家常什錦飲品": {"zh-CN":"家常什錦飲品","en":"家常什錦飲品","ja":"家常什錦飲品"},
  "年有餘慶羹": {"zh-CN":"年有余慶羹","en":"年有餘慶羹","ja":"年有餘慶羹"},
  "年糕蔬菇麵": {"zh-CN":"年糕蔬菇面","en":"年糕蔬菇麵","ja":"年糕蔬菇麵"},
  "恬恬米果釀": {"zh-CN":"恬恬米果釀","en":"恬恬米果釀","ja":"恬恬米果釀"},
  "恰卡拉卡貝羹": {"zh-CN":"恰卡拉卡贝羹","en":"恰卡拉卡貝羹","ja":"恰卡拉卡貝羹"},
  "慶祝時刻蛋糕": {"zh-CN":"慶祝时刻蛋糕","en":"慶祝時刻蛋糕","ja":"慶祝時刻蛋糕"},
  "拾貝粥": {"zh-CN":"拾贝粥","en":"拾貝粥","ja":"拾貝粥"},
  "握魚大手卷": {"zh-CN":"握鱼大手卷","en":"握魚大手卷","ja":"握魚大手卷"},
  "斑斕桃包": {"zh-CN":"斑斕桃包","en":"斑斕桃包","ja":"斑斕桃包"},
  "新春水餃": {"zh-CN":"新春水餃","en":"新春水餃","ja":"新春水餃"},
  "新春湯圓": {"zh-CN":"新春汤圓","en":"新春湯圓","ja":"新春湯圓"},
  "時蔬燒烤派對": {"zh-CN":"时蔬燒烤派對","en":"時蔬燒烤派對","ja":"時蔬燒烤派對"},
  "時魚湯": {"zh-CN":"时鱼汤","en":"時魚湯","ja":"時魚湯"},
  "晶彩蒸魚飯": {"zh-CN":"晶彩蒸鱼饭","en":"晶彩蒸魚飯","ja":"晶彩蒸魚飯"},
  "暖暖陽湯麵": {"zh-CN":"暖暖陽汤面","en":"暖暖陽湯麵","ja":"暖暖陽湯麵"},
  "果味爆米花": {"zh-CN":"果味爆米花","en":"果味爆米花","ja":"果味爆米花"},
  "果蔬沙拉": {"zh-CN":"果蔬沙拉","en":"果蔬沙拉","ja":"果蔬沙拉"},
  "果酥烤魚": {"zh-CN":"果酥烤鱼","en":"果酥烤魚","ja":"果酥烤魚"},
  "果香魚壺": {"zh-CN":"果香鱼壶","en":"果香魚壺","ja":"果香魚壺"},
  "樹果一號派對": {"zh-CN":"樹果一号派對","en":"樹果一號派對","ja":"樹果一號派對"},
  "橙香桃包": {"zh-CN":"橙香桃包","en":"橙香桃包","ja":"橙香桃包"},
  "沁涼水果麵": {"zh-CN":"沁涼水果面","en":"沁涼水果麵","ja":"沁涼水果麵"},
  "海岸風情串燒": {"zh-CN":"海岸风情串燒","en":"海岸風情串燒","ja":"海岸風情串燒"},
  "海燴焗飯": {"zh-CN":"海燴焗饭","en":"海燴焗飯","ja":"海燴焗飯"},
  "海膽龍蝦湯": {"zh-CN":"海膽龙蝦汤","en":"海膽龍蝦湯","ja":"海膽龍蝦湯"},
  "海鮮粥": {"zh-CN":"海鲜粥","en":"海鮮粥","ja":"海鮮粥"},
  "湯汁番茄魚": {"zh-CN":"汤汁番茄鱼","en":"湯汁番茄魚","ja":"湯汁番茄魚"},
  "滿滿大燴菜": {"zh-CN":"滿滿大燴菜","en":"滿滿大燴菜","ja":"滿滿大燴菜"},
  "漫香果麥奶": {"zh-CN":"漫香果麥奶","en":"漫香果麥奶","ja":"漫香果麥奶"},
  "潮汐優格": {"zh-CN":"潮汐优格","en":"潮汐優格","ja":"潮汐優格"},
  "火龍果芒酪酪": {"zh-CN":"火龙果芒酪酪","en":"火龍果芒酪酪","ja":"火龍果芒酪酪"},
  "炒蟹貝": {"zh-CN":"炒蟹贝","en":"炒蟹貝","ja":"炒蟹貝"},
  "炒鮮蔬": {"zh-CN":"炒鲜蔬","en":"炒鮮蔬","ja":"炒鮮蔬"},
  "炙魚烤蝦貝": {"zh-CN":"炙鱼烤蝦贝","en":"炙魚烤蝦貝","ja":"炙魚烤蝦貝"},
  "烈火蘿蘿": {"zh-CN":"烈火蘿蘿","en":"烈火蘿蘿","ja":"烈火蘿蘿"},
  "烤米布丁": {"zh-CN":"烤米布丁","en":"烤米布丁","ja":"烤米布丁"},
  "無限捲心暖湯鍋": {"zh-CN":"無限捲心暖汤锅","en":"無限捲心暖湯鍋","ja":"無限捲心暖湯鍋"},
  "熾汁多果串燒": {"zh-CN":"熾汁多果串燒","en":"熾汁多果串燒","ja":"熾汁多果串燒"},
  "獨角仙米麵包": {"zh-CN":"獨角仙米面包","en":"獨角仙米麵包","ja":"獨角仙米麵包"},
  "珍稀什錦燒烤": {"zh-CN":"珍稀什錦燒烤","en":"珍稀什錦燒烤","ja":"珍稀什錦燒烤"},
  "珍稀什錦砂鍋": {"zh-CN":"珍稀什錦砂锅","en":"珍稀什錦砂鍋","ja":"珍稀什錦砂鍋"},
  "珍稀什錦飲品": {"zh-CN":"珍稀什錦飲品","en":"珍稀什錦飲品","ja":"珍稀什錦飲品"},
  "珍蔬麥飲": {"zh-CN":"珍蔬麥飲","en":"珍蔬麥飲","ja":"珍蔬麥飲"},
  "珍蟹醃篤鮮": {"zh-CN":"珍蟹醃篤鲜","en":"珍蟹醃篤鮮","ja":"珍蟹醃篤鮮"},
  "琉璃水果派": {"zh-CN":"琉璃水果派","en":"琉璃水果派","ja":"琉璃水果派"},
  "甘蔬米酪": {"zh-CN":"甘蔬米酪","en":"甘蔬米酪","ja":"甘蔬米酪"},
  "甜瓜珍色花茶": {"zh-CN":"甜瓜珍色花茶","en":"甜瓜珍色花茶","ja":"甜瓜珍色花茶"},
  "甜餅果茶": {"zh-CN":"甜餅果茶","en":"甜餅果茶","ja":"甜餅果茶"},
  "田園蔬薈披薩": {"zh-CN":"田園蔬薈披薩","en":"田園蔬薈披薩","ja":"田園蔬薈披薩"},
  "番筍紅宋湯": {"zh-CN":"番筍紅宋汤","en":"番筍紅宋湯","ja":"番筍紅宋湯"},
  "番茄炸魚披薩": {"zh-CN":"番茄炸鱼披薩","en":"番茄炸魚披薩","ja":"番茄炸魚披薩"},
  "番茄烤薯餅": {"zh-CN":"番茄烤薯餅","en":"番茄烤薯餅","ja":"番茄烤薯餅"},
  "番茄龍蝦湯": {"zh-CN":"番茄龙蝦汤","en":"番茄龍蝦湯","ja":"番茄龍蝦湯"},
  "百果甜甜圈": {"zh-CN":"百果甜甜圈","en":"百果甜甜圈","ja":"百果甜甜圈"},
  "神祕的果汁": {"zh-CN":"神祕的果汁","en":"神祕的果汁","ja":"神祕的果汁"},
  "神祕的烘焙": {"zh-CN":"神祕的烘焙","en":"神祕的烘焙","ja":"神祕的烘焙"},
  "神祕的茶": {"zh-CN":"神祕的茶","en":"神祕的茶","ja":"神祕的茶"},
  "神祕的菜": {"zh-CN":"神祕的菜","en":"神祕的菜","ja":"神祕的菜"},
  "禾夏果一杯": {"zh-CN":"禾夏果一杯","en":"禾夏果一杯","ja":"禾夏果一杯"},
  "禾夏果米釀": {"zh-CN":"禾夏果米釀","en":"禾夏果米釀","ja":"禾夏果米釀"},
  "禾夏米麥奶": {"zh-CN":"禾夏米麥奶","en":"禾夏米麥奶","ja":"禾夏米麥奶"},
  "穀物粥": {"zh-CN":"穀物粥","en":"穀物粥","ja":"穀物粥"},
  "竹香蘋果冰": {"zh-CN":"竹香蘋果冰","en":"竹香蘋果冰","ja":"竹香蘋果冰"},
  "紅穗絳桃包": {"zh-CN":"紅穗絳桃包","en":"紅穗絳桃包","ja":"紅穗絳桃包"},
  "絢爛果汁": {"zh-CN":"絢爛果汁","en":"絢爛果汁","ja":"絢爛果汁"},
  "綜合海鮮麵": {"zh-CN":"綜合海鲜面","en":"綜合海鮮麵","ja":"綜合海鮮麵"},
  "綿綿麥奶": {"zh-CN":"綿綿麥奶","en":"綿綿麥奶","ja":"綿綿麥奶"},
  "羊羊得意糕": {"zh-CN":"羊羊得意糕","en":"羊羊得意糕","ja":"羊羊得意糕"},
  "美味海風披薩": {"zh-CN":"美味海风披薩","en":"美味海風披薩","ja":"美味海風披薩"},
  "肉餅蒸蛋": {"zh-CN":"肉餅蒸蛋","en":"肉餅蒸蛋","ja":"肉餅蒸蛋"},
  "胡蘿蔔燉肉": {"zh-CN":"胡蘿蔔炖肉","en":"胡蘿蔔燉肉","ja":"胡蘿蔔燉肉"},
  "花果罐罐奶": {"zh-CN":"花果罐罐奶","en":"花果罐罐奶","ja":"花果罐罐奶"},
  "花香蜜瓜派": {"zh-CN":"花香蜜瓜派","en":"花香蜜瓜派","ja":"花香蜜瓜派"},
  "茄茄擂椒飯": {"zh-CN":"茄茄擂椒饭","en":"茄茄擂椒飯","ja":"茄茄擂椒飯"},
  "草莓奶油蛋糕": {"zh-CN":"草莓奶油蛋糕","en":"草莓奶油蛋糕","ja":"草莓奶油蛋糕"},
  "莎莎醬辣捲餅": {"zh-CN":"莎莎酱辣捲餅","en":"莎莎醬辣捲餅","ja":"莎莎醬辣捲餅"},
  "莓果拌拌碗": {"zh-CN":"莓果拌拌碗","en":"莓果拌拌碗","ja":"莓果拌拌碗"},
  "莓莓花乳": {"zh-CN":"莓莓花乳","en":"莓莓花乳","ja":"莓莓花乳"},
  "菌菇湯": {"zh-CN":"菌菇汤","en":"菌菇湯","ja":"菌菇湯"},
  "菌菇鮮魚羹": {"zh-CN":"菌菇鲜鱼羹","en":"菌菇鮮魚羹","ja":"菌菇鮮魚羹"},
  "菠香煨魚串": {"zh-CN":"菠香煨鱼串","en":"菠香煨魚串","ja":"菠香煨魚串"},
  "蒜香流心奶油麵包": {"zh-CN":"蒜香流心奶油面包","en":"蒜香流心奶油麵包","ja":"蒜香流心奶油麵包"},
  "蒸海鮮": {"zh-CN":"蒸海鲜","en":"蒸海鮮","ja":"蒸海鮮"},
  "蔬山馬鈴薯泥": {"zh-CN":"蔬山馬鈴薯泥","en":"蔬山馬鈴薯泥","ja":"蔬山馬鈴薯泥"},
  "蔬食風烤魚": {"zh-CN":"蔬食风烤鱼","en":"蔬食風烤魚","ja":"蔬食風烤魚"},
  "蕈菇果蔬串燒": {"zh-CN":"蕈菇果蔬串燒","en":"蕈菇果蔬串燒","ja":"蕈菇果蔬串燒"},
  "薑餅曲奇": {"zh-CN":"薑餅曲奇","en":"薑餅曲奇","ja":"薑餅曲奇"},
  "藍莓厚乳鬆餅": {"zh-CN":"藍莓厚乳鬆餅","en":"藍莓厚乳鬆餅","ja":"藍莓厚乳鬆餅"},
  "藍莓桃包": {"zh-CN":"藍莓桃包","en":"藍莓桃包","ja":"藍莓桃包"},
  "裹裹蝦炸魚": {"zh-CN":"裹裹蝦炸鱼","en":"裹裹蝦炸魚","ja":"裹裹蝦炸魚"},
  "轟炸大菇肉": {"zh-CN":"轟炸大菇肉","en":"轟炸大菇肉","ja":"轟炸大菇肉"},
  "辣龍蝦過海": {"zh-CN":"辣龙蝦过海","en":"辣龍蝦過海","ja":"辣龍蝦過海"},
  "鄉村風味粥": {"zh-CN":"鄉村风味粥","en":"鄉村風味粥","ja":"鄉村風味粥"},
  "鄉蔬小麥麵": {"zh-CN":"鄉蔬小麥面","en":"鄉蔬小麥麵","ja":"鄉蔬小麥麵"},
  "酥脆茄盒": {"zh-CN":"酥脆茄盒","en":"酥脆茄盒","ja":"酥脆茄盒"},
  "陽光菠菠蛋糕": {"zh-CN":"陽光菠菠蛋糕","en":"陽光菠菠蛋糕","ja":"陽光菠菠蛋糕"},
  "雲朵小餅乾": {"zh-CN":"云朵小餅乾","en":"雲朵小餅乾","ja":"雲朵小餅乾"},
  "露營簡易烤魚": {"zh-CN":"露營簡易烤鱼","en":"露營簡易烤魚","ja":"露營簡易烤魚"},
  "青蔬果汁": {"zh-CN":"青蔬果汁","en":"青蔬果汁","ja":"青蔬果汁"},
  "靚仔魚蝦湯": {"zh-CN":"靚仔鱼蝦汤","en":"靚仔魚蝦湯","ja":"靚仔魚蝦湯"},
  "香米製糕點": {"zh-CN":"香米製糕点","en":"香米製糕點","ja":"香米製糕點"},
  "馥郁瓜果茶": {"zh-CN":"馥郁瓜果茶","en":"馥郁瓜果茶","ja":"馥郁瓜果茶"},
  "魚蔬大拉麵": {"zh-CN":"鱼蔬大拉面","en":"魚蔬大拉麵","ja":"魚蔬大拉麵"},
  "魚香焗飯": {"zh-CN":"鱼香焗饭","en":"魚香焗飯","ja":"魚香焗飯"},
  "鮮果叻沙海鮮": {"zh-CN":"鲜果叻沙海鲜","en":"鮮果叻沙海鮮","ja":"鮮果叻沙海鮮"},
  "鮮篤魚湯": {"zh-CN":"鲜篤鱼汤","en":"鮮篤魚湯","ja":"鮮篤魚湯"},
  "鮮莓慕雪蛋糕": {"zh-CN":"鲜莓慕雪蛋糕","en":"鮮莓慕雪蛋糕","ja":"鮮莓慕雪蛋糕"},
  "鮮風龍蝦鍋": {"zh-CN":"鲜风龙蝦锅","en":"鮮風龍蝦鍋","ja":"鮮風龍蝦鍋"},
  "鳳梨燴飯": {"zh-CN":"鳳梨燴饭","en":"鳳梨燴飯","ja":"鳳梨燴飯"},
  "麥烘蛋糕": {"zh-CN":"麥烘蛋糕","en":"麥烘蛋糕","ja":"麥烘蛋糕"}
};

function t(key, fallback){
  try {
    var lang = (typeof state !== "undefined" && state.lang) ? state.lang : "zh-TW";
    var pack = I18N[lang] || I18N["zh-TW"] || {};
    if (pack[key] != null) return pack[key];
    // phrase table fallbacks in zh-CN/en/ja packs often use full phrase as key
    if (lang !== "zh-TW" && pack[fallback] != null) return pack[fallback];
    return fallback != null ? fallback : key;
  } catch(e){ return fallback != null ? fallback : key; }
}

function tNpcName(name){
  var lang = (typeof state !== "undefined" && state.lang) ? state.lang : "zh-TW";
  if (lang === "zh-TW") return name;
  var row = NPC_NAME_I18N[name];
  return (row && row[lang]) ? row[lang] : name;
}

function tRecipeName(name){
  var lang = (typeof state !== "undefined" && state.lang) ? state.lang : "zh-TW";
  if (lang === "zh-TW") return name;
  var row = RECIPE_NAME_I18N[name];
  if (row && row[lang]) return row[lang];
  // try I18N phrase map
  var pack = I18N[lang] || {};
  if (pack[name]) return pack[name];
  return name;
}

/** 將字串做繁→簡粗略轉換（用於簡中；英日則保留繁中原文若無對照） */
function toSimplified(s){
  if (!s) return s;
  var map = {"魚":"鱼","蟲":"虫","貝":"贝","龍":"龙","龜":"龟","鳥":"鸟","馬":"马","豬":"猪","雞":"鸡","鴨":"鸭","國":"国","業":"业","東":"东","西":"西","來":"来","時":"时","間":"间","這":"这","們":"们","為":"为","與":"与","並":"并","從":"从","後":"后","開":"开","關":"关","門":"门","問":"问","題":"题","點":"点","號":"号","長":"长","書":"书","電":"电","話":"话","語":"语","說":"说","讀":"读","寫":"写","學":"学","習":"习","經":"经","驗":"验","實":"实","現":"现","發":"发","現":"现","發":"发","現":"现","產":"产","業":"业","質":"质","量":"量","體":"体","會":"会","員":"员","進":"进","行":"行","運":"运","動":"动","選":"选","擇":"择","優":"优","勢":"势","勢":"势","態":"态","環":"环","境":"境","資":"资","訊":"讯","網":"网","頁":"页","瀏":"浏","覽":"览","器":"器","檔":"档","案":"案","團":"团","隊":"队","種":"种","類":"类","號":"号","碼":"码","錢":"钱","幣":"币","價":"价","格":"格","賣":"卖","買":"买","貴":"贵","賤":"贱","豐":"丰","滿":"满","歲":"岁","餘":"余","餘":"余","餘":"余","餘":"余","餘":"余"};
  // better: use I18N phrase map when available
  return String(s).replace(/[魚蟲貝龍龜鳥馬豬雞鴨國業東來時間這們為與並從後開關門問題點號長書電話語說讀寫學習經驗實現發現產業質量體會會員進行運動選擇優勢態勢環境資訊網頁瀏覽器檔案團隊種類號碼錢幣價格賣買貴賤豐滿歲餘萬與預備註釋據歷歷史設計計劃劃]/g, function(ch){
    var tmap = {"魚":"鱼","蟲":"虫","貝":"贝","龍":"龙","龜":"龟","鳥":"鸟","馬":"马","豬":"猪","雞":"鸡","鴨":"鸭","國":"国","業":"业","東":"东","來":"来","時":"时","間":"间","這":"这","們":"们","為":"为","與":"与","並":"并","從":"从","後":"后","開":"开","關":"关","門":"门","問":"问","題":"题","點":"点","號":"号","長":"长","書":"书","電":"电","話":"话","語":"语","說":"说","讀":"读","寫":"写","學":"学","習":"习","經":"经","驗":"验","實":"实","現":"现","發":"发","產":"产","質":"质","體":"体","會":"会","員":"员","進":"进","運":"运","選":"选","擇":"择","優":"优","勢":"势","態":"态","環":"环","資":"资","訊":"讯","網":"网","頁":"页","瀏":"浏","覽":"览","檔":"档","團":"团","隊":"队","種":"种","類":"类","碼":"码","錢":"钱","幣":"币","價":"价","賣":"卖","買":"买","貴":"贵","豐":"丰","歲":"岁","餘":"余","萬":"万","預":"预","備":"备","註":"注","釋":"释","據":"据","歷":"历","設":"设","計":"计","劃":"划"};
    return tmap[ch] || ch;
  });
}

function tText(s){
  if (s == null || s === "") return s;
  var lang = (typeof state !== "undefined" && state.lang) ? state.lang : "zh-TW";
  if (lang === "zh-TW") return s;
  var pack = I18N[lang] || {};
  if (pack[s] != null) return pack[s];
  if (lang === "zh-CN") return toSimplified(s);
  return s; // en/ja: keep original if no mapping
}

global.I18N = I18N;
global.t = t;
global.tNpcName = tNpcName;
global.tRecipeName = tRecipeName;
global.tText = tText;
global.NPC_NAME_I18N = NPC_NAME_I18N;
global.RECIPE_NAME_I18N = RECIPE_NAME_I18N;
function applyI18n(){
  const lang = state.lang || 'zh-TW';
  document.documentElement.lang = lang === 'zh-CN' ? 'zh-Hans' : (lang === 'zh-TW' ? 'zh-Hant' : lang);
  const label = $('#langLabel');
  if (label) label.textContent = LANG_LABELS[lang] || lang;
  $$('#langMenu button').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  $$('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (!key) return;
    // 跳過含動態數字子節點的標籤，避免把 #reverseCount 洗掉
    if (key === 'reverse.count' || el.querySelector('#reverseCount')) return;
    const html = t(key);
    // 若翻譯結果仍是 key 本身且像路徑，略過避免露出 guide.h2
    if (html === key && key.indexOf('.') !== -1 && !(I18N['zh-TW']||{})[key]) return;
    el.textContent = html;
  });
  // 反查筆數標籤在切換語言後重繪
  if (typeof renderReverse === 'function' && state.activeTab === 'gifts') {
    try { renderReverse(); } catch(e){}
  }
  // Hero 統計膠囊單位隨語言更新
  if (typeof renderStats === 'function') try { renderStats(); } catch(e){}
  $$('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.placeholder = t(key);
  });
  const gs = $('#globalSearch');
  if (gs) gs.placeholder = t('search.ph');
  const themeBtn = $('#themeBtn');
  if (themeBtn) themeBtn.textContent = state.theme === 'dark' ? t('btn.theme.light') : t('btn.theme');
  // 自訂中文資料在簡體模式下做繁轉簡顯示（不修改原始資料）
  if (lang === 'zh-CN') {
    document.querySelectorAll('.card h3, .card .desc, .card .sub, .npc-note, .gift-line').forEach(el => {
      if (el.dataset.orig == null) el.dataset.orig = el.textContent;
      el.textContent = tradToSimp(el.dataset.orig);
    });
  } else {
    document.querySelectorAll('[data-orig]').forEach(el => {
      if (el.dataset.orig != null) el.textContent = el.dataset.orig;
    });
  }

  // Update privacy button + hero credit + dynamic filter labels
  try {
    if (typeof renderPrivacyPage === 'function') {
      const btn = document.getElementById('privacyBtn');
      const c = typeof getPrivacyCopy === 'function' ? getPrivacyCopy() : null;
      if (btn && c) btn.textContent = c.btn;
      if (typeof fillPrivacyConsentModal === 'function') {
        const pcm = document.getElementById('privacyConsentModal');
        if (pcm && !pcm.hidden) fillPrivacyConsentModal();
      }
      // if privacy page is open, refresh it
      const pv = document.getElementById('view-privacy');
      if (pv && !pv.hidden && pv.classList.contains('active')) renderPrivacyPage();
    }
    const wikiNote = document.getElementById('heroWikiNote');
    if (wikiNote && typeof L === 'function') wikiNote.textContent = L('非生物／食材／食譜才會進百科');
    // Translate clear-filter buttons
    document.querySelectorAll('.btn-clear-filters').forEach(function(b){
      b.textContent = (typeof L === 'function') ? L('↺ 清空所有已選標籤') : b.textContent;
    });
    // Recipe search placeholder + sort options
    const rs = document.getElementById('recipe-local-search-input');
    if (rs && typeof L === 'function') rs.placeholder = L('搜尋料理名稱或材料，例如：番茄、蛋糕、龍蝦');
    const note = document.querySelector('#view-recipes .note');
    if (note && typeof L === 'function') note.textContent = L('食譜名錄與材料、體力、效果為站內整理；未公開數值以遊戲內為準。');
    const sort = document.getElementById('recipeSort');
    if (sort) {
      const opts = sort.options;
      for (let i=0;i<opts.length;i++){
        const v = opts[i].value;
        if (!v) opts[i].textContent = L('預設排序');
        else if (v === 'stamina-desc') opts[i].textContent = L('體力 高 → 低');
        else if (v === 'stamina-asc') opts[i].textContent = L('體力 低 → 高');
        else if (v === 'price-desc') opts[i].textContent = L('售價 高 → 低');
        else if (v === 'price-asc') opts[i].textContent = L('售價 低 → 高');
        else if (v === 'level-asc') opts[i].textContent = L('廚師等級 低 → 高');
      }
    }
    // Note: setLang already calls renderTab before applyI18n; avoid recursive re-entry here.
    // Chips use L() at render time, so a single renderTab in setLang is enough.

  
  // placeholders (i18n boost)
  try {
    var __phRecipe = document.getElementById('recipe-local-search-input');
    if (__phRecipe) __phRecipe.placeholder = t('ui.searchRecipe', __phRecipe.placeholder);
    var __phCreature = document.getElementById('creatureSearch');
    if (__phCreature) __phCreature.placeholder = t('ui.searchCreature', __phCreature.placeholder);
    var __phAchieve = document.getElementById('achieveSearch');
    if (__phAchieve) __phAchieve.placeholder = t('ui.searchAchieve', __phAchieve.placeholder);
    var __phGlobal = document.getElementById('globalSearch');
    if (__phGlobal) __phGlobal.placeholder = t('search.ph', __phGlobal.placeholder);
  } catch(e){}
  // FAB
  try {
    var __fabJump = document.getElementById('fabJumpBtn');
    if (__fabJump){ var __fabLab = __fabJump.querySelector('.fab-label'); if(__fabLab) __fabLab.textContent = ' ' + t('ui.fabJump','快速跳頁'); __fabJump.title = t('ui.fabJump','快速跳頁'); }
    var __fabTop = document.getElementById('fabTopBtn');
    if (__fabTop){ __fabTop.title = t('ui.fabTop','回到頂部'); __fabTop.setAttribute('aria-label', t('ui.fabTop','回到頂部')); }
  } catch(e){}

  } catch (e) { console.error('applyI18n extra', e); }
}





function setLang(lang){
  if (!I18N[lang]) return;
  state.lang = lang;
  saveState();
  // Re-render dynamic data, then apply static i18n
  renderTab(state.activeTab || 'guide');
  applyI18n();
  // Force privacy button label to match current language (never leave English on zh-TW UI)
  try {
    const c = typeof getPrivacyCopy === 'function' ? getPrivacyCopy() : null;
    const topBtn = document.getElementById('privacyBtn');
    if (topBtn && c) topBtn.textContent = c.btn;
    if (typeof fillPrivacyConsentModal === 'function') {
      const pcm = document.getElementById('privacyConsentModal');
      if (pcm && !pcm.hidden) fillPrivacyConsentModal();
    }
  } catch (e) {}
  toast(LANG_LABELS[lang] + (lang==='en'?' selected':' 已切換'));
}



/* ========== 全站遊戲專有名詞對照（官方向） ========== */
var GAME_TERMS = {
  "zh-TW": {},
  "zh-CN": {
    "碎錢":"碎钱","露卡樹":"露卡树","露卡果實":"露卡果实","趕海":"赶海","烹飪鍋":"烹饪锅","烤箱":"烤箱",
    "榨汁機":"榨汁机","料理台":"料理台","體力":"体力","廚藝":"厨艺","廚藝等級":"厨艺等级",
    "恢復體力":"恢复体力","所需材料":"所需材料","特殊效果":"特殊效果","食譜取得":"食谱取得",
    "調味":"调味","待補充":"待补充","資料待補充":"资料待补充","奇蹟":"奇迹","備料":"备料",
    "烹飪備料計算機":"烹饪备料计算器","清空備料":"清空备料","道料理":"道料理","共":"共",
    "取得條件":"取得条件","獎勵":"奖励","說明":"说明","稱號":"称号","成就":"成就",
    "足跡":"足迹","生活之路":"生活之路","拾光之路":"拾光之路","全部":"全部",
    "魚類":"鱼类","昆蟲":"昆虫","趕海生物":"赶海生物","河流":"河流","近海":"近海",
    "潮間帶":"潮间带","全天":"全天","白天":"白天","夜晚":"夜晚","全年":"全年",
    "春季":"春季","夏季":"夏季","秋季":"秋季","冬季":"冬季","雨天":"雨天","下雪":"下雪",
    "不限":"不限","任意天氣":"任意天气","普通":"普通","優質":"优质","珍稀":"珍稀","特等":"特等",
    "金色":"金色","紫色":"紫色","白色":"白色","簡單":"简单","招牌":"招牌","宴客":"宴客",
    "祕製":"秘制","秘製":"秘制","甜點":"甜点","飲品":"饮品","主食":"主食","羹湯":"羹汤",
    "燉煮":"炖煮","熱炒":"热炒","燒烤":"烧烤","炸物":"炸物","星海":"星海","星嶼":"星屿",
    "禾夏":"禾夏","塔法":"塔法","沐雪季":"沐雪季","友鄰":"友邻","萬象館":"万象馆",
    "露芽":"露芽","小海哨":"小海哨","奇物海哨":"奇物海哨","流金石":"流金石","雜草":"杂草",
    "桃李滿門榮譽榜":"桃李满门荣誉榜","荒野大桃殺":"荒野大桃杀","桃醉大廚神":"桃醉大厨神",
    "快速跳頁":"快速跳页","回到頂部":"回到顶部","搜尋":"搜索","篩選":"筛选",
    "已收集":"已收集","標記已探索":"标记已探索","私隱聲明":"隐私声明",
    "生活":"生活","拾光":"拾光","冒險":"冒险","收集":"收集","社交":"社交","廚藝之路":"厨艺之路",
    "運氣好變成":"运气好变成","加入烹飪備料計算機":"加入烹饪备料计算器",
    "沒有符合的成就／稱號。":"没有符合的成就／称号。","沒有符合的生物":"没有符合的生物",
    "風味":"风味","級":"级","道":"道","項":"项"
  },
  "en": {
    "碎錢":"Plum Coins","露卡樹":"Luka Tree","露卡果實":"Luka Fruit","趕海":"Tide Foraging",
    "烹飪鍋":"Cooking Pot","烤箱":"Oven","榨汁機":"Juicer","料理台":"Prep Counter",
    "體力":"Stamina","廚藝":"Cooking","廚藝等級":"Cooking Lv.","恢復體力":"Stamina Restore",
    "所需材料":"Ingredients","特殊效果":"Effect","食譜取得":"How to Unlock","調味":"Flavor",
    "待補充":"TBA","資料待補充":"Data pending","奇蹟":"Miracle","備料":"Prep",
    "烹飪備料計算機":"Cooking Prep Calculator","清空備料":"Clear Prep","道料理":"recipes",
    "共":"Total","取得條件":"Condition","獎勵":"Reward","說明":"Notes","稱號":"Title",
    "成就":"Achievement","足跡":"Footprint","生活之路":"Life Path","拾光之路":"Memory Path",
    "全部":"All","魚類":"Fish","昆蟲":"Insects","趕海生物":"Shore Creatures",
    "河流":"River","近海":"Coastal Waters","潮間帶":"Intertidal","全天":"All Day",
    "白天":"Day","夜晚":"Night","全年":"All Year","春季":"Spring","夏季":"Summer",
    "秋季":"Autumn","冬季":"Winter","雨天":"Rain","下雪":"Snow","不限":"Any",
    "任意天氣":"Any Weather","普通":"Common","優質":"Fine","珍稀":"Rare","特等":"Premium",
    "金色":"Gold","紫色":"Purple","白色":"White","簡單":"Simple","招牌":"Signature",
    "宴客":"Banquet","祕製":"Secret","秘製":"Secret","甜點":"Dessert","飲品":"Drink",
    "主食":"Staple","羹湯":"Soup","燉煮":"Stew","熱炒":"Stir-fry","燒烤":"Grill",
    "炸物":"Fried","星海":"Star Sea","星嶼":"Islet","禾夏":"Hexia","塔法":"Taffa",
    "沐雪季":"Snow Season","友鄰":"Neighbor","萬象館":"Myriad Hall","露芽":"Dew Sprout",
    "小海哨":"Sea Whistle","奇物海哨":"Wonder Whistle","流金石":"Flowstone","雜草":"Weed",
    "桃李滿門榮譽榜":"Achievements & Titles","荒野大桃殺":"Creature Dex",
    "桃醉大廚神":"Recipes","快速跳頁":"Quick Jump","回到頂部":"Back to Top",
    "搜尋":"Search","篩選":"Filter","已收集":"Collected","私隱聲明":"Privacy",
    "生活":"Life","拾光":"Memory","冒險":"Adventure","收集":"Collection","社交":"Social",
    "廚藝之路":"Cooking Path","運氣好變成":"Lucky upgrade","加入烹飪備料計算機":"Add to prep",
    "沒有符合的成就／稱號。":"No matching achievements/titles.","風味":"style",
    "級":"Lv.","道":"","項":"","＋ 備料":"+ Prep","清空所有已選標籤":"Clear filters"
  },
  "ja": {
    "碎錢":"プラムコイン","露卡樹":"ルカの木","露カ果實":"ルカの実","趕海":"潮干狩り",
    "烹飪鍋":"調理鍋","烤箱":"オーブン","榨汁機":"ジューサー","料理台":"調理台",
    "體力":"スタミナ","廚藝":"料理","廚藝等級":"料理レベル","恢復體力":"スタミナ回復",
    "所需材料":"材料","特殊效果":"効果","食譜取得":"入手方法","調味":"味付け",
    "待補充":"未記載","資料待補充":"データ未記載","奇蹟":"ミラクル","備料":"準備",
    "烹飪備料計算機":"料理材料計算機","清空備料":"準備をクリア","道料理":"種のレシピ",
    "共":"全","取得條件":"条件","獎勵":"報酬","說明":"説明","稱號":"称号",
    "成就":"実績","足跡":"足跡","生活之路":"生活の道","拾光之路":"思い出の道",
    "全部":"すべて","魚類":"魚類","昆蟲":"昆虫","趕海生物":"潮干狩り生物",
    "河流":"河川","近海":"近海","潮間帶":"潮間帯","全天":"終日","白天":"昼間",
    "夜晚":"夜間","全年":"通年","春季":"春","夏季":"夏","秋季":"秋","冬季":"冬",
    "雨天":"雨","下雪":"雪","不限":"指定なし","任意天氣":"天気不問",
    "普通":"普通","優質":"優質","珍稀":"珍稀","特等":"特等",
    "金色":"金色","紫色":"紫色","白色":"白色","簡單":"簡単","招牌":"看板",
    "宴客":"宴席","祕製":"秘伝","秘製":"秘伝","甜點":"デザート","飲品":"ドリンク",
    "主食":"主食","羹湯":"スープ","燉煮":"煮込み","熱炒":"炒め","燒烤":"BBQ",
    "炸物":"揚げ物","星海":"星の海","星嶼":"星島","禾夏":"ヘシア","塔法":"タファ",
    "沐雪季":"雪解けの季節","友鄰":"隣人","萬象館":"万象館","露芽":"露芽",
    "小海哨":"小さな海の笛","奇物海哨":"奇物の海の笛","流金石":"流金石","雜草":"雑草",
    "桃李滿門榮譽榜":"実績＆称号","荒野大桃殺":"生物図鑑","桃醉大廚神":"レシピ",
    "快速跳頁":"クイック移動","回到頂部":"先頭へ","搜尋":"検索","篩選":"絞り込み",
    "已收集":"収集済","私隱聲明":"プライバシー","生活":"生活","拾光":"思い出",
    "冒險":"冒険","收集":"収集","社交":"交流","廚藝之路":"料理の道",
    "運氣好變成":"幸運時に変化","加入烹飪備料計算機":"材料リストに追加",
    "沒有符合的成就／稱號。":"該当する実績／称号がありません。","風味":"風味",
    "級":"レベル","道":"種","項":"件","＋ 備料":"＋ 準備","清空所有已選標籤":"フィルター解除"
  }
};

/* 額外 UI 鍵補齊 */
var UI_EXTRA = {
  "zh-TW": {
    "ui.recipesCount": "共 {n} 道料理",
    "ui.achieveCount": "共 {n} 項",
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
    "ui.cond": "取得條件",
    "ui.reward": "獎勵",
    "ui.pending": "待補充",
    "ui.fabJump": "快速跳頁",
    "ui.fabTop": "回到頂部",
    "ui.searchRecipe": "搜尋料理名稱或材料，例如：番茄、蛋糕、龍蝦",
    "ui.searchCreature": "搜尋生物名稱或遊戲編號（例如：095、95、翻車魨、Blue Crab）",
    "ui.searchAchieve": "搜尋成就、稱號、足跡或獎勵…",
    "ui.all": "全部",
    "ui.clearFilters": "↺ 清空所有已選標籤",
    "recipes.h2": "👨‍🍳 桃醉大廚神 · 食譜查詢",
    "achievements.h2": "🎫 桃李滿門榮譽榜 · 成就與稱號",
    "achievements.lead": "稱號分前綴／後綴；可依足跡分類與關鍵字篩選。"
  },
  "zh-CN": {
    "ui.recipesCount": "共 {n} 道料理",
    "ui.achieveCount": "共 {n} 项",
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
    "ui.cond": "取得条件",
    "ui.reward": "奖励",
    "ui.pending": "待补充",
    "ui.fabJump": "快速跳页",
    "ui.fabTop": "回到顶部",
    "ui.searchRecipe": "搜索料理名称或材料，例如：番茄、蛋糕、龙虾",
    "ui.searchCreature": "搜索生物名称或游戏编号（例如：095、95、翻车鲀、Blue Crab）",
    "ui.searchAchieve": "搜索成就、称号、足迹或奖励…",
    "ui.all": "全部",
    "ui.clearFilters": "↺ 清空所有已选标签",
    "recipes.h2": "👨‍🍳 桃醉大厨神 · 食谱查询",
    "achievements.h2": "🎫 桃李满门荣誉榜 · 成就与称号",
    "achievements.lead": "称号分前缀／后缀；可按足迹分类与关键字筛选。",
    "tab.recipes": "桃醉大厨神",
    "tab.achievements": "桃李满门荣誉榜",
    "tab.creatures": "荒野大桃杀",
    "tab.gifts": "桃好全星系NPC",
    "tab.guide": "本该桃过的坑",
    "tab.events": "过期就烂限时活动",
    "tab.codes": "多汁礼包码",
    "tab.shops": "桃价还价杂货铺",
    "tab.plants": "桃心桃肺种花草",
    "tab.furniture": "桃冶性情装潢",
    "tab.outfits": "桃气满分穿搭",
    "tab.ingredients": "桃之助找食材",
    "tab.daily": "蜜桃社畜打卡钟",
    "tab.progress": "桃逃图鉴",
    "tab.islets": "桃逛星屿",
    "tab.wiki": "桃空心思百科"
  },
  "en": {
    "ui.recipesCount": "{n} recipes",
    "ui.achieveCount": "{n} items",
    "ui.prepTitle": "🧺 Cooking Prep Calculator",
    "ui.prepClear": "Clear Prep",
    "ui.prepHint": "Tap “+ Prep” on a card to add ingredients",
    "ui.prepAdd": "+ Prep",
    "ui.stamRestore": "Stamina",
    "ui.cookLv": "Cooking Lv.",
    "ui.flavor": "Flavor",
    "ui.mats": "Ingredients",
    "ui.effect": "Effect",
    "ui.obtain": "Unlock",
    "ui.desc": "Description",
    "ui.cond": "Condition",
    "ui.reward": "Reward",
    "ui.pending": "TBA",
    "ui.fabJump": "Quick Jump",
    "ui.fabTop": "Top",
    "ui.searchRecipe": "Search dish or ingredient, e.g. tomato, cake, lobster",
    "ui.searchCreature": "Search name or dex No. (e.g. 095, Blue Crab)",
    "ui.searchAchieve": "Search achievement, title, footprint or reward…",
    "ui.all": "All",
    "ui.clearFilters": "↺ Clear filters",
    "recipes.h2": "👨‍🍳 Recipes",
    "achievements.h2": "🎫 Achievements & Titles",
    "achievements.lead": "Titles use prefix/suffix; filter by footprint category or keyword.",
    "tab.recipes": "Recipes",
    "tab.achievements": "Achievements",
    "tab.creatures": "Creatures",
    "tab.gifts": "Neighbors",
    "tab.guide": "Beginner Tips",
    "tab.events": "Events",
    "tab.codes": "Gift Codes",
    "tab.shops": "Shops",
    "tab.plants": "Plants",
    "tab.furniture": "Furniture",
    "tab.outfits": "Outfits",
    "tab.ingredients": "Ingredients",
    "tab.daily": "Daily Checklist",
    "tab.progress": "Collection",
    "tab.islets": "Islets",
    "tab.wiki": "Wiki"
  },
  "ja": {
    "ui.recipesCount": "全 {n} 種のレシピ",
    "ui.achieveCount": "全 {n} 件",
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
    "ui.cond": "条件",
    "ui.reward": "報酬",
    "ui.pending": "未記載",
    "ui.fabJump": "クイック移動",
    "ui.fabTop": "先頭へ",
    "ui.searchRecipe": "料理名や材料で検索（例：トマト、ケーキ、ロブスター）",
    "ui.searchCreature": "生物名や図鑑番号で検索（例：095、Blue Crab）",
    "ui.searchAchieve": "実績・称号・足跡・報酬で検索…",
    "ui.all": "すべて",
    "ui.clearFilters": "↺ フィルター解除",
    "recipes.h2": "👨‍🍳 レシピ一覧",
    "achievements.h2": "🎫 実績＆称号",
    "achievements.lead": "称号は接頭／接尾に分類。足跡カテゴリやキーワードで絞り込み可能。",
    "tab.recipes": "レシピ",
    "tab.achievements": "実績＆称号",
    "tab.creatures": "生物図鑑",
    "tab.gifts": "隣人NPC",
    "tab.guide": "初心者ガイド",
    "tab.events": "イベント",
    "tab.codes": "ギフトコード",
    "tab.shops": "ショップ",
    "tab.plants": "栽培",
    "tab.furniture": "家具",
    "tab.outfits": "ファッション",
    "tab.ingredients": "食材",
    "tab.daily": "デイリー",
    "tab.progress": "コレクション",
    "tab.islets": "星島",
    "tab.wiki": "百科"
  }
};

function currentLang(){
  try { return (typeof state !== "undefined" && state.lang) ? state.lang : "zh-TW"; } catch(e){ return "zh-TW"; }
}

function t(key, fallback){
  var lang = currentLang();
  var pack = (typeof I18N !== "undefined" && I18N[lang]) ? I18N[lang] : {};
  var extra = UI_EXTRA[lang] || {};
  if (extra[key] != null) return extra[key];
  if (pack[key] != null) return pack[key];
  // phrase-as-key fallbacks
  if (fallback != null && pack[fallback] != null) return pack[fallback];
  if (fallback != null && extra[fallback] != null) return extra[fallback];
  return fallback != null ? fallback : key;
}

function tFmt(key, n, fallback){
  var s = t(key, fallback || key);
  return String(s).replace("{n}", String(n));
}

/** 將字串中的遊戲術語依目前語言替換（保留未知專有名詞） */
function tTerms(str){
  if (str == null || str === "") return str;
  var lang = currentLang();
  if (lang === "zh-TW") return str;
  var map = GAME_TERMS[lang] || {};
  var s = String(str);
  // longer keys first
  var keys = Object.keys(map).sort(function(a,b){ return b.length - a.length; });
  for (var i=0;i<keys.length;i++){
    var k = keys[i];
    if (!k) continue;
    if (s.indexOf(k) >= 0) s = s.split(k).join(map[k]);
  }
  if (lang === "zh-CN") s = toSimplified(s);
  return s;
}

function tText(s){ return tTerms(s); }

function tNpcName(name){
  var lang = currentLang();
  if (lang === "zh-TW") return name;
  var row = (typeof NPC_NAME_I18N !== "undefined") ? NPC_NAME_I18N[name] : null;
  if (row && row[lang]) return row[lang];
  return tTerms(name);
}

function tRecipeName(name){
  var lang = currentLang();
  if (lang === "zh-TW") return name;
  var row = (typeof RECIPE_NAME_I18N !== "undefined") ? RECIPE_NAME_I18N[name] : null;
  if (row && row[lang]) return row[lang];
  return tTerms(name);
}

function toSimplified(s){
  if (!s) return s;
  var table = {
    "魚":"鱼","蟲":"虫","貝":"贝","龍":"龙","龜":"龟","鳥":"鸟","馬":"马","豬":"猪","雞":"鸡","鴨":"鸭",
    "國":"国","業":"业","東":"东","來":"来","時":"时","間":"间","這":"这","們":"们","為":"为","與":"与",
    "並":"并","從":"从","後":"后","開":"开","關":"关","門":"门","問":"问","題":"题","點":"点","號":"号",
    "長":"长","書":"书","電":"电","話":"话","語":"语","說":"说","讀":"读","寫":"写","學":"学","習":"习",
    "經":"经","驗":"验","實":"实","現":"现","發":"发","產":"产","質":"质","體":"体","會":"会","員":"员",
    "進":"进","運":"运","選":"选","擇":"择","優":"优","勢":"势","態":"态","環":"环","資":"资","訊":"讯",
    "網":"网","頁":"页","瀏":"浏","覽":"览","檔":"档","團":"团","隊":"队","種":"种","類":"类","碼":"码",
    "錢":"钱","幣":"币","價":"价","賣":"卖","買":"买","豐":"丰","歲":"岁","餘":"余","萬":"万","預":"预",
    "備":"备","註":"注","釋":"释","據":"据","歷":"历","設":"设","計":"计","劃":"划","熱":"热","鮮":"鲜",
    "風":"风","氣":"气","愛":"爱","過":"过","還":"还","個":"个","兩":"两","區":"区","島":"岛","嶼":"屿",
    "採":"采","礦":"矿","藥":"药","莊":"庄","園":"园","場":"场","師":"师","術":"术","藝":"艺","節":"节",
    "華":"华","麗":"丽","雲":"云","電":"电","樂":"乐","觀":"观","賞":"赏","專":"专","屬":"属","輯":"辑",
    "錄":"录","證":"证","識":"识","議":"议","記":"记","訪":"访","詢":"询","該":"该","調":"调","試":"试",
    "請":"请","謝":"谢","邊":"边","達":"达","遠":"远","遊":"游","邏":"逻","務":"务","齊":"齐","擊":"击",
    "撈":"捞","釣":"钓","獲":"获","養":"养","護":"护","衛":"卫","戰":"战","鬥":"斗","勝":"胜","敗":"败",
    "負":"负","貴":"贵","賤":"贱","覽":"览","檔":"档","櫃":"柜","櫥":"橱","臺":"台","裡":"里","麼":"么",
    "別":"别","處":"处","處":"处","處":"处","聲":"声","響":"响","靜":"静","幹":"干","乾":"干","準":"准",
    "確":"确","認":"认","層":"层","樓":"楼","廣":"广","庫":"库","儲":"储","臟":"脏","臘":"腊","臟":"脏",
    "麵":"面","糰":"团","餡":"馅","醬":"酱","鹽":"盐","釀":"酿","酵":"酵","鍋":"锅","爐":"炉","壺":"壶",
    "盤":"盘","蓋":"盖","蓋":"盖","蘭":"兰","蘆":"芦","薑":"姜","蔥":"葱","蒜":"蒜","薯":"薯","蘿":"萝",
    "蔔":"卜","菇":"菇","筍":"笋","葉":"叶","莖":"茎","根":"根","種":"种","籽":"籽","實":"实","漿":"浆",
    "燙":"烫","燉":"炖","燜":"焖","燒":"烧","烤":"烤","煎":"煎","炸":"炸","炒":"炒","煮":"煮","蒸":"蒸",
    "滷":"卤","醃":"腌","撈":"捞","撈":"捞","壓":"压","擊":"击","撿":"捡","拋":"抛","掛":"挂","掃":"扫",
    "撥":"拨","撓":"挠","擴":"扩","據":"据","擁":"拥","擠":"挤","擰":"拧","擇":"择","擋":"挡","據":"据",
    "擊":"击","據":"据","櫃":"柜","櫻":"樱","楓":"枫","檜":"桧","樁":"桩","欄":"栏","籬":"篱","牆":"墙",
    "磚":"砖","礎":"础","礎":"础","礎":"础","礎":"础","礎":"础","礎":"础"
  };
  return String(s).replace(/[\u4e00-\u9fff]/g, function(ch){ return table[ch] || ch; });
}

/** 跨語言搜尋：原文 + 簡中 + 術語英日 */
function __searchHay(text){
  try {
    var raw = String(text || "");
    var parts = [raw, raw.toLowerCase()];
    try { parts.push(toSimplified(raw)); } catch(e){}
    try { parts.push(tTerms(raw)); } catch(e){}
    var enMap = GAME_TERMS.en || {};
    Object.keys(enMap).forEach(function(k){
      if (raw.indexOf(k) >= 0) parts.push(enMap[k]);
    });
    var jaMap = GAME_TERMS.ja || {};
    Object.keys(jaMap).forEach(function(k){
      if (raw.indexOf(k) >= 0) parts.push(jaMap[k]);
    });
    return parts.join(" ").toLowerCase();
  } catch (e) {
    return String(text || "").toLowerCase();
  }
}

/* merge UI_EXTRA into I18N packs for data-i18n attributes */
(function mergeUiExtra(){
  try {
    ["zh-TW","zh-CN","en","ja"].forEach(function(lang){
      if (!I18N[lang]) I18N[lang] = {};
      var extra = UI_EXTRA[lang] || {};
      Object.keys(extra).forEach(function(k){ I18N[lang][k] = extra[k]; });
    });
  } catch(e){}
})();

global.GAME_TERMS = GAME_TERMS;
global.UI_EXTRA = UI_EXTRA;
global.t = t;
global.tFmt = tFmt;
global.tTerms = tTerms;
global.tText = tText;
global.tNpcName = tNpcName;
global.tRecipeName = tRecipeName;
global.toSimplified = toSimplified;
global.__searchHay = __searchHay;
global.currentLang = currentLang;

// expose
global.applyI18n = applyI18n;
global.setLang = setLang;

})(window);
