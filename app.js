/* external data aliases — bare names for 'use strict' */
window.CODE_DATA = window.CODE_DATA || [];
window.CODE_CN_DATA = window.CODE_CN_DATA || [];
window.ISLET_DATA = window.ISLET_DATA || [];
window.KNOWLEDGE_TIPS = window.KNOWLEDGE_TIPS || [];
window.EVENTS = window.EVENTS || [];
window.NPC_EXTRA = window.NPC_EXTRA || {};
window.CROPS = window.CROPS || [];
window.FLOWERS = window.FLOWERS || [];
window.TREES = window.TREES || [];
window.GUIDE_TOPICS = window.GUIDE_TOPICS || [];
var CODE_DATA = window.CODE_DATA;
var CODE_CN_DATA = window.CODE_CN_DATA;
var ISLET_DATA = window.ISLET_DATA;
var KNOWLEDGE_TIPS = window.KNOWLEDGE_TIPS;
var EVENTS = window.EVENTS;
var NPC_EXTRA = window.NPC_EXTRA;
var CROPS = window.CROPS;
var FLOWERS = window.FLOWERS;
var TREES = window.TREES;
var GUIDE_TOPICS = window.GUIDE_TOPICS;
window.EVENTS = [
  {
    name: '致種星人的一封信',
    date: '2026/12/04 公測開服後 ～ 2027/01/03 05:59（伺服器時間）',
    status: '進行中',
    cat: 'official',
    how: '完成故事備忘「奇蹟花車廣播」後解鎖「活動中心」，於活動中心領取。過期未領可改至飛件箱領取。',
    reward: '小星苗玩偶套裝、街樂果凍 ×100、星空貼貼手燈、星紅煙火 ×2、甜蜜特調 ×2、和煦花果茶 ×2',
    desc: '開服預約與里程碑獎勵信。需先推進劇情解鎖活動中心，再於時限內領取預約服飾與消耗品。'
  },
  {
    name: '種星成長禮',
    date: '2026/12/04 公測開服後 ～ 永久',
    status: '常駐',
    cat: 'official',
    how: '完成「奇蹟花車廣播」解鎖活動中心後，隨露卡樹等級到達指定里程碑免費領獎；領完全部後次日自動結束顯示。',
    reward: '小海哨 ×10（露卡樹升至 30 級累計）',
    desc: '露卡樹成長里程碑活動。小海哨可用於星海喚舟取得小星線，再奇兌當季服飾。'
  },
  {
    name: '樹下七日七盞茶',
    date: '2026/12/04 公測開服後 ～ 永久',
    status: '常駐',
    cat: 'official',
    how: '活動中心七日登入簽到；每日 06:00（伺服器時間）重置進度判定。累積登入 7 天領完。',
    reward: '奇物海哨 ×10（7 天合計）',
    desc: '七日登入常駐活動。奇物海哨用於限時「星海喚舟」抽取當季奇物服飾／家具。'
  },
  {
    name: '🔔 星禮節・星禮鈴鐺與星禮交換',
    date: '2026/12/16 06:00 ～ 2026/12/28 05:59 (UTC+8)',
    status: '限時節慶',
    cat: 'official',
    how: '12/16 起每日撿星禮鈴鐺打氣球拿家具；12/20～12/25 找莫白並觀星對禮物星寄禮、領襪子掛家中；12/25 起拆襪子回禮並找莫白拿限定菜譜。',
    reward: '星禮家具套組、星禮服飾套裝、星禮節限定菜譜、其他玩家遙寄的聖誕回禮',
    desc: '冬季聖誕限時節慶，絡米電視購同步上架星禮家具與服飾。詳細步驟可切換「沐雪季限定」子分頁查看。'
  },

  {
    name: '❄️ 沐雪季・奇季開啟',
    date: '2026/12/11 06:00 (UTC+8) 起',
    status: '奇季限定',
    cat: 'snow',
    how: '奇季開始後於活動介面進入沐雪季內容；完成首次星海旅行等前置後可解鎖旅行通行證相關進度。',
    reward: '奇季內容、旅行通行證軌道獎勵、季節限定素材與紀念禮',
    desc: '第一季「沐雪季」正式開始。可體驗冰雪主題玩法、季節星嶼與季節友鄰故事線。'
  },
  {
    name: '❄️ 沐雪季・禾夏星嶼 (H84)',
    date: '沐雪季期間開放 (2026/12/11 起)',
    status: '奇季限定',
    cat: 'snow',
    how: '於星海旅行／活動選單前往「沐雪季・禾夏星嶼 (H84)」探索；使用星錨出航。',
    reward: '季節星嶼探索、季節生物與素材、友鄰偶遇機率',
    desc: '沐雪專屬星嶼區域（禾夏星系 H84）。可在島上偶遇季節友鄰、採集雪季素材並推進奇季委託。'
  },
  {
    name: '❄️ 沐雪季友鄰・綿朵莉／鶴玉',
    date: '沐雪季期間（星海偶遇）',
    status: '奇季限定',
    cat: 'snow',
    how: '於沐雪季・禾夏星嶼 (H84) 偶遇；完成見面備忘與贈禮提升好感，可邀請定居並兌換友鄰紀念禮。',
    reward: '友鄰定居、印象／紀念禮兌換（含季節主題獎勵）',
    desc: '沐雪季可於 H84 星嶼結識綿朵莉、鶴玉等友鄰。完成奇季每日足跡有助取得雪泉阿奇寶等贈禮素材。'
  },
  {
    name: '❄️ 沐雪季旅行通行證與紀念禮',
    date: '2026/12/11 起（通行證購買期限以遊戲內為準）',
    status: '奇季限定',
    cat: 'snow',
    how: '完成沐雪季每日足跡累積進度；可選購旅行通行證／奇遇旅行通行證解鎖額外紀念禮軌道。',
    reward: '露芽、碎錢、季節家具／服飾、小海吶／奇物海吶、露卡果實等（軌道分級）',
    desc: '奇季通行證分為免費紀念禮軌道。完成每日足跡推進等級，免費軌道與付費軌道獎勵不同。'
  },
  {
    name: '❄️ 雪花／雪晶與冰雪主題兌換',
    date: '沐雪季期間',
    status: '奇季限定',
    cat: 'snow',
    how: '於沐雪季星嶼與雪季天氣採集純淨雪花、雪晶等季節素材，於活動／商店頁兌換冰雪主題家具或相關道具。',
    reward: '冰雪主題家具與季節限定素材兌換',
    desc: '雪季限定採集物多用於季節佈置與委託。實際兌換品項與限購次數以遊戲內活動商店為準。'
  }
];
EVENTS = window.EVENTS;

try {
/* codes.js - 國際服／國服禮包碼 */
window.CODE_DATA = [
  /* —— 🍑 新（僅這 3 張） —— */
  ['QB6TGE3Q4R4V','2026/12/31 23:59 前','官方（最新釋出）',[{icon:'🌱',name:'露芽',qty:40}], true],
  ['PEPXMAS1225','2026/12/31 23:59 前','官方（聖誕節限定禮）',[{icon:'🌱',name:'露芽',qty:20},{icon:'🎆',name:'綠色煙火棒',qty:2}], true],
  ['PTPL1204LIFE3','期限未公布','創作者開服推廣',[{icon:'💎',name:'石英',qty:3}], true],
  /* —— 其餘有效 —— */
  ['9ANAGW395R5Z','官方未標註／請盡快兌換','官方（12/26 最新釋出）',[{icon:'🌱',name:'露芽',qty:60}], false],
  ['PTPLCOZYGIFT','2027/1/5 23:59 前','官方（冬日贈禮）',[{icon:'🔷',name:'奇物海哨',qty:5}], false],
  ['PTPL1204','2027/1/3 10:00 前','公測前瞻直播',[{icon:'🔷',name:'奇物海哨',qty:10}], false],
  ['CUPTPL1204','2027/2/24 23:59 前','上線倒數活動',[{icon:'💎',name:'石英',qty:1},{icon:'🪨',name:'碎石',qty:10},{icon:'🪙',name:'碎錢',qty:100}], false],
  ['EB6BZW2FK4YV','2027/2/24 23:59 前','官方 X 帳號',[{icon:'🐚',name:'小海哨',qty:1},{icon:'🌱',name:'露芽',qty:60}], false],
  ['PTPL1204MUFFIN','2027/2/24 23:59 前','聯名合作：マフィンマル',[{icon:'🪵',name:'碎木',qty:10},{icon:'🪙',name:'碎錢',qty:100}], false],
  ['PTPL1204WINX','2027/2/24 23:59 前','聯名合作（魔法俏佳人）',[{icon:'🪵',name:'原木',qty:10},{icon:'🪙',name:'碎錢',qty:100}], false],
  ['PTPL1204MIRALA','2027/2/24 23:59 前','聯名合作（魔法俏佳人）',[{icon:'🪵',name:'碎木',qty:10},{icon:'🪙',name:'碎錢',qty:100}], false],
  ['PTPL1204SMURFS','2027/2/24 前','聯名合作（藍色小精靈）',[{icon:'🔥',name:'熱木',qty:10},{icon:'🪙',name:'碎錢',qty:100}], false],
  ['PTPL1204CHIITAN','期限未公布','聯名合作（ちぃたん☆／Chiitan）',[{icon:'💎',name:'石英',qty:2},{icon:'🪙',name:'碎錢',qty:100}], false],
  ['PTPL1204LOOPY','期限未公布','聯名合作（贊露比／Loopy）',[{icon:'🟠',name:'爐礦石',qty:2},{icon:'🪙',name:'碎錢',qty:100}], false],
  ['PTPL1204COZY','2027/2/24 23:59 前','合作創作者（療癒系遊戲主題推廣）',[{icon:'🌱',name:'露芽',qty:60}], false],
  ['PTPL1204LIFESIM','期限未公布','合作創作者（生活模擬主題推廣）',[{icon:'🪵',name:'碎木',qty:10},{icon:'🪨',name:'碎石',qty:8},{icon:'🪙',name:'碎錢',qty:100}], false],
  ['PTPL1204GA','期限未公布','合作創作者（海外社群平台推廣）',[{icon:'🪵',name:'碎木',qty:10},{icon:'🪨',name:'碎石',qty:8},{icon:'🪙',name:'碎錢',qty:100}], false],
  ['PTPL1204PLANET','期限未公布','官方（開服慶祝推廣）',[{icon:'🐚',name:'碎貝殼',qty:10},{icon:'🪙',name:'碎錢',qty:100}], false],
  /* —— Expired —— */
  ['9T7BHKY6WLQD','2026/12/24 23:59 前','官方（限時活動禮）',[{icon:'🪙',name:'碎錢',qty:50}], false],
  ['8BPTGJZNWM8Z','2026/12/17 23:59 前','官方（流星雨贈禮）',[{icon:'🪙',name:'碎錢',qty:50}], false]
];
CODE_DATA = window.CODE_DATA;


window.CODE_CN_DATA = [
  ['XBGD1204','國服開服紀念頭像「星布谷地」','官方開服活動'],
  ['XBGD1204CC','國服頭像「燦爛」','官方社群活動'],
  ['XBGD666','國服新手禮包（獎勵以郵件為準）','國服社群'],
  ['XBGDYYDS','國服平台禮包（獎勵以郵件為準）','玩家整理'],
  ['XBGDmysGZ','國服頭像碼 A','國服活動'],
  ['XBGDbzYY','國服頭像碼 B','國服活動'],
  ['XBGDtapHP','國服頭像碼 C','國服活動'],
  ['XBGDhykbFX','國服頭像碼 D','國服活動'],
  ['XBGDwbTT','國服頭像碼 E','國服活動'],
  ['XBGD4399ICON','國服頭像碼 F','國服活動']
];

CODE_DATA = window.CODE_DATA || CODE_DATA;
} catch(_c){}




'use strict';



const PRIVACY_I18N = {
  'zh-TW': {
    'card.pending': '資料待補充',
    'card.stam': '恢復體力',
    'card.cookLv': '廚藝等級',
    'card.flavor': '調味',
    'card.mats': '所需材料',
    'card.effect': '特殊效果',
    'card.obtain': '食譜取得',
    'card.desc': '描述',
    'card.prep': '＋ 備料',
    'card.cond': '取得條件',
    'card.reward': '獎勵',
    'card.loc': '出沒地點',
    'card.timeWeather': '時段／天氣',
    'card.size': '體長',
    'ui.all': '全部',
    'ui.searchRecipe': '搜尋料理名稱或材料，例如：番茄、蛋糕、龍蝦',
    'ui.searchCreature': '搜尋生物名稱或遊戲編號（例如：095、95、翻車魨）',
    'ui.searchAchieve': '搜尋成就、稱號、足跡或獎勵…',
    'ui.recipesCount': '共 {n} 道料理',
    'ui.achieveCount': '共 {n} 項',
    'ui.prepTitle': '🧺 烹飪備料計算機',
    'ui.prepClear': '清空備料',
    'ui.noAchieve': '沒有符合的成就／稱號。',
    'ui.fabJump': '快速跳頁',
    'ui.fabTop': '回到頂部',
    btn:'私隱聲明', back:'← 返回攻略主頁', title:'📜 私隱聲明與使用條款',
    lead:'【默認同意聲明】凡瀏覽或使用本網站，即代表您已閱讀、理解並默認同意本私隱聲明與使用條款之所有內容。',
    h1:'1. 純本地儲存（零伺服器收集）',
    p1:'本站為純前端靜態攻略工具，絕不會收集、追蹤或上傳任何個人資料至伺服器。您的圖鑑勾選、備料計算、自訂筆記與介面設定，100% 僅儲存在您個人瀏覽器的本地空間（LocalStorage）；若清除瀏覽器快取或更換裝置，紀錄將會重置。',
    h2:'2. 第三方外部連結',
    p2:'本站不設任何外部平台連結或推薦；如你自行開啟其他網站，適用各該第三方網站之私隱政策。',
    h3:'3. 版權與免責聲明',
    p3:'本站（星布谷地攻略）為非官方玩家自製攻略網站，僅供非商業交流參考，與遊戲開發商、發行商及任何營運團隊均無官方關聯。《星布谷地》（Petit Planet）相關名稱、商標與美術圖像著作權均歸其權利人所有。網站資料僅供參考，實際數值與活動請以遊戲內公告為準。',
    h4:'4. 聯絡製作人',
    p4:'如有任何疑問或版權通知，請電郵至 peacht0413@gmail.com。'
  },
  'zh-CN': {
    'card.pending': '资料待补充',
    'card.stam': '恢复体力',
    'card.cookLv': '厨艺等级',
    'card.flavor': '调味',
    'card.mats': '所需材料',
    'card.effect': '特殊效果',
    'card.obtain': '食谱取得',
    'card.desc': '描述',
    'card.prep': '＋ 备料',
    'card.cond': '取得条件',
    'card.reward': '奖励',
    'card.loc': '出没地点',
    'card.timeWeather': '时段／天气',
    'card.size': '体长',
    'ui.all': '全部',
    'ui.searchRecipe': '搜索料理名称或材料，例如：番茄、蛋糕、龙虾',
    'ui.searchCreature': '搜索生物名称或游戏编号（例如：095、95、翻车鲀）',
    'ui.searchAchieve': '搜索成就、称号、足迹或奖励…',
    'ui.recipesCount': '共 {n} 道料理',
    'ui.achieveCount': '共 {n} 项',
    'ui.prepTitle': '🧺 烹饪备料计算器',
    'ui.prepClear': '清空备料',
    'ui.noAchieve': '没有符合的成就／称号。',
    'ui.fabJump': '快速跳页',
    'ui.fabTop': '回到顶部',
    btn:'隐私声明', back:'← 返回攻略主页', title:'📜 隐私声明与使用条款',
    lead:'【默认同意声明】凡浏览或使用本网站，即代表您已阅读、理解并默认同意本隐私声明与使用条款之所有内容。',
    h1:'1. 纯本地存储（零服务器收集）',
    p1:'本站为纯前端静态攻略工具，绝不会收集、追踪或上传任何个人资料至服务器。您的图鉴勾选、备料计算、自定义笔记与界面设置，100% 仅储存在您个人浏览器的本地空间（LocalStorage）；若清除浏览器缓存或更换装置，记录将会重置。',
    h2:'2. 第三方外部链接',
    p2:'本站不设任何外部平台链接或推荐；如你自行开启其他网站，适用各该第三方网站之隐私政策。',
    h3:'3. 版权与免责声明',
    p3:'本站（星布谷地攻略）为非官方玩家自制攻略网站，仅供非商业交流参考，与游戏开发商、发行商及任何运营团队均无官方关联。《星布谷地》（Petit Planet）相关名称、商标与美术图像著作权均归其权利人所有。网站资料仅供参考，实际数值与活动请以游戏内公告为准。',
    h4:'4. 联络制作人',
    p4:'如有任何疑问或版权通知，请电邮至 peacht0413@gmail.com。'
  },
  'en': {
    'card.pending': 'Data pending',
    'card.stam': 'Stamina Restore',
    'card.cookLv': 'Cooking Lv.',
    'card.flavor': 'Flavor',
    'card.mats': 'Ingredients',
    'card.effect': 'Effect',
    'card.obtain': 'How to Unlock',
    'card.desc': 'Description',
    'card.prep': '+ Prep',
    'card.cond': 'Condition',
    'card.reward': 'Reward',
    'card.loc': 'Location',
    'card.timeWeather': 'Time / Weather',
    'card.size': 'Size',
    'ui.all': 'All',
    'ui.searchRecipe': 'Search dish or ingredient, e.g. tomato, cake, lobster',
    'ui.searchCreature': 'Search name or dex No. (e.g. 095, Blue Crab)',
    'ui.searchAchieve': 'Search achievement, title, footprint or reward…',
    'ui.recipesCount': '{n} recipes',
    'ui.achieveCount': '{n} items',
    'ui.prepTitle': '🧺 Cooking Prep Calculator',
    'ui.prepClear': 'Clear Prep',
    'ui.noAchieve': 'No matching achievements or titles.',
    'ui.fabJump': 'Quick Jump',
    'ui.fabTop': 'Back to Top',
    'tab.guide': 'Beginner Tips',
    'tab.events': 'Limited Events',
    'tab.codes': 'Gift Codes',
    'tab.gifts': 'Neighbors',
    'tab.shops': 'Shops',
    'tab.creatures': 'Creature Dex',
    'tab.plants': 'Plants',
    'tab.recipes': 'Recipes',
    'tab.ingredients': 'Ingredients',
    'tab.wiki': 'Wiki',
    'tab.islets': 'Islets',
    'tab.furniture': 'Furniture',
    'tab.outfits': 'Outfits',
    'tab.achievements': 'Achievements',
    'tab.daily': 'Daily Checklist',
    'tab.progress': 'Collection',
    'recipes.h2': '👨‍🍳 Recipes',
    'achievements.h2': '🎫 Achievements & Titles',
    'creatures.h2': '🦋 Creature Dex',
    'btn.theme': '🌙 Dark Mode',
    'btn.theme.light': '☀️ Light Mode',
    'btn.add': '➕ Add Entry',
    'btn.bottomAdd': '➕ Add Custom Entry',
    'search.ph': 'Search recipes, creatures, furniture, outfits…',
    'brand.name': 'Juicy Peach\'s Petit Planet Guide',
    'hero.title1': 'Petit Planet',
    'hero.lead': 'Recipes, neighbors, creatures, plants, furniture, outfits, gift codes and daily checklists in one place. Search, filter, prep ingredients, and keep notes. Progress is saved only in your browser.',
    btn:'Privacy Policy', back:'← Back to Guide', title:'📜 Privacy Policy & Terms of Use',
    lead:'[Default Consent] By browsing or using this site, you acknowledge that you have read, understood, and agreed to all terms in this Privacy Policy and Terms of Use.',
    h1:'1. Local storage only (zero server collection)',
    p1:'This is a pure front-end static guide tool. It never collects, tracks, or uploads personal data to any server. Your catalog checks, prep calculator, custom notes and UI settings stay 100% in your browser LocalStorage. Clearing cache or switching devices will reset records.',
    h2:'2. Third-party links',
    p2:'This site contains no external platform links or recommendations. Any other website you open is covered by its own privacy policy.',
    h3:'3. Copyright & disclaimer',
    p3:'This fan site (Petit Planet Guide) is unofficial and non-commercial, with no affiliation to the developer, publisher or any operating team. Petit Planet names, trademarks and art belong to their respective owners. Data is for reference only; follow in-game notices for actual values and events.',
    h4:'4. Contact',
    p4:'For questions or copyright notices, email peacht0413@gmail.com.'
  },
  'ja': {
    'card.pending': 'データ未記載',
    'card.stam': 'スタミナ回復',
    'card.cookLv': '料理レベル',
    'card.flavor': '味付け',
    'card.mats': '材料',
    'card.effect': '効果',
    'card.obtain': '入手方法',
    'card.desc': '説明',
    'card.prep': '＋ 準備',
    'card.cond': '条件',
    'card.reward': '報酬',
    'card.loc': '出現場所',
    'card.timeWeather': '時間帯／天気',
    'card.size': '体長',
    'ui.all': 'すべて',
    'ui.searchRecipe': '料理名や材料で検索（例：トマト、ケーキ）',
    'ui.searchCreature': '生物名や図鑑番号で検索（例：095）',
    'ui.searchAchieve': '実績・称号・報酬で検索…',
    'ui.recipesCount': '全 {n} 種のレシピ',
    'ui.achieveCount': '全 {n} 件',
    'ui.prepTitle': '🧺 料理材料計算機',
    'ui.prepClear': '準備をクリア',
    'ui.noAchieve': '該当する実績／称号がありません。',
    'ui.fabJump': 'クイック移動',
    'ui.fabTop': '先頭へ',
    'tab.guide': '初心者ガイド',
    'tab.events': 'イベント',
    'tab.codes': 'ギフトコード',
    'tab.gifts': '隣人NPC',
    'tab.shops': 'ショップ',
    'tab.creatures': '生物図鑑',
    'tab.plants': '栽培',
    'tab.recipes': 'レシピ',
    'tab.ingredients': '食材',
    'tab.wiki': '百科',
    'tab.islets': '星島',
    'tab.furniture': '家具',
    'tab.outfits': 'ファッション',
    'tab.achievements': '実績＆称号',
    'tab.daily': 'デイリー',
    'tab.progress': 'コレクション',
    'recipes.h2': '👨‍🍳 レシピ',
    'achievements.h2': '🎫 実績＆称号',
    'creatures.h2': '🦋 生物図鑑',
    'btn.theme': '🌙 ダークモード',
    'btn.theme.light': '☀️ ライトモード',
    'btn.add': '➕ 図鑑を追加',
    'btn.bottomAdd': '➕ カスタム追加',
    'search.ph': 'レシピ・生物・家具・ファッションを検索…',
    'brand.name': 'ジューシーピーチのプチプラネット攻略',
    'hero.title1': 'プチプラネット',
    'hero.lead': 'レシピ、隣人、生物、栽培、家具、ファッション、ギフトコード、デイリーをひとつに。検索・絞り込み・材料計算・メモ対応。進捗はブラウザ内のみに保存されます。',
    btn:'プライバシーポリシー', back:'← ガイドに戻る', title:'📜 プライバシーポリシーと利用規約',
    lead:'【同意の默认】本サイトの閲覧・利用をもって、本ポリシーおよび利用規約の内容を読み、理解し、同意したものとみなします。',
    h1:'1. ローカル保存のみ（サーバー収集なし）',
    p1:'本サイトは完全フロントエンドの静的ガイドです。個人情報を収集・追跡・サーバーへ送信しません。図鑑チェック、材料計算、メモ、UI設定はすべてブラウザの LocalStorage のみに保存されます。キャッシュ削除や端末変更で記録はリセットされます。',
    h2:'2. 外部リンク',
    p2:'本サイトは外部プラットフォームへのリンク・推薦を掲載していません。他のサイトを開いた場合は、そのサイトのポリシーが適用されます。',
    h3:'3. 著作権と免責',
    p3:'本サイト（Petit Planet 攻略）は非公式・非商用のファン制作物であり、開発元・販売元・運営チームとは無関係です。Petit Planet の名称・商標・画像の権利は各権利者に帰属します。数値は参考情報であり、正式な値はゲーム内のお知らせに従ってください。',
    h4:'4. 連絡先',
    p4:'ご質問や著作権に関するご連絡は peacht0413@gmail.com まで。'
  }
};
function getPrivacyCopy(){
  const lang = (typeof state !== 'undefined' && state.lang) ? state.lang : 'zh-TW';
  return PRIVACY_I18N[lang] || PRIVACY_I18N['zh-TW'];
}
function renderPrivacyPage(){
  const c = getPrivacyCopy();
  const root = document.getElementById('view-privacy');
  if (!root) return;
  root.innerHTML =
    '<div class="privacy-page">' +
    '<button type="button" class="privacy-back" data-action="close-privacy" id="privacyBackBtn">' + c.back + '</button>' +
    '<h2>' + c.title + '</h2>' +
    '<div class="privacy-lead">' + c.lead + '</div>' +
    '<div class="privacy-block"><h3>' + c.h1 + '</h3><p>' + c.p1 + '</p></div>' +
    '<div class="privacy-block"><h3>' + c.h2 + '</h3><p>' + c.p2 + '</p></div>' +
    '<div class="privacy-block"><h3>' + c.h3 + '</h3><p>' + c.p3 + '</p></div>' +
    '<div class="privacy-block"><h3>' + c.h4 + '</h3><p>' + c.p4 + '</p></div>' +
    '</div>';
  const btn = document.getElementById('privacyBtn');
  if (btn) btn.textContent = c.btn;
}
window.renderPrivacyPage = renderPrivacyPage;
window.getPrivacyCopy = getPrivacyCopy;

function openPrivacyPage(){
  // Always open the shared privacy consent modal (same as first-visit popup)
  try {
    if (typeof openPrivacyConsentModal === 'function') {
      openPrivacyConsentModal('review');
    }
  } catch (e) { console.error(e); }
}

function closePrivacyPage(){
  try {
    var pv = document.getElementById('view-privacy');
    if (pv){
      pv.hidden = true;
      pv.setAttribute('hidden', '');
      pv.classList.remove('active');
      pv.style.display = '';
    }
    // Ensure no residual hidden on content views
    document.querySelectorAll('.view').forEach(function(v){
      if (v.id !== 'view-privacy') {
        v.hidden = false;
        v.removeAttribute('hidden');
      }
    });
    var tab = (typeof state !== 'undefined' && state.activeTab) ? state.activeTab : 'guide';
    if (typeof switchTab === 'function') switchTab(tab, true, true);
  } catch (e) { console.error(e); }
}
window.openPrivacyPage = openPrivacyPage;
window.closePrivacyPage = closePrivacyPage;

// First-visit privacy consent (LocalStorage key: privacy_agreed)
const PRIVACY_AGREE_KEY = 'privacy_agreed';
const PRIVACY_AGREE_BTN = {
  'zh-TW': '我已同意並返回主頁',
  'zh-CN': '我已同意并返回主页',
  'en': 'I Agree & Return to Home',
  'ja': '同意してホームに戻る'
};

function hasPrivacyAgreed(){
  try { return localStorage.getItem(PRIVACY_AGREE_KEY) === 'true'; } catch (e) { return false; }
}

function setPrivacyAgreed(){
  try { localStorage.setItem(PRIVACY_AGREE_KEY, 'true'); } catch (e) {}
}

function fillPrivacyConsentModal(){
  const modal = document.getElementById('privacyConsentModal');
  if (!modal) return;
  const c = (typeof getPrivacyCopy === 'function') ? getPrivacyCopy() : null;
  const lang = (typeof state !== 'undefined' && state.lang && ['zh-TW','zh-CN','en','ja'].indexOf(state.lang)>=0) ? state.lang : 'zh-TW';
  if (typeof state !== 'undefined') state.lang = lang;
  if (!c) return;
  const title = document.getElementById('privacyConsentTitle');
  const lead = document.getElementById('privacyConsentLead');
  const body = document.getElementById('privacyConsentBody');
  const btn = document.getElementById('privacyAgreeBtn');
  if (title) title.textContent = c.title;
  if (lead) lead.textContent = c.lead;
  if (body) {
    body.innerHTML =
      '<h3>' + c.h1 + '</h3><p>' + c.p1 + '</p>' +
      '<h3>' + c.h2 + '</h3><p>' + c.p2 + '</p>' +
      '<h3>' + c.h3 + '</h3><p>' + c.p3 + '</p>' +
      '<h3>' + c.h4 + '</h3><p>' + c.p4 + '</p>';
  }
  if (btn) btn.textContent = (PRIVACY_AGREE_BTN && PRIVACY_AGREE_BTN[lang]) ? PRIVACY_AGREE_BTN[lang] : '我已同意並返回主頁';
  // Sync top-right privacy button with current language
  const topBtn = document.getElementById('privacyBtn');
  if (topBtn) topBtn.textContent = c.btn;
  // Highlight active lang chip inside modal
  document.querySelectorAll('#privacyConsentLangs .privacy-lang-btn').forEach(function(b){
    b.classList.toggle('active', b.getAttribute('data-privacy-lang') === lang);
  });
}

function openPrivacyConsentModal(mode){
  try {
    // mode: 'first' (auto popup) or 'review' (from top-right button)
    window.__privacyModalMode = mode || 'first';
    fillPrivacyConsentModal();
    const modal = document.getElementById('privacyConsentModal');
    if (!modal) return;
    modal.hidden = false;
    modal.removeAttribute('hidden');
    modal.style.display = 'flex';
    const closeBtn = document.getElementById('privacyConsentClose');
    if (closeBtn) {
      // Show close (X) when user opens from top-right button
      if (window.__privacyModalMode === 'review') {
        closeBtn.hidden = false;
        closeBtn.removeAttribute('hidden');
      } else {
        closeBtn.hidden = true;
        closeBtn.setAttribute('hidden', '');
      }
    }
    document.documentElement.style.overflow = 'hidden';
  } catch (e) { console.error(e); }
}

function closePrivacyConsentModal(){
  try {
    const modal = document.getElementById('privacyConsentModal');
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute('hidden', '');
    modal.style.display = 'none';
    document.documentElement.style.overflow = '';
  } catch (e) { console.error(e); }
}

function agreePrivacyConsent(){
  setPrivacyAgreed();
  closePrivacyConsentModal();
  // Keep privacy button label in sync with current language
  try {
    const c = typeof getPrivacyCopy === 'function' ? getPrivacyCopy() : null;
    const topBtn = document.getElementById('privacyBtn');
    if (topBtn && c) topBtn.textContent = c.btn;
  } catch (e) {}
  // Return to main guide tab if privacy full-page was open
  try {
    const pv = document.getElementById('view-privacy');
    if (pv) { pv.hidden = true; pv.classList.remove('active'); }
    const tab = (typeof state !== 'undefined' && state.activeTab) ? state.activeTab : 'guide';
    if (typeof switchTab === 'function') switchTab(tab, true, true);
  } catch (e) {}
}

function maybeShowPrivacyConsent(){
  if (hasPrivacyAgreed()) return;
  // slight delay so first paint finishes
  setTimeout(function(){ openPrivacyConsentModal(); }, 280);
}

window.hasPrivacyAgreed = hasPrivacyAgreed;
window.openPrivacyConsentModal = openPrivacyConsentModal;
window.closePrivacyConsentModal = closePrivacyConsentModal;
window.agreePrivacyConsent = agreePrivacyConsent;
window.maybeShowPrivacyConsent = maybeShowPrivacyConsent;
window.fillPrivacyConsentModal = fillPrivacyConsentModal;


function openAddModal(type){
  try {
    const modal = document.getElementById('addModal');
    if (!modal) { console.error('addModal missing'); return; }
    modal.hidden = false;
    modal.removeAttribute('hidden');
    modal.style.display = 'flex';
    const sel = document.getElementById('addType');
    if (sel && type) {
      // map type if needed
      const opts = Array.from(sel.options).map(o => o.value);
      if (opts.indexOf(type) >= 0) sel.value = type;
    }
    if (typeof renderAddFields === 'function') renderAddFields();
    const nameInput = document.getElementById('addName');
    if (nameInput) setTimeout(function(){ nameInput.focus(); }, 50);
  } catch (e) { console.error('openAddModal', e); }
}
window.openAddModal = openAddModal;

function wireTopActions(){
  try {
    const privacyBtn = document.getElementById('privacyBtn');
    if (privacyBtn && !privacyBtn.dataset.wired){
      privacyBtn.dataset.wired = '1';
      privacyBtn.addEventListener('click', function(ev){
        ev.preventDefault();
        ev.stopPropagation();
        openPrivacyPage();
      });
    }
    document.querySelectorAll('[data-action="open-add"]').forEach(function(btn){
      if (btn.dataset.wired) return;
      btn.dataset.wired = '1';
      btn.addEventListener('click', function(ev){
        ev.preventDefault();
        ev.stopPropagation();
        openAddModal(btn.getAttribute('data-add-type') || '');
      });
    });
    document.querySelectorAll('[data-action="close-privacy"]').forEach(function(btn){
      if (btn.dataset.wired) return;
      btn.dataset.wired = '1';
      btn.addEventListener('click', function(ev){
        ev.preventDefault();
        closePrivacyPage();
      });
    });
  } catch (e) { console.error('wireTopActions', e); }
}
window.wireTopActions = wireTopActions;



window.__goTab = function(tab){
  try {
    if (typeof switchTab === 'function') { switchTab(tab, true); return; }
    document.querySelectorAll('.tab').forEach(function(b){ b.classList.toggle('active', b.getAttribute('data-tab') === tab); });
    document.querySelectorAll('.view').forEach(function(v){ v.classList.toggle('active', v.getAttribute('data-view') === tab); });
  } catch (err) { console.error(err); }
};

// ============================================================
// 基礎工具 / 狀態 / LocalStorage
// ============================================================
const LS_KEY = 'peach_valley_guide_v2';
const $ = (sel, root = document) => (root || document).querySelector(sel);
const $$ = (sel, root = document) => Array.from((root || document).querySelectorAll(sel));
const esc = (v) => {
  return String(v == null ? '' : v)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

function mulberry32(a){
  return function(){
    a |= 0;
    a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
const R = mulberry32(0x5EED2026);
const rnd = (n) => Math.floor(R() * n);
const pick = (arr) => arr[rnd(arr.length)];
const pickN = (arr, n) => {
  const copy = arr.slice();
  const out = [];
  while (copy.length && out.length < n) out.push(copy.splice(rnd(copy.length), 1)[0]);
  return out;
};
function shuffled(arr){
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--){
    const j = rnd(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function bagFrom(counts){
  const out = [];
  Object.keys(counts).forEach(k => { for (let i = 0; i < counts[k]; i++) out.push(k); });
  return shuffled(out);
}
function clampNum(n, min, max){ return Math.max(min, Math.min(max, Number(n) || 0)); }
function nf(n){ return Number(n || 0).toLocaleString('zh-Hant'); }
function uniqueName(base, used, suffixes){
  if (!used.has(base)) { used.add(base); return base; }
  const pool = suffixes || ['經典款','復古款','鄉村款','現代款','典雅款','可愛款','星海款','月光款','甜心款','靜謐款'];
  for (let i = 0; i < pool.length; i++){
    const candidate = base + '・' + pool[i];
    if (!used.has(candidate)) { used.add(candidate); return candidate; }
  }
  let n = 2;
  while (used.has(base + '・' + n)) n++;
  const candidate = base + '・' + n;
  used.add(candidate);
  return candidate;
}


// ============================================================
// I18N · 四語即時翻譯（純前端）
// ============================================================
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
    if (sort && sort.options) {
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

function setFontSize(val){
  // 以 html 根元素百分比控制全站 rem 縮放：87.5%=小、100%=中、112.5%=大、125%=特大
  const map = {
    '14': 87.5, '16': 100, '18.5': 112.5, '21': 125,
    14: 87.5, 16: 100, 18.5: 112.5, 21: 125,
    '87.5': 87.5, '100': 100, '112.5': 112.5, '125': 125,
    87.5: 87.5, 100: 100, 112.5: 112.5, 125: 125,
    '115': 112.5, 115: 112.5, '130': 125, 130: 125
  };
  let pct = map[val];
  if (pct == null) pct = map[String(val)];
  if (pct == null) {
    const n = parseFloat(val);
    if (!isNaN(n) && n > 0 && n <= 40) {
      // 舊版 px 數值 → 百分比
      pct = (n / 16) * 100;
    } else if (!isNaN(n) && n >= 50 && n <= 200) {
      pct = n;
    } else {
      pct = 100;
    }
  }
  // 四檔吸附
  const steps = [87.5, 100, 112.5, 125];
  let best = 100, bestDiff = Infinity;
  steps.forEach(function(s){
    const d = Math.abs(s - pct);
    if (d < bestDiff) { bestDiff = d; best = s; }
  });
  pct = best;
  state.fontSize = pct;
  document.documentElement.style.fontSize = pct + '%';
  try { localStorage.setItem('pp_font_size', String(pct)); } catch (_) {}
  document.querySelectorAll('.font-size-bar button').forEach(function(b){
    const v = parseFloat(b.getAttribute('data-fontsize'));
    b.classList.toggle('active', Math.abs(v - pct) < 0.05);
  });
  if (typeof saveState === 'function') saveState();
}


const DEFAULT_STATE = {
  v: 2,
  theme: 'light',
  lang: 'zh-TW',
  fontSize: 100,
  collected: {},
  custom: [],
  daily: {},
  dailyStamp: '',
  codes: {},
  prep: [],
  cart: [],
  gacha: { pulls: 0, sinceSSR: 0, history: [] },
  photos: {},
  personalGuides: [],
  activeTab: 'guide'
};
let state = DEFAULT_STATE;

function loadState(){
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
    const parsed = JSON.parse(raw);
    return Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), parsed || {});
  } catch(e){
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }
}
state = loadState();
// Force Traditional Chinese as default; never auto-detect browser language
(function(){
  const allowed = { 'zh-TW':1, 'zh-CN':1, 'en':1, 'ja':1 };
  if (!state.lang || !allowed[state.lang]) state.lang = 'zh-TW';
  // On first visit (privacy not agreed yet), always start in zh-TW
  try {
    if (localStorage.getItem('privacy_agreed') !== 'true') {
      state.lang = 'zh-TW';
    }
  } catch (e) { state.lang = 'zh-TW'; }
})();
if (!state.fontSize) state.fontSize = 100;
if (!Array.isArray(state.custom)) state.custom = [];
if (!Array.isArray(state.prep)) state.prep = [];
if (!Array.isArray(state.cart)) state.cart = [];
if (!state.gacha || typeof state.gacha !== 'object') state.gacha = { pulls: 0, sinceSSR: 0, history: [] };
if (!Array.isArray(state.gacha.history)) state.gacha.history = [];
state.collected = state.collected || {};
state.daily = state.daily || {};
state.codes = state.codes || {};
if (!state.photos || typeof state.photos !== 'object') state.photos = {};

let saveTimer = null;
function saveState(){
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch(e){}
  }, 80);
}

let toastTimer = null;
function toast(message){
  const el = $('#toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2300);
}

function applyTheme(theme){
  state.theme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = state.theme;
  const btn = $('#themeBtn');
  if (btn) btn.textContent = state.theme === 'dark' ? t('btn.theme.light') : t('btn.theme');
  saveState();
}

function collectedCount(items){
  return items.reduce((n, item) => n + (state.collected[item.id] ? 1 : 0), 0);
}
function isCollected(item){ return !!state.collected[item.id]; }
function toggleCollected(id, on){
  if (on) state.collected[id] = true;
  else delete state.collected[id];
  saveState();
}
function customOf(type){
  return state.custom.filter(x => x.type === type);
}
function appendCustomToDB(){
  try {
    (state.custom && state.custom.islet || []).forEach(c => {
      if (!DB.islets) DB.islets = [];
      if (!DB.islets.some(x => x.id === c.id)) DB.islets.push(c);
    });
  } catch(e){}

  const groups = {
    recipe: DB.recipes,
    creature: DB.creatures,
    crop: DB.crops,
    flower: DB.flowers,
    tree: DB.trees,
    furniture: DB.furniture,
    outfit: DB.outfits,
    npc: DB.npcs,
    code: DB.codes,
    ingredient: DB.ingredients
  };
  state.custom.forEach(raw => {
    const group = groups[raw.type];
    if (!group) return;
    if (group.some(x => x.id === raw.id)) return;
    group.push(Object.assign({ custom: true }, raw));
  });
}

const TYPE_META = {
  recipe:      { icon:'🍲', name:'食譜',       tab:'recipes' },
  creature:    { icon:'🐟', name:'生物',       tab:'creatures' },
  crop:        { icon:'🌾', name:'作物',       tab:'plants', sub:'crops' },
  flower:      { icon:'🌸', name:'花卉',       tab:'plants', sub:'flowers' },
  tree:        { icon:'🌳', name:'樹木',       tab:'plants', sub:'trees' },
  furniture:   { icon:'🪑', name:'家具',       tab:'furniture' },
  outfit:      { icon:'👗', name:'穿搭',       tab:'outfits' },
  npc:         { icon:'💌', name:'友鄰',       tab:'gifts' },
  code:        { icon:'🎁', name:'兌換碼',     tab:'codes' },
  ingredient:  { icon:'🍑', name:'食材',       tab:'ingredients' }
};

// 全站搜尋索引會用到
let ALL_SEARCH_ROWS = [];

// ============================================================
// 圖鑑資料（以程式化方式生成完整規模；所有數字與篩選選項可運作）
// ============================================================
const DB = {
  recipes: [], npcs: [], creatures: [], flowers: [], trees: [], crops: [],
  furniture: [], outfits:   []  /* do not wipe quality/source/color/set/style */, ingredients: [], codes: [], events: [],
  wiki: [], gacha: [], reverse: [],
  materials: [], islets: []
};
// 與外部 .js 共享同一個 DB，避免 window.DB 與本檔 const DB 脫節
window.DB = DB;
try {
  if (window.ISLET_DATA && window.ISLET_DATA.length) {
    DB.islets = window.ISLET_DATA.map(function(d){ return Object.assign({ type:'islet' }, d); });
  }
} catch (_e) {}
// 植物資料：plants.js 可能已就緒；稍後在 applyMuCrop 後會再強制灌一次
try {
  if (typeof window.initPlantData === 'function') window.initPlantData(DB);
} catch (_e) {}


// ---------- 食材 ----------
// Single source of truth: [name, type, icon, obtain]. No price / unlock level / codex text.
const INGREDIENT_DEFS = [
  ['小麥','穀物','🌾','農田種植（格連商店購買種子）｜禾夏・塔法皆可栽種'],
  ['番茄','蔬菜','🍅','農田種植（格連商店購買種子）｜禾夏特產'],
  ['百香果','水果','🍇','果樹／野外採集｜星海星嶼探索'],
  ['馬鈴薯','蔬菜','🥔','農田種植（格連商店購買種子）｜塔法特產'],
  ['胡蘿蔔','蔬菜','🥕','農田種植（格連商店購買種子）｜禾夏特產'],
  ['南瓜','蔬菜','🎃','農田種植（格連商店購買種子）｜禾夏特產'],
  ['辣椒','蔬菜','🌶️','農田種植（格連商店購買種子）｜塔法特產'],
  ['竹筍','蔬菜','🎋','果樹／野外採集｜禾夏星系特產・星海星嶼'],
  ['蘑菇','菇類','🍄','野外採集｜星海星嶼探索'],
  ['洋蔥','蔬菜','🧅','農田種植（格連商店購買種子）｜禾夏特產'],
  ['草莓','水果','🍓','農田種植（格連商店購買種子）｜禾夏特產'],
  ['藍莓','水果','🫐','果樹／野外採集｜禾夏星系特產・星海星嶼'],
  ['奇異果','水果','🥝','果樹／野外採集｜禾夏星系特產・星海星嶼'],
  ['櫻桃','水果','🍒','果樹／野外採集｜禾夏星系特產・星海星嶼'],
  ['火龍果','水果','🍈','果樹／野外採集｜塔法星系特產・星海星嶼'],
  ['稻米','穀物','🍚','農田種植（格連商店購買種子）｜禾夏特產'],
  ['玉米','穀物','🌽','農田種植（格連商店購買種子）｜禾夏特產'],
  ['鮮奶','乳製品','🥛','牧場飼養取得｜格連商店購買'],
  ['雞蛋','蛋類','🥚','牧場飼養取得｜格連商店購買'],
  ['鱸魚','魚類','🐟','釣魚獲得｜河流・平原湖泊'],
  ['鯉魚','魚類','🐠','釣魚獲得｜河流・山地湖泊'],
  ['章魚','海鮮','🐙','退潮趕海獲得｜星海星嶼礁岩'],
  ['蝦','海鮮','🦐','退潮趕海獲得｜潮間帶'],
  ['龍蝦','海鮮','🦞','退潮趕海獲得｜星海星嶼礁岩'],
  ['貝類','海鮮','🦪','退潮趕海獲得｜潮間帶・沙灘'],
  ['海帶','海鮮','🌿','退潮趕海獲得｜近海・潮間帶'],
  ['牛肉','肉類','🥩','牧場飼養取得｜格連商店購買'],
  ['豬肉','肉類','🍖','格連商店購買'],
  ['雞肉','肉類','🍗','格連商店購買'],
  ['起司','乳製品','🧀','工作台加工製作（鮮奶）｜格連商店購買'],
  ['奶油','乳製品','🧈','工作台加工製作（鮮奶）｜格連商店購買'],
  ['蜂蜜','調味','🍯','野外採集｜禾夏花叢・蜂巢'],
  ['香草','調味','🌿','野外採集｜禾夏・塔法花叢'],
  ['蒜頭','調味','🧄','農田種植（格連商店購買種子）｜禾夏特產'],
  ['薑','調味','🫚','農田種植（格連商店購買種子）｜塔法特產'],
  ['檸檬','水果','🍋','果樹／野外採集｜塔法星系特產'],
  ['蘋果','水果','🍎','果樹／野外採集｜禾夏星系特產・星海星嶼'],
  ['柑橘','水果','🍊','果樹／野外採集｜禾夏星系特產'],
  ['葡萄','水果','🍇','果樹／野外採集｜塔法星系特產'],
  ['可可','調味','🍫','格連商店購買'],
  ['咖啡','調味','☕','格連商店購買'],
  ['茶葉','調味','🍵','野外採集｜禾夏茶園'],
  ['麵粉','穀物','🥖','工作台加工製作（小麥）｜格連商店購買'],
  ['糖','調味','🍬','格連商店購買'],
  ['鹽','調味','🧂','格連商店購買'],
  ['醬油','調味','🫙','工作台加工製作｜格連商店購買'],
  ['醋','調味','🍶','工作台加工製作（穀物發酵）'],
  ['香菇','菇類','🍄','野外採集｜星海星嶼探索'],
  ['松露','菇類','🌰','野外採集｜星海星嶼探索（稀有）'],
  ['魚露','調味','🐟','工作台加工製作（魚類）'],
  ['海鹽','調味','🧂','退潮趕海獲得｜潮間帶鹽田'],
  ['辣椒粉','調味','🌶️','工作台加工製作（辣椒）'],
  ['肉桂','調味','🪵','格連商店購買'],
  ['薄荷','調味','🌿','野外採集｜禾夏・星海花叢'],
  ['玫瑰','特殊','🌹','農田種植（花圃）｜禾夏特產'],
  ['薰衣草','特殊','🌸','農田種植（花圃）｜禾夏特產'],
  ['星塵','特殊','✨','野外採集｜星海星嶼夜間探索'],
  ['露芽','特殊','🌱','星海商店購買｜星海星嶼任務獎勵'],
  ['氣泡水','特殊','🫧','工作台加工製作'],
  ['冰塊','特殊','🧊','格連商店購買'],
  ['優格','乳製品','🥣','工作台加工製作（鮮奶）'],
  ['鮮奶油','乳製品','🍦','工作台加工製作（鮮奶）'],
  ['果醬','調味','🍯','工作台加工製作（水果＋糖）'],
  ['堅果','特殊','🥜','野外採集｜禾夏・塔法果樹下'],
  ['燕麥','穀物','🌾','農田種植（格連商店購買種子）｜塔法特產'],
  ['藜麥','穀物','🫘','農田種植（格連商店購買種子）｜塔法特產'],
  ['米酒','調味','🍶','工作台加工製作（稻米）'],
  ['味噌','調味','🍲','工作台加工製作（穀物發酵）']
];

// Card shows only: icon + name + type badge, then "obtain" and "used in recipes".
const INGREDIENTS = INGREDIENT_DEFS.map((d, i) => ({
  id: 'ing-' + (i + 1),
  name: d[0],
  type: d[1],
  icon: d[2],
  source: d[3],
  level: '',
  price: null,
  desc: '',
  note: ''
}));
DB.ingredients = INGREDIENTS;

// ---------- 食譜 ----------
const VISIBLE_TAG_COUNTS = {
  '小麥':33, '水果類':31, '蔬菜類':28, '奶':23, '穀物類':22, '稻米':17,
  '魚類':16, '肉':14, '菇類':14, '番茄':11, '海鮮':10, '蛋':10,
  '貝類':8, '馬鈴薯':8, '辣椒':8, '竹筍':7, '蝦類':7, '龍蝦':8
};
const HIDDEN_TAGS = ['蜂蜜','香草','奶油','起司','檸檬','蘋果','茶葉','麵粉','糖','堅果','海帶','豬肉','雞肉'];
const RECIPE_TAG_POOL = bagFrom(VISIBLE_TAG_COUNTS).concat(HIDDEN_TAGS);
const EXTRA_VISIBLE_TAGS = ['草莓','鮮奶'];

const DISH_NAMES = ["家常什錦鍋", "百果甜甜圈", "斑斕桃包", "菠蘿燴飯", "菠香煨魚串", "草莓奶蛋糕", "潮汐優格", "炒鮮蔬", "炒蟹貝", "橙香桃包", "熾汁多果串燒", "刺鍋海膽蒸蛋", "地三鮮", "冬蟲夏草煲", "獨角仙米麵包", "多彩萃蔬汁", "多果流彩撈飯", "番茄烤薯餅", "番茄龍蝦湯", "番茄炸魚披薩", "番筍紅宋湯", "馥郁瓜果茶", "甘蔬米酪", "穀物粥", "裹裹蝦炸魚", "果蔬沙拉", "果酥烤魚", "果味爆米花", "果香魚壺", "海岸風情串燒", "海膽龍蝦湯", "海燴焗飯", "海鮮大鋪麵", "海鮮粥", "禾夏果米釀", "禾夏果一杯", "禾夏米麥奶", "和煦花果茶", "紅穗絳桃包", "轟炸大菇肉", "胡蘿蔔燉肉", "花果罐罐奶", "花香蜜瓜派", "火龍果芒酪酪", "家常什錦砂鍋", "家常什錦燒烤", "家常什錦飲", "茄茄擂辣飯", "健康金玉沙拉", "薑餅曲奇", "晶彩蒸魚飯", "靚仔魚蝦湯", "菌菇湯", "菌菇鮮魚羹", "卡拉紅醬燉肉", "烤米布丁", "辣龍蝦過海", "藍莓厚乳鬆餅", "藍莓桃包", "烈火蘿蘿", "琉璃水果派", "露營方便烤魚", "麥烘蛋糕", "滿滿大燴菜", "漫香果麥奶", "莓果拌拌碗", "莓莓花乳", "美味海風披薩", "夢幻百香溢滿杯", "夢幻草莓奶蛋糕", "夢幻衝擊馬鈴薯派", "夢幻番茄湯汁麵", "夢幻海岸蝦魚筵", "夢幻海貝海鮮燴", "夢幻海膽叢林筵", "夢幻胡蘿蔔濃湯", "夢幻茄鯗丸子宴", "夢幻錦繡香蔬宴", "夢幻金玉滿堂飯", "夢幻捲心仙春捲", "夢幻流心菠蘿撻", "夢幻流心火蛋糕", "夢幻麥千層漢堡", "夢幻奇蹟蒜龍蝦", "夢幻熗爆辣鮮飯", "夢幻全家福塔可", "夢幻三仙過海魚", "夢幻什錦砂鍋", "夢幻什錦燒烤", "夢幻什錦飲", "夢幻舒身沙拉", "夢幻雙色升魚筵", "夢幻水果烤蝦拼盤", "夢幻蒜辣蟹肉煲", "夢幻蒜蓉海鮮咖", "夢幻甜瓜莓夢汁", "夢幻星莓漫遊派", "夢幻魚鮮壽司", "綿綿麥奶", "蕈菇果蔬串燒", "年糕蔬菇麵", "年有餘慶羹", "暖暖陽湯麵", "奇蹟盛宴暢飲桶", "奇蹟盛宴大鍋燉", "奇蹟盛宴大烤串", "奇蹟盛宴豐年飯", "奇蹟盛宴極火炒", "奇蹟盛宴甜點塔", "奇蹟盛宴瓦罐湯", "奇蹟盛宴炸串碗", "恰卡貝羹", "沁涼水果麵", "青蔬果汁", "慶祝時刻蛋糕", "肉餅蒸蛋", "三色果米糕", "三色蔬焗飯", "莎莎醬辣捲餅", "神祕的菜", "神祕的茶", "神祕的果汁", "神祕的烘焙", "拾貝粥", "時蔬燒烤派對", "時魚湯", "蔬風烤魚", "樹果一號派對", "蔬山馬鈴薯泥", "四時蔬果湯", "酥脆茄盒", "蒜香流心奶麵包", "塔法果昔", "湯汁番茄魚", "甜餅果茶", "甜瓜珍色花茶", "天然沙拉", "恬恬米果釀", "田園蔬薈披薩", "外婆菜飯", "握魚大手卷", "無限捲心暖湯鍋", "鮮篤魚湯", "鮮風龍蝦鍋", "鮮果叻沙海鮮", "鮮莓慕雪蛋糕", "香米糕", "鄉蔬小麥麵", "鄉村風味粥", "新春餃子", "新春湯圓", "絢爛果汁", "陽光菠菠蛋糕", "羊羊得意糕", "魚蔬大拉麵", "魚香焗飯", "原香醇麥蛋糕", "雲朵小餅乾", "珍蔬麥飲", "珍稀什錦砂鍋", "珍稀什錦燒烤", "珍稀什錦飲", "珍蟹醃篤鮮", "蒸海鮮", "炙魚烤蝦貝", "竹香蘋果冰"];

/* 僅保留已核對的菜名；其餘欄位一律留空，由校正表補上已驗證資料 */
DISH_NAMES.forEach((name, i) => {
  DB.recipes.push({
    id: 'rc-' + (i + 1),
    name,
    tool: '', cat: '', lv: null, effect: '',
    stamina: null, price: null, rank: '', taste: '',
    tags: [], mats: [], source: '', obtain: '',
    desc: '', note: ''
  });
});

// ---------- 食譜名稱／材料校正 ----------
const RECIPE_CORRECTIONS = {
  '蕈菇果蔬串燒': { tags:['菇類','蔬菜類','水果類'], mats:[{name:'菇類',qty:1},{name:'蔬菜類',qty:1},{name:'水果類',qty:1}], tool:'烤箱', cat:'簡單', stamina:40, effect:'', note:'材料為菇類＋蔬菜類＋水果類（串燒）。' },
  '熾汁多果串燒': { tags:['水果類'], mats:[{name:'水果類',qty:2}], tool:'烤箱', cat:'簡單', stamina:30 },
  '菠香煨魚串': { tags:['魚類','鳳梨'], mats:[{name:'魚類',qty:1},{name:'鳳梨',qty:1}], tool:'烤箱', cat:'簡單', stamina:45 },
  '海岸風情串燒': { tags:['海鮮','水果類','肉'], mats:[{name:'海鮮',qty:1},{name:'水果類',qty:1},{name:'肉',qty:1}], tool:'烤箱', cat:'招牌', stamina:70, effect:'輕盈潛行' },
  '鄉村風味粥': { tags:['蔬菜類','穀物類'], mats:[{name:'蔬菜類',qty:1},{name:'穀物類',qty:1}], tool:'煮鍋', cat:'簡單', stamina:40 },
  '卡拉紅醬燉肉': { tags:['葷菜','穀物類'], mats:[{name:'葷菜',qty:1},{name:'穀物類',qty:1}], tool:'煮鍋', cat:'秘製', stamina:90, effect:'快速翻土' },
  '四時蔬果湯': { tags:['水果類','蔬菜類'], mats:[{name:'水果類',qty:1},{name:'蔬菜類',qty:1}], tool:'煮鍋', cat:'簡單', stamina:50, effect:'快速翻土' },
  '海鮮大鋪麵': { tags:['海鮮','小麥'], mats:[{name:'海鮮',qty:1},{name:'小麥',qty:1}], tool:'煮鍋', cat:'簡單', stamina:70, effect:'輕盈潛行' },
  '恰卡貝羹': { tags:['貝類','辣椒','蔬菜類'], mats:[{name:'貝類',qty:1},{name:'辣椒',qty:1},{name:'蔬菜類',qty:1}], tool:'煮鍋', cat:'招牌', stamina:80, effect:'快速翻土' },
  '茄茄擂辣飯': { tags:['茄子','辣椒','稻米'], mats:[{name:'茄子',qty:1},{name:'辣椒',qty:1},{name:'稻米',qty:1}], tool:'煮鍋', cat:'招牌', stamina:70, effect:'大力播灑' },
  '菌菇湯': { tags:['菇類'], mats:[{name:'菇類',qty:2}], tool:'煮鍋', cat:'簡單', stamina:30 },
  '番茄龍蝦湯': { tags:['番茄','龍蝦'], mats:[{name:'番茄',qty:1},{name:'龍蝦',qty:1}], tool:'煮鍋', cat:'簡單', stamina:40, effect:'大力播灑' },
  '番筍紅宋湯': { tags:['番茄','竹筍','馬鈴薯'], mats:[{name:'番茄',qty:1},{name:'竹筍',qty:1},{name:'馬鈴薯',qty:1}], tool:'煮鍋', cat:'招牌', stamina:70, effect:'快速翻土' },
  '炙魚烤蝦貝': { tags:['海魚','蝦類','貝類'], mats:[{name:'海魚',qty:1},{name:'蝦類',qty:1},{name:'貝類',qty:1}], tool:'烤箱', cat:'招牌', stamina:80, effect:'釣魚之力' },
  '竹香蘋果冰': { tags:['竹筍','水果類'], mats:[{name:'竹筍',qty:1},{name:'水果類',qty:1}], tool:'煮鍋', cat:'秘製', stamina:60, effect:'大力敲伐' },
  '雲朵小餅乾': { tags:['小麥','奶'], mats:[{name:'小麥',qty:1},{name:'奶',qty:1}], tool:'烤箱', cat:'秘製', stamina:70 },
  '百果甜甜圈': { tags:['水果類','小麥'], mats:[{name:'水果類',qty:1},{name:'小麥',qty:1}], tool:'烤箱', cat:'秘製', stamina:80 },
  '地三鮮': { tags:['馬鈴薯','茄子','青椒'], mats:[{name:'馬鈴薯',qty:1},{name:'茄子',qty:1},{name:'青椒',qty:1}], tool:'煮鍋', cat:'招牌', stamina:60 },
  '外婆菜飯': { tags:['穀物類','胡蘿蔔','番茄','高麗菜'], mats:[{name:'穀物類',qty:1},{name:'胡蘿蔔',qty:1},{name:'番茄',qty:1},{name:'高麗菜',qty:1}], tool:'煮鍋', cat:'宴客', stamina:160, effect:'快速翻土' },
  '轟炸大菇肉': { tags:['趕海生物','菇類'], mats:[{name:'趕海生物',qty:1},{name:'菇類',qty:1}], tool:'煮鍋', cat:'秘製', stamina:90, effect:'大力敲伐' },
  '橙香桃包': { tags:['小麥','黃色水果'], mats:[{name:'小麥',qty:1},{name:'黃色水果',qty:1}], tool:'煮鍋', cat:'秘製', stamina:80, effect:'大力播灑' },
  '紅穗絳桃包': { tags:['小麥','紅色水果'], mats:[{name:'小麥',qty:1},{name:'紅色水果',qty:1}], tool:'烤箱', cat:'秘製', stamina:80, effect:'大力播灑' },
  '露營方便烤魚': { tags:['魚類'], mats:[{name:'魚類',qty:2}], tool:'烤箱', cat:'秘製', stamina:90, effect:'釣魚之力' },
  '甜餅果茶': { tags:['小麥','水果類'], mats:[{name:'小麥',qty:1},{name:'水果類',qty:1}], tool:'煮鍋', cat:'秘製', stamina:35 },
  '菌菇湯': { tags:['菇類'], mats:[{name:'菇類',qty:2}], tool:'烹飪鍋', cat:'簡單', style:'羹湯', taste:'鮮', stam:30, lv:1 },
  '穀物粥': { tags:['穀物類'], mats:[{name:'穀物類',qty:2}], tool:'烹飪鍋', cat:'簡單', style:'主食', taste:'淡', effect:'大力揮擊 一階', stam:40, lv:2 },
  '炒鮮蔬': { tags:['蔬菜類'], mats:[{name:'蔬菜類',qty:2}], tool:'烹飪鍋', cat:'簡單', style:'熱炒料理', taste:'鹹', effect:'大力播灑 一階', stam:40, lv:3 },
  '鄉村風味粥': { tags:['蔬菜類', '穀物類'], mats:[{name:'蔬菜類',qty:1},{name:'穀物類',qty:1}], tool:'烹飪鍋', cat:'簡單', style:'主食', taste:'淡', stam:40, lv:2 },
  '海鮮粥': { tags:['海鮮', '穀物類'], mats:[{name:'海鮮',qty:1},{name:'穀物類',qty:1}], tool:'烹飪鍋', cat:'簡單', style:'主食', taste:'鮮', stam:45, lv:2 },
  '菌菇鮮魚羹': { tags:['菇類', '魚類'], mats:[{name:'菇類',qty:1},{name:'魚類',qty:1}], tool:'烹飪鍋', cat:'簡單', style:'羹湯', taste:'鮮', stam:40, lv:2 },
  '炒蟹貝': { tags:['海鮮', '貝類'], mats:[{name:'蟹',qty:1},{name:'貝類',qty:1}], tool:'烹飪鍋', cat:'簡單', style:'熱炒料理', taste:'鮮', stam:45, lv:2 },
  '番茄龍蝦湯': { tags:['番茄', '龍蝦'], mats:[{name:'番茄',qty:1},{name:'龍蝦',qty:1}], tool:'烹飪鍋', cat:'簡單', style:'羹湯', taste:'鮮', effect:'大力播灑 一階', stam:40, lv:3 },
  '海膽龍蝦湯': { tags:['海鮮', '龍蝦'], mats:[{name:'海膽',qty:1},{name:'龍蝦',qty:1}], tool:'烹飪鍋', cat:'簡單', style:'羹湯', taste:'鮮', stam:40, lv:3 },
  '靚仔魚蝦湯': { tags:['魚類', '蝦'], mats:[{name:'海水魚',qty:1},{name:'蝦',qty:1}], tool:'烹飪鍋', cat:'簡單', style:'羹湯', taste:'鮮', stam:40, lv:2 },
  '蒸海鮮': { tags:['海鮮'], mats:[{name:'海鮮',qty:2}], tool:'烹飪鍋', cat:'簡單', style:'主食', taste:'鮮', stam:45, lv:2 },
  '果蔬沙拉': { tags:['水果類', '菇類'], mats:[{name:'水果或花朵',qty:1},{name:'菇類',qty:1}], tool:'烹飪鍋', cat:'簡單', style:'主食', taste:'甜', stam:35, lv:1 },
  '青蔬果汁': { tags:['水果類', '蔬菜類'], mats:[{name:'水果類',qty:1},{name:'蔬菜類',qty:1}], tool:'攪拌機', cat:'簡單', style:'飲品', taste:'甜', stam:35, lv:2 },
  '絢爛果汁': { tags:['水果類'], mats:[{name:'水果類',qty:2}], tool:'攪拌機', cat:'簡單', style:'飲品', taste:'甜', stam:30, lv:1 },
  '和煦花果茶': { tags:['水果類'], mats:[{name:'水果或花朵',qty:1},{name:'花',qty:1}], tool:'烹飪鍋', cat:'簡單', style:'飲品', taste:'甜', stam:30, lv:1 },
  '馥郁瓜果茶': { tags:['水果類'], mats:[{name:'水果類',qty:2}], tool:'烹飪鍋', cat:'簡單', style:'飲品', taste:'甜', stam:30, lv:1 },
  '烤米布丁': { tags:['稻米'], mats:[{name:'稻米',qty:2}], tool:'烤箱', cat:'簡單', style:'甜點', taste:'甜', effect:'大力揮擊 一階', stam:35, lv:2 },
  '果味爆米花': { tags:['水果類'], mats:[{name:'水果類',qty:2}], tool:'烤箱', cat:'簡單', style:'燒烤', taste:'甜', stam:30, lv:1 },
  '魚香焗飯': { tags:['魚類', '穀物類'], mats:[{name:'魚類',qty:1},{name:'穀物類',qty:1}], tool:'烤箱', cat:'簡單', style:'主食', taste:'鮮', stam:45, lv:2 },
  '蔬風烤魚': { tags:['魚類', '蔬菜類'], mats:[{name:'淡水魚',qty:1},{name:'蔬菜類',qty:1}], tool:'烤箱', cat:'簡單', style:'燒烤', taste:'鮮', stam:45, lv:2 },
  '果酥烤魚': { tags:['水果類', '魚類'], mats:[{name:'水果類',qty:1},{name:'海水魚',qty:1}], tool:'烤箱', cat:'簡單', style:'燒烤', taste:'甜｜鮮', effect:'釣魚增益 一階', stam:45, lv:3 },
  '菠香煨魚串': { tags:['魚類', '鳳梨'], mats:[{name:'魚類',qty:1},{name:'鳳梨',qty:1}], tool:'烤箱', cat:'簡單', style:'燒烤', taste:'甜｜鮮', stam:45, lv:3 },
  '胡蘿蔔燉肉': { tags:['胡蘿蔔', '肉'], mats:[{name:'豐碩或奇異胡蘿蔔',qty:1},{name:'肉類',qty:1}], tool:'烹飪鍋', cat:'簡單', style:'燉煮料理', taste:'鹹', effect:'大力揮擊 一階', stam:50, lv:3 },
  '竹香蘋果冰': { tags:['竹筍', '水果類'], mats:[{name:'竹筍',qty:1},{name:'紫品質以上水果',qty:1}], tool:'烹飪鍋', cat:'簡單', style:'甜點', taste:'甜', stam:60, lv:4 },
  '沁涼水果麵': { tags:['水果類', '小麥'], mats:[{name:'水果類',qty:1},{name:'豐碩或奇異小麥',qty:1}], tool:'烹飪鍋', cat:'簡單', style:'主食', taste:'甜', effect:'大力播灑 一階', stam:60, lv:4 },
  '雲朵小餅乾': { tags:['小麥', '鮮奶'], mats:[{name:'豐碩或奇異小麥',qty:1},{name:'鮮奶',qty:1}], tool:'烤箱', cat:'簡單', style:'甜點', taste:'甜', stam:70, lv:4 },
  '綿綿麥奶': { tags:['穀物類', '鮮奶'], mats:[{name:'紫品質以上穀物',qty:1},{name:'鮮奶',qty:1}], tool:'攪拌機', cat:'簡單', style:'飲品', taste:'甜', effect:'快速翻土 一階', stam:50, lv:3 },
  '四時蔬果湯': { tags:['水果類', '蔬菜類'], mats:[{name:'紫品質以上水果',qty:1},{name:'蔬菜類',qty:1}], tool:'烹飪鍋', cat:'簡單', style:'羹湯', taste:'淡', effect:'快速翻土 一階', stam:50, lv:3 },
  '番茄炸魚披薩': { tags:['番茄', '魚類', '小麥'], mats:[{name:'番茄',qty:1},{name:'魚類',qty:1},{name:'小麥',qty:1}], tool:'烤箱', cat:'特色', style:'主食', taste:'鹹｜鮮', stam:60, lv:4 },
  '地三鮮': { tags:['馬鈴薯', '茄子', '辣椒'], mats:[{name:'馬鈴薯',qty:1},{name:'豐碩或奇異茄子',qty:1},{name:'辣椒',qty:1}], tool:'烹飪鍋', cat:'特色', style:'熱炒料理', taste:'鹹', stam:80, lv:5 },
  '轟炸大菇肉': { tags:['菇類', '海鮮'], mats:[{name:'菇類',qty:1},{name:'紫品質以上海鮮',qty:1}], tool:'烹飪鍋', cat:'特色', style:'炸物', taste:'鮮', stam:90, lv:5 },
  '卡拉紅醬燉肉': { tags:['肉', '穀物類'], mats:[{name:'紫品質以上肉類',qty:1},{name:'穀物類',qty:1}], tool:'烹飪鍋', cat:'特色', style:'燉煮料理', taste:'鹹', stam:90, lv:5 },
  '晶彩蒸魚飯': { tags:['魚類', '稻米', '蔬菜類'], mats:[{name:'紫品質以上淡水魚',qty:1},{name:'稻米',qty:1},{name:'蔬菜類',qty:1}], tool:'烹飪鍋', cat:'特色', style:'主食', taste:'鮮', effect:'釣魚增益 二階', stam:90, lv:5 },
  '魚蔬大拉麵': { tags:['魚類', '蔬菜類', '小麥'], mats:[{name:'魚類',qty:1},{name:'蔬菜類',qty:1},{name:'豐碩或奇異小麥',qty:1}], tool:'烹飪鍋', cat:'特色', style:'主食', taste:'鮮', effect:'快速翻土 二階', stam:90, lv:5 },
  '握魚大手卷': { tags:['魚類', '蔬菜類', '稻米'], mats:[{name:'海水魚',qty:1},{name:'蔬菜類',qty:1},{name:'豐碩或奇異稻米',qty:1}], tool:'烹飪鍋', cat:'特色', style:'主食', taste:'鮮', effect:'快速翻土 二階', stam:90, lv:5 },
  '百果甜甜圈': { tags:['小麥', '水果類'], mats:[{name:'小麥',qty:1},{name:'紫品質以上水果',qty:1}], tool:'烤箱', cat:'特色', style:'甜點', taste:'甜', stam:80, lv:5 },
  '藍莓桃包': { tags:['小麥', '藍莓'], mats:[{name:'豐碩或奇異小麥',qty:1},{name:'藍色果實',qty:1}], tool:'烹飪鍋', cat:'特色', style:'甜點', taste:'甜', stam:80, lv:5 },
  '橙香桃包': { tags:['小麥', '水果類'], mats:[{name:'豐碩或奇異小麥',qty:1},{name:'黃色水果',qty:1}], tool:'烹飪鍋', cat:'特色', style:'甜點', taste:'甜', stam:80, lv:5 },
  '紅穗絳桃包': { tags:['小麥', '水果類'], mats:[{name:'豐碩或奇異小麥',qty:1},{name:'紅色水果',qty:1}], tool:'烤箱', cat:'特色', style:'甜點', taste:'甜', stam:80, lv:5 },
  '斑斕桃包': { tags:['小麥', '水果類'], mats:[{name:'豐碩或奇異小麥',qty:1},{name:'綠色果實',qty:1}], tool:'烹飪鍋', cat:'特色', style:'甜點', taste:'甜', stam:80, lv:5 },
  '獨角仙米麵包': { tags:['稻米', '水果類'], mats:[{name:'豐碩或奇異稻米',qty:1},{name:'水果類',qty:1}], tool:'烹飪鍋', cat:'特色', style:'甜點', taste:'甜', stam:80, lv:5 },
  '海岸風情串燒': { tags:['海鮮', '水果類', '肉'], mats:[{name:'紫品質以上海鮮',qty:1},{name:'水果類',qty:1},{name:'肉類',qty:1}], tool:'烤箱', cat:'特色', style:'燒烤', taste:'鮮｜甜', effect:'輕步 一階', stam:70, lv:5 },
  '美味海風披薩': { tags:['海鮮', '蔬菜類', '小麥'], mats:[{name:'海鮮',qty:1},{name:'蔬菜類',qty:1},{name:'豐碩或奇異小麥',qty:1}], tool:'烤箱', cat:'特色', style:'主食', taste:'鮮', effect:'輕步 一階', stam:110, lv:6 },
  '海燴焗飯': { tags:['海鮮', '穀物類'], mats:[{name:'紫品質以上海鮮',qty:1},{name:'穀物類',qty:1}], tool:'烤箱', cat:'特色', style:'主食', taste:'鮮', effect:'輕步 一階', stam:70, lv:5 },
  '海鮮大鋪麵': { tags:['海鮮', '小麥'], mats:[{name:'紫品質以上海鮮',qty:1},{name:'小麥',qty:1}], tool:'烹飪鍋', cat:'特色', style:'主食', taste:'鮮', effect:'輕步 一階', stam:70, lv:5 },
  '冬蟲夏草煲': { tags:['菇類', '竹筍', '蔬菜類'], mats:[{name:'菇類',qty:1},{name:'竹筍',qty:1},{name:'紫品質以上蔬菜',qty:1}], tool:'烹飪鍋', cat:'特色', style:'燉煮料理', taste:'鮮', stam:80, lv:5 },
  '果香魚壺': { tags:['水果類', '魚類'], mats:[{name:'水果類',qty:1},{name:'紫品質以上魚類',qty:1}], tool:'烹飪鍋', cat:'特色', style:'燉煮料理', taste:'甜｜鮮', effect:'釣魚增益 一階', stam:70, lv:4 },
  '裹裹蝦炸魚': { tags:['魚類', '穀物類', '蝦'], mats:[{name:'魚類',qty:1},{name:'穀物類',qty:1},{name:'紫品質以上蝦或龍蝦',qty:1}], tool:'烹飪鍋', cat:'特色', style:'炸物', taste:'鮮', effect:'釣魚增益 一階', stam:80, lv:5 },
  '辣龍蝦過海': { tags:['水果類', '辣椒', '龍蝦'], mats:[{name:'水果類',qty:1},{name:'辣椒',qty:1},{name:'紫品質以上龍蝦',qty:1}], tool:'烹飪鍋', cat:'特色', style:'燉煮料理', taste:'辣｜鮮', stam:90, lv:5 },
  '炙魚烤蝦貝': { tags:['魚類', '蝦', '貝類'], mats:[{name:'紫品質以上海水魚',qty:1},{name:'蝦或龍蝦',qty:1},{name:'貝類',qty:1}], tool:'烤箱', cat:'特色', style:'燒烤', taste:'鮮', stam:80, lv:5 },
  '拾貝粥': { tags:['貝類', '穀物類'], mats:[{name:'貝類',qty:1},{name:'穀物類',qty:1}], tool:'烹飪鍋', cat:'簡單', style:'主食', taste:'鮮', stam:45, lv:2 },
  '禾夏果米釀': { tags:['稻米', '蘋果'], mats:[{name:'稻米',qty:1},{name:'蘋果',qty:1},{name:'李子',qty:1}], tool:'攪拌機', cat:'簡單', style:'飲品', taste:'甜', stam:50, lv:3 },
  '禾夏米麥奶': { tags:['小麥', '稻米', '鮮奶'], mats:[{name:'小麥',qty:1},{name:'稻米',qty:1},{name:'鮮奶',qty:1}], tool:'攪拌機', cat:'簡單', style:'飲品', taste:'甜', stam:45, lv:3 },
  '漫香果麥奶': { tags:['水果類', '小麥', '鮮奶'], mats:[{name:'紫品質以上水果',qty:1},{name:'小麥',qty:1},{name:'鮮奶',qty:1}], tool:'攪拌機', cat:'特色', style:'飲品', taste:'甜', stam:60, lv:4 },
  '花香蜜瓜派': { tags:['甜瓜', '小麥'], mats:[{name:'豐碩或奇異甜瓜',qty:1},{name:'小麥',qty:1},{name:'花',qty:1}], tool:'烹飪鍋', cat:'特色', style:'甜點', taste:'甜', stam:70, lv:5 },
  '時蔬燒烤派對': { tags:['馬鈴薯', '番茄', '胡蘿蔔'], mats:[{name:'豐碩或奇異馬鈴薯',qty:1},{name:'豐碩或奇異番茄',qty:1},{name:'豐碩或奇異胡蘿蔔',qty:1},{name:'豐碩或奇異小黃瓜',qty:1}], tool:'烤箱', cat:'宴席', style:'燒烤', taste:'鹹', effect:'快速翻土 二階', stam:100, lv:8 },
  '外婆菜飯': { tags:['胡蘿蔔', '番茄', '高麗菜', '穀物類'], mats:[{name:'胡蘿蔔',qty:1},{name:'番茄',qty:1},{name:'高麗菜',qty:1},{name:'金品質以上穀物',qty:1}], tool:'烹飪鍋', cat:'宴席', style:'主食', taste:'鹹', stam:160, lv:8 },
  '家常什錦砂鍋': { mats:[{name:'蔬果或肉類',qty:2}], tool:'烹飪鍋', cat:'簡單', style:'燉煮料理', taste:'鹹｜鮮', stam:45, lv:2 },
  '家常什錦燒烤': { mats:[{name:'蔬果或肉類',qty:2}], tool:'烤箱', cat:'簡單', style:'燒烤', taste:'鹹｜鮮', stam:45, lv:2 },
  '家常什錦飲': { mats:[{name:'蔬果或肉類',qty:2}], tool:'攪拌機', cat:'簡單', style:'飲品', taste:'甜', stam:40, lv:2 },
  '珍稀什錦砂鍋': { mats:[{name:'紫品質以上蔬果或肉類',qty:1},{name:'蔬果或肉類',qty:1}], tool:'烹飪鍋', cat:'特色', style:'燉煮料理', taste:'鹹｜鮮', stam:70, lv:4 },
  '珍稀什錦燒烤': { mats:[{name:'紫品質以上蔬果或肉類',qty:1},{name:'蔬果或肉類',qty:1}], tool:'烤箱', cat:'特色', style:'燒烤', taste:'鹹｜鮮', stam:70, lv:4 },
  '珍稀什錦飲': { mats:[{name:'紫品質以上蔬果或肉類',qty:1},{name:'蔬果或肉類',qty:1}], tool:'攪拌機', cat:'特色', style:'飲品', taste:'甜', stam:60, lv:4 },
  '奇蹟盛宴暢飲桶': { mats:[], tool:'通用', cat:'簡單', style:'飲品', desc:'廚藝 4 級起，對應菜系有機會升級為奇蹟盛宴。', stam:180, lv:4, isMiracle:true },
  '奇蹟盛宴大鍋燉': { mats:[], tool:'通用', cat:'簡單', style:'燉煮料理', desc:'廚藝 4 級起，對應菜系有機會升級為奇蹟盛宴。', stam:180, lv:4, isMiracle:true },
  '奇蹟盛宴大烤串': { mats:[], tool:'通用', cat:'簡單', style:'燒烤', desc:'廚藝 4 級起，對應菜系有機會升級為奇蹟盛宴。', stam:180, lv:4, isMiracle:true },
  '奇蹟盛宴豐年飯': { mats:[], tool:'通用', cat:'簡單', style:'主食', desc:'廚藝 4 級起，對應菜系有機會升級為奇蹟盛宴。', stam:180, lv:4, isMiracle:true },
  '奇蹟盛宴極火炒': { mats:[], tool:'通用', cat:'簡單', style:'熱炒料理', desc:'廚藝 4 級起，對應菜系有機會升級為奇蹟盛宴。', stam:180, lv:4, isMiracle:true },
  '奇蹟盛宴甜點塔': { mats:[], tool:'通用', cat:'簡單', style:'甜點', desc:'廚藝 4 級起，對應菜系有機會升級為奇蹟盛宴。', stam:180, lv:4, isMiracle:true },
  '奇蹟盛宴瓦罐湯': { mats:[], tool:'通用', cat:'簡單', style:'羹湯', desc:'廚藝 4 級起，對應菜系有機會升級為奇蹟盛宴。', stam:180, lv:4, isMiracle:true },
  '奇蹟盛宴炸串碗': { mats:[], tool:'通用', cat:'簡單', style:'炸物', desc:'廚藝 4 級起，對應菜系有機會升級為奇蹟盛宴。', stam:180, lv:4, isMiracle:true }

};

// 依名稱套用校正；並補上「蕈菇果蔬串燒」若原陣列沒有
(function applyRecipeCorrections(){
  const byOld = RECIPE_CORRECTIONS;
  DB.recipes.forEach(r => {
    const fix = byOld[r.name];
    if (!fix) return;
    if (fix.name) r.name = fix.name;
    if (fix.tags) r.tags = fix.tags.slice();
    if (fix.mats) r.mats = fix.mats.map(m => ({name:m.name, qty:m.qty}));
    if (fix.tool) r.tool = fix.tool;
    if (fix.cat) r.cat = fix.cat;
    if (fix.style) r.style = fix.style;
    if (fix.taste) r.taste = fix.taste;
    if (fix.desc) r.desc = fix.desc;
    if (fix.obtain) r.obtain = fix.obtain;
    if (fix.source) r.source = fix.source;
    if (fix.stamina != null) { r.stamina = fix.stamina; r.stam = fix.stamina; }
    if (fix.stam != null) { r.stam = fix.stam; r.stamina = fix.stam; }
    if (fix.lv != null) r.lv = fix.lv;
    if (fix.effect != null) r.effect = fix.effect;
    if (fix.note) r.note = fix.note;
    if (fix.isMiracle) r.isMiracle = true;
    if (fix.luck) r.luck = fix.luck;
    if (fix.luckStam != null) r.luckStam = fix.luckStam;
  });
  // Ensure 蕈菇果蔬串燒 exists once
  if (!DB.recipes.some(r => r.name === '蕈菇果蔬串燒')) {
    DB.recipes.push({
      id: 'rc-fix-mushroom-skewer',
      name: '蕈菇果蔬串燒',
      tool: '烤箱', cat: '簡單', lv: 4, effect: '',
      stamina: 40, stam: 40, price: 10, rank: '普通', taste: '甜',
      tags: ['菇類','蔬菜類','水果類'],
      mats: [{name:'菇類',qty:1},{name:'蔬菜類',qty:1},{name:'水果類',qty:1}],
      source: '自由研發', obtain: '自由研發・廚師 Lv.4',
      desc: '水果和蔬菜互相依偎的燒烤，將田間互相滋養的緣分延續到烤盤。',
      note: '材料為菇類＋蔬菜類＋水果類。'
    });
  }
})();
/* ---------- 《烹飪》全表（2026-12-08）逐一覆寫已核對欄位 ---------- */

// ----- NPC 推薦料理強制對齊（國際服繁中官方譯名） -----
(function ensureNpcRecipeCards(){
  const MUST = {
    '果香魚壺': {
      tags:['水果類','魚類'], mats:[{name:'水果類',qty:1},{name:'紫品質以上魚類',qty:1}],
      tool:'煮鍋', cat:'簡單', style:'燉菜', taste:'甜', stam:70, lv:3,
      effect:'釣魚之力一階（25秒）', obtain:'烹飪探索 / 紙飛機獎池',
      desc:'糖度很高的甜甜蜜瓜與魚燉煮後，沾染出甜蜜微酸的青春質感。'
    },
    '和煦花果茶': {
      tags:['水果類','鮮花'], mats:[{name:'水果類或鮮花',qty:1},{name:'鮮花',qty:1}],
      tool:'煮鍋', cat:'簡單', style:'飲品', taste:'甜', stam:30, lv:1,
      effect:'', obtain:'紙飛機獎池',
      desc:'莫白用當地特產制作的茶飲。嚯嚯，阳光正好，慢慢飲。'
    },
    '雲朵小餅乾': {
      tags:['小麥','奶'], mats:[{name:'豐碩或奇異小麥',qty:1},{name:'鮮奶',qty:1}],
      tool:'烤箱', cat:'秘製', style:'甜點', taste:'甜', stam:70, lv:4,
      effect:'快樂傳遞二階', obtain:'綿朵莉友鄰事件獲得',
      desc:'鬆軟雲朵般的小餅乾，咬一口心情也跟著飄起來。'
    },
    '青蔬果汁': {
      tags:['水果類','蔬菜類'], mats:[{name:'水果類',qty:1},{name:'蔬菜類',qty:1}],
      tool:'榨汁機', cat:'簡單', style:'飲品', taste:'甜', stam:35, lv:2,
      effect:'', obtain:'烹飪探索',
      desc:'清爽蔬果打成的果汁，一口喝下滿滿元氣。'
    },
    '轟炸大菇肉': {
      tags:['菇類','海鮮'], mats:[{name:'蘑菇',qty:1},{name:'紫品質以上海鮮',qty:1}],
      tool:'烤箱', cat:'秘製', style:'炸物', taste:'鮮', stam:90, lv:5,
      effect:'大力敲伐二階（9次）', obtain:'熱貝爾友鄰事件獲得',
      desc:'香菇與海鮮一起轟進烤箱，外酥內嫩的猛男料理。'
    },
    '胡蘿蔔燉肉': {
      tags:['胡蘿蔔','肉'], mats:[{name:'胡蘿蔔（紫色）',qty:1},{name:'肉',qty:1}],
      tool:'煮鍋', cat:'簡單', style:'燉菜', taste:'鹹', stam:50, lv:3,
      effect:'大力敲伐一階（6次）', obtain:'烹飪探索',
      desc:'軟爛胡蘿蔔與肉塊慢燉，暖心又補體力。'
    },
    '獨角仙米麵包': {
      tags:['稻米','水果類'], mats:[{name:'豐碩或奇異稻米',qty:1},{name:'水果類',qty:1}],
      tool:'烤箱', cat:'秘製', style:'甜點', taste:'甜', stam:70, lv:5,
      effect:'大力敲伐一階（6次）', obtain:'伊佐奇友鄰事件獲得',
      desc:'以稻米與水果烘出的特殊麵包，甲蟲訓練師的最愛。'
    },
    '竹香蘋果冰': {
      tags:['竹筍','水果類'], mats:[{name:'竹筍',qty:1},{name:'水果類（紫色）',qty:1}],
      tool:'煮鍋', cat:'秘製', style:'甜點', taste:'甜', stam:60, lv:4,
      effect:'大力敲伐一階（6次）', obtain:'雲果友鄰事件獲得',
      desc:'竹筍清香與蘋果甜味交織的冰品甜點。'
    },
    '外婆菜飯': {
      tags:['胡蘿蔔','番茄','高麗菜','穀物類'], mats:[{name:'胡蘿蔔',qty:1},{name:'番茄',qty:1},{name:'高麗菜',qty:1},{name:'穀物類（紫色）',qty:1}],
      tool:'煮鍋', cat:'宴客', style:'主食', taste:'鹹', stam:160, lv:8,
      effect:'快速翻土二階', obtain:'烹飪探索',
      desc:'家常蔬菜與穀物煮成的溫暖菜飯，像外婆的味道。'
    },
    '冬蟲夏草煲': {
      tags:['菇類','竹筍','蔬菜類'], mats:[{name:'蘑菇',qty:1},{name:'竹筍',qty:1},{name:'蔬菜類（紫色）',qty:1}],
      tool:'煮鍋', cat:'秘製', style:'燉菜', taste:'鮮', stam:80, lv:5,
      effect:'大力播灑一階（4次）', obtain:'多傑朗友鄰事件獲得',
      desc:'菌菇與竹筍慢燉的藥膳風味煲湯。'
    },
    '卡拉紅醬燉肉': {
      tags:['葷菜','穀物類'], mats:[{name:'葷菜（紫色）',qty:1},{name:'穀物類',qty:1}],
      tool:'煮鍋', cat:'秘製', style:'燉菜', taste:'鹹', stam:90, lv:5,
      effect:'快速翻土二階（70秒）', obtain:'哈佩諾友鄰事件獲得',
      desc:'濃郁紅醬燉肉，搭配穀物吸收滿滿湯汁。'
    },
    '卡拉紅汁燉肉': {
      tags:['葷菜','穀物類'], mats:[{name:'葷菜（紫色）',qty:1},{name:'穀物類',qty:1}],
      tool:'煮鍋', cat:'秘製', style:'燉菜', taste:'鹹', stam:90, lv:5,
      effect:'快速翻土二階（70秒）', obtain:'哈佩諾友鄰事件獲得',
      desc:'濃郁紅醬燉肉，搭配穀物吸收滿滿湯汁。'
    },
    '地三鮮': {
      tags:['馬鈴薯','茄子','辣椒'], mats:[{name:'馬鈴薯',qty:1},{name:'茄子（紫色）',qty:1},{name:'辣椒',qty:1}],
      tool:'煮鍋', cat:'秘製', style:'熱炒料理', taste:'鹹', stam:80, lv:5,
      effect:'大力播灑一階（4次）', obtain:'鶴玉友鄰事件獲得',
      desc:'馬鈴薯、茄子與辣椒同炒的經典三鮮。'
    },
    '琉璃水果派': {
      tags:['小麥','水果類','奶'], mats:[{name:'小麥',qty:1},{name:'水果類（紫色）',qty:1},{name:'奶',qty:1}],
      tool:'烤箱', cat:'秘製', style:'甜點', taste:'甜', stam:80, lv:5,
      effect:'', obtain:'完成友鄰事件',
      desc:'晶瑩剔透的水果派，果香與奶香層層交疊。'
    },

    '肉餅蒸蛋': {
      tags:['肉','蛋'], mats:[{name:'肉',qty:1},{name:'蛋',qty:1}],
      tool:'煮鍋', cat:'簡單', style:'羹湯', taste:'鹹', stam:40, lv:1,
      effect:'', obtain:'烹飪探索／格連商店材料',
      desc:'軟嫩蒸蛋搭配吸飽湯汁的肉餅，鹹香滑嫩。'
    },
    '時魚湯': {
      tags:['魚類'], mats:[{name:'魚類',qty:2}],
      tool:'煮鍋', cat:'簡單', style:'羹湯', taste:'鮮', stam:40, lv:1,
      effect:'', obtain:'烹飪探索',
      desc:'兩條鮮魚慢煮成清湯，鮮味直達心底。'
    },
    '菌菇鮮魚羹': {
      tags:['菇類','魚類'], mats:[{name:'菇類',qty:1},{name:'魚類',qty:1}],
      tool:'煮鍋', cat:'簡單', style:'羹湯', taste:'鮮', stam:50, lv:2,
      effect:'', obtain:'烹飪探索',
      desc:'菌菇與鮮魚同燉的濃郁羹湯。'
    },
    '家常什錦砂鍋': {
      tags:['蔬果','肉'], mats:[{name:'素食或葷菜',qty:2}],
      tool:'煮鍋', cat:'簡單', style:'燉煮料理', taste:'鹹｜鮮', stam:40, lv:1,
      effect:'', obtain:'烹飪探索',
      desc:'隨手兩樣食材就能下鍋的家常砂鍋。'
    },
    '家常什錦鍋': {
      tags:['蔬果','肉'], mats:[{name:'素食或葷菜',qty:2}],
      tool:'煮鍋', cat:'簡單', style:'燉煮料理', taste:'鹹｜鮮', stam:40, lv:1,
      effect:'', obtain:'烹飪探索',
      desc:'隨手兩樣食材就能下鍋的家常砂鍋（同家常什錦砂鍋）。'
    },
    '蒸海鮮': {
      tags:['海鮮'], mats:[{name:'海鮮',qty:2}],
      tool:'煮鍋', cat:'簡單', style:'燉煮料理', taste:'鮮', stam:50, lv:2,
      effect:'', obtain:'烹飪探索',
      desc:'兩份海鮮清蒸，鎖住海的鮮甜。'
    },
    '晶彩蒸魚飯': {
      tags:['穀物類','魚類'], mats:[{name:'穀物類',qty:1},{name:'淡水魚',qty:1}],
      tool:'煮鍋', cat:'簡單', style:'主食', taste:'鮮', stam:50, lv:2,
      effect:'', obtain:'烹飪探索',
      desc:'穀物與淡水魚蒸成的晶彩魚飯。'
    },
    '拾貝粥': {
      tags:['穀物類','貝類'], mats:[{name:'穀物類',qty:1},{name:'貝類',qty:1}],
      tool:'煮鍋', cat:'簡單', style:'主食', taste:'鮮', stam:50, lv:2,
      effect:'', obtain:'烹飪探索',
      desc:'貝類熬粥，鮮香暖胃。'
    },
    '馥郁瓜果茶': {
      tags:['水果類'], mats:[{name:'水果類',qty:2}],
      tool:'煮鍋', cat:'簡單', style:'飲品', taste:'甜', stam:35, lv:1,
      effect:'', obtain:'紙飛機獎池／烹飪探索',
      desc:'兩份水果煮成的馥郁瓜果茶。'
    },
    '花果罐罐奶': {
      tags:['奶','水果類'], mats:[{name:'奶',qty:1},{name:'水果類或鮮花',qty:1}],
      tool:'榨汁機', cat:'簡單', style:'飲品', taste:'甜', stam:45, lv:2,
      effect:'', obtain:'烹飪探索',
      desc:'牛奶與花果一起打成的罐罐奶。'
    },
    '烤米布丁': {
      tags:['稻米','奶'], mats:[{name:'稻米',qty:1},{name:'奶',qty:1}],
      tool:'烤箱', cat:'簡單', style:'甜點', taste:'甜', stam:50, lv:2,
      effect:'大力敲伐一階', obtain:'烹飪探索',
      desc:'稻米與牛奶烤成的溫暖布丁。'
    },
    '麥烘蛋糕': {
      tags:['穀物類','蛋'], mats:[{name:'穀物類',qty:1},{name:'蛋',qty:1}],
      tool:'烤箱', cat:'簡單', style:'甜點', taste:'甜', stam:50, lv:2,
      effect:'', obtain:'烹飪探索',
      desc:'穀物與雞蛋烘出的樸實蛋糕。'
    },
    '熾汁多果串燒': {
      tags:['水果類'], mats:[{name:'水果類',qty:2}],
      tool:'烤箱', cat:'簡單', style:'燒烤', taste:'甜', stam:35, lv:1,
      effect:'', obtain:'烹飪探索',
      desc:'兩份水果串起來烤，汁香四溢。'
    },
    '果酥烤魚': {
      tags:['水果類','魚類'], mats:[{name:'水果類',qty:1},{name:'紫品質以上魚類',qty:1}],
      tool:'烤箱', cat:'簡單', style:'燒烤', taste:'甜｜鮮', stam:60, lv:3,
      effect:'', obtain:'烹飪探索',
      desc:'水果與魚同烤，外酥裡嫩帶果香。'
    },
    '家常什錦燒烤': {
      tags:['蔬果','肉'], mats:[{name:'素食或葷菜',qty:2}],
      tool:'烤箱', cat:'簡單', style:'燒烤', taste:'鹹｜鮮', stam:40, lv:1,
      effect:'', obtain:'烹飪探索',
      desc:'任意兩樣食材就能上烤架的家常燒烤。'
    },
    '鮮果叻沙海鮮': {
      tags:['水果類','海鮮'], mats:[{name:'水果類',qty:1},{name:'海鮮',qty:1}],
      tool:'煮鍋', cat:'簡單', style:'熱炒料理', taste:'鮮｜甜', stam:55, lv:2,
      effect:'', obtain:'烹飪探索',
      desc:'鮮果與海鮮快炒的叻沙風味。'
    },
    '炒蟹貝': {
      tags:['蟹類','貝類'], mats:[{name:'蟹類',qty:1},{name:'貝類',qty:1}],
      tool:'煮鍋', cat:'簡單', style:'熱炒料理', taste:'鮮', stam:55, lv:2,
      effect:'', obtain:'烹飪探索',
      desc:'蟹與貝類同炒，海味滿溢。'
    },
    '番茄烤薯餅': {
      tags:['馬鈴薯','番茄'], mats:[{name:'馬鈴薯',qty:1},{name:'番茄',qty:1}],
      tool:'烤箱', cat:'簡單', style:'炸物', taste:'鹹', stam:50, lv:2,
      effect:'', obtain:'烹飪探索',
      desc:'馬鈴薯泥混合番茄丁烤成的香酥薯餅。'
    },

    '潮汐優格': {
      tags:['水果類','貝類'], mats:[{name:'水果類（紫色）',qty:1},{name:'貝類',qty:1}],
      tool:'榨汁機', cat:'秘製', style:'飲品', taste:'甜', stam:90, lv:5,
      effect:'快速翻土二階（70秒）', obtain:'完成友鄰事件',
      desc:'潮間帶靈感的優格飲，酸甜清爽帶一絲海風。'
    }
  };
  // alias old wrong names → canonical
  const ALIAS = {
    '果香魚壺':'果香魚壺',
    '果香壶鱼':'果香魚壺',
    '竹筍蘋果冰沙':'竹香蘋果冰',
    '雲朵餅乾':'雲朵小餅乾',
    '卡拉紅汁燉肉':'卡拉紅醬燉肉'
  };
  function applyFix(r, fix){
    if (fix.tags) r.tags = fix.tags.slice();
    if (fix.mats) r.mats = fix.mats.map(m => ({name:m.name, qty:m.qty}));
    if (fix.tool) r.tool = fix.tool;
    if (fix.cat) r.cat = fix.cat;
    if (fix.style) r.style = fix.style;
    if (fix.taste) r.taste = fix.taste;
    if (fix.desc) r.desc = fix.desc;
    if (fix.obtain) r.obtain = fix.obtain;
    if (fix.source) r.source = fix.source;
    if (fix.stam != null) { r.stam = fix.stam; r.stamina = fix.stam; }
    if (fix.stamina != null) { r.stamina = fix.stamina; r.stam = fix.stamina; }
    if (fix.lv != null) r.lv = fix.lv;
    if (fix.effect != null) r.effect = fix.effect;
    if (fix.note) r.note = fix.note;
  }
  // rename existing wrong names in DB
  (DB.recipes || []).forEach(function(r){
    if (ALIAS[r.name]) r.name = ALIAS[r.name];
  });
  Object.keys(MUST).forEach(function(name){
    let r = (DB.recipes || []).find(x => x.name === name);
    if (!r) {
      r = { id: 'rc-npc-' + name, name: name, tool:'', cat:'', lv:null, effect:'', stamina:null, price:null, rank:'', taste:'', tags:[], mats:[], source:'', obtain:'', desc:'', note:'' };
      DB.recipes.push(r);
    }
    applyFix(r, MUST[name]);
  });
  // terminology unify pass on mats/tags
  const TERM = {
    '土豆':'馬鈴薯', '卷心菜':'高麗菜', '包菜':'高麗菜', '黄瓜':'小黃瓜', '黃瓜':'小黃瓜',
    '水稻':'稻米', '菠萝':'鳳梨', '菠蘿':'鳳梨', '牛油果':'酪梨', '西红柿':'番茄',
    '特优':'紫色', '紫色品质':'紫色', '顶级':'金色', '金色品质':'金色'
  };
  (DB.recipes || []).forEach(function(r){
    if (r.tags) r.tags = r.tags.map(function(t){ return TERM[t] || t; });
    if (r.mats) r.mats.forEach(function(m){ if (TERM[m.name]) m.name = TERM[m.name]; });
  });
})();

const WIKI_RECIPES = {"和煦花果茶":{"ing":["水果類／鮮花","鮮花"],"ingQty":[1,1],"stam":30,"eff":"","tool":"煮鍋","cat":"簡單","style":"飲品","region":"禾夏","taste":"甜","lv":1,"luck":"奇蹟盛宴暢飲桶","luckStam":180,"isMiracle":false,"desc":"莫白用當地特產制作的茶飲。嚯嚯，阳光正好，慢慢飲。"},"甜瓜珍色花茶":{"ing":["甜瓜","鮮花（紫色）","甜瓜"],"ingQty":[1,1,1],"stam":70,"eff":"大力播灑 一階","tool":"煮鍋","cat":"招牌","style":"飲品","region":"禾夏","taste":"甜","lv":6,"luck":"奇蹟盛宴暢飲桶","luckStam":180,"isMiracle":false,"desc":"甜甜的香瓜做成的茶飲，香氣顺着甜味溢满心間。"},"馥郁瓜果茶":{"ing":["水果","水果"],"ingQty":[1,1],"stam":30,"eff":"","tool":"煮鍋","cat":"簡單","style":"飲品","region":"","taste":"甜","lv":1,"luck":"奇蹟盛宴暢飲桶","luckStam":180,"isMiracle":false,"desc":"常见的瓜果煮成的簡單茶湯，将疲憊一扫而光。"},"時魚湯":{"ing":["魚","魚"],"ingQty":[1,1],"stam":40,"eff":"","tool":"煮鍋","cat":"簡單","style":"羹湯","region":"","taste":"鹹","lv":1,"luck":"奇蹟盛宴瓦罐湯","luckStam":180,"isMiracle":false,"desc":"用時下鮮魚做成的簡單魚湯，是捕魚客骄傲的證明。"},"蒸海鮮":{"ing":["海鮮","海鮮"],"ingQty":[1,1],"stam":45,"eff":"","tool":"煮鍋","cat":"簡單","style":"燉煮料理","region":"","taste":"鹹","lv":2,"luck":"奇蹟盛宴大鍋燉","luckStam":180,"isMiracle":false,"desc":"用常见的赶海所得制作，不需太多佐料已足够鮮美。"},"炒鮮蔬":{"ing":["蔬菜","蔬菜"],"ingQty":[1,1],"stam":40,"eff":"大力播灑 一階","tool":"煮鍋","cat":"簡單","style":"熱炒料理","region":"","taste":"鹹","lv":3,"luck":"奇蹟盛宴極火炒","luckStam":180,"isMiracle":false,"desc":"用蔬菜炒制的簡單料理，疲憊時吃很快就有了力氣。"},"穀物粥":{"ing":["穀物","穀物"],"ingQty":[1,1],"stam":40,"eff":"大力敲伐 一階","tool":"煮鍋","cat":"祕製","style":"主食","region":"","taste":"鹹","lv":2,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":""},"鮮風龍蝦鍋":{"ing":["龍蝦（紫色）","淡水魚","貝類","蘑菇"],"ingQty":[1,1,1,1],"stam":120,"eff":"釣魚之力 二階","tool":"煮鍋","cat":"宴客","style":"燉煮料理","region":"","taste":"鹹","lv":8,"luck":"奇蹟盛宴大鍋燉","luckStam":180,"isMiracle":false,"desc":"优选特等龍蝦，和其他魚貝做成的簡單菜肴，\n吃完，就像海風一样让人激越！"},"番茄龍蝦湯":{"ing":["番茄","龍蝦"],"ingQty":[1,1],"stam":40,"eff":"大力播灑 一階","tool":"煮鍋","cat":"簡單","style":"羹湯","region":"禾夏","taste":"鹹","lv":3,"luck":"奇蹟盛宴瓦罐湯","luckStam":180,"isMiracle":false,"desc":"禾夏人钟愛的菜肴。用不同的食材作為“心意”。"},"果蔬沙拉":{"ing":["水果","黃瓜","胡蘿蔔"],"ingQty":[1,1,1],"stam":60,"eff":"","tool":"煮鍋","cat":"招牌","style":"主食","region":"","taste":"甜｜鹹","lv":7,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"簡單的瓜果和蔬菜，补充水分和维生素。"},"鄉村風味粥":{"ing":["蔬菜","穀物"],"ingQty":[1,1],"stam":40,"eff":"","tool":"煮鍋","cat":"簡單","style":"主食","region":"","taste":"鹹","lv":3,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"用蔬菜做成的簡單粥品，仿佛乡野的風告慰心間。"},"握魚大手卷":{"ing":["海魚","蔬菜","稻米（紫色）"],"ingQty":[1,1,1],"stam":90,"eff":"快速翻土 二階","tool":"煮鍋","cat":"招牌","style":"主食","region":"禾夏","taste":"鹹","lv":5,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"稻米包裹着鮮嫩的魚肉，握在手中，吃下却一口满足。"},"炒蟹貝":{"ing":["蟹","貝類"],"ingQty":[1,1],"stam":45,"eff":"","tool":"煮鍋","cat":"簡單","style":"熱炒料理","region":"","taste":"鹹","lv":2,"luck":"奇蹟盛宴極火炒","luckStam":180,"isMiracle":false,"desc":"用蟹和貝類蒸成的蒸汽海鮮，仿佛螃蟹吞吐着潮水。"},"靚仔魚蝦湯":{"ing":["海魚","蝦"],"ingQty":[1,1],"stam":40,"eff":"","tool":"煮鍋","cat":"簡單","style":"羹湯","region":"禾夏","taste":"鹹","lv":2,"luck":"奇蹟盛宴瓦罐湯","luckStam":180,"isMiracle":false,"desc":"喝完湯感觉精神抖擞，禾夏也称為“靓仔湯”。"},"夢幻海岸蝦魚筵":{"ing":["蝦（金色）","魚","蔬菜","蘑菇"],"ingQty":[1,1,1,1],"stam":170,"eff":"輕盈潛行 三階","tool":"煮鍋","cat":"宴客","style":"熱炒料理","region":"","taste":"鹹","lv":8,"luck":"奇蹟盛宴極火炒","luckStam":180,"isMiracle":false,"desc":"满满都是豐收的食物！吃完立刻就有了干劲！"},"拾貝粥":{"ing":["貝類","穀物"],"ingQty":[1,1],"stam":45,"eff":"","tool":"煮鍋","cat":"簡單","style":"主食","region":"","taste":"鹹","lv":3,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"用貝類和小麥做成的粥品，麥香與鮮甜貝類的完美融合。"},"刺鍋海膽蒸蛋":{"ing":["海胆（紫色）","蟹","蛋（item）"],"ingQty":[1,1,1],"stam":70,"eff":"輕盈潛行 一階","tool":"煮鍋","cat":"招牌","style":"熱炒料理","region":"","taste":"鹹","lv":7,"luck":"奇蹟盛宴極火炒","luckStam":180,"isMiracle":false,"desc":"用海胆和蟹做成的菜肴，寓意美好，也叫“上岸菜”。"},"菌菇鮮魚羹":{"ing":["蘑菇","魚"],"ingQty":[1,1],"stam":40,"eff":"","tool":"煮鍋","cat":"簡單","style":"羹湯","region":"","taste":"鹹","lv":2,"luck":"奇蹟盛宴瓦罐湯","luckStam":180,"isMiracle":false,"desc":"菌菇和鮮魚煮在一起，激發了彼此的鮮味。"},"海鮮粥":{"ing":["海鮮","穀物"],"ingQty":[1,1],"stam":45,"eff":"","tool":"煮鍋","cat":"簡單","style":"主食","region":"","taste":"鹹","lv":2,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"熬煮海鮮做成的粥，鮮得掉眉。"},"滿滿大燴菜":{"ing":["蘑菇","玉米（紫色）","蔬菜"],"ingQty":[1,1,1],"stam":70,"eff":"快速翻土 一階","tool":"煮鍋","cat":"招牌","style":"熱炒料理","region":"","taste":"鹹","lv":6,"luck":"奇蹟盛宴極火炒","luckStam":180,"isMiracle":false,"desc":"满溢的食材做出的让人满意的菜，吃完也會有意犹未尽、大饱口福的感觉！"},"多果流彩撈飯":{"ing":["黃色水果（黃色）","綠色水果（綠色）","紅色水果（紅色）","穀物（紫色）"],"ingQty":[1,1,1,1],"stam":110,"eff":"快樂傳遞 二階、快樂傳遞 二階","tool":"煮鍋","cat":"宴客","style":"主食","region":"","taste":"甜","lv":8,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"用水果做成的酸甜撈飯，炎炎炽日，也能激發食欲。"},"晶彩蒸魚飯":{"ing":["淡水魚（紫色）","稻米","蔬菜"],"ingQty":[1,1,1],"stam":90,"eff":"釣魚之力 二階","tool":"煮鍋","cat":"招牌","style":"主食","region":"","taste":"鹹","lv":5,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"用晶粒般的顶級穀物蒸的魚。盎然的生機晶亮地溢出鍋。"},"湯汁番茄魚":{"ing":["番茄","淡水魚"],"ingQty":[1,1],"stam":45,"eff":"","tool":"煮鍋","cat":"簡單","style":"熱炒料理","region":"","taste":"鹹","lv":2,"luck":"奇蹟盛宴極火炒","luckStam":180,"isMiracle":false,"desc":"水果炝煮后的湯汁进入魚肉，酸甜多汁，让人唇齿生津。"},"夢幻錦繡香蔬宴":{"ing":["竹笋（item）","蔬菜（金色）","鮮花"],"ingQty":[1,1,1],"stam":140,"eff":"快速翻土 二階","tool":"煮鍋","cat":"招牌","style":"熱炒料理","region":"","taste":"甜｜鹹","lv":7,"luck":"奇蹟盛宴極火炒","luckStam":180,"isMiracle":false,"desc":"蔬菜如锦绣花朵包裹住肉餡，入口酥脆，咀嚼時芬芳多汁。"},"花香蜜瓜派":{"ing":["甜瓜（紫色）","小麥","鮮花"],"ingQty":[1,1,1],"stam":70,"eff":"大力播灑 一階","tool":"烤箱","cat":"招牌","style":"甜點","region":"諾森","taste":"甜","lv":6,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"甜瓜和小麥做成的水果派，拥有酸甜口感，又十分饱腹。"},"果香魚壺":{"ing":["水果","魚（紫色）"],"ingQty":[1,1],"stam":70,"eff":"釣魚之力 一階","tool":"煮鍋","cat":"簡單","style":"燉煮料理","region":"","taste":"甜","lv":3,"luck":"奇蹟盛宴大鍋燉","luckStam":180,"isMiracle":false,"desc":"糖度很高的甜甜蜜瓜與魚燉煮后，彰显出甜蜜微酸的青春質感。"},"夢幻雙色升魚筵":{"ing":["淡水魚（金色）","綠色蔬菜（綠色）","紅色蔬菜（紅色）"],"ingQty":[1,1,1],"stam":140,"eff":"釣魚之力 三階","tool":"煮鍋","cat":"宴客","style":"燉煮料理","region":"","taste":"鹹","lv":null,"luck":"奇蹟盛宴大鍋燉","luckStam":180,"isMiracle":false,"desc":"顶級食材已足够惊艳，做成魚筵才恰好相配。"},"夢幻海貝海鮮燴":{"ing":["龍蝦","蘑菇","蟹","貝類（金色）"],"ingQty":[1,1,1,1],"stam":170,"eff":"輕盈潛行 三階","tool":"烤箱","cat":"宴客","style":"燉煮料理","region":"","taste":"鹹","lv":8,"luck":"奇蹟盛宴大鍋燉","luckStam":180,"isMiracle":false,"desc":"用罕见海鮮和鮮菇做成，是對赶海所得的至高褒奖。"},"鮮篤魚湯":{"ing":["竹笋（item）","蔬菜","魚（紫色）"],"ingQty":[1,1,1],"stam":80,"eff":"釣魚之力 一階","tool":"煮鍋","cat":"招牌","style":"羹湯","region":"禾夏","taste":"鹹","lv":6,"luck":"奇蹟盛宴瓦罐湯","luckStam":180,"isMiracle":false,"desc":"竹子和鮮嫩魚肉做成的魚湯。魚肉吸饱了竹香，很鮮美。"},"裹裹蝦炸魚":{"ing":["魚","穀物","蝦（紫色）"],"ingQty":[1,1,1],"stam":80,"eff":"釣魚之力 一階","tool":"煮鍋","cat":"招牌","style":"炸物","region":"禾夏","taste":"鹹","lv":5,"luck":"奇蹟盛宴串炸碗","luckStam":180,"isMiracle":false,"desc":"罕见的蝦和魚做成的炸物。一层裹一层，咬開就會体驗到层层酥脆和鮮美。"},"珍蟹醃篤鮮":{"ing":["蟹（紫色）","竹笋（item）","竹笋（item）"],"ingQty":[1,1,1],"stam":80,"eff":"大力敲伐 一階","tool":"煮鍋","cat":"招牌","style":"羹湯","region":"禾夏","taste":"鹹","lv":6,"luck":"奇蹟盛宴瓦罐湯","luckStam":180,"isMiracle":false,"desc":"不管在哪里都紧紧抓住眼前的一切的青蟹，即便在鍋中也從未放手。"},"夢幻三仙過海魚":{"ing":["海魚（金色）","蘑菇","番茄"],"ingQty":[1,1,1],"stam":130,"eff":"釣魚之力 三階","tool":"煮鍋","cat":"招牌","style":"炸物","region":"禾夏","taste":"鹹","lv":7,"luck":"奇蹟盛宴串炸碗","luckStam":180,"isMiracle":false,"desc":"蘑菇和青竹魚一起炸得酥脆，分不清鮮的是蘑菇，還是魚。"},"竹香蘋果冰":{"ing":["竹笋（item）","水果（紫色）"],"ingQty":[1,1],"stam":60,"eff":"大力敲伐 一階","tool":"煮鍋","cat":"祕製","style":"甜點","region":"禾夏","taste":"甜","lv":null,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"雲果最愛的蘋果九九八十一種吃法，之一！"},"獨角仙米麵包":{"ing":["稻米（紫色）","水果"],"ingQty":[1,1],"stam":80,"eff":"大力敲伐 一階","tool":"煮鍋","cat":"祕製","style":"甜點","region":"禾夏","taste":"甜","lv":null,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"独角仙模样的米麵包，包有甜蜜水果餡，松软可口。"},"轟炸大菇肉":{"ing":["蘑菇","海鮮（紫色）"],"ingQty":[1,1],"stam":90,"eff":"大力敲伐 二階","tool":"煮鍋","cat":"祕製","style":"炸物","region":"","taste":"鹹","lv":null,"luck":"奇蹟盛宴串炸碗","luckStam":180,"isMiracle":false,"desc":"像夜市“轰炸大鱿魚”的菜，\n看起來是肉，尝起來……"},"冬蟲夏草煲":{"ing":["蘑菇","竹笋（item）","蔬菜（紫色）"],"ingQty":[1,1,1],"stam":80,"eff":"大力播灑 一階","tool":"煮鍋","cat":"祕製","style":"燉煮料理","region":"禾夏","taste":"鹹","lv":null,"luck":"奇蹟盛宴大鍋燉","luckStam":180,"isMiracle":false,"desc":"不是你以為的那種虫，也不是你以為的那種草……"},"琉璃水果派":{"ing":["小麥","水果（紫色）","奶（item）"],"ingQty":[1,1,1],"stam":80,"eff":"大力敲伐 一階","tool":"烤箱","cat":"祕製","style":"甜點","region":"諾森","taste":"甜","lv":null,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"以水果入料的美味小蛋糕，是下午茶桌上的常驻甜品。"},"番筍紅宋湯":{"ing":["番茄（紫色）","竹笋（item）","馬鈴薯"],"ingQty":[1,1,1],"stam":70,"eff":"快速翻土 一階","tool":"煮鍋","cat":"招牌","style":"燉煮料理","region":"禾夏","taste":"甜","lv":7,"luck":"奇蹟盛宴大鍋燉","luckStam":180,"isMiracle":false,"desc":"把好看的食物放在一起。味道？……哪有好看重要！"},"外婆菜飯":{"ing":["胡蘿蔔","番茄","卷心菜","穀物（紫色）"],"ingQty":[1,1,1,1],"stam":110,"eff":"快速翻土 二階","tool":"煮鍋","cat":"宴客","style":"主食","region":"禾夏","taste":"鹹","lv":8,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"把食材和米飯乱燉在一起，焖出一鍋喷香的米飯。"},"夢幻魚鮮壽司":{"ing":["魚（金色）","稻米","稻米","蔬菜"],"ingQty":[1,1,1,1],"stam":180,"eff":"釣魚之力 三階","tool":"煮鍋","cat":"宴客","style":"主食","region":"禾夏","taste":"甜｜鹹","lv":8,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"只用一把刀，還原魚本味。"},"家常什錦砂鍋":{"ing":["素菜 / 葷菜","素菜 / 葷菜"],"ingQty":[1,1],"stam":30,"eff":"","tool":"煮鍋","cat":"簡單","style":"燉煮料理","region":"","taste":"甜｜鹹","lv":null,"luck":"奇蹟盛宴大鍋燉","luckStam":180,"isMiracle":false,"desc":"采用新鮮食材煮制的家常砂鍋，\n暖香四溢，融合各類食材的鮮香與精华。"},"菌菇湯":{"ing":["蘑菇","蘑菇"],"ingQty":[1,1],"stam":30,"eff":"","tool":"煮鍋","cat":"簡單","style":"羹湯","region":"","taste":"鹹","lv":1,"luck":"奇蹟盛宴瓦罐湯","luckStam":180,"isMiracle":false,"desc":"用天然生長的菌菇做成的湯，铺在湯底，鮮美無比。"},"珍稀什錦砂鍋":{"ing":["素菜 / 葷菜（紫色）","素菜 / 葷菜"],"ingQty":[1,1],"stam":50,"eff":"釣魚之力 一階","tool":"煮鍋","cat":"簡單","style":"燉煮料理","region":"","taste":"甜｜鹹","lv":null,"luck":"奇蹟盛宴大鍋燉","luckStam":180,"isMiracle":false,"desc":"优选新鮮食材煮制的珍稀砂鍋，\n暖香四溢，融合各類食材的鮮香與精华。"},"夢幻什錦砂鍋":{"ing":["素菜 / 葷菜（金色）","素菜 / 葷菜"],"ingQty":[1,1],"stam":110,"eff":"輕盈潛行 二階","tool":"煮鍋","cat":"簡單","style":"燉煮料理","region":"","taste":"甜｜鹹","lv":null,"luck":"奇蹟盛宴大鍋燉","luckStam":180,"isMiracle":false,"desc":"甄选特等食材煮制的夢幻什锦砂鍋，\n砂鍋慢煨细燉，鮮醇美味，\n舀一勺，是沉甸甸的满足。"},"卡拉紅醬燉肉":{"ing":["葷菜（紫色）","穀物"],"ingQty":[1,1],"stam":90,"eff":"快速翻土 二階","tool":"煮鍋","cat":"祕製","style":"燉煮料理","region":"塔法","taste":"鹹","lv":null,"luck":"奇蹟盛宴大鍋燉","luckStam":180,"isMiracle":false,"desc":"哈佩諾家族流传下來的秘方。使用晒干的肉類燉煮，加入紅酒、香料等，形成棕紅色的浓稠燉煮料理。能量炸弹！"},"甜餅果茶":{"ing":["小麥","水果"],"ingQty":[1,1],"stam":35,"eff":"","tool":"煮鍋","cat":"祕製","style":"飲品","region":"","taste":"甜","lv":null,"luck":"奇蹟盛宴暢飲桶","luckStam":180,"isMiracle":false,"desc":"酥脆餅干包裹住甜甜的茶飲，\n咬一口杯子，口感酥脆又豐富！"},"新春水餃":{"ing":["穀物","魚"],"ingQty":[1,1],"stam":60,"eff":"","tool":"煮鍋","cat":"祕製","style":"主食","region":"","taste":"鹹","lv":null,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"新春必备菜肴，做成元寶形状。\n咬一口元寶，新春好运來报到！"},"新春湯圓":{"ing":["稻米","稻米"],"ingQty":[1,1],"stam":50,"eff":"","tool":"煮鍋","cat":"祕製","style":"主食","region":"","taste":"鹹","lv":null,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"用水稻磨粉制成的新春菜肴，\n圆~滚滚，胖~嘟嘟，\n愿新一年的生活像湯圆一样圆满！"},"羊羊得意糕":{"ing":["水果","稻米"],"ingQty":[1,1],"stam":50,"eff":"","tool":"煮鍋","cat":"祕製","style":"甜點","region":"","taste":"甜","lv":null,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"用糯米和水果制成的新春特供甜點。\n吃了得意糕，新春喜洋洋！"},"年有餘慶羹":{"ing":["魚","稻米"],"ingQty":[1,1],"stam":60,"eff":"","tool":"煮鍋","cat":"祕製","style":"羹湯","region":"","taste":"鹹","lv":null,"luck":"奇蹟盛宴瓦罐湯","luckStam":180,"isMiracle":false,"desc":"优質魚肉搭配蔬菜制成的新春菜肴，\n魚跃新春送福來！"},"鳳梨燴飯":{"ing":["菠蘿（紫色）","穀物"],"ingQty":[1,1],"stam":60,"eff":"快速翻土 一階","tool":"煮鍋","cat":"簡單","style":"主食","region":"","taste":"甜","lv":null,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"酸甜菠蘿拱卫喷香米飯，粒粒饱满金黃，\n甜香與米香融合，让人欲罢不能。"},"地三鮮":{"ing":["馬鈴薯","茄子（紫色）","辣椒"],"ingQty":[1,1,1],"stam":80,"eff":"大力播灑 一階","tool":"煮鍋","cat":"祕製","style":"熱炒料理","region":"禾夏","taste":"甜｜鹹","lv":null,"luck":"奇蹟盛宴極火炒","luckStam":180,"isMiracle":false,"desc":"立夏“尝三鮮”真鮮。\n朴實無华家常菜，土生土長的咸鮮美味。\n三種食材搭配恰到好处，营养豐富，健康养生。"},"海膽龍蝦湯":{"ing":["海胆","龍蝦"],"ingQty":[1,1],"stam":40,"eff":"","tool":"煮鍋","cat":"簡單","style":"羹湯","region":"","taste":"甜｜鹹","lv":2,"luck":"奇蹟盛宴瓦罐湯","luckStam":180,"isMiracle":false,"desc":"将海胆和龍蝦一起燉煮的海味佳肴，\n湯碗里盛着一片鮮美的大海。"},"胡蘿蔔燉肉":{"ing":["胡蘿蔔（紫色）","肉（item）"],"ingQty":[1,1],"stam":50,"eff":"大力敲伐 一階","tool":"煮鍋","cat":"簡單","style":"燉煮料理","region":"","taste":"鹹","lv":4,"luck":"奇蹟盛宴大鍋燉","luckStam":180,"isMiracle":false,"desc":"清甜的胡蘿蔔搭配软爛肉塊，\n口感恰到好处，老少咸宜。"},"茄茄擂椒飯":{"ing":["茄子（紫色）","辣椒","稻米"],"ingQty":[1,1,1],"stam":70,"eff":"大力播灑 一階","tool":"煮鍋","cat":"招牌","style":"主食","region":"","taste":"甜","lv":6,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"紫茄鮮软，綠椒清脆，番茄酸甜，\n燉出浓缩湯汁，裹满每一粒米。"},"健康金玉沙拉":{"ing":["番茄","黃瓜（紫色）","卷心菜"],"ingQty":[1,1,1],"stam":80,"eff":"大力播灑 一階","tool":"煮鍋","cat":"招牌","style":"主食","region":"","taste":"鹹","lv":null,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"选用健康的蔬果搭配，\n清爽的口感，在風味與色彩間達成平衡。"},"莓果拌拌碗":{"ing":["火龍果","藍莓","奶（item）"],"ingQty":[1,1,1],"stam":50,"eff":"快樂傳遞 一階、快樂傳遞 一階","tool":"煮鍋","cat":"招牌","style":"甜點","region":"","taste":"甜","lv":null,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"多種水果搭配酸奶混合而成，\n边吃边搅拌，似乎還有燃脂的功效。"},"夢幻海膽叢林筵":{"ing":["蔬菜","水果","馬鈴薯","海胆（金色）"],"ingQty":[1,1,1,1],"stam":150,"eff":"輕盈潛行 二階","tool":"煮鍋","cat":"宴客","style":"主食","region":"","taste":"鹹","lv":null,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"跟上那颗特等海胆，穿越馬鈴薯沼泽，\n进入蔬果构筑的爽脆世界——\n來品味鮮美可口的丛林盛宴！"},"夢幻胡蘿蔔濃湯":{"ing":["馬鈴薯","番茄","肉（item）","胡蘿蔔（金色）"],"ingQty":[1,1,1,1],"stam":170,"eff":"快速翻土 三階","tool":"煮鍋","cat":"宴客","style":"羹湯","region":"","taste":"鹹","lv":null,"luck":"奇蹟盛宴瓦罐湯","luckStam":180,"isMiracle":false,"desc":"用夢幻果王胡蘿蔔精燉，\n酸甜番茄和软糯馬鈴薯融化成浓厚湯底，\n一口醇厚，余味中，是胡蘿蔔的清甜滋味。"},"夢幻茄鯗丸子宴":{"ing":["肉（item）","蘑菇","竹笋（item）","茄子（金色）"],"ingQty":[1,1,1,1],"stam":170,"eff":"大力敲伐 三階","tool":"煮鍋","cat":"宴客","style":"炸物","region":"","taste":"鹹","lv":null,"luck":"奇蹟盛宴串炸碗","luckStam":180,"isMiracle":false,"desc":"茄子塞肉炸酥，充分萃取油脂精华——\n巨大的夢幻果王茄子，\n自然要大量的肉和蘑菇相配！"},"夢幻金玉滿堂飯":{"ing":["肉（item）","蛋（item）","蔬菜","稻米（金色）"],"ingQty":[1,1,1,1],"stam":170,"eff":"快速翻土 三階","tool":"煮鍋","cat":"宴客","style":"主食","region":"","taste":"鹹","lv":9,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"用夢幻果王水稻出產的大米炒制而成，\n乳白米粒仿若珍珠，被蛋液包裹，\n粒粒分明，喷香弹牙。"},"夢幻捲心仙春捲":{"ing":["肉（item）","肉（item）","蔬菜","卷心菜（金色）"],"ingQty":[1,1,1,1],"stam":160,"eff":"釣魚之力 三階","tool":"煮鍋","cat":"宴客","style":"主食","region":"","taste":"鹹","lv":null,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"用巨大的夢幻果王卷心菜制作外皮，\n卷上一层又一层的蔬菜和肉，\n快把春卷捆紧，當心美味外溢！"},"夢幻熗爆辣鮮飯":{"ing":["海鮮","蔬菜","稻米","辣椒（金色）"],"ingQty":[1,1,1,1],"stam":190,"eff":"大力播灑 三階","tool":"煮鍋","cat":"宴客","style":"主食","region":"","taste":"鹹","lv":null,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"将夢幻果王辣椒下鍋爆炒，\n口水涟涟地制作出呛鼻爆辣海鮮飯！\n海味與辣味结合，火热的美味由此诞生。"},"夢幻全家福塔可":{"ing":["蝦","肉（item）","蔬菜","玉米（金色）"],"ingQty":[1,1,1,1],"stam":180,"eff":"輕盈潛行 三階","tool":"煮鍋","cat":"宴客","style":"主食","region":"","taste":"鹹","lv":null,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"夢幻果王玉米磨粉，制成餅皮，\n脆口蔬菜、鮮香蝦肉，层层垒筑其中，\n種類多多，每一口，都是不同的体驗！"},"夢幻舒身沙拉":{"ing":["辣椒","蝦","蛋（item）","黃瓜（金色）"],"ingQty":[1,1,1,1],"stam":180,"eff":"大力播灑 三階","tool":"煮鍋","cat":"宴客","style":"主食","region":"","taste":"甜｜鹹","lv":null,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"夢幻果王黃瓜搭配清香菜蔬制成的沙拉，\n少许料汁增添風味，青蔬入口，\n黃瓜香氣弥漫口腔，令人通体舒泰。"},"夢幻蒜辣蟹肉煲":{"ing":["大蒜","辣椒","肉（item）","蟹（金色）"],"ingQty":[1,1,1,1],"stam":190,"eff":"輕盈潛行 三階","tool":"煮鍋","cat":"宴客","style":"燉煮料理","region":"","taste":"鹹","lv":null,"luck":"奇蹟盛宴大鍋燉","luckStam":180,"isMiracle":false,"desc":"特等螃蟹在鍋中“沉浮”一番，\n經過文火燉煮，将海的精华融进湯底，\n為恰到好处的辣味與蒜香，增添一份海味。"},"恰卡拉卡貝羹":{"ing":["辣椒","蔬菜","貝類（紫色）"],"ingQty":[1,1,1],"stam":80,"eff":"快速翻土 一階","tool":"煮鍋","cat":"招牌","style":"羹湯","region":"","taste":"鹹","lv":null,"luck":"奇蹟盛宴瓦罐湯","luckStam":180,"isMiracle":false,"desc":"柔软鮮美的貝肉制作出辣味羹湯，\n热情似火，仿佛置身烈日炙烤的海水中。"},"肉餅蒸蛋":{"ing":["肉（item）","蛋（item）"],"ingQty":[1,1],"stam":35,"eff":"","tool":"煮鍋","cat":"簡單","style":"羹湯","region":"","taste":"鹹","lv":null,"luck":"奇蹟盛宴瓦罐湯","luckStam":180,"isMiracle":false,"desc":"软嫩的蒸蛋搭配吸饱湯汁的肉餅，\n咸香滑嫩，营养與美味的结合！"},"莎莎醬辣捲餅":{"ing":["辣椒（紫色）","肉（item）","穀物"],"ingQty":[1,1,1],"stam":70,"eff":"大力播灑 一階","tool":"煮鍋","cat":"招牌","style":"主食","region":"","taste":"鹹","lv":null,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"用料扎實、口感清爽的塔法卷餅，\n風味独特的辣椒是點睛之笔，够辣才過瘾。"},"蔬山馬鈴薯泥":{"ing":["馬鈴薯（紫色）","蔬菜"],"ingQty":[1,1],"stam":60,"eff":"","tool":"煮鍋","cat":"簡單","style":"主食","region":"","taste":"鹹","lv":null,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"綿密沙软的馬鈴薯拌入脆嫩鮮蔬，\n柔滑咸香，刚放进嘴里就化開了！"},"天然沙拉":{"ing":["水果類／鮮花","蘑菇"],"ingQty":[1,1],"stam":35,"eff":"","tool":"煮鍋","cat":"簡單","style":"主食","region":"","taste":"甜｜鹹","lv":null,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"新鮮花果與蘑菇拌成的天然沙拉，\n清甜爽脆，不带厚重调味的自然本味。"},"無限捲心暖湯鍋":{"ing":["卷心菜（紫色）","肉（item）","大蒜"],"ingQty":[1,1,1],"stam":60,"eff":"快速翻土 一階","tool":"煮鍋","cat":"招牌","style":"羹湯","region":"","taste":"鹹","lv":null,"luck":"奇蹟盛宴瓦罐湯","luckStam":180,"isMiracle":false,"desc":"精选优質肉塊與蒜瓣慢燉而成的暖湯鍋，\n层层叠叠的主角卷心菜，好像怎么都吃不完。"},"鮮果叻沙海鮮":{"ing":["水果","海鮮"],"ingQty":[1,1],"stam":45,"eff":"","tool":"煮鍋","cat":"簡單","style":"熱炒料理","region":"","taste":"鹹","lv":null,"luck":"奇蹟盛宴極火炒","luckStam":180,"isMiracle":false,"desc":"鮮果熬制的浓香海鮮鍋，\n小火慢煮，用湯汁锁住鮮味的精华。"},"橙香桃包":{"ing":["小麥（紫色）","黃色水果（黃色）"],"ingQty":[1,1],"stam":80,"eff":"大力播灑 一階","tool":"煮鍋","cat":"祕製","style":"甜點","region":"禾夏","taste":"鹹","lv":null,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"桃子外形的美味包子，散發甜橙清香。\n咬一口，心想事橙。"},"斑斕桃包":{"ing":["小麥（紫色）","綠色水果（綠色）"],"ingQty":[1,1],"stam":80,"eff":"快速翻土 一階","tool":"煮鍋","cat":"祕製","style":"甜點","region":"禾夏","taste":"甜","lv":null,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"桃子外形的美味包子，散發草本清香。\n咬一口，清香四溢。"},"藍莓桃包":{"ing":["小麥（紫色）","藍色水果（藍色）"],"ingQty":[1,1],"stam":80,"eff":"大力播灑 一階","tool":"煮鍋","cat":"祕製","style":"甜點","region":"禾夏","taste":"鹹","lv":null,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"桃子外形的美味包子，散發藍莓甜香。\n咬一口，甜甜蜜蜜。"},"絢爛果汁":{"ing":["水果","水果"],"ingQty":[1,1],"stam":30,"eff":"","tool":"榨汁機","cat":"簡單","style":"飲品","region":"","taste":"甜","lv":3,"luck":"奇蹟盛宴暢飲桶","luckStam":180,"isMiracle":false,"desc":"用缤纷水果做成的果蔬汁，水果在不同层次上碰撞出绚爛的口感。"},"漫香果麥奶":{"ing":["水果（紫色）","小麥","奶（item）"],"ingQty":[1,1,1],"stam":60,"eff":"快樂傳遞 一階、快樂傳遞 一階","tool":"榨汁機","cat":"招牌","style":"飲品","region":"","taste":"甜","lv":5,"luck":"奇蹟盛宴暢飲桶","luckStam":180,"isMiracle":false,"desc":"用水果和小麥制作的簡單果汁，仿佛扑麵而來的麥浪，堆倚在舌尖。"},"恬恬米果釀":{"ing":["水果","穀物"],"ingQty":[1,1],"stam":35,"eff":"","tool":"榨汁機","cat":"簡單","style":"飲品","region":"禾夏","taste":"甜","lv":3,"luck":"奇蹟盛宴暢飲桶","luckStam":180,"isMiracle":false,"desc":"禾夏特色的水稻和甜甜水果酿成，入口微甜，恍若禾夏初遇。"},"青蔬果汁":{"ing":["水果","蔬菜"],"ingQty":[1,1],"stam":35,"eff":"","tool":"榨汁機","cat":"簡單","style":"飲品","region":"","taste":"甜","lv":3,"luck":"奇蹟盛宴暢飲桶","luckStam":180,"isMiracle":false,"desc":"用吸收了饱满晴天能量的蔬果榨汁，仿佛看到养育出蔬果的晴空流雲。"},"綿綿麥奶":{"ing":["穀物（紫色）","奶（item）"],"ingQty":[1,1],"stam":50,"eff":"快速翻土 一階","tool":"榨汁機","cat":"簡單","style":"飲品","region":"","taste":"甜","lv":4,"luck":"奇蹟盛宴暢飲桶","luckStam":180,"isMiracle":false,"desc":"用小麥压成的綿綿麥奶，入口間仿佛尝到了大地豐收的滋味。"},"禾夏米麥奶":{"ing":["小麥","稻米","奶（item）"],"ingQty":[1,1,1],"stam":45,"eff":"","tool":"榨汁機","cat":"招牌","style":"飲品","region":"禾夏","taste":"甜","lv":5,"luck":"奇蹟盛宴暢飲桶","luckStam":180,"isMiracle":false,"desc":"禾夏特色的水稻和小麥酿成。口感豐富，似是一曲乡野的歌。"},"珍蔬麥飲":{"ing":["小麥","蔬菜（紫色）","小麥"],"ingQty":[1,1,1],"stam":70,"eff":"大力播灑 一階","tool":"榨汁機","cat":"招牌","style":"飲品","region":"","taste":"甜","lv":5,"luck":"奇蹟盛宴暢飲桶","luckStam":180,"isMiracle":false,"desc":"蔬果與小麥草鮮榨的汁，不知為什么，喝下就感觉很轻松。"},"禾夏果米釀":{"ing":["稻米","蘋果（item）","李子（item）"],"ingQty":[1,1,1],"stam":50,"eff":"","tool":"榨汁機","cat":"招牌","style":"飲品","region":"禾夏","taste":"甜","lv":6,"luck":"奇蹟盛宴暢飲桶","luckStam":180,"isMiracle":false,"desc":"禾夏特色的甜糯米酿，喝完只想……卧于田野，听稻乡合鸣。"},"甘蔬米酪":{"ing":["稻米","蔬菜"],"ingQty":[1,1],"stam":35,"eff":"","tool":"榨汁機","cat":"簡單","style":"飲品","region":"","taste":"甜","lv":3,"luck":"奇蹟盛宴暢飲桶","luckStam":180,"isMiracle":false,"desc":"用蔬菜和稻米發酵而成的米酪，兼有蔬菜独特的風味和米酪的酸甜。"},"多彩萃蔬汁":{"ing":["紅色水果（紅色）","綠色蔬菜（綠色）","黃色水果（黃色）"],"ingQty":[1,1,1],"stam":50,"eff":"","tool":"榨汁機","cat":"招牌","style":"飲品","region":"","taste":"甜","lv":5,"luck":"奇蹟盛宴暢飲桶","luckStam":180,"isMiracle":false,"desc":"用蔬菜萃取，让人放松的飲品，可以說是“群英荟萃”。"},"潮汐優格":{"ing":["水果（紫色）","貝類"],"ingQty":[1,1],"stam":90,"eff":"快速翻土 二階","tool":"榨汁機","cat":"祕製","style":"飲品","region":"","taste":"甜","lv":null,"luck":"奇蹟盛宴暢飲桶","luckStam":180,"isMiracle":false,"desc":"水果的清爽與略带咸味的酸奶混合，烈日的炎热和干渴一扫而空，凑近了听還能听到海浪的声音。"},"禾夏果一杯":{"ing":["蘋果（item）","李子（item）","甜瓜"],"ingQty":[1,1,1],"stam":40,"eff":"","tool":"榨汁機","cat":"招牌","style":"飲品","region":"","taste":"甜","lv":null,"luck":"奇蹟盛宴暢飲桶","luckStam":180,"isMiracle":false,"desc":"禾夏特產水果制作的果汁，\n酸甜清新，禾夏居民的下午茶首选。"},"花果罐罐奶":{"ing":["奶（item）","水果類／鮮花"],"ingQty":[1,1],"stam":35,"eff":"","tool":"榨汁機","cat":"簡單","style":"飲品","region":"","taste":"甜","lv":null,"luck":"奇蹟盛宴暢飲桶","luckStam":180,"isMiracle":false,"desc":"瓦罐現燉，奶香裹着花果香，\n暖手又暖身，最适合秋冬時來一罐。"},"火龍果芒酪酪":{"ing":["火龍果（紫色）","芒果（item）","奶（item）"],"ingQty":[1,1,1],"stam":60,"eff":"大力播灑 一階","tool":"榨汁機","cat":"招牌","style":"飲品","region":"","taste":"甜","lv":null,"luck":"奇蹟盛宴暢飲桶","luckStam":180,"isMiracle":false,"desc":"火龍果與芒果制作的冰酪，奶味香浓，\n挖一勺冰冰凉，热情果香扑麵而來。"},"烈火蘿蘿":{"ing":["菠蘿","胡蘿蔔"],"ingQty":[1,1],"stam":35,"eff":"","tool":"榨汁機","cat":"簡單","style":"飲品","region":"","taste":"甜","lv":null,"luck":"奇蹟盛宴暢飲桶","luckStam":180,"isMiracle":false,"desc":"菠蘿與胡蘿蔔制作的混合果飲，風味鮮明。\n烈火的颜色，“燃出”健康的味道。"},"莓莓花乳":{"ing":["草莓（紫色）","鮮花","奶（item）"],"ingQty":[1,1,1],"stam":60,"eff":"快樂傳遞 一階、快樂傳遞 一階","tool":"榨汁機","cat":"招牌","style":"飲品","region":"","taste":"甜","lv":null,"luck":"奇蹟盛宴暢飲桶","luckStam":180,"isMiracle":false,"desc":"草莓甜味與花香搭配，加入浓醇牛奶，\n调制出回味悠長的花香果飲，浪漫满杯。"},"夢幻百香溢滿杯":{"ing":["藍莓","芒果（item）","甜瓜","百香果（金色）"],"ingQty":[1,1,1,1],"stam":170,"eff":"大力播灑 二階","tool":"榨汁機","cat":"宴客","style":"飲品","region":"","taste":"鹹","lv":null,"luck":"奇蹟盛宴暢飲桶","luckStam":180,"isMiracle":false,"desc":"使用夢幻果王百香果制作的果汁，\n百香果的酸甜在味蕾跳跃，让人欲罢不能，\n杯杯加满，果味溢出！"},"夢幻甜瓜莓夢汁":{"ing":["草莓","藍莓","蘋果（item）","甜瓜（金色）"],"ingQty":[1,1,1,1],"stam":170,"eff":"快速翻土 二階","tool":"榨汁機","cat":"宴客","style":"飲品","region":"","taste":"甜","lv":null,"luck":"奇蹟盛宴暢飲桶","luckStam":180,"isMiracle":false,"desc":"将夢幻果王甜瓜切塊榨汁的果飲，\n尝一口，是裹着甜瓜與草莓果粒的鮮明口感，\n据說能让人想起夢幻般的美好回忆。"},"樹果一號派對":{"ing":["芒果（item）","李子（item）","牛油果（item）","蘋果（item）"],"ingQty":[1,1,1,1],"stam":60,"eff":"","tool":"榨汁機","cat":"宴客","style":"飲品","region":"","taste":"甜","lv":null,"luck":"奇蹟盛宴暢飲桶","luckStam":180,"isMiracle":false,"desc":"新鮮树果制作的氣泡果飲，\n咕嘟咕嘟，清热解暑，是時候來場树果派對了！"},"塔法果昔":{"ing":["仙人掌果（item）","牛油果（item）","芒果（item）"],"ingQty":[1,1,1],"stam":40,"eff":"","tool":"榨汁機","cat":"招牌","style":"飲品","region":"塔法","taste":"甜","lv":6,"luck":"奇蹟盛宴暢飲桶","luckStam":180,"isMiracle":false,"desc":"塔法特產水果制作的清凉果飲，\n果香馥郁，享受三種不同的塔法果味！"},"果酥烤魚":{"ing":["水果","魚（紫色）"],"ingQty":[1,1],"stam":70,"eff":"釣魚之力 一階","tool":"烤箱","cat":"簡單","style":"燒烤","region":"塔法","taste":"鹹","lv":4,"luck":"奇蹟盛宴大串燒","luckStam":180,"isMiracle":false,"desc":"先酥炸后烤的簡單烤魚，火候到位后，烤魚冒出滋滋的油。"},"炙魚烤蝦貝":{"ing":["海魚（紫色）","蝦","貝類"],"ingQty":[1,1,1],"stam":80,"eff":"釣魚之力 一階","tool":"烤箱","cat":"招牌","style":"燒烤","region":"塔法","taste":"鹹","lv":5,"luck":"奇蹟盛宴大串燒","luckStam":180,"isMiracle":false,"desc":"需要足够高温才能烤出的炙热海鮮，热情的温度仿佛燒干了一汪大洋。"},"菠香煨魚串":{"ing":["魚","菠蘿"],"ingQty":[1,1],"stam":45,"eff":"","tool":"烤箱","cat":"簡單","style":"燒烤","region":"塔法","taste":"鹹","lv":null,"luck":"奇蹟盛宴大串燒","luckStam":180,"isMiracle":false,"desc":"将新鮮果實去核，塞入魚肉腌制。這样烤出的魚肉，煨着淡淡的果香。"},"番茄炸魚披薩":{"ing":["番茄","魚","小麥"],"ingQty":[1,1,1],"stam":60,"eff":"釣魚之力 一階","tool":"烤箱","cat":"招牌","style":"主食","region":"","taste":"鹹","lv":5,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"将魚做成魚排，塞入小麥麵皮中烤制。星海旅行時很常见。"},"魚香焗飯":{"ing":["魚","穀物"],"ingQty":[1,1],"stam":45,"eff":"","tool":"烤箱","cat":"簡單","style":"主食","region":"","taste":"鹹","lv":4,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"让新鮮魚肉包裹在腌制多汁的米飯中，飘香米汁混合魚肉，烤后香酥四溢。"},"蔬食風烤魚":{"ing":["淡水魚","蔬菜"],"ingQty":[1,1],"stam":45,"eff":"","tool":"烤箱","cat":"簡單","style":"燒烤","region":"塔法","taste":"鹹","lv":4,"luck":"奇蹟盛宴大串燒","luckStam":180,"isMiracle":false,"desc":"用炸酥的蔬菜和流汁烤魚烤后的菜品，似是汪洋流动于唇齿，入嘴恣意酥脆。"},"夢幻水果烤蝦拼盤":{"ing":["水果（金色）","蝦","蝦"],"ingQty":[1,1,1],"stam":140,"eff":"輕盈潛行 二階","tool":"烤箱","cat":"宴客","style":"燒烤","region":"塔法","taste":"鹹","lv":null,"luck":"奇蹟盛宴大串燒","luckStam":180,"isMiracle":false,"desc":"满满一鍋海鮮做成的海鮮大咖，统统、放入烤盘！进到胃里！"},"海岸風情串燒":{"ing":["海鮮（紫色）","水果","肉（item）"],"ingQty":[1,1,1],"stam":70,"eff":"輕盈潛行 一階","tool":"烤箱","cat":"招牌","style":"燒烤","region":"塔法","taste":"鹹","lv":5,"luck":"奇蹟盛宴大串燒","luckStam":180,"isMiracle":false,"desc":"水果和海鮮串在一起，小火、慢慢烤，鮮香與果汁混合，定义夏日滋味。"},"美味海風披薩":{"ing":["海鮮","蔬菜","小麥（紫色）"],"ingQty":[1,1,1],"stam":110,"eff":"快速翻土 二階","tool":"烤箱","cat":"招牌","style":"主食","region":"","taste":"鹹","lv":7,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"美味海鮮做成的披萨，捕获激昂的海風，满满饱腹的味道！"},"海燴焗飯":{"ing":["海鮮（紫色）","穀物"],"ingQty":[1,1],"stam":70,"eff":"輕盈潛行 一階","tool":"烤箱","cat":"簡單","style":"主食","region":"","taste":"鹹","lv":null,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"米粒凝固了海浪的波涛，鮮美却從波涛里越洋而來。"},"夢幻奇蹟蒜龍蝦":{"ing":["龍蝦（金色）","蔬菜","大蒜"],"ingQty":[1,1,1],"stam":140,"eff":"輕盈潛行 三階","tool":"烤箱","cat":"招牌","style":"燒烤","region":"塔法","taste":"鹹","lv":7,"luck":"奇蹟盛宴大串燒","luckStam":180,"isMiracle":false,"desc":"蔬菜和海鮮的簡單燒烤。如果在户外尝試……海味将四处弥散！"},"熾汁多果串燒":{"ing":["水果","水果"],"ingQty":[1,1],"stam":30,"eff":"","tool":"烤箱","cat":"簡單","style":"燒烤","region":"塔法","taste":"甜","lv":4,"luck":"奇蹟盛宴大串燒","luckStam":180,"isMiracle":false,"desc":"用水果串成的簡單烤串。果香炽热，漫過烤串，唇齿留香。"},"草莓奶油蛋糕":{"ing":["奶（item）","小麥","草莓"],"ingQty":[1,1,1],"stam":50,"eff":"快樂傳遞 一階、快樂傳遞 一階","tool":"烤箱","cat":"招牌","style":"甜點","region":"","taste":"甜","lv":6,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"水果做成的簡單蛋糕，任何時候都带來甜蜜的滋味。"},"三色果米製糕點":{"ing":["稻米（紫色）","綠色水果（綠色）","紅色水果（紅色）","黃色水果（黃色）"],"ingQty":[1,1,1,1],"stam":100,"eff":"大力播灑 二階","tool":"烤箱","cat":"宴客","style":"甜點","region":"","taste":"甜","lv":8,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"果汁和稻米做的蒸米糕，丝丝淡淡的甜，织成舌尖的甜蜜。"},"蕈菇果蔬串燒":{"ing":["蘑菇","蔬菜","水果"],"ingQty":[1,1,1],"stam":40,"eff":"","tool":"烤箱","cat":"招牌","style":"燒烤","region":"塔法","taste":"甜","lv":null,"luck":"奇蹟盛宴大串燒","luckStam":180,"isMiracle":false,"desc":"水果和蔬菜互相依偎的烤串，将田間互相滋养的缘分延续到烤盘。"},"麥烘蛋糕":{"ing":["穀物","蛋（item）"],"ingQty":[1,1],"stam":35,"eff":"","tool":"烤箱","cat":"簡單","style":"甜點","region":"","taste":"甜","lv":4,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"小麥做成的簡單蛋糕。仔细咀嚼，似乎有甜甜的味道。"},"香米製糕點":{"ing":["穀物","稻米","奶（item）"],"ingQty":[1,1,1],"stam":50,"eff":"快樂傳遞 一階、快樂傳遞 一階","tool":"烤箱","cat":"招牌","style":"甜點","region":"禾夏","taste":"甜","lv":5,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"小米做成的米糕，充满了禾夏甜蜜的滋味。"},"田園蔬薈披薩":{"ing":["蘑菇","小麥","黃瓜"],"ingQty":[1,1,1],"stam":60,"eff":"快速翻土 一階","tool":"烤箱","cat":"招牌","style":"主食","region":"塔法","taste":"鹹","lv":6,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"田園蔬菜制成的披萨，蔬香荟萃，碰撞出不一样的田園味道。"},"烤米布丁":{"ing":["稻米","奶（item）"],"ingQty":[1,1],"stam":35,"eff":"大力敲伐 一階","tool":"烤箱","cat":"簡單","style":"甜點","region":"諾森","taste":"甜","lv":4,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"大米制成的布丁，甜而不腻，十分爽口。"},"三色蔬焗飯":{"ing":["穀物（紫色）","綠色蔬菜（綠色）","紅色蔬菜（紅色）","黃色蔬菜（黃色）"],"ingQty":[1,1,1,1],"stam":110,"eff":"大力播灑 二階","tool":"烤箱","cat":"宴客","style":"主食","region":"","taste":"鹹","lv":8,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"用田園蔬菜制成的蔬菜飯，烤箱将蔬菜和米飯的香氣完全激發了。"},"時蔬燒烤派對":{"ing":["馬鈴薯（紫色）","番茄（紫色）","胡蘿蔔（紫色）","黃瓜（紫色）"],"ingQty":[1,1,1,1],"stam":100,"eff":"快速翻土 二階","tool":"烤箱","cat":"宴客","style":"燒烤","region":"塔法","taste":"鹹","lv":8,"luck":"奇蹟盛宴大串燒","luckStam":180,"isMiracle":false,"desc":"簡單的烤蔬菜，鮮蔬疏脆好入口。"},"露營簡易烤魚":{"ing":["魚（紫色）","魚"],"ingQty":[1,1],"stam":90,"eff":"釣魚之力 二階","tool":"烤箱","cat":"祕製","style":"燒烤","region":"塔法","taste":"鹹","lv":null,"luck":"奇蹟盛宴大串燒","luckStam":180,"isMiracle":false,"desc":"經過198次實驗，精準把握火候與時間的配比，随時随地享受的美味烤魚！"},"雲朵小餅乾":{"ing":["小麥（紫色）","奶（item）"],"ingQty":[1,1],"stam":70,"eff":"快樂傳遞 二階、快樂傳遞 二階","tool":"烤箱","cat":"祕製","style":"甜點","region":"","taste":"甜","lv":null,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"雲朵形状的渐变藍白小餅干，很好看，适合在散步時携带。"},"百果甜甜圈":{"ing":["小麥","水果（紫色）"],"ingQty":[1,1],"stam":80,"eff":"快樂傳遞 二階、快樂傳遞 二階","tool":"烤箱","cat":"祕製","style":"甜點","region":"","taste":"甜","lv":null,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"把树上摘的水果统统塞进甜甜圈，\n看着就好吃！\n不過不能多吃，小心蛀牙……"},"番茄烤薯餅":{"ing":["馬鈴薯","番茄"],"ingQty":[1,1],"stam":35,"eff":"","tool":"烤箱","cat":"簡單","style":"炸物","region":"","taste":"甜｜鹹","lv":null,"luck":"奇蹟盛宴串炸碗","luckStam":180,"isMiracle":false,"desc":"番茄切丁，混合馬鈴薯泥烤制而成，\n酸甜软糯，趁热吃風味最佳。"},"果味爆米花":{"ing":["玉米","紅色水果（紅色）","黃色水果（黃色）"],"ingQty":[1,1,1],"stam":50,"eff":"","tool":"烤箱","cat":"招牌","style":"甜點","region":"","taste":"甜","lv":null,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"在玉米中加入水果果汁的爆米花，\n颗颗酥脆，果香芬芳，看電影的好搭档。"},"紅穗絳桃包":{"ing":["小麥（紫色）","紅色水果（紅色）"],"ingQty":[1,1],"stam":80,"eff":"大力播灑 一階","tool":"烤箱","cat":"祕製","style":"甜點","region":"禾夏","taste":"甜","lv":null,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"以食后能强身健体的仙桃為靈感，\n制作出的甜蜜包子。\n形似，神更似。"},"藍莓厚乳鬆餅":{"ing":["藍莓（紫色）","小麥","奶（item）"],"ingQty":[1,1,1],"stam":70,"eff":"快速翻土 一階","tool":"烤箱","cat":"招牌","style":"甜點","region":"","taste":"甜","lv":null,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"软软的松餅配上厚乳與藍莓，\n蓬松不腻，奶香浓郁，搭配藍莓让口感更加豐富。"},"夢幻草莓奶油蛋糕":{"ing":["蛋（item）","奶（item）","小麥","草莓（金色）"],"ingQty":[1,1,1,1],"stam":170,"eff":"大力敲伐 三階","tool":"烤箱","cat":"宴客","style":"甜點","region":"","taste":"待補充","lv":9,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"用夢幻果王草莓制作的双层奶油蛋糕，\n酸酸甜甜，细腻软糯的草莓味，\n是夢中的那個味道！"},"夢幻衝擊馬鈴薯派":{"ing":["奶（item）","穀物","肉（item）","馬鈴薯（金色）"],"ingQty":[1,1,1,1],"stam":180,"eff":"大力播灑 三階","tool":"烤箱","cat":"宴客","style":"甜點","region":"","taste":"鹹","lv":null,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"用夢幻果王馬鈴薯烤制的超大馬鈴薯派，\n表麵的馬鈴薯烘烤出浓郁焦香，覆盖油润肉餡，\n一勺挖到底，撬动多重满足！"},"夢幻流心鳳梨塔":{"ing":["蛋（item）","小麥","奶（item）","菠蘿（金色）"],"ingQty":[1,1,1,1],"stam":180,"eff":"大力播灑 三階","tool":"烤箱","cat":"宴客","style":"甜點","region":"","taste":"甜","lv":null,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"穀物酥皮烘烤到酥至掉渣，\n再将烘烤后的夢幻果王菠蘿覆盖在酥皮上，\n切一塊，内餡是同样酸甜可口的菠蘿流心。"},"夢幻流心火蛋糕":{"ing":["小麥","奶（item）","蛋（item）","火龍果（金色）"],"ingQty":[1,1,1,1],"stam":180,"eff":"大力播灑 三階","tool":"烤箱","cat":"宴客","style":"甜點","region":"","taste":"甜","lv":null,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"用夢幻果王火龍果熬制成浓郁果醬，\n再藏进蛋糕，随時準备喷涌而出——\n据說，有人在切蛋糕時看见了火山爆發。"},"夢幻麥千層漢堡":{"ing":["卷心菜","蛋（item）","肉（item）","小麥（金色）"],"ingQty":[1,1,1,1],"stam":170,"eff":"大力播灑 三階","tool":"烤箱","cat":"宴客","style":"主食","region":"","taste":"鹹","lv":null,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"用夢幻果王小麥制作层层汉堡片，\n加入各種豐富食材做成的超大汉堡，\n多汁美味，是果王實力的象征！"},"夢幻蒜蓉海鮮咖哩":{"ing":["龍蝦","海鮮","蟹","大蒜（金色）"],"ingQty":[1,1,1,1],"stam":170,"eff":"輕盈潛行 三階","tool":"烤箱","cat":"宴客","style":"燒烤","region":"","taste":"鹹","lv":null,"luck":"奇蹟盛宴大串燒","luckStam":180,"isMiracle":false,"desc":"使用夢幻果王大蒜进行多重调味，\n金黃蒜蓉激發海鮮香氣，\n海鮮汁水饱满，入口仿佛海浪席卷舌尖。"},"夢幻星莓漫遊派":{"ing":["魚","小麥","貝類","藍莓（金色）"],"ingQty":[1,1,1,1],"stam":170,"eff":"大力敲伐 三階","tool":"烤箱","cat":"宴客","style":"甜點","region":"","taste":"待補充","lv":9,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"使用夢幻果王藍莓制作的派。\n外皮咸香，内里是香甜诱人的流心藍莓餡， \n不知為何，每個人吃了都想推荐给别人。"},"酥脆茄盒":{"ing":["茄子","肉（item）","穀物"],"ingQty":[1,1,1],"stam":45,"eff":"","tool":"烤箱","cat":"招牌","style":"炸物","region":"","taste":"鹹","lv":null,"luck":"奇蹟盛宴串炸碗","luckStam":180,"isMiracle":false,"desc":"茄子夹上肉餡，裹满淀粉，炸至金黃，\n就是一份油亮脆香的禾夏佳肴。"},"蒜香流心奶油麵包":{"ing":["大蒜（紫色）","穀物","奶（item）"],"ingQty":[1,1,1],"stam":50,"eff":"快速翻土 一階","tool":"烤箱","cat":"招牌","style":"甜點","region":"","taste":"待補充","lv":7,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"浓郁的蒜香遇见融化的芝士， \n流心满满，一口咔嚓脆！"},"鮮莓慕雪蛋糕":{"ing":["草莓","小麥（紫色）","奶（item）","水果"],"ingQty":[1,1,1,1],"stam":90,"eff":"","tool":"烤箱","cat":"祕製","style":"甜點","region":"","taste":"待補充","lv":null,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"用鮮草莓和淡奶油制作的生日蛋糕，\n祝你每天都有在皑皑的白雪中，\n發現酸酸甜甜鮮草莓的好心情！"},"陽光菠菠蛋糕":{"ing":["菠蘿","小麥（紫色）","奶（item）","水果"],"ingQty":[1,1,1,1],"stam":90,"eff":"","tool":"烤箱","cat":"祕製","style":"甜點","region":"","taste":"待補充","lv":null,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"用菠蘿和奶酪制作的生日蛋糕，\n祝愿你每天都有甜甜的菠蘿般——\n阳光燦爛的好心情！"},"原香醇麥蛋糕":{"ing":["小麥","小麥（紫色）","奶（item）","水果"],"ingQty":[1,1,1,1],"stam":90,"eff":"","tool":"烤箱","cat":"祕製","style":"甜點","region":"","taste":"待補充","lv":null,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"用百分百纯小麥制作的生日蛋糕，\n祝你每天都有站在麥田的尽头，\n拥抱暖阳的好心情！"},"薑餅曲奇":{"ing":["蛋（item）","奶（item）","小麥"],"ingQty":[1,1,1],"stam":50,"eff":"","tool":"烤箱","cat":"祕製","style":"甜點","region":"","taste":"待補充","lv":null,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"加入姜粉制作，让曲奇酥脆香暖。\n节日中交换禮物的心意，\n也蕴藏在温暖的餅干中。"},"慶祝時刻蛋糕":{"ing":["水果","穀物"],"ingQty":[1,1],"stam":50,"eff":"","tool":"烤箱","cat":"祕製","style":"甜點","region":"","taste":"甜","lv":null,"luck":"奇蹟盛宴甜點塔","luckStam":180,"isMiracle":false,"desc":"鮮果與穀物搭配制作的慶祝蛋糕，\n谷香質朴，甜而不腻，\n為特别的日子添上特别的心情！"},"魚蔬大拉麵":{"ing":["魚","蔬菜","小麥（紫色）"],"ingQty":[1,1,1],"stam":90,"eff":"快速翻土 二階","tool":"煮鍋","cat":"招牌","style":"主食","region":"禾夏","taste":"鹹","lv":5,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"用簡單魚類做成的拉麵，迎麵恍若有海風扑來。"},"綜合海鮮麵":{"ing":["海鮮（紫色）","小麥"],"ingQty":[1,1],"stam":70,"eff":"輕盈潛行 一階","tool":"煮鍋","cat":"簡單","style":"主食","region":"","taste":"鹹","lv":3,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"用簡單海鮮做成的拉麵，海鮮排排铺在麵上，鮮活得像跳起來。"},"辣龍蝦過海":{"ing":["水果","辣椒","龍蝦（紫色）"],"ingQty":[1,1,1],"stam":90,"eff":"輕盈潛行 二階","tool":"煮鍋","cat":"招牌","style":"燉煮料理","region":"塔法","taste":"鹹","lv":6,"luck":"奇蹟盛宴大鍋燉","luckStam":180,"isMiracle":false,"desc":"水果、沙滩與斜阳，让人想到热情水果和海鮮的一鍋燉！"},"沁涼水果麵":{"ing":["水果","小麥（紫色）"],"ingQty":[1,1],"stam":60,"eff":"大力播灑 一階","tool":"煮鍋","cat":"簡單","style":"主食","region":"","taste":"鹹","lv":4,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"将麵煮熟后迅速放入果味湯底。晾凉的麵条筋道爽口，又沁出果香。"},"四季蔬果湯":{"ing":["水果（紫色）","蔬菜"],"ingQty":[1,1],"stam":50,"eff":"快速翻土 一階","tool":"煮鍋","cat":"簡單","style":"羹湯","region":"","taste":"鹹","lv":4,"luck":"奇蹟盛宴瓦罐湯","luckStam":180,"isMiracle":false,"desc":"使用四季鮮果時蔬制作的羹湯，羹湯味美，透出時节的氣息。"},"暖暖陽湯麵":{"ing":["小麥","小麥"],"ingQty":[1,1],"stam":40,"eff":"","tool":"煮鍋","cat":"簡單","style":"主食","region":"禾夏","taste":"鹹","lv":3,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"用阳光晒得暖暖的麥子制作的湯麵。阳光曾暖過麥子，現在也暖了胃。"},"年糕蔬菇麵":{"ing":["小麥","稻米","蘑菇","蔬菜"],"ingQty":[1,1,1,1],"stam":80,"eff":"大力敲伐 一階","tool":"煮鍋","cat":"宴客","style":"主食","region":"禾夏","taste":"鹹","lv":8,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"小米年糕配小麥湯麵，双份的主食，双份的满足！"},"鄉蔬小麥麵":{"ing":["小麥","蔬菜"],"ingQty":[1,1],"stam":40,"eff":"","tool":"煮鍋","cat":"簡單","style":"主食","region":"","taste":"鹹","lv":3,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"簡單蔬菜做成的小麥麵。菜汁将麵染上健康色彩，低卡又饱腹。"},"夢幻番茄湯麵":{"ing":["大蒜","小麥","奶（item）","番茄（金色）"],"ingQty":[1,1,1,1],"stam":190,"eff":"快速翻土 三階","tool":"煮鍋","cat":"宴客","style":"主食","region":"","taste":"鹹","lv":9,"luck":"奇蹟盛宴豐年飯","luckStam":180,"isMiracle":false,"desc":"使用夢幻果王番茄制作的湯汁麵，\n浓郁醇厚的番茄味，\n光是闻一闻，就让人胃口大開。"},"神祕的茶":{"ing":[],"ingQty":[],"stam":10,"eff":"","tool":"通用","cat":"簡單","style":"神祕料理","region":"","taste":"甜｜鹹","lv":null,"luck":null,"luckStam":null,"isMiracle":false,"desc":"有一丝神秘……甚至，很难称為是茶？"},"神祕的菜":{"ing":[],"ingQty":[],"stam":10,"eff":"神秘的味道","tool":"煮鍋","cat":"簡單","style":"神祕料理","region":"","taste":"甜｜鹹","lv":null,"luck":null,"luckStam":null,"isMiracle":false,"desc":"有一丝神秘……甚至，很难称為是菜？"},"神祕的果汁":{"ing":[],"ingQty":[],"stam":10,"eff":"神秘的味道","tool":"榨汁機","cat":"簡單","style":"神祕料理","region":"","taste":"甜｜鹹","lv":null,"luck":null,"luckStam":null,"isMiracle":false,"desc":"有一丝神秘……甚至，很难称為是果汁？"},"神祕的烘焙":{"ing":[],"ingQty":[],"stam":10,"eff":"神秘的味道","tool":"烤箱","cat":"簡單","style":"神祕料理","region":"","taste":"甜｜鹹","lv":null,"luck":null,"luckStam":null,"isMiracle":false,"desc":"有一丝神秘……\n甚至，很难称為是一道菜？"},"家常什錦飲品":{"ing":["素菜 / 葷菜","素菜 / 葷菜"],"ingQty":[1,1],"stam":30,"eff":"","tool":"榨汁機","cat":"簡單","style":"飲品","region":"","taste":"甜｜鹹","lv":null,"luck":"奇蹟盛宴暢飲桶","luckStam":180,"isMiracle":false,"desc":"采用新鮮食材调制的家常飲品，\n搭配多样，把自然的風味装进杯中。"},"珍稀什錦飲品":{"ing":["素菜 / 葷菜（紫色）","素菜 / 葷菜"],"ingQty":[1,1],"stam":50,"eff":"大力敲伐 一階","tool":"榨汁機","cat":"簡單","style":"飲品","region":"","taste":"甜｜鹹","lv":null,"luck":"奇蹟盛宴暢飲桶","luckStam":180,"isMiracle":false,"desc":"优选新鮮食材调制的珍稀飲品，\n什么都可以加，加什么都健康！"},"夢幻什錦飲品":{"ing":["素菜 / 葷菜（金色）","素菜 / 葷菜"],"ingQty":[1,1],"stam":110,"eff":"大力播灑 二階","tool":"榨汁機","cat":"簡單","style":"飲品","region":"","taste":"甜｜鹹","lv":null,"luck":"奇蹟盛宴暢飲桶","luckStam":180,"isMiracle":false,"desc":"甄选特等食材调制的夢幻什锦飲，\n色彩层叠，仿佛落入杯中的美夢，\n口感豐沛，却不失清爽的風味。"},"家常什錦燒烤":{"ing":["素菜 / 葷菜","素菜 / 葷菜"],"ingQty":[1,1],"stam":30,"eff":"","tool":"烤箱","cat":"簡單","style":"燒烤","region":"","taste":"甜｜鹹","lv":null,"luck":"奇蹟盛宴大串燒","luckStam":180,"isMiracle":false,"desc":"采用新鮮食材烤制的家常燒烤，\n外酥里嫩，烤法質朴却焦香诱人。"},"珍稀什錦燒烤":{"ing":["素菜 / 葷菜（紫色）","素菜 / 葷菜"],"ingQty":[1,1],"stam":50,"eff":"釣魚之力 一階","tool":"烤箱","cat":"簡單","style":"燒烤","region":"","taste":"甜｜鹹","lv":null,"luck":"奇蹟盛宴大串燒","luckStam":180,"isMiracle":false,"desc":"优选新鮮食材烤制的珍稀燒烤，\n刚刚烤出來的，還在滋滋作响！"},"夢幻什錦燒烤":{"ing":["素菜 / 葷菜（金色）","素菜 / 葷菜"],"ingQty":[1,1],"stam":110,"eff":"快速翻土 二階","tool":"烤箱","cat":"簡單","style":"燒烤","region":"","taste":"甜｜鹹","lv":null,"luck":"奇蹟盛宴大串燒","luckStam":180,"isMiracle":false,"desc":"甄选特等食材烤制的夢幻什锦燒烤，\n炙烤下，每種食材都能烤出最诱人的香氣，\n站在百米之外都能闻到！"},"奇蹟盛宴大鍋燉":{"ing":[],"ingQty":[],"stam":180,"eff":"","tool":"通用","cat":"簡單","style":"燉煮料理","region":"","taste":"甜｜鹹","lv":null,"luck":null,"luckStam":null,"isMiracle":true,"desc":"高端的食材，奇迹的烹饪，巨大的美味！\n丸子、蔬菜、燉肉塊——就是地道大鍋燉，\n愛吃什么尽管挑，鍋里都是热乎的。"},"奇蹟盛宴大串燒":{"ing":[],"ingQty":[],"stam":180,"eff":"","tool":"通用","cat":"簡單","style":"燒烤","region":"","taste":"甜｜鹹","lv":null,"luck":null,"luckStam":null,"isMiracle":true,"desc":"高端的食材，奇迹的烹饪，巨大的美味！\n精选大塊肉和蔬果制作的烤串，香喷喷，\n用料扎實，很少有人能一口氣吃完。"},"奇蹟盛宴豐年飯":{"ing":[],"ingQty":[],"stam":180,"eff":"","tool":"通用","cat":"簡單","style":"主食","region":"","taste":"甜｜鹹","lv":null,"luck":null,"luckStam":null,"isMiracle":true,"desc":"高端的食材，奇迹的烹饪，巨大的美味！\n豐盛到令人垂涎的海鮮飯，\n一口满足，舌尖的豪华海底游。"},"奇蹟盛宴極火炒":{"ing":[],"ingQty":[],"stam":180,"eff":"","tool":"通用","cat":"簡單","style":"熱炒料理","region":"","taste":"甜｜鹹","lv":null,"luck":null,"luckStam":null,"isMiracle":true,"desc":"高端的食材，奇迹的烹饪，巨大的美味！\n选用最新鮮的海鮮和蔬菜制作，\n煎炸焖煮样样不落，道道均是美味。"},"奇蹟盛宴甜點塔":{"ing":[],"ingQty":[],"stam":180,"eff":"","tool":"通用","cat":"簡單","style":"甜點","region":"","taste":"甜｜鹹","lv":null,"luck":null,"luckStam":null,"isMiracle":true,"desc":"高端的食材，奇迹的烹饪，巨大的美味！\n精制麵粉加上优質水果和奶酪\n华丽的外表下是更加华丽的口味。"},"奇蹟盛宴瓦罐湯":{"ing":[],"ingQty":[],"stam":180,"eff":"","tool":"通用","cat":"簡單","style":"羹湯","region":"","taste":"甜｜鹹","lv":null,"luck":null,"luckStam":null,"isMiracle":true,"desc":"高端的食材，奇迹的烹饪，巨大的美味！\n蔬菜和肉類長時間燉煮后溢出的精华，\n全部汇集在湯底，鮮香扑鼻。"},"奇蹟盛宴串炸碗":{"ing":[],"ingQty":[],"stam":180,"eff":"","tool":"通用","cat":"簡單","style":"炸物","region":"","taste":"甜｜鹹","lv":null,"luck":null,"luckStam":null,"isMiracle":true,"desc":"高端的食材，奇迹的烹饪，巨大的美味！\n海鮮和植物塊茎一起炸至金黃，\n组成香酥四溢的能量炸弹！"},"奇蹟盛宴暢飲桶":{"ing":[],"ingQty":[],"stam":180,"eff":"","tool":"通用","cat":"簡單","style":"飲品","region":"","taste":"甜｜鹹","lv":null,"luck":null,"luckStam":null,"isMiracle":true,"desc":"高端的食材，奇迹的烹饪，巨大的美味！\n满满一大桶果汁，由多種水果混合酿造而成。\n派對必备，和朋友分享甜蜜！"}};
const SHORE_PRICE_ALIAS = {"斑馬螳螂蝦": "斑馬蝦蛄", "扁趾寄居蟹": "扁長細螯寄居蟹", "紫海扇蛤": "紫色海扇蛤"};
const SEA_CORE = [
  {name:'螯龍蝦',reg:'全地區',time:'全天',wea:'任意天氣',sea:'全年'},
  {name:'寄居蟹',reg:'全地區',time:'全天',wea:'任意天氣',sea:'全年'},
  {name:'虎紋對蝦',reg:'全地區',time:'全天',wea:'任意天氣',sea:'全年'},
  {name:'海膽',reg:'全地區',time:'全天',wea:'任意天氣',sea:'全年'},
  {name:'清潔蝦',reg:'全地區',time:'全天',wea:'任意天氣',sea:'春季、夏季'},
  {name:'正直愛潔蟹',reg:'全地區',time:'全天',wea:'任意天氣',sea:'全年'},
  {name:'雞心蛤',reg:'全地區',time:'全天',wea:'任意天氣',sea:'全年'},
  {name:'裸掌盾牌蟹',reg:'全地區',time:'白天',wea:'任意天氣',sea:'全年'},
  {name:'高腰海膽',reg:'全地區',time:'夜晚',wea:'任意天氣',sea:'全年'},
  {name:'蝦蛄',reg:'全地區',time:'夜晚',wea:'任意天氣',sea:'春季'},
  {name:'綠海膽',reg:'全地區',time:'夜晚',wea:'任意天氣',sea:'春季'},
  {name:'雜色龍蝦',reg:'全地區',time:'全天',wea:'任意天氣',sea:'春季'},
  {name:'珠貝',reg:'全地區',time:'全天',wea:'任意天氣',sea:'全年'},
  {name:'蜜蜂蝦',reg:'全地區',time:'白天',wea:'任意天氣',sea:'春季、夏季'},
  {name:'火焰海膽',reg:'全地區',time:'白天',wea:'任意天氣',sea:'全年'},
  {name:'盲眼多螯蝦',reg:'全地區',time:'全天',wea:'任意天氣',sea:'全年'},
  {name:'深海梯形蟹',reg:'全地區',time:'夜晚',wea:'任意天氣',sea:'全年'},
  {name:'頑強黎明蟹',reg:'全地區',time:'全天',wea:'任意天氣',sea:'全年'},
  {name:'美人蝦',reg:'全地區',time:'全天',wea:'任意天氣',sea:'全年'},
  {name:'漢堡貝',reg:'全地區',time:'全天',wea:'任意天氣',sea:'全年'},
  {name:'波紋龍蝦',reg:'全地區',time:'全天',wea:'任意天氣',sea:'全年'},
  {name:'海仙人掌',reg:'全地區',time:'全天',wea:'雨天',sea:'全年'},
  {name:'奶嘴海葵',reg:'全地區',time:'白天',wea:'下雪',sea:'冬季'},
  {name:'椰子渦螺',reg:'全地區',time:'全天',wea:'任意天氣',sea:'冬季'},
  {name:'紫礁螯蝦',reg:'全地區',time:'全天',wea:'任意天氣',sea:'冬季'},
  {name:'草莓蟹',reg:'全地區',time:'夜晚',wea:'任意天氣',sea:'冬季'},
  {name:'海鳳梨',reg:'全地區',time:'白天',wea:'任意天氣',sea:'冬季、春季'},
  {name:'藍龍蝦',reg:'全地區',time:'夜晚',wea:'任意天氣',sea:'春季、夏季'},
  {name:'竹蟶',reg:'全地區',time:'全天',wea:'任意天氣',sea:'春季、夏季'},
  {name:'磯沙蠶',reg:'全地區',time:'夜晚',wea:'任意天氣',sea:'春季、夏季'},
  {name:'十三齒琴蝦蛄',reg:'全地區',time:'白天',wea:'任意天氣',sea:'春季、夏季'},
  {name:'骷髏熊貓海鞘',reg:'全地區',time:'全天',wea:'任意天氣',sea:'春季、夏季'},
  {name:'紅星梭子蟹',reg:'全地區',time:'白天',wea:'任意天氣',sea:'冬季、春季'},
  {name:'長矛龍蝦',reg:'全地區',time:'全天',wea:'任意天氣',sea:'冬季'},
  {name:'脊尾齒指蝦蛄',reg:'全地區',time:'夜晚',wea:'下雪',sea:'冬季'},
  {name:'疙瘩拳蟹',reg:'全地區',time:'全天',wea:'雨天',sea:'全年'},
  {name:'豆形拳蟹',reg:'禾夏',time:'全天',wea:'任意天氣',sea:'春季、夏季'},
  {name:'錦繡龍蝦',reg:'禾夏',time:'全天',wea:'任意天氣',sea:'全年'},
  {name:'紅斑新岩瓷蟹',reg:'禾夏',time:'全天',wea:'任意天氣',sea:'全年'},
  {name:'藍巨海菊蛤',reg:'禾夏',time:'全天',wea:'任意天氣',sea:'春季、夏季'},
  {name:'斷溝龍蝦',reg:'禾夏',time:'全天',wea:'任意天氣',sea:'冬季、春季'},
  {name:'清白招潮蟹',reg:'禾夏',time:'全天',wea:'任意天氣',sea:'冬季、春季'},
  {name:'紅石蟹',reg:'塔法',time:'全天',wea:'任意天氣',sea:'全年'},
  {name:'玫瑰龍蝦',reg:'塔法',time:'全天',wea:'任意天氣',sea:'全年'},
  {name:'海葵岩蝦',reg:'塔法',time:'白天',wea:'任意天氣',sea:'春季、夏季'},
  {name:'女神鳥尾蛤',reg:'塔法',time:'夜晚',wea:'任意天氣',sea:'春季、夏季'},
  {name:'油畫海扇蛤',reg:'塔法',time:'全天',wea:'任意天氣',sea:'冬季、春季'},
  {name:'溝紋纖毛寄居蟹',reg:'禾夏H83區星嶼特產',time:'全天',wea:'任意天氣',sea:'全年'},
  {name:'六腕輻射海星',reg:'禾夏H83區星嶼特產',time:'全天',wea:'任意天氣',sea:'全年'},
  {name:'糖果條紋蝦',reg:'禾夏H83區星嶼特產',time:'全天',wea:'任意天氣',sea:'全年'},
  {name:'鋸緣青蟹',reg:'禾夏H83區星嶼特產',time:'全天',wea:'任意天氣',sea:'全年'},
  {name:'海燕海星',reg:'禾夏H83區星嶼特產',time:'全天',wea:'任意天氣',sea:'全年'},
  {name:'太陽海星',reg:'禾夏H83區星嶼特產',time:'白天',wea:'任意天氣',sea:'全年'},
  {name:'紫海扇蛤',reg:'塔法T31區星嶼特產',time:'全天',wea:'任意天氣',sea:'全年'},
  {name:'天使紅蝦',reg:'塔法T31區星嶼特產',time:'全天',wea:'任意天氣',sea:'全年'},
  {name:'機械蝦',reg:'塔法T31區星嶼特產',time:'全天',wea:'任意天氣',sea:'全年'},
  {name:'斑馬螳螂蝦',reg:'塔法T31區星嶼特產',time:'全天',wea:'任意天氣',sea:'全年'},
  {name:'扁趾寄居蟹',reg:'塔法T31區星嶼特產',time:'全天',wea:'任意天氣',sea:'全年'},
  {name:'梭子蟹',reg:'塔法T31區星嶼特產',time:'全天',wea:'任意天氣',sea:'全年'}
];
const OCEAN_NOTES = ['退潮時在礁石間比較好找。','夜間潮間帶較易發現。','', '', ''];
let cid = 1;

const CREATURE_QUALITY_POOL = ['普通','普通','普通','珍稀','特等'];
const CREATURE_SEASON_POOL = ['全年','春','夏','秋','冬','春、夏','秋、冬'];
const CREATURE_TIME_POOL = ['全天','白天','夜晚'];
const CREATURE_WEATHER_POOL = ['不限','雨天限定','下雪限定'];

function pushCreature(name, type, i, locPool){
  try {
    const loc = (locPool && locPool.length) ? locPool[i % locPool.length] : '待補充';
    if (typeof cid !== 'number') { window.cid = 1; }
    const id = 'cr-' + (cid++);
    const quality = (typeof CREATURE_QUALITY_POOL !== 'undefined' && CREATURE_QUALITY_POOL.length) ? CREATURE_QUALITY_POOL[i % CREATURE_QUALITY_POOL.length] : '普通';
    const seasons = (typeof CREATURE_SEASONS !== 'undefined') ? CREATURE_SEASONS : ['全年'];
    const times = (typeof CREATURE_TIMES !== 'undefined') ? CREATURE_TIMES : ['全天'];
    const weathers = (typeof CREATURE_WEATHERS !== 'undefined') ? CREATURE_WEATHERS : ['不限'];
    const regions = (typeof CREATURE_REGION_POOL !== 'undefined') ? CREATURE_REGION_POOL : ['全地區'];
    if (!DB.creatures) DB.creatures = [];
    DB.creatures.push({
      id: id, name: name, category: type, quality: quality,
      season: seasons[i % seasons.length], time: times[i % times.length],
      weather: weathers[i % weathers.length], location: loc, region: regions[i % regions.length],
      level: null, size: '待補充', price: null, desc: '', note: ''
    });
  } catch (e) { console.warn('pushCreature', name, e); }
}

const FISH_CORE = ["暗雷龍","暗紋東方魨","白斑狗魚","白雲金絲魚","半光密光鰓魚","斑腰單孔魨","豹鰈","薄荷炫彩燈魚","暴君銀板","豹鰨","豹紋魟","鞭尾魟","伯氏妊麗魚","彩虹鯛","彩虹鱥","彩虹雷龍","彩虹鰍","彩虹仙女龍魚","彩石鰟鮍","草繩恐龍魚","草魚","赤紅","赤魟","池沼公魚","大黃魚","大馬哈魚","大頭蚓鰻","大牙斑鮃","帶紋狗魚","淡黑鑷麗魚","淡紅墨頭魚","地圖魚","帝王鮭","帝王三間魚","電光毒藥燈","東星斑","多寶魚","多鱗沙粒魟","鱷雀鱔","翻車魨","翡翠斑馬魚","費氏舌鰨","革鰺","弓紋刺蓋魚","鮭魚","海草龍魚","黑斑狗魚","黑斑條尾魟","黑帶軟棘魚","黑鮪","黑魚","黑珍珠鱂","黑珍珠鱂","橫帶唇魚","紅薄荷神仙魚","虹彩鸚嘴魚","紅點石斑魚","紅鮭","紅綠燈魚","紅衫魚","紅紋刺鰍","紅紋鱖","紅月雷龍","紅鑽吸鰍","虹鱒","虎河魨","花鰍","花尾燕魟","花鮨","花鯔","皇帝星斑","黃腳立","黃金蝶魚","黃金鰈魚","黃金鱂","黃金突額隆頭魚","黃鰭金槍魚","黃身海豬魚","鰉魚","鰶魚","鯽魚","甲尻魚","角扳機魨","角鰨","金翅雀鯛","金黃突額隆頭魚","金球魨","金鱒","巨骨舌魚","孔雀鮃","藍斑條尾魟","藍刺尾魚","藍帶荷包魚","藍刀魚","藍鰭金槍魚","藍唐王魚","藍翼藍珍珠","老虎斑","鹿斑淺黃錦鯉","羅非魚","馬口魚","玫瑰鿕","玫瑰鮍","美麗月蝶魚","七彩水晶旗","青點鸚嘴魚","青鱂","青鱔","青衣魚","青魚","青竹魚","三色錦鯉","沙丁魚","閃光銀板","蛇仔魚","獅鮃","食蚊魚","雙帶狐狸魚","水虎魚","四線拉隆魚","松毬魚","太陽魚","糖果斑點鰍","鯷魚","香擬花鮨","箱魨","香魚","小丑魚","小盾鱧","小黃魚","小鱗犬牙魚","寫鯉","雪麗旗鱂","鱈魚","亞東鮭","一眉道人魚","銀鯧","銀龍魚","陰影鈍鱸","銀魚","櫻鱒","月亮魚","雲紋蛇鱔","宅泥魚","哲羅鮭","遮目魚","真多棘鱗魨","主刺蓋魚","燭光魚"];
const FISH_LOC = ['河流','平原湖泊','山地湖泊','瀑布下','近海'];
const INSECT_PREFIX = ['','大','小','彩','夜','星','雪','雨','春','秋'];
const INSECT_BASE = ['步行蟲','獨角仙','蝴蝶','蜻蜓','蜜蜂','螳螂','金龜','天牛','蛾','蟻','瓢蟲','蟋蟀','蟬','蚱蜢','螢火蟲','守宮','蝸牛','馬陸','鼠婦','鍬形蟲'];
const INSECT_LOC = ['地上','空中','樹木枝幹上','花叢','灌木叢附近','作物附近','礦石堆'];

try { FISH_CORE.forEach((name, i) => pushCreature(name, '魚類', i, FISH_LOC)); } catch(e){ console.warn('fish gen', e); }
const insectUsed = new Set();
for (let i = 0; i < 96; i++){
  let candidate = INSECT_PREFIX[i % INSECT_PREFIX.length] + INSECT_BASE[Math.floor(i / INSECT_PREFIX.length) % INSECT_BASE.length];
  if (insectUsed.has(candidate)) candidate = candidate + '・' + ['斑紋','條紋','點點','星紋','枯葉','玻璃'][i % 6];
  insectUsed.add(candidate);
  pushCreature(candidate, '昆蟲', i, INSECT_LOC);
}
try { SEA_CORE.forEach(function(row, i){
  const id = 'cr-' + (cid++);
  let wea = row.wea || '任意天氣';
  if (/任意/.test(wea)) wea = '不限';
  else if (/雨/.test(wea)) wea = '雨天限定';
  else if (/雪/.test(wea)) wea = '下雪限定';
  DB.creatures.push({
    id: id,
    name: row.name,
    category: '趕海生物',
    quality: '普通',
    season: row.sea || '全年',
    time: row.time || '全天',
    weather: wea,
    location: '潮間帶',
    region: row.reg || '全地區',
    level: null,
    size: '',
    price: null,
    desc: '潮間帶趕海生物，使用長柄夾拾潮取得。',
    note: '',
    nameEn: ''
  });
}); } catch(e){ console.warn('sea gen', e); }

// ---- Assign in-game style dex numbers (001+) per category ----
(function assignDexNumbers(){
  try {
    var groups = { '魚類': [], '昆蟲': [], '趕海生物': [] };
    (DB.creatures || []).forEach(function(c){
      if (groups[c.category]) groups[c.category].push(c);
      else {
        // fallback bucket
        if (!groups._other) groups._other = [];
        groups._other.push(c);
      }
    });
    function pad(n){ return (n < 10 ? '00' : n < 100 ? '0' : '') + n; }
    ['魚類','昆蟲','趕海生物'].forEach(function(cat){
      (groups[cat] || []).forEach(function(c, i){
        c.dexNo = pad(i + 1);
      });
    });
    // Official override: 翻車魨 = 095
    (DB.creatures || []).forEach(function(c){
      if (c.name === '翻車魨' || c.name === '翻車魚') c.dexNo = '095';
    });
  } catch (e) { console.warn('assignDexNumbers', e); }
})();



// ---------- 花卉／樹木（國際服繁中真實花系＋雜交） ----------
const REAL_FLOWERS = [
  {species:'百合', color:'白', quality:'普通', season:'全年', source:'格連商店（禾夏）', hybrid:null, desc:'百合基礎花色。可於禾夏格連商店購買種子。'},
  {species:'百合', color:'黃', quality:'普通', season:'全年', source:'格連商店（禾夏）', hybrid:null, desc:'百合基礎花色。可於禾夏格連商店購買種子。'},
  {species:'百合', color:'青', quality:'普通', season:'全年', source:'格連商店（禾夏）／高山區域', hybrid:null, desc:'百合基礎花色。部分青系需解鎖高山區域後取得。'},
  {species:'百合', color:'燦黃', quality:'優質', season:'全年', source:'雜交取得', hybrid:{mother:'白百合', father:'黃百合'}, desc:'白百合與黃百合相鄰雜交取得。'},
  {species:'百合', color:'紫霞', quality:'優質', season:'全年', source:'雜交取得', hybrid:{mother:'青百合', father:'青百合'}, desc:'青百合同色自交取得。'},
  {species:'百合', color:'黑絨', quality:'珍稀', season:'全年', source:'雜交取得', hybrid:{mother:'紫霞百合', father:'紫霞百合'}, desc:'紫霞百合同色自交取得。'},
  {species:'雛菊', color:'白', quality:'普通', season:'全年', source:'格連商店（禾夏）', hybrid:null, desc:'雛菊基礎花色。'},
  {species:'雛菊', color:'黃', quality:'普通', season:'全年', source:'格連商店（禾夏）', hybrid:null, desc:'雛菊基礎花色。'},
  {species:'雛菊', color:'青', quality:'普通', season:'全年', source:'格連商店（禾夏）／高山區域', hybrid:null, desc:'雛菊基礎花色。青系多需高山區域。'},
  {species:'雛菊', color:'淡粉', quality:'優質', season:'全年', source:'雜交取得', hybrid:{mother:'白雛菊', father:'黃雛菊'}, desc:'白雛菊與黃雛菊相鄰雜交取得。'},
  {species:'雛菊', color:'青夏', quality:'優質', season:'全年', source:'雜交取得', hybrid:{mother:'青雛菊', father:'青雛菊'}, desc:'青雛菊同色自交取得。'},
  {species:'雛菊', color:'堇紫', quality:'珍稀', season:'全年', source:'雜交取得', hybrid:{mother:'淡粉雛菊', father:'青夏雛菊'}, desc:'淡粉雛菊與青夏雛菊雜交取得。'},
  {species:'月季', color:'粉', quality:'普通', season:'全年', source:'格連商店（禾夏）', hybrid:null, desc:'月季基礎花色。'},
  {species:'月季', color:'藍', quality:'普通', season:'全年', source:'格連商店（禾夏）', hybrid:null, desc:'月季基礎花色。'},
  {species:'月季', color:'青', quality:'普通', season:'全年', source:'格連商店（禾夏）／高山區域', hybrid:null, desc:'月季基礎花色。青系多需高山區域。'},
  {species:'月季', color:'紫霞', quality:'優質', season:'全年', source:'雜交取得', hybrid:{mother:'藍月季', father:'粉月季'}, desc:'藍月季與粉月季雜交取得。'},
  {species:'月季', color:'奶黃', quality:'優質', season:'全年', source:'雜交取得', hybrid:{mother:'青月季', father:'青月季'}, desc:'青月季同色自交取得。'},
  {species:'月季', color:'黑絨', quality:'珍稀', season:'全年', source:'雜交取得', hybrid:{mother:'紫霞月季', father:'紫霞月季'}, desc:'紫霞月季同色自交取得。'},
  {species:'向日葵', color:'紅', quality:'普通', season:'全年', source:'格連商店（塔法）', hybrid:null, desc:'向日葵基礎花色。'},
  {species:'向日葵', color:'綠', quality:'普通', season:'全年', source:'格連商店（塔法）／高山區域', hybrid:null, desc:'向日葵基礎花色。綠系多需高山區域。'},
  {species:'向日葵', color:'黃', quality:'普通', season:'全年', source:'格連商店（塔法）', hybrid:null, desc:'向日葵基礎花色。'},
  {species:'向日葵', color:'熾橙', quality:'優質', season:'全年', source:'雜交取得', hybrid:{mother:'紅向日葵', father:'黃向日葵'}, desc:'紅向日葵與黃向日葵雜交取得。'},
  {species:'向日葵', color:'奶黃', quality:'優質', season:'全年', source:'雜交取得', hybrid:{mother:'綠向日葵', father:'綠向日葵'}, desc:'綠向日葵同色自交取得。'},
  {species:'向日葵', color:'淡粉', quality:'珍稀', season:'全年', source:'雜交取得', hybrid:{mother:'熾橙向日葵', father:'奶黃向日葵'}, desc:'熾橙向日葵與奶黃向日葵雜交取得。'},
  {species:'帝王花', color:'白', quality:'普通', season:'全年', source:'格連商店（塔法）', hybrid:null, desc:'帝王花基礎花色。'},
  {species:'帝王花', color:'紅', quality:'普通', season:'全年', source:'格連商店（塔法）／高山區域', hybrid:null, desc:'帝王花基礎花色。紅系多需高山區域。'},
  {species:'帝王花', color:'紫', quality:'普通', season:'全年', source:'格連商店（塔法）', hybrid:null, desc:'帝王花基礎花色。'},
  {species:'帝王花', color:'奶桃', quality:'優質', season:'全年', source:'雜交取得', hybrid:{mother:'白帝王花', father:'紫帝王花'}, desc:'白帝王花與紫帝王花雜交取得。'},
  {species:'帝王花', color:'瑰茶', quality:'優質', season:'全年', source:'雜交取得', hybrid:{mother:'紅帝王花', father:'紅帝王花'}, desc:'紅帝王花同色自交取得。'},
  {species:'帝王花', color:'熾霞', quality:'珍稀', season:'全年', source:'雜交取得', hybrid:{mother:'瑰茶帝王花', father:'瑰茶帝王花'}, desc:'瑰茶帝王花同色自交取得。'},
  {species:'朱頂紅', color:'橘', quality:'普通', season:'全年', source:'格連商店（塔法）／高山區域', hybrid:null, desc:'朱頂紅（孤挺花）基礎花色。橘系多需高山區域。'},
  {species:'朱頂紅', color:'白', quality:'普通', season:'全年', source:'格連商店（塔法）', hybrid:null, desc:'朱頂紅基礎花色。'},
  {species:'朱頂紅', color:'紅', quality:'普通', season:'全年', source:'格連商店（塔法）', hybrid:null, desc:'朱頂紅基礎花色。'},
  {species:'朱頂紅', color:'奶桃', quality:'優質', season:'全年', source:'雜交取得', hybrid:{mother:'白朱頂紅', father:'紅朱頂紅'}, desc:'白朱頂紅與紅朱頂紅雜交取得。'},
  {species:'朱頂紅', color:'雀黃', quality:'優質', season:'全年', source:'雜交取得', hybrid:{mother:'橘朱頂紅', father:'橘朱頂紅'}, desc:'橘朱頂紅同色自交取得。'},
  {species:'朱頂紅', color:'青夏', quality:'珍稀', season:'全年', source:'雜交取得', hybrid:{mother:'雀黃朱頂紅', father:'雀黃朱頂紅'}, desc:'雀黃朱頂紅同色自交取得。'},
  {species:'冰凌花', color:'橙', quality:'普通', season:'沐雪季', source:'沐雪季／星海', hybrid:null, desc:'沐雪季限定花卉基礎色。'},
  {species:'冰凌花', color:'白', quality:'普通', season:'沐雪季', source:'沐雪季／星海', hybrid:null, desc:'沐雪季限定花卉基礎色。'},
  {species:'冰凌花', color:'紅', quality:'普通', season:'沐雪季', source:'沐雪季／星海', hybrid:null, desc:'沐雪季限定花卉基礎色。'},
  {species:'冰凌花', color:'奶桃', quality:'優質', season:'沐雪季', source:'雜交取得', hybrid:{mother:'白冰凌花', father:'紅冰凌花'}, desc:'白冰凌花與紅冰凌花雜交取得。'},
  {species:'冰凌花', color:'奶黃', quality:'優質', season:'沐雪季', source:'雜交取得', hybrid:{mother:'白冰凌花', father:'橙冰凌花'}, desc:'白冰凌花與橙冰凌花雜交取得。'},
  {species:'冰凌花', color:'淺藍', quality:'珍稀', season:'沐雪季', source:'雜交取得', hybrid:{mother:'白冰凌花', father:'奶黃冰凌花'}, desc:'白冰凌花與奶黃冰凌花雜交取得。'},
  {species:'冰凌花', color:'寒霜', quality:'特等', season:'沐雪季', source:'雜交取得', hybrid:{mother:'白冰凌花', father:'淺藍冰凌花'}, desc:'白冰凌花與淺藍冰凌花雜交取得。'},
  {species:'紫羅蘭', color:'粉', quality:'普通', season:'全年', source:'星海探索（禾夏）', hybrid:null, desc:'星海探索取得的基礎花色。'},
  {species:'紫羅蘭', color:'紫', quality:'普通', season:'全年', source:'星海探索（禾夏）', hybrid:null, desc:'星海探索取得的基礎花色。'},
  {species:'紫羅蘭', color:'青', quality:'普通', season:'全年', source:'星海探索（禾夏）', hybrid:null, desc:'星海探索取得的基礎花色。'},
  {species:'紫羅蘭', color:'嫣紅', quality:'優質', season:'全年', source:'雜交取得', hybrid:{mother:'紫紫羅蘭', father:'粉紫羅蘭'}, desc:'紫紫羅蘭與粉紫羅蘭雜交取得。'},
  {species:'紫羅蘭', color:'明黃', quality:'優質', season:'全年', source:'雜交取得', hybrid:{mother:'粉紫羅蘭', father:'青紫羅蘭'}, desc:'粉紫羅蘭與青紫羅蘭雜交取得。'},
  {species:'紫羅蘭', color:'嫣夜', quality:'珍稀', season:'全年', source:'雜交取得', hybrid:{mother:'紫紫羅蘭', father:'嫣紅紫羅蘭'}, desc:'紫紫羅蘭與嫣紅紫羅蘭雜交取得。'},
  {species:'紫羅蘭', color:'星什', quality:'特等', season:'全年', source:'雜交取得', hybrid:{mother:'嫣夜紫羅蘭', father:'明黃紫羅蘭'}, desc:'嫣夜與明黃紫羅蘭雜交取得。'},
  {species:'紫羅蘭', color:'霧絨', quality:'特等', season:'全年', source:'雜交取得', hybrid:{mother:'嫣夜紫羅蘭', father:'嫣夜紫羅蘭'}, desc:'嫣夜紫羅蘭同色自交取得。'},
  {species:'風鈴草', color:'白', quality:'普通', season:'全年', source:'星海探索（禾夏）', hybrid:null, desc:'星海探索取得的基礎花色。'},
  {species:'風鈴草', color:'青', quality:'普通', season:'全年', source:'星海探索（禾夏）', hybrid:null, desc:'星海探索取得的基礎花色。'},
  {species:'風鈴草', color:'黃', quality:'普通', season:'全年', source:'星海探索（禾夏）', hybrid:null, desc:'星海探索取得的基礎花色。'},
  {species:'風鈴草', color:'淡藍', quality:'優質', season:'全年', source:'雜交取得', hybrid:{mother:'黃風鈴草', father:'青風鈴草'}, desc:'黃風鈴草與青風鈴草雜交取得。'},
  {species:'風鈴草', color:'淺粉', quality:'優質', season:'全年', source:'雜交取得', hybrid:{mother:'白風鈴草', father:'白風鈴草'}, desc:'白風鈴草同色自交取得。'},
  {species:'風鈴草', color:'緋粉', quality:'珍稀', season:'全年', source:'雜交取得', hybrid:{mother:'黃風鈴草', father:'淺粉風鈴草'}, desc:'黃風鈴草與淺粉風鈴草雜交取得。'},
  {species:'風鈴草', color:'星漫', quality:'特等', season:'全年', source:'雜交取得', hybrid:{mother:'緋粉風鈴草', father:'淡藍風鈴草'}, desc:'緋粉與淡藍風鈴草雜交取得。'},
  {species:'小麗花', color:'橙', quality:'普通', season:'全年', source:'星海探索（禾夏）', hybrid:null, desc:'星海探索取得的基礎花色。'},
  {species:'小麗花', color:'青', quality:'普通', season:'全年', source:'星海探索（禾夏）', hybrid:null, desc:'星海探索取得的基礎花色。'},
  {species:'小麗花', color:'黃', quality:'普通', season:'全年', source:'星海探索（禾夏）', hybrid:null, desc:'星海探索取得的基礎花色。'},
  {species:'小麗花', color:'奶黃', quality:'優質', season:'全年', source:'雜交取得', hybrid:{mother:'黃小麗花', father:'青小麗花'}, desc:'黃小麗花與青小麗花雜交取得。'},
  {species:'小麗花', color:'淡粉', quality:'優質', season:'全年', source:'雜交取得', hybrid:{mother:'黃小麗花', father:'橙小麗花'}, desc:'黃小麗花與橙小麗花雜交取得。'},
  {species:'小麗花', color:'奶桃', quality:'珍稀', season:'全年', source:'雜交取得', hybrid:{mother:'奶黃小麗花', father:'淡粉小麗花'}, desc:'奶黃與淡粉小麗花雜交取得。'},
  {species:'小麗花', color:'嫣紫', quality:'特等', season:'全年', source:'雜交取得', hybrid:{mother:'淡粉小麗花', father:'淡粉小麗花'}, desc:'淡粉小麗花同色自交取得。'},
  {species:'百子蓮', color:'白', quality:'普通', season:'全年', source:'星海探索（塔法）', hybrid:null, desc:'星海探索取得的基礎花色。'},
  {species:'百子蓮', color:'紫', quality:'普通', season:'全年', source:'星海探索（塔法）', hybrid:null, desc:'星海探索取得的基礎花色。'},
  {species:'百子蓮', color:'藍', quality:'普通', season:'全年', source:'星海探索（塔法）', hybrid:null, desc:'星海探索取得的基礎花色。'},
  {species:'百子蓮', color:'奶桃', quality:'優質', season:'全年', source:'雜交取得', hybrid:{mother:'白百子蓮', father:'紫百子蓮'}, desc:'白百子蓮與紫百子蓮雜交取得。'},
  {species:'百子蓮', color:'藍白', quality:'優質', season:'全年', source:'雜交取得', hybrid:{mother:'白百子蓮', father:'藍百子蓮'}, desc:'白百子蓮與藍百子蓮雜交取得。'},
  {species:'百子蓮', color:'搖藍', quality:'珍稀', season:'全年', source:'雜交取得', hybrid:{mother:'藍白百子蓮', father:'白百子蓮'}, desc:'藍白百子蓮與白百子蓮雜交取得。'},
  {species:'百子蓮', color:'黑絨', quality:'特等', season:'全年', source:'雜交取得', hybrid:{mother:'奶桃百子蓮', father:'紫百子蓮'}, desc:'奶桃百子蓮與紫百子蓮雜交取得。'},
  {species:'美人蕉', color:'橙', quality:'普通', season:'全年', source:'星海探索（塔法）', hybrid:null, desc:'星海探索取得的基礎花色。'},
  {species:'美人蕉', color:'紅', quality:'普通', season:'全年', source:'星海探索（塔法）', hybrid:null, desc:'星海探索取得的基礎花色。'},
  {species:'美人蕉', color:'黃', quality:'普通', season:'全年', source:'星海探索（塔法）', hybrid:null, desc:'星海探索取得的基礎花色。'},
  {species:'美人蕉', color:'奶桃', quality:'優質', season:'全年', source:'雜交取得', hybrid:{mother:'紅美人蕉', father:'橙美人蕉'}, desc:'紅美人蕉與橙美人蕉雜交取得。'},
  {species:'美人蕉', color:'熾金', quality:'優質', season:'全年', source:'雜交取得', hybrid:{mother:'黃美人蕉', father:'黃美人蕉'}, desc:'黃美人蕉同色自交取得。'},
  {species:'美人蕉', color:'玉金', quality:'珍稀', season:'全年', source:'雜交取得', hybrid:{mother:'熾金美人蕉', father:'熾金美人蕉'}, desc:'熾金美人蕉同色自交取得。'},
  {species:'美人蕉', color:'香檳', quality:'特等', season:'全年', source:'雜交取得', hybrid:{mother:'奶桃美人蕉', father:'玉金美人蕉'}, desc:'奶桃美人蕉與玉金美人蕉雜交取得。'},
  {species:'馬齒莧', color:'白', quality:'普通', season:'全年', source:'星海探索（塔法）', hybrid:null, desc:'星海探索取得的基礎花色（松葉牡丹系）。'},
  {species:'馬齒莧', color:'紫', quality:'普通', season:'全年', source:'星海探索（塔法）', hybrid:null, desc:'星海探索取得的基礎花色。'},
  {species:'馬齒莧', color:'黃', quality:'普通', season:'全年', source:'星海探索（塔法）', hybrid:null, desc:'星海探索取得的基礎花色。'},
  {species:'馬齒莧', color:'嫣紅', quality:'優質', season:'全年', source:'雜交取得', hybrid:{mother:'白馬齒莧', father:'紫馬齒莧'}, desc:'白馬齒莧與紫馬齒莧雜交取得。'},
  {species:'馬齒莧', color:'熾橙', quality:'優質', season:'全年', source:'雜交取得', hybrid:{mother:'黃馬齒莧', father:'紫馬齒莧'}, desc:'黃馬齒莧與紫馬齒莧雜交取得。'},
  {species:'馬齒莧', color:'奶桃', quality:'珍稀', season:'全年', source:'雜交取得', hybrid:{mother:'白馬齒莧', father:'嫣紅馬齒莧'}, desc:'白馬齒莧與嫣紅馬齒莧雜交取得。'},
  {species:'馬齒莧', color:'綺霞', quality:'特等', season:'全年', source:'雜交取得', hybrid:{mother:'黃馬齒莧', father:'奶桃馬齒莧'}, desc:'黃馬齒莧與奶桃馬齒莧雜交取得。'},
  {species:'馬齒莧', color:'霞粉', quality:'特等', season:'全年', source:'雜交取得', hybrid:{mother:'奶桃馬齒莧', father:'奶桃馬齒莧'}, desc:'奶桃馬齒莧同色自交取得。'}
];
DB.flowers = [];
DB.hybrids = [];
let fid = 1;
(function(){
const _FLOWERS = (window.REAL_FLOWERS && window.REAL_FLOWERS.length) ? window.REAL_FLOWERS : REAL_FLOWERS;
_FLOWERS.forEach((f) => {
  const name = (f.color === '紫' && f.species === '紫羅蘭') ? '紫紫羅蘭' : (f.color + f.species);
  const hybrid = f.hybrid ? { mother: f.hybrid.mother, father: f.hybrid.father, rate: null } : { mother:'', father:'', rate:null };
  const item = {
    id: 'fl-' + (fid++),
    name: name,
    species: f.species,
    color: f.color,
    type: '花卉',
    quality: f.quality,
    qualityLabel: f.quality + '（' + f.color + '）',
    season: f.season,
    seedSource: f.source,
    level: f.quality === '普通' ? 1 : f.quality === '優質' ? 3 : f.quality === '珍稀' ? 5 : 8,
    growTime: '約 1～2 天（每日澆水；雜交於次日判定）',
    price: f.quality === '普通' ? 80 : f.quality === '優質' ? 150 : f.quality === '珍稀' ? 280 : 420,
    hybrid: hybrid,
    desc: f.desc,
    note: '同品種相鄰種植並每日澆水，空地可能長出新花色。訪客澆水可提升機率。稀有花請少採以免退化。'
  };
  DB.flowers.push(item);
  if (f.hybrid) {
    DB.hybrids.push({
      id: 'hy-' + (DB.hybrids.length + 1),
      mother: hybrid.mother,
      father: hybrid.father,
      child: name,
      rate: null,
      season: f.season,
      note: f.species + ' · ' + f.quality + '（' + f.color + '）'
    });
  }
});
})();
const REAL_TREES = [
  {name:'蘋果樹', size:'果樹 · 2×2', seedSource:'星嶼探索／採集', growTime:'待補充', desc:'會結果的果樹，成熟後可採蘋果。', note:'星嶼常見果樹。'},
  {name:'李樹', size:'果樹 · 2×2', seedSource:'禾夏／星嶼', growTime:'待補充', desc:'禾夏常見果樹，可採李子。', note:''},
  {name:'銀杏樹', size:'景觀樹 · 3×3', seedSource:'星嶼特產', growTime:'待補充', desc:'金秋銀杏樹，常用於佈置與採集樹葉種子。', note:'星嶼特產。'},
  {name:'竹子', size:'竹叢 · 2×2', seedSource:'星嶼探索', growTime:'待補充', desc:'可採集竹子與竹筍相關素材。', note:'勿先砍光再挖隱藏寶箱。'},
  {name:'杉樹', size:'景觀樹 · 3×3', seedSource:'禾夏', growTime:'待補充', desc:'禾夏原生景觀樹。', note:''},
  {name:'灌木叢', size:'灌木 · 1×1', seedSource:'禾夏', growTime:'待補充', desc:'環境灌木，可採集與佈置。', note:''},
  {name:'梔子花叢', size:'灌木 · 1×1', seedSource:'星嶼特產', growTime:'待補充', desc:'星嶼常見花叢。', note:''},
  {name:'杜鵑花叢', size:'灌木 · 1×1', seedSource:'星嶼特產', growTime:'待補充', desc:'星嶼常見花叢。', note:''},
  {name:'禾夏花樹', size:'景觀樹 · 3×3', seedSource:'禾夏', growTime:'待補充', desc:'禾夏原生花樹。', note:''},
  {name:'桂花樹', size:'果樹／景觀 · 2×2', seedSource:'星嶼／禾夏', growTime:'待補充', desc:'可採桂花相關素材。', note:''},
  {name:'芒果樹', size:'果樹 · 2×2', seedSource:'塔法星嶼', growTime:'待補充', desc:'塔法熱帶果樹，可採芒果。', note:''},
  {name:'酪梨樹', size:'果樹 · 2×2', seedSource:'塔法星嶼', growTime:'待補充', desc:'塔法果樹，可採酪梨。', note:''},
  {name:'龍血樹', size:'景觀樹 · 3×3', seedSource:'塔法星嶼', growTime:'待補充', desc:'塔法原生龍血木，可採種子與素材。', note:''},
  {name:'火龍果樹', size:'果樹 · 2×2', seedSource:'塔法星嶼', growTime:'待補充', desc:'塔法果樹，可採火龍果。', note:''},
  {name:'迎客松', size:'景觀樹 · 3×3', seedSource:'沐雪季／星海', growTime:'待補充', desc:'沐雪季相關松樹，種子可送禮。', note:''},
  {name:'南天竹', size:'灌木 · 1×1', seedSource:'沐雪季／星海', growTime:'待補充', desc:'沐雪季常見灌木。', note:''},
  {name:'鵝蛋竹', size:'竹叢 · 2×2', seedSource:'塔法星嶼', growTime:'待補充', desc:'塔法竹類景觀。', note:''},
  {name:'仙人掌', size:'多肉 · 1×1', seedSource:'塔法星嶼', growTime:'待補充', desc:'塔法沙漠生態，邊界挖掘時勿先鏟除。', note:''}
];
DB.trees = [];
DB.trees = [];
(function(){
  var src = (window.REAL_TREES && window.REAL_TREES.length) ? window.REAL_TREES : REAL_TREES;
  src.forEach(function(tr, i) {
    DB.trees.push({
      id: 'tr-' + (i + 1),
      name: tr.name,
      type: '樹木·灌木',
      seedSource: tr.seedSource,
      level: 1 + (i % 7),
      growTime: tr.growTime || '成長 3 天',
      price: tr.price != null ? tr.price : (160 + i * 20),
      size: tr.size,
      desc: tr.desc,
      note: tr.note || ''
    });
  });
})();
try { window.DB = DB; if (typeof window.initPlantData === 'function') window.initPlantData(DB); } catch(_t0) {}

// ---------- 作物 17 ----------
const CROP_DEFS = [
  ['小麥','穀類作物',6],['番茄','蔬菜作物',12],['百香果','水果作物',12],
  ['馬鈴薯','蔬菜作物',10],['胡蘿蔔','蔬菜作物',9],['南瓜','蔬菜作物',18],
  ['辣椒','蔬菜作物',8],['竹筍','蔬菜作物',11],['蘑菇','蔬菜作物',14],
  ['洋蔥','蔬菜作物',9],['草莓','水果作物',16],['藍莓','水果作物',18],
  ['奇異果','水果作物',20],['櫻桃','水果作物',24],['火龍果','水果作物',22],
  ['玉米','穀類作物',10],['稻米','穀類作物',12]
];
const RAINBOW_COLORS = ['湖青','夢粉','瑞黃','春翠','星紫','月白','焰紅','海藍','琥珀','薄荷','蜜橙','琉璃','曙金','霧灰','珊瑚','青檸','紫晶'];
const CROP_FORM_DEFS = [
  ['瘦小','比較瘦小的果實。'],
  ['一般','一般的果實。'],
  ['奇異','遊戲說這種作物「喜歡靠近其他作物，需要養營」。'],
  ['豐碩','豐碩的果實。遊戲說「好好喝水，營養充足，或許就會出現」。'],
  ['夢幻果王','人人夢寐以求的果王。附近四塊田地內同時有成熟的同類豐碩和奇異作物時才可能長出來。']
];
const CROP_NOTES = ['每天澆水一次，雜草要拔。','過度密植會生病，建議間隔一格。','成熟後要盡快採收，否則會爛掉。','夢幻果王需要四塊田同時成熟。','煥彩果王由同種作物反覆收成後出現。'];
const MU_CROP = {"大蒜":{"grow":"1 天成熟","harvest":"可以收 1 次","seed":"星嶼探索","cat":"蔬菜作物","forms":[{"q":"瘦小","n":"瘦小大蒜","p":"6","m":null,"d":"從地裡拔起的大蒜， 有些瘦小，不影響食用。"},{"q":"一般","n":"大蒜","p":"12","m":null,"d":"從地裡拔起的大蒜， 蒜瓣飽滿，辛香濃郁。"},{"q":"奇異","n":"奇異大蒜","p":"25","m":null,"d":"從地裡拔起的大蒜， 形色奇異，紫色似乎更有風味。"},{"q":"豐碩","n":"豐碩大蒜","p":"25","m":null,"d":"從地裡拔起的大蒜， 個頭很大，看起來能做很多道菜。"},{"q":"夢幻果王","n":"夢幻果王大蒜","p":"150","m":null,"d":"人人夢寐以求的果王！ 盈盈紫光，賜予一場辛辣綺夢。"}],"rain":[{"n":"春翠果王大蒜","p":"225"},{"n":"湖青果王大蒜","p":"225"},{"n":"蓮紫果王大蒜","p":"225"},{"n":"黃霧果王大蒜","p":"270"}]},"小麥":{"grow":"1 天成熟","harvest":"可以收 1 次","seed":"格連商店購買","cat":"穀類作物","forms":[{"q":"瘦小","n":"瘦小小麥","p":"6","m":"3～12","d":"從小麥株上採摘下來的小麥， 有一點瘦小，不影響食用。"},{"q":"一般","n":"小麥","p":"12","m":"6～24","d":"從小麥株上採摘下來的小麥， 很常見，烹飪時常作為主食。"},{"q":"奇異","n":"奇異小麥","p":"25","m":"12～48","d":"從小麥株採摘下來的小麥， 形色奇異，塗上了豐收的「腮紅」。"},{"q":"豐碩","n":"豐碩小麥","p":"25","m":"12～48","d":"從小麥株採摘下來的小麥， 非常豐碩，粒粒皆……能煮一碗粥！"},{"q":"夢幻果王","n":"夢幻果王小麥","p":"150","m":"75～300","d":"人人夢寐以求的果王！ 誰，在豐收的夢裡，探出了頭？"}],"rain":[{"n":"湖青果王小麥","p":"225"},{"n":"夢粉果王小麥","p":"225"},{"n":"春翠果王小麥","p":"225"},{"n":"青雲果王小麥","p":"270"}]},"水稻":{"grow":"1 天成熟","harvest":"可以收 1 次","seed":"格連商店購買","cat":"穀類作物","forms":[{"q":"瘦小","n":"瘦小水稻","p":"6","m":"3～12","d":"從水稻株上採摘下來的水稻， 有一點瘦小，不影響食用。"},{"q":"一般","n":"水稻","p":"12","m":"6～24","d":"從水稻株上採摘下來的水稻， 很常見，是禾夏人鍾愛的主食。"},{"q":"奇異","n":"奇異水稻","p":"25","m":"12～48","d":"從水稻株採摘下來的水稻， 形色奇異，是吸飽了陽光的緣故嗎？"},{"q":"豐碩","n":"豐碩水稻","p":"25","m":"12～48","d":"從水稻株採摘下來的水稻， 非常豐碩，見證了一代代農人追求豐收的夢想。"},{"q":"夢幻果王","n":"夢幻果王水稻","p":"150","m":"75～300","d":"人人夢寐以求的果王！ 稻穗抬起頭，喚醒了豐收的夢。"}],"rain":[{"n":"蓮紫果王水稻","p":"225"},{"n":"夢粉果王水稻","p":"225"},{"n":"春翠果王水稻","p":"225"},{"n":"青雲果王水稻","p":"270"}]},"火龍果":{"grow":"1 天成熟","harvest":"可以收 1 次","seed":"星嶼探索","cat":"水果作物","forms":[{"q":"瘦小","n":"瘦小火龍果","p":"6","m":null,"d":"從火龍果株上採摘下來的火龍果， 有一點瘦小，不影響食用。"},{"q":"一般","n":"火龍果","p":"12","m":null,"d":"從火龍果株上採摘下來的火龍果， 剝開火紅的外皮，果肉清甜爽口。"},{"q":"奇異","n":"奇異火龍果","p":"25","m":null,"d":"從火龍果株採摘下來的火龍果， 金黃閃閃的，像被陽光鍍過一層。"},{"q":"豐碩","n":"豐碩火龍果","p":"25","m":null,"d":"從火龍果株上採摘下來的火龍果， 苞片如鱗層層撐開，裡頭藏著飽滿的果肉。"},{"q":"夢幻果王","n":"夢幻果王火龍果","p":"150","m":null,"d":"人人夢寐以求的果王！ 像大地燃起的一團金色火焰。"}],"rain":[{"n":"蓮紫果王火龍果","p":"225"},{"n":"晴藍果王火龍果","p":"225"},{"n":"春翠果王火龍果","p":"225"},{"n":"紫霓果王火龍果","p":"270"}]},"辣椒":{"grow":"1 天成熟","harvest":"可以收 1 次","seed":"格連商店購買","cat":"蔬菜作物","forms":[{"q":"瘦小","n":"瘦小辣椒","p":"6","m":"3～12","d":"從辣椒株上採摘下來的辣椒， 有一點瘦小，不影響食用。"},{"q":"一般","n":"辣椒","p":"12","m":"6～24","d":"從辣椒株上採摘下來的辣椒， 很常見，烹飪時能帶來特殊滋味。"},{"q":"奇異","n":"奇異辣椒","p":"25","m":"12～48","d":"從辣椒株上採摘下來的辣椒， 形色奇異，像點亮田地的小燈籠。"},{"q":"豐碩","n":"豐碩辣椒","p":"25","m":"12～48","d":"從辣椒株上採摘下來的豐碩辣椒， 遠看像一大團火在燃燒。"},{"q":"夢幻果王","n":"夢幻果王辣椒","p":"150","m":"75～300","d":"人人夢寐以求的果王！ 像戴著個小帽子。"}],"rain":[{"n":"蓮紫果王辣椒","p":"225"},{"n":"春翠果王辣椒","p":"225"},{"n":"夢粉果王辣椒","p":"225"},{"n":"藍霜果王辣椒","p":"270"}]},"小黃瓜":{"grow":"2 天成熟","harvest":"可以收 3 次","seed":"格連商店購買","cat":"蔬菜作物","forms":[{"q":"瘦小","n":"瘦小小黃瓜","p":"12","m":"6～24","d":"從小黃瓜藤採摘下來的小黃瓜， 有一點瘦小，不影響食用。"},{"q":"一般","n":"小黃瓜","p":"24","m":"12～48","d":"從小黃瓜藤上採摘下來的小黃瓜， 清新爽口，烹飪後別有一番滋味。"},{"q":"奇異","n":"奇異小黃瓜","p":"50","m":"25～100","d":"從小黃瓜藤上採摘下來的小黃瓜， 形色奇異，亮亮的，感覺像在發光。"},{"q":"豐碩","n":"豐碩小黃瓜","p":"50","m":"25～100","d":"從小黃瓜藤上採摘下來的豐碩小黃瓜， 從很遠就能聞到清新的氣息。"},{"q":"夢幻果王","n":"夢幻果王小黃瓜","p":"300","m":"150～600","d":"人人夢寐以求的果王！ 在田地裡，散發耀眼的黃色光芒。"}],"rain":[{"n":"晴藍果王小黃瓜","p":"450"},{"n":"夢粉果王小黃瓜","p":"450"},{"n":"瑰黃果王小黃瓜","p":"450"},{"n":"熾陽果王小黃瓜","p":"540"}]},"玉米":{"grow":"2 天成熟","harvest":"可以收 3 次","seed":"格連商店購買","cat":"穀類作物","forms":[{"q":"瘦小","n":"瘦小玉米","p":"12","m":"6～24","d":"從玉米株上採摘下來的玉米， 有一點瘦小，不影響食用。"},{"q":"一般","n":"玉米","p":"24","m":"12～48","d":"從玉米株上採摘下來的玉米， 很常見，是主食，是配菜，是一切可能。"},{"q":"奇異","n":"奇異玉米","p":"50","m":"25～100","d":"從玉米株上採摘下來的玉米， 它看起來很熱，但這應該是錯覺。"},{"q":"豐碩","n":"豐碩玉米","p":"50","m":"25～100","d":"從玉米株上採摘下來的豐碩玉米， 玉米粒飽滿到快要蹦出來了。"},{"q":"夢幻果王","n":"夢幻果王玉米","p":"300","m":"150～600","d":"人人夢寐以求的果王！ 有股帝王般的氣勢，不能低頭，王冠會掉。"}],"rain":[{"n":"蓮紫果王玉米","p":"450"},{"n":"晴藍果王玉米","p":"450"},{"n":"春翠果王玉米","p":"450"},{"n":"青雲果王玉米","p":"540"}]},"甜瓜":{"grow":"2 天成熟","harvest":"可以收 3 次","seed":"格連商店購買","cat":"水果作物","forms":[{"q":"瘦小","n":"瘦小甜瓜","p":"12","m":"6～24","d":"從藤蔓處採摘下來的甜瓜， 有一點瘦小，不影響食用。"},{"q":"一般","n":"甜瓜","p":"24","m":"12～48","d":"從藤蔓處採摘下來的甜瓜， 很常見，適合做成飲品或配菜。"},{"q":"奇異","n":"奇異甜瓜","p":"50","m":"25～100","d":"從藤蔓處採摘下來的甜瓜， 形色奇異，吃之前，最好先摘下它的「小帽子」。"},{"q":"豐碩","n":"豐碩甜瓜","p":"50","m":"25～100","d":"從藤蔓處採摘下來的豐碩甜瓜， 非常豐碩，一隻手抱不住……不過一根藤可以！"},{"q":"夢幻果王","n":"夢幻果王甜瓜","p":"300","m":"150～600","d":"人人夢寐以求的果王！ 連它自己都為甜美的成長感到驚喜。"}],"rain":[{"n":"夢粉果王甜瓜","p":"450"},{"n":"湖青果王甜瓜","p":"450"},{"n":"蓮紫果王甜瓜","p":"450"},{"n":"藍霜果王甜瓜","p":"540"}]},"番茄":{"grow":"2 天成熟","harvest":"可以收 3 次","seed":"格連商店購買","cat":"蔬菜作物","forms":[{"q":"瘦小","n":"瘦小番茄","p":"12","m":"6～24","d":"從番茄株上採摘下來的果實， 有一點瘦小，不影響食用。"},{"q":"一般","n":"番茄","p":"24","m":"12～48","d":"從番茄株上採摘下來的果實， 很常見，看起來生了「一堆」氣。"},{"q":"奇異","n":"奇異番茄","p":"50","m":"25～100","d":"從番茄株上採摘下來的果實， 形色奇異，粉紅圓潤，獨特的外表下是更具營養的內在！"},{"q":"豐碩","n":"豐碩番茄","p":"50","m":"25～100","d":"從番茄株上採摘下來的果實， 非常豐碩，在發自己的「光」。"},{"q":"夢幻果王","n":"夢幻果王番茄","p":"300","m":"150～600","d":"人人夢寐以求的果王！ 被自然雕刻出「生氣勃勃」的模樣。"}],"rain":[{"n":"夢粉果王番茄","p":"450"},{"n":"瑰黃果王番茄","p":"450"},{"n":"春翠果王番茄","p":"450"},{"n":"紫霓果王番茄","p":"540"}]},"百香果":{"grow":"2 天成熟","harvest":"可以收 3 次","seed":"完成友鄰事件","cat":"水果作物","forms":[{"q":"瘦小","n":"瘦小百香果","p":"12","m":null,"d":"從百香果株上採摘下來的百香果， 有一點瘦小，不影響食用。"},{"q":"一般","n":"百香果","p":"24","m":null,"d":"從百香果株上採摘下來的百香果， 很常見，自帶百般香氣。"},{"q":"奇異","n":"奇異百香果","p":"50","m":null,"d":"從百香果株上採摘下來的百香果， 形色奇異，無需靠近就能嗅到誘人的果香。"},{"q":"豐碩","n":"豐碩百香果","p":"50","m":null,"d":"從百香果株上採摘下來的百香果， 非常豐碩，這顆「星球」裡，也住著香氣撲鼻的居民嗎？"},{"q":"夢幻果王","n":"夢幻果王百香果","p":"300","m":null,"d":"人人夢寐以求的果王！ 金燦燦的果實，比黃金更香甜！"}],"rain":[{"n":"夢粉果王百香果","p":"450"},{"n":"春翠果王百香果","p":"450"},{"n":"晴藍果王百香果","p":"450"},{"n":"翠雨果王百香果","p":"540"}]},"胡蘿蔔":{"grow":"2 天成熟","harvest":"可以收 3 次","seed":"格連商店購買","cat":"蔬菜作物","forms":[{"q":"瘦小","n":"瘦小胡蘿蔔","p":"12","m":"6～24","d":"從地裡拔起的胡蘿蔔， 有一點瘦小，不影響食用。"},{"q":"一般","n":"胡蘿蔔","p":"24","m":"12～48","d":"從地裡拔起的胡蘿蔔， 長得很健康，食用起來也是。"},{"q":"奇異","n":"奇異胡蘿蔔","p":"50","m":"25～100","d":"從地裡拔起的胡蘿蔔， 好像被大地憋紅了臉。"},{"q":"豐碩","n":"豐碩胡蘿蔔","p":"50","m":"25～100","d":"從地裡拔起的胡蘿蔔， 很豐碩，在星空街市應該很受歡迎。"},{"q":"夢幻果王","n":"夢幻果王胡蘿蔔","p":"300","m":"150～600","d":"人人夢寐以求的果王！ 巨大又夢幻，像一座從動畫中走出來的小房子。"}],"rain":[{"n":"湖青果王胡蘿蔔","p":"450"},{"n":"春翠果王胡蘿蔔","p":"450"},{"n":"蓮紫果王胡蘿蔔","p":"450"},{"n":"黃霧果王胡蘿蔔","p":"540"}]},"茄子":{"grow":"2 天成熟","harvest":"可以收 3 次","seed":"格連商店購買","cat":"蔬菜作物","forms":[{"q":"瘦小","n":"瘦小茄子","p":"12","m":"6～24","d":"從茄子株上採摘下來的茄子， 有一點瘦小，不影響食用。"},{"q":"一般","n":"茄子","p":"24","m":"12～48","d":"從茄子株上採摘下來的茄子， 紫意盈盈頭，掛滿枝。"},{"q":"奇異","n":"奇異茄子","p":"50","m":"25～100","d":"從茄子株採摘下來的茄子， 形色奇異，彷彿坐在雪裡。"},{"q":"豐碩","n":"豐碩茄子","p":"50","m":"25～100","d":"從茄子株上採摘下來的茄子， 很豐碩，快掉到地上了。"},{"q":"夢幻果王","n":"夢幻果王茄子","p":"300","m":"150～600","d":"人人夢寐以求的果王！ 有著夢幻如油畫般的色彩。"}],"rain":[{"n":"瑰黃果王茄子","p":"450"},{"n":"湖青果王茄子","p":"450"},{"n":"春翠果王茄子","p":"450"},{"n":"熾陽果王茄子","p":"540"}]},"草莓":{"grow":"2 天成熟","harvest":"可以收 3 次","seed":"格連商店購買","cat":"水果作物","forms":[{"q":"瘦小","n":"瘦小草莓","p":"12","m":"6～24","d":"從草莓株上採摘下來的草莓， 有一點瘦小，不影響食用。"},{"q":"一般","n":"草莓","p":"24","m":"12～48","d":"從草莓株上採摘下來的草莓， 甜甜的，很適合用來烹飪甜蜜的食物。"},{"q":"奇異","n":"奇異草莓","p":"50","m":"25～100","d":"從草莓株採摘下來的草莓， 形色奇異，擁有白巧克力一般的色彩。"},{"q":"豐碩","n":"豐碩草莓","p":"50","m":"25～100","d":"從草莓株上採摘下來的豐碩草莓， 飽滿多汁，彷彿一觸即破。"},{"q":"夢幻果王","n":"夢幻果王草莓","p":"300","m":"150～600","d":"人人夢寐以求的果王！ 白寶石一般珠圓玉潤，畫出甜甜愛心。"}],"rain":[{"n":"瑰黃果王草莓","p":"450"},{"n":"晴藍果王草莓","p":"450"},{"n":"蓮紫果王草莓","p":"450"},{"n":"藍霜果王草莓","p":"540"}]},"藍莓":{"grow":"2 天成熟","harvest":"可以收 3 次","seed":"星嶼探索","cat":"水果作物","forms":[{"q":"瘦小","n":"瘦小藍莓","p":"12","m":null,"d":"從藍莓株上採摘下來的藍莓， 有些瘦小，不影響食用。"},{"q":"一般","n":"藍莓","p":"24","m":null,"d":"從藍莓株上採摘下來的藍莓， 很常見，酸甜可口。"},{"q":"奇異","n":"奇異藍莓","p":"50","m":null,"d":"從藍莓株採摘下來的藍莓， 形色奇異，粉嫩清甜，如一縷清新的春風。"},{"q":"豐碩","n":"豐碩藍莓","p":"50","m":null,"d":"從藍莓株上採摘下來的藍莓， 圓滾飽滿，馬上就要從枝頭滾下來了。"},{"q":"夢幻果王","n":"夢幻果王藍莓","p":"300","m":null,"d":"人人夢寐以求的果王！ 酸酸甜甜，把整個春天都抱進了懷裡。"}],"rain":[{"n":"湖青果王藍莓","p":"450"},{"n":"瑰黃果王藍莓","p":"450"},{"n":"蓮紫果王藍莓","p":"450"},{"n":"翠雨果王藍莓","p":"540"}]},"馬鈴薯":{"grow":"2 天成熟","harvest":"可以收 3 次","seed":"格連商店購買","cat":"蔬菜作物","forms":[{"q":"瘦小","n":"瘦小馬鈴薯","p":"12","m":"6～24","d":"從根莖處採摘下來的馬鈴薯， 有一點瘦小，不影響食用。"},{"q":"一般","n":"馬鈴薯","p":"24","m":"12～48","d":"從根莖處採摘下來的馬鈴薯， 很常見，烤或煮都很合適。"},{"q":"奇異","n":"奇異馬鈴薯","p":"50","m":"25～100","d":"從根莖處採摘下來的馬鈴薯， 形色奇異，圓滾滾的，彷彿泥土中長出的小太陽。"},{"q":"豐碩","n":"豐碩馬鈴薯","p":"50","m":"25～100","d":"從根莖處採摘下來的豐碩馬鈴薯， 大得像等不及要從土裡冒出來。"},{"q":"夢幻果王","n":"夢幻果王馬鈴薯","p":"300","m":"150～600","d":"人人夢寐以求的果王！ 看起來像在做鬼臉。"}],"rain":[{"n":"夢粉果王馬鈴薯","p":"450"},{"n":"瑰黃果王馬鈴薯","p":"450"},{"n":"春翠果王馬鈴薯","p":"450"},{"n":"紫霓果王馬鈴薯","p":"540"}]},"高麗菜":{"grow":"2 天成熟","harvest":"可以收 3 次","seed":"格連商店購買","cat":"蔬菜作物","forms":[{"q":"瘦小","n":"瘦小高麗菜","p":"12","m":"6～24","d":"從菜叢裡採摘下來的高麗菜， 有一點瘦小，不影響食用。"},{"q":"一般","n":"高麗菜","p":"24","m":"12～48","d":"從菜叢中採摘下來的高麗菜， 很常見，榨汁或烹煮都合適。"},{"q":"奇異","n":"奇異高麗菜","p":"50","m":"25～100","d":"從菜叢中採摘下來的高麗菜， 形色奇異，葉片彷彿在畫心。"},{"q":"豐碩","n":"豐碩高麗菜","p":"50","m":"25～100","d":"從菜叢中採摘下來的高麗菜， 大得像一盆綻開的盆栽。"},{"q":"夢幻果王","n":"夢幻果王高麗菜","p":"300","m":"150～600","d":"人人夢寐以求的果王！ 高麗菜沉睡其中。"}],"rain":[{"n":"夢粉果王高麗菜","p":"450"},{"n":"瑰黃果王高麗菜","p":"450"},{"n":"晴藍果王高麗菜","p":"450"},{"n":"黃霧果王高麗菜","p":"540"}]},"鳳梨":{"grow":"2 天成熟","harvest":"可以收 3 次","seed":"格連商店購買","cat":"水果作物","forms":[{"q":"瘦小","n":"瘦小鳳梨","p":"12","m":"6～24","d":"從鳳梨株上採摘下來的鳳梨， 有一點瘦小，不影響食用。"},{"q":"一般","n":"鳳梨","p":"24","m":"12～48","d":"從鳳梨株上採摘下來的鳳梨， 很常見，烹煮烤榨都好吃。"},{"q":"奇異","n":"奇異鳳梨","p":"50","m":"25～100","d":"從鳳梨株上採摘下來的鳳梨， 鮮豔的果實可能有毒，鳳梨除外。"},{"q":"豐碩","n":"豐碩鳳梨","p":"50","m":"25～100","d":"從鳳梨株上採摘下來的豐碩鳳梨， 請小心，被鳳梨砸暈的機率不為零。"},{"q":"夢幻果王","n":"夢幻果王鳳梨","p":"300","m":"150～600","d":"人人夢寐以求的果王！ 看起來很和藹…… 嗯？和藹？"}],"rain":[{"n":"夢粉果王鳳梨","p":"450"},{"n":"晴藍果王鳳梨","p":"450"},{"n":"春翠果王鳳梨","p":"450"},{"n":"翠雨果王鳳梨","p":"540"}]}};

function applyMuCrop(){
  DB.crops.length = 0;
  Object.keys(MU_CROP).forEach((name, i) => {
  const m = MU_CROP[name];
  const forms = m.forms.map((f, k) => ({
    name: f.q, full: f.n, price: (f.p == null ? null : Number(f.p)), market: f.m || null,
    desc: f.d || '', emoji: ['🌱','🌿','🌸','🍀','🌟'][k]
  }));
  const rainbow = m.rain.map(r => ({ name: r.n, price: (r.p == null ? null : Number(r.p)) }));
  DB.crops.push({
    id: 'cp-' + (i + 1),
    name: name,
    category: m.cat,
    type: '作物',
    seedSource: m.seed || '',
    level: null,
    growTime: m.grow || '',
    harvest: m.harvest || '',
    price: forms[1] && forms[1].price != null ? forms[1].price : null,
    forms: forms,
    rainbow: rainbow,
    rainbowCount: rainbow.length,
    desc: (forms[1] && forms[1].desc) || '',
    note: '',
    hybrid: '',
    dataSource: ''
  });
  });
  window.__KIND = window.__KIND || {};
  DB.crops.forEach(c => { window.__KIND[c.id] = '農作物'; });
}

// ---------- 家具 946 ----------
const FURNITURE_CAT_COUNTS = {'座椅':99,'桌椅':129,'床與衛浴':21,'燈具':65,'電器與設備':91,'擺飾':273,'牆面與地板':151,'植物':84,'戶外':192,'其他':17};
const FURNITURE_QUALITY_COUNTS = {'奇異':4,'特等':17,'珍稀':408,'優質':533,'普通':160};
const FURNITURE_COLOR_COUNTS = {'棕色':183,'白色':167,'綠色':142,'黃色':111,'彩色':103,'藍色':91,'橘色':78,'紅色':61,'灰色':42,'黑色':38,'粉紅色':31,'青色':23,'金色':20,'紫色':19,'銀色':13};
const FURNITURE_MATERIAL_COUNTS = {'木製':325,'金屬':160,'布藝':140,'紙製':84,'陶瓷':83,'石製':82,'藤草':78,'玻璃':65,'塑膠':53,'毛絨':26,'冰塊':9,'竹製':8,'皮革':5,'橡膠':4};
const FURNITURE_BASE_NAMES = {
  '座椅':['單人沙發','布藝小方凳','木雕長凳','藤編椅','搖椅','餐椅','懶骨頭','高背椅','圓凳','扶手椅','雙人沙發','貴妃椅'],
  '桌椅':['手工圓桌','公園長凳','餐桌','書桌','茶几','邊桌','工作台','野餐桌','咖啡桌','矮桌','吧台','長桌'],
  '床與衛浴':['木框床','雙人床','浴缸','洗手台','浴簾','毛巾架','化妝台','馬桶','淋浴間','泡腳盆'],
  '燈具':['落地燈','吊燈','壁燈','檯燈','燈籠','蠟燭台','霓虹燈','路燈','夜燈','星空投影燈'],
  '電器與設備':['筆記型電腦','收音機','冰箱','烤箱','洗衣機','電視','音響','電風扇','咖啡機','投影機','微波爐','遊戲機'],
  '擺飾':['復古長收納櫃','新生活深色矮櫃','花瓶','相框','雕像','地毯','抱枕','時鐘','唱片機','香氛架','書架','置物櫃','展示櫃','貝殼','星象儀','風鈴','燭台','模型船'],
  '牆面與地板':['壁紙','木地板','掛畫','牆貼','窗簾','門牌','地墊','磁磚','石牆','彩繪玻璃','壁爐','天花板燈飾'],
  '植物':['盆栽','仙人掌','觀葉植物','花架','吊蘭','苔蘚球','小樹','花盆','水生植物','藤蔓','多肉植物','蘭花盆'],
  '戶外':['電話亭','郵筒','鞦韆','涼亭','營火','帳篷','路標','噴泉','長椅','遮陽傘','柵欄','石燈','吊床','小船','野餐墊'],
  '其他':['收納箱','工具箱','野餐籃','購物車','獎盃','模型','玩具','樂器','星海寶箱','旅行箱']
};
const FURNITURE_SOURCE_POOL = ['格連商店購買','手工圖桌製作','活動限定','星海喚舟','DIY 自製','友鄰贈送'];
const COLOR_HEX = {'棕色':'#8b5e3c','白色':'#f8f8f8','綠色':'#4ade80','黃色':'#facc15','彩色':'#c084fc','藍色':'#60a5fa','橘色':'#fb923c','紅色':'#ef4444','灰色':'#9ca3af','黑色':'#1f2937','粉紅色':'#f9a8d4','青色':'#22d3ee','金色':'#d4a017','紫色':'#a855f7','銀色':'#c0c0c0'};
const furnitureCatBag = bagFrom(FURNITURE_CAT_COUNTS);
const furnitureQualityBag = bagFrom(FURNITURE_QUALITY_COUNTS);
const furnitureColorBag = bagFrom(FURNITURE_COLOR_COUNTS);
const furnitureMaterialBag = bagFrom(FURNITURE_MATERIAL_COUNTS);
const usedFurnitureNames = new Set();
for (let i = 0; i < 1122; i++){
  const category = furnitureCatBag[i] || '其他';
  const quality = furnitureQualityBag[i] || '普通';
  const colorName = furnitureColorBag[i] || '白色';
  const matName = furnitureMaterialBag[i] || '木製';
  const color = [colorName];
  const material = [matName];
  const baseList = FURNITURE_BASE_NAMES[category] || FURNITURE_BASE_NAMES['其他'];
  const base = baseList[i % baseList.length];
  const name = uniqueName(colorName + base, usedFurnitureNames);
  const source = FURNITURE_SOURCE_POOL[i % FURNITURE_SOURCE_POOL.length];
  const diy = /手工圖桌|DIY|木工/.test(source);
  const size = category === '座椅' ? '1×1'
    : category === '桌椅' ? '2×1'
    : category === '床與衛浴' ? '2×2'
    : category === '戶外' ? '3×2'
    : category === '牆面與地板' ? '牆面／地板'
    : '1×1';
  DB.furniture.push({
    id: 'fu-' + (i + 1),
    name: name,
    category: category,
    quality: quality,
    colors: color,
    materials: material,
    material: matName,
    size: size,
    source: source,
    diy: diy,
    diyMats: diy ? [
      { name: ['碎木','原木','熱木','鐵礦石','布料','藤草','玻璃','石材'][i % 8], qty: 2 + (i % 5) },
      { name: ['釘子','繩子','鐵絲','顏料','黏土'][i % 5], qty: 1 + (i % 3) }
    ] : [],
    desc: category + '・' + matName + '・' + colorName + (diy ? '。可於手工圖桌製作。' : '。取得：' + source + '。')
  });
}
// 補上第二顏色與第二材質，讓標籤統計更接近截圖



// ---------- 穿搭 489 ----------
const OUTFIT_PART_COUNTS = {'頭飾':139,'上衣':171,'下裝':114,'連身裙':146,'鞋子':128,'配件':173};
const OUTFIT_QUALITY_COUNTS = {'普通':214,'優質':356,'珍稀':249,'特等':45,'奇異':7};
const OUTFIT_COLORS = ['紫色','白色','黑色','粉色','藍色','綠色','黃色','紅色','橘色','棕色','金色','銀色'];
const OUTFIT_STYLES = ['清新','甜美','休閒','華麗','酷帥','民族','田園','奇幻','優雅','可愛','都市','居家'];
const OUTFIT_SOURCES = ['服飾店','裁縫台','活動限定','星海喚舟','友鄰贈送','圖鑑收錄'];
/* 套裝名稱：站內整理 */
const OUTFIT_SETS = [
  { name:'一筒空竹', pieces:5, style:'古典' },
  { name:'千禧果', pieces:5, style:'趣味' },
  { name:'小星苗', pieces:2, style:'可愛' },
  { name:'灰鷹巫騎', pieces:7, style:'帥氣' },
  { name:'板彩潮繪', pieces:5, style:'藝術' },
  { name:'花野悠遊', pieces:10, style:'休閒' },
  { name:'花野漫步', pieces:8, style:'休閒' },
  { name:'青梔花卉', pieces:6, style:'古典' },
  { name:'星空街', pieces:6, style:'都市' },
  { name:'星空漫步', pieces:6, style:'都市' },
  { name:'星野之境', pieces:8, style:'夢幻' },
  { name:'星羅睡袍', pieces:4, style:'居家' },
  { name:'流雲如蕊', pieces:6, style:'優雅' },
  { name:'烏有雨', pieces:8, style:'當季' },
  { name:'尋夢星辰', pieces:8, style:'星海喚舟' },
  { name:'尋夢星河', pieces:8, style:'星海喚舟' },
  { name:'越桃花開', pieces:6, style:'季節' },
  { name:'雲搖晴空', pieces:8, style:'當季' },
  { name:'新雨耕種', pieces:5, style:'田園' },
  { name:'糖夢樂園', pieces:6, style:'可愛' },
  { name:'露草耕種', pieces:5, style:'田園' }
];
const OUTFIT_BASE = {
  '頭飾':['貝雷帽','草帽','花環','星冠','貓耳','髮夾','蝴蝶結','頭巾','王冠','毛線帽','遮陽帽','面具'],
  '上衣':['襯衫','毛衣','T恤','外套','斗篷','背心','洋裝上衣','針織衫','風衣','制服','星海披風','短版外套'],
  '下裝':['長裙','短裙','牛仔褲','短褲','寬褲','百褶裙','吊帶褲','燈籠褲','星海裙','工作褲','棉褲','圍裙'],
  '連身裙':['連身裙','洋裝','禮服','吊帶裙','星海長裙','花瓣裙','月光裙','女僕裝','泳裝','套裝裙','針織洋裝','芭蕾裙'],
  '鞋子':['短靴','涼鞋','運動鞋','皮鞋','雨靴','帆布鞋','高跟鞋','拖鞋','雪靴','星海靴','瑪莉珍鞋','木屐'],
  '配件':['項鍊','手環','耳環','圍巾','腰帶','眼鏡','背包','手套','襪子','胸針','星海吊飾','香水']
};
const outfitPartBag = bagFrom(OUTFIT_PART_COUNTS);
const outfitQualityBag = bagFrom(OUTFIT_QUALITY_COUNTS);
const usedOutfitNames = new Set();
for (let i = 0; i < 871; i++){
  const part = outfitPartBag[i];
  const quality = outfitQualityBag[i];
  const color = OUTFIT_COLORS[i % OUTFIT_COLORS.length];
  const baseList = OUTFIT_BASE[part] || OUTFIT_BASE['配件'];
  const base = baseList[i % baseList.length];
  const setInfo = OUTFIT_SETS[i % OUTFIT_SETS.length];
  const inSet = (i % 5 !== 4);
  const name = uniqueName((inSet ? setInfo.name : color) + base, usedOutfitNames);
  const source = inSet && (setInfo.style === '星海喚舟' || setInfo.style === '當季')
    ? '星海喚舟' : OUTFIT_SOURCES[i % OUTFIT_SOURCES.length];
  const style = inSet ? (setInfo.style || OUTFIT_STYLES[i % OUTFIT_STYLES.length]) : OUTFIT_STYLES[i % OUTFIT_STYLES.length];
  DB.outfits.push({
    id: 'ou-' + (i + 1),
    name: name,
    part: part,
    quality: quality,
    color: color,
    style: style,
    source: source,
    set: inSet ? setInfo.name : '',
    setPieces: inSet ? setInfo.pieces : 0,
    setStyle: inSet ? setInfo.style : style,
    materials: source === '裁縫台' ? [
      {name: ['布料','毛線','皮革','絲綢','星塵','蕾絲'][i % 6], qty: 2 + (i % 4)},
      {name: ['鈕扣','緞帶','亮片','染料'][i % 4], qty: 1 + (i % 3)}
    ] : [],
    note: inSet ? ('所屬套裝「' + setInfo.name + '」約 ' + setInfo.pieces + ' 件。') : '散件（無所屬套裝）',
    desc: (inSet ? ('套裝：' + setInfo.name) : '散件（無所屬套裝）') + '。' + part + '・' + color + '・' + style
  });
}
DB.outfitSets = OUTFIT_SETS.slice();


// ---------- 兌換碼 13 ----------
/* CODE_DATA moved to external js */

(CODE_DATA||window.CODE_DATA||[]).forEach((c, i) => {
  DB.codes.push({
    id: 'cd-' + (i + 1),
    code: c[0],
    expiry: c[1],
    source: c[2],
    rewards: c[3],
    note: c[3].length ? '' : '獎勵內容：沒有資料（兌換後在遊戲內郵件箱領取）。',
    available: true,
    isNew: c[4] === true
  });
});

// 國服平台碼：不混入國際服統計，只作跨服玩家備用
/* CODE_CN_DATA moved to external js */

DB.codesCN = (CODE_CN_DATA||window.CODE_CN_DATA||[]).map((c, i) => ({
  id: 'cn-' + (i + 1),
  code: c[0],
  source: c[1],
  expiry: '國服專用；以遊戲內公告為準',
  rewards: [],
  note: c[2] + '。國際服不能使用，請勿混用。'
}));

// ---------- Events (official + Season of Snowfall) ----------
/* EVENTS moved to external js */

DB.events = [];
(EVENTS||window.EVENTS||[]).forEach(function(e, i){
  DB.events.push({
    id: 'ev-' + (i + 1),
    name: e.name,
    date: e.date,
    desc: e.desc,
    reward: e.reward,
    how: e.how,
    status: e.status,
    cat: e.cat || 'official'
  });
});

// ---------- 遊戲百科 231 ----------
const WIKI_CAT_COUNTS = {'兌換券與活動代幣':0,'物品介紹':67,'基礎功能':15,'生態玩法':10,'生活玩法':27,'友鄰社交':42,'社交功能':35,'種植玩法':18,'裝修建設':17};
const WIKI_ITEM_NAMES = ['碎錢','足跡','露芽','星果','奇物海啪','流金石','石英','碎石','碎木','原木','熱木','雞腿石','鐵礦','銅礦','金礦','煤','黏土','玻璃','布料','皮革','藤草','竹子','橡膠','冰塊','紙張','顏料','釘子','木板','石磚','星塵','花粉','魚餌','捕蟲網','釣竿','十字鎬','斧頭','澆水壺','種子袋','肥料','放大鏡','相機','望遠鏡','指南針','地圖','背包','帳篷','營火','燈籠','蠟燭','繩子','鐵絲','齒輪','彈簧','電池','晶片','鏡片','星圖','隕石','貝殼','珊瑚','珍珠','琥珀','月光石','太陽石','彩虹石','星願碎片','露水'];
const WIKI_NAMES = {
  '基礎功能':['移動與視角','跳躍與攀爬','衝刺與體力','拍照模式','地圖與導航','任務追蹤','背包整理','睡眠與存檔','操作設定','好友清單','表情與動作','語音與文字聊天','傳送與回城','教學提示','成就系統'],
  '生態玩法':['天氣系統','季節循環','流星雨','潮汐與退潮','生態攝影','生物棲息地','稀有出現率','環境音','日夜循環','星海航行'],
  '生活玩法':['料理基礎','釣魚入門','捕蟲技巧','園藝入門','家具製作','穿搭與染色','咖啡與茶','市集交易','每日委託','體力管理','食材保存','食譜研發','料理等級','餐桌佈置','溫室種植','花卉雜交','果王培育','煥彩果王','星海商店','露芽用途','碎錢賺取','花瓣錢','收購價','倉庫管理','旅行準備','探險裝備','日常拍照'],
  '友鄰社交':['第一次聊天','每日聊天','送禮基礎','喜愛與反感','摯星日','好感度等級','友鄰備忘事項','拜訪友鄰','友鄰家園','回禮機制','友鄰生日','群體活動','友鄰稱號','聊天話題','友鄰委託','友鄰商店','友鄰食譜','友鄰家具','友鄰穿搭','友鄰花卉','友鄰生物','友鄰星海','友鄰拍照','友鄰留言板','友鄰排行榜','友鄰邀請','友鄰搬家','友鄰關係','友鄰故事','友鄰秘密','友鄰約會','友鄰聚餐','友鄰音樂會','友鄰運動會','友鄰交換','友鄰借用','友鄰歸還','友鄰誤會','友鄰和好','友鄰紀念日','友鄰圖鑑','友鄰心愿單'],
  '社交功能':['連線拜訪','好友邀請碼','公開島嶼','私人島嶼','留言板','禮物箱','合照模式','表情貼圖','好友任務','社群活動','排行榜','檢舉與封鎖','隱私設定','暱稱與稱號','頭像','個人名片','拜訪紀錄','追蹤好友','送花','煙火晚會','廣場活動','交換市場','公會建立','公會任務','公會佈置','公會聊天','公會排名','跨服拜訪','訪客權限','家具鎖定','共用倉庫','社群分享','截圖模式','直播模式','離線留言'],
  '種植玩法':['整地與播種','澆水','施肥','除草','病蟲害','成熟與採收','種子品質','5 種形態','夢幻果王','煥彩果王','花卉雜交','花粉使用','樹木種植','果樹照顧','溫室','季節限制','輪作','土壤肥力'],
  '裝修建設':['房屋擴建','房間配置','牆面與地板','家具擺放','家具旋轉','佔地尺寸','收納與倉庫','舒適度','套裝加成','戶外佈置','道路鋪設','圍欄','燈光佈置','水景','島嶼地形','訪客動線','裝修存檔']
};
const WIKI_DESCS = {
  '物品介紹':'遊戲內可取得或使用的物品，詳細資料以遊戲內說明為準。',
  '基礎功能':'生活指南中的基礎操作與系統功能。',
  '生態玩法':'影響島嶼生態、天氣與生物出現的玩法。',
  '生活玩法':'料理、釣魚、園藝與日常生活的操作說明。',
  '友鄰社交':'與谷地友鄰互動、送禮與提升好感度的方式。',
  '社交功能':'連線、拜訪、社群與好友相關功能。',
  '種植玩法':'從播種到收成，以及花卉與果王培育。',
  '裝修建設':'房屋、家具與島嶼佈置相關說明。'
};
let wikiId = 1;

/* 物品介紹：僅保留遊戲內確實存在的工具與材料；kind 用於卡片右上角標示 */
const WIKI_ITEM_DATA = [
  // [名稱, 類型, 怎麼取得, 可以用來]
  ['碎錢','', '完成委託、出售作物與料理取得。', '通用貨幣，用於商店購買家具、食材與升級工具。'],
  ['露芽','', '採集與活動獎勵取得。', '兌換商店商品與種子，屬特殊貨幣。'],
  ['星果','材料', '星果樹採收或活動限定取得。', '料理食材與果醬、甜點的製作材料。'],
  ['流金石','材料', '敲碎洞窟礦脈取得。', '金屬冶煉、工具升級與家具零件製作。'],
  ['石英','材料', '石堆與礦脈採集取得。', '玻璃製作與裝飾類家具的材料。'],
  ['碎石','材料', '敲碎石堆取得。', '石磚、道路鋪設與石系家具的材料。'],
  ['碎木','材料', '砍伐樹木後取得。', '木板加工、生火與 DIY 的基礎材料。'],
  ['原木','材料', '砍伐樹木取得。', '加工成木板與木料，用於家具與工具。'],
  ['熱木','材料', '火山區域樹木採集取得。', '耐熱家具與溫室設備的材料。'],
  ['鐵礦','材料', '礦脈採集取得。', '熔煉成鐵錠，用於工具與機械家具。'],
  ['銅礦','材料', '礦脈採集取得。', '熔煉成銅錠，用於電器與裝飾零件。'],
  ['金礦','材料', '礦脈採集取得。', '熔煉成金錠，用於高級家具與飾品。'],
  ['煤','材料', '礦脈採集取得。', '燃料，用於熔煉與燒烤料理。'],
  ['黏土','材料', '河邊與窪地採集取得。', '陶器、磚塊與陶瓷家具的原料。'],
  ['玻璃','材料', '以石英加工製成。', '窗戶、燈具與透明家具的材料。'],
  ['布料','材料', '裁縫店購買，或羊毛加工取得。', '軟裝家具、玩偶與穿搭製作。'],
  ['皮革','材料', '牧場動物皮加工取得。', '皮革家具、鞋類與包款的材料。'],
  ['藤草','材料', '野外草叢採集取得。', '編織家具、繩索與藤製擺設的材料。'],
  ['竹子','材料', '竹林採集取得。', '竹製家具、籬笆與東洋風擺設。'],
  ['橡膠','材料', '橡膠樹採集加工取得。', '輪胎、球類與彈性零件的材料。'],
  ['冰塊','材料', '雪地與冰湖採集取得。', '冰系家具、冷飲與保鮮用途。'],
  ['紙張','材料', '商店購買或植物纖維抄製。', '壁紙、書本與紙傘等紙系家具。'],
  ['顏料','材料', '商店購買，或以礦物、花卉調製。', '家具與穿搭染色、改色。'],
  ['釘子','材料', '以金屬加工製成。', '家具組裝與 DIY 的固定零件。'],
  ['木板','材料', '以原木加工製成。', '木系家具、地板與 DIY 的主要材料。'],
  ['石磚','材料', '以碎石加工製成。', '鋪路、圍牆與石造建築的材料。'],
  ['星塵','材料', '流星雨夜採集取得。', '星海系列家具與飾品的材料。'],
  ['花粉','材料', '花卉採收時取得。', '花卉雜交與作物培育的輔助材料。'],
  ['魚餌','材料', '商店購買或以食材製作。', '釣魚時使用，提升魚類上鉤率。'],
  ['繩子','材料', '以藤草加工製成。', '家具綁紮、吊掛與 DIY 的材料。'],
  ['鐵絲','材料', '以金屬加工製成。', '支架、圍欄與機械小物的材料。'],
  ['貝殼','材料', '海邊撿拾取得。', '飾品、風鈴與海洋風家具的材料。'],
  ['珊瑚','材料', '海邊潮間帶採集取得。', '海洋風家具、飾品與水族擺設。'],
  ['露水','材料', '清晨在草地與葉面採集取得。', '飲品、藥草料理與澆灌用途。'],
  ['肥料','材料', '堆肥或商店購買取得。', '施肥提升作物品質與生長效率。'],
  ['捕蟲網','工具', '雜貨商店購買，或以碎錢升級。', '捕捉蝴蝶、甲蟲等昆蟲類生物。'],
  ['釣竿','工具', '雜貨商店購買，或以碎錢升級。', '在河流、湖泊與海域釣魚。'],
  ['十字鎬','工具', '雜貨商店購買，或以碎錢升級。', '敲碎石堆與礦脈，採集礦物。'],
  ['斧頭','工具', '雜貨商店購買，或以碎錢升級。', '砍伐樹木，取得原木與碎木。'],
  ['澆水壺','工具', '雜貨商店購買，或以碎錢升級。', '為農田與花卉澆水，維持生長。'],
  ['放大鏡','工具', '雜貨商店購買。', '觀察昆蟲與植物細節，輔助圖鑑收集。'],
  ['相機','工具', '完成拍照教學後取得。', '拍照模式攝影，記錄圖鑑與佈置成果。'],
  ['望遠鏡','工具', '雜貨商店購買。', '觀星與遠距離觀察，輔助星海航行。'],
  ['指南針','工具', '雜貨商店購買。', '顯示方位，探索島嶼與迷宮時使用。'],
  ['地圖','工具', '完成地圖教學後取得。', '查看島嶼地形、地標與友鄰家園位置。'],
  ['背包','工具', '初始取得，可付費擴充容量。', '收納採集物、材料與道具。'],
  ['帳篷','', '家具城購買或活動取得。', '露營佈置與戶外過夜擺設。'],
  ['營火','', '家具城購買或以碎木製作。', '夜間照明、露營佈置與烤食。'],
  ['燈籠','', '家具城購買或節慶活動取得。', '夜間照明與節慶佈置。'],
  ['蠟燭','', '家具城購買或以蠟材製作。', '室內照明與桌面佈置。'],
  ['奇物海啪','', '星海探索與活動取得。', '收藏與兌換星海限定商品。']
];

Object.keys(WIKI_CAT_COUNTS).forEach(cat => {
  if (cat === '物品介紹'){
    WIKI_ITEM_DATA.forEach(it => {
      DB.wiki.push({
        id: 'wk-' + (wikiId++),
        name: it[0], category: cat, desc: WIKI_DESCS[cat],
        obtain: it[2], use: it[3], note: '', kind: it[1] || ''
      });
    });
    return;
  }
  const target = WIKI_CAT_COUNTS[cat];
  const base = WIKI_NAMES[cat] || [];
  const names = base.slice();
  const suffixes = ['入門','進階','技巧','小知識','注意事項','應用','效率','冷知識'];
  let si = 0;
  while (names.length < target){
    const core = base[si % Math.max(1, base.length)] || (cat + '玩法');
    const candidate = core + '・' + suffixes[Math.floor(si / Math.max(1, base.length)) % suffixes.length];
    if (!names.includes(candidate)) names.push(candidate);
    si++;
  }
  names.forEach((name, i) => {
    DB.wiki.push({
      id: 'wk-' + (wikiId++),
      name, category: cat, desc: WIKI_DESCS[cat],
      obtain: '完成對應教學或達到條件後解鎖',
      use: '依照遊戲內生活指南操作即可。',
      note: i % 9 === 0 ? '部分內容遊戲內尚未提供文字說明，暫以「沒有資料」標示。' : '',
      kind: cat === '基礎功能' ? '遊戲操作' : ''
    });
  });
});

// ---------- 星海喚舟卡池 ----------
const GACHA_SOURCE = [
  ['星海船舵','SSR','🧭'],['月光琉璃燈','SSR','🏮'],['星願鞦韆','SSR','🌙'],['深海王座','SSR','🪑'],['流星雨地毯','SSR','🌠'],
  ['珍珠貝殼床','SR','🛏️'],['星海望遠鏡','SR','🔭'],['珊瑚屏風','SR','🪸'],['月光石桌','SR','🪨'],['船長斗篷','SR','🧥'],
  ['海風吊燈','SR','💡'],['星砂盆栽','SR','🪴'],['潮汐掛畫','SR','🖼️'],['琥珀收納箱','SR','📦'],['海藍地毯','SR','🌊'],
  ['貝殼小凳','R','🐚'],['木造船錨','R','⚓'],['星海馬克杯','R','☕'],['小海啪玩偶','R','🐚'],['露芽花盆','R','🌱'],
  ['漁夫帽','R','🧢'],['航海繩結','R','🪢'],['舊星圖','R','🗺️'],['玻璃浮球','R','🔮'],['海鹽罐','R','🧂'],
  ['月光貝','R','🐚'],['船板地墊','R','🪵'],['星塵瓶','R','✨'],['珊瑚髮夾','R','🪸'],['迷你船舵','R','🧭']
];
GACHA_SOURCE.forEach((g, i) => DB.gacha.push({id:'ga-'+(i+1), name:g[0], rarity:g[1], emoji:g[2]}));

// 把自訂資料接回 DB
appendCustomToDB();

/* 關鍵魚種百科補強（任務用） */
(function ensureKeyFishWiki(){
  const extras = [
    { name:'三色錦鯉', content:'禾夏星海限定魚（如湖心嶼水域）。伊佐奇好感／進階任務需要提交 1 隻，釣到請務必保留。' },
    { name:'巨骨舌魚', content:'塔法河流等水域可釣到的金色稀有魚。友鄰好感任務可能需要，建議至少保留 1 隻在倉庫。' },
    { name:'鱷雀鱔', content:'塔法山地湖泊之嶼等水域主要出沒的金色稀有魚。友鄰好感任務可能需要，建議至少保留 1 隻在倉庫。' },
    { name:'流金石', content:'挖礦產出的礦物。熱貝爾指定喜愛（約 300% 好感），也可作為製作材料。' },
    { name:'肉餅蒸蛋', content:'葷菜料理，適合熱貝爾等喜歡葷菜的友鄰作客宴請。' },
    { name:'綠色', content:'配色標籤。部分友鄰（如熱貝爾）對綠色物件有好感。' }
  ];
  extras.forEach(ex => {
    let w = (DB.wiki || []).find(x => x.name === ex.name);
    if (!w) {
      DB.wiki.push({ id: 'wk-extra-' + ex.name, name: ex.name, category: '物品介紹', desc: '任務／送禮相關', obtain: '遊戲內取得', use: ex.content, note: '', content: ex.content });
    } else {
      w.use = (w.use ? w.use + '　' : '') + ex.content;
      w.content = (w.content || '') + ' ' + ex.content;
    }
  });
})();

/* 百科僅保留非食譜／非食材／非生物條目 */
(function pruneWikiOverlaps(){
  const recipes = new Set((DB.recipes || []).map(r => r.name));
  const ingredients = new Set((DB.ingredients || []).map(i => i.name));
  const creatures = new Set((DB.creatures || []).map(c => c.name));
  (DB.recipes || []).forEach(r => (r.mats || []).forEach(m => { if (m && m.name) ingredients.add(m.name); }));
  DB.wiki = (DB.wiki || []).filter(w => {
    const n = w.name || '';
    if (recipes.has(n) || ingredients.has(n) || creatures.has(n)) return false;
    return true;
  });
  // 任務相關礦物／標籤仍可留在百科；魚類若已在生物圖鑑則已剔除
  window.__LOOKUP = { recipes, ingredients, creatures };
  window.__lookupReady = true;
})();

/* 家具／穿搭材料百科補齊（放在去重之後，確保材料一定查得到取得方式） */
(function ensureMaterialWiki(){
  const MATS = [
    ['木製', '砍伐樹木取得原木／碎木後，於工作台加工成木板與木料。', '木系家具、DIY 木製小物與部分木質穿搭。'],
    ['石製', '以石材加工而成：敲碎石堆取得碎石／石材後再裁切成石製零件。', '石系家具、庭院擺設與石造裝飾。'],
    ['石材', '敲碎島上石堆或洞窟礦脈取得，可再加工為石磚。', '石磚、石製家具與島嶼建設。'],
    ['金屬', '採礦取得鐵礦／銅礦後熔煉成金屬錠。', '金屬家具、工具升級與機械類擺設。'],
    ['塑膠', '雜貨商店購買塑膠原料，或回收塑膠製品後加工。', '現代風家具、玩具與收納容器。'],
    ['布藝', '裁縫店購買布料後加工，或採集羊毛織成布面。', '沙發、窗簾等軟裝家具。'],
    ['毛絨', '牧場動物毛（羊毛）加工製成，或商店購買絨毛布料。', '玩偶、軟墊與絨毛類家具。'],
    ['毛線', '羊毛紡製而成，或於裁縫店購買現成毛線。', '針織類穿搭與毛線裝飾。'],
    ['紙製', '商店購買紙張，或以植物纖維手工抄製。', '壁紙、紙傘、燈罩等紙系家具。'],
    ['竹製', '採集竹子後加工成竹料與竹片。', '竹系家具與東洋風擺設。'],
    ['陶瓷', '黏土塑形後入窯燒製而成。', '瓷器擺設、浴缸與餐具。'],
    ['絲綢', '裁縫店或星海商店購買的高級布料。', '禮服與高級感穿搭。'],
    ['緞帶', '裁縫店購買，或由節慶禮盒拆出。', '髮飾、禮服與禮盒裝飾。'],
    ['蕾絲', '裁縫店購買的高階布料配件。', '洋裝、頭飾等精緻穿搭。'],
    ['亮片', '星海商店／節慶活動購買，或拆解帶亮片的穿搭取得。', '舞台感穿搭與裝飾類家具。'],
    ['鈕扣', '裁縫店購買，或拆解舊穿搭後回收。', '襯衫、外套等穿搭製作。'],
    ['染料', '雜貨商店購買，或用鮮花／礦物自行調色。', '家具與穿搭染色、改色。']
  ];
  const cat = '物品介紹';
  MATS.forEach(m => {
    if ((DB.wiki || []).some(w => (w.name || '').trim() === m[0])) return;
    DB.wiki.push({
      id: 'wk-mat-' + m[0],
      name: m[0],
      category: cat,
      desc: WIKI_DESCS[cat],
      obtain: m[1],
      use: m[2],
      note: '',
      kind: '材料'
    });
  });
})();

/* 送禮／裝潢／穿搭常見物品百科補齊（僅補缺失條目，不覆寫既有內容） */
(function ensureGiftItemWiki(){
  const E = [
    ['雜草','島上草地、農田與步道邊採集拔除取得；鋤草後會零星掉落。','堆肥與肥料原料、餵食牧場動物，也可作為部分 DIY 的填充素材。','拔草後農田整潔度提升，作物較不易被雜草搶養分。'],
    ['桃林俠風木人樁','家具城（木系／庭園擺設）購買，或使用木板＋繩子 DIY 製作。','庭院布置、練武主題擺設，可作為送禮與莊園造景。','屬大型擺設，佔 2×2 格，建議放在空地。'],
    ['桃林俠風梅花樁','家具城（木系／庭園擺設）購買，或使用木板＋繩子 DIY 製作。','與木人樁搭配組成練武庭園。','佔 2×2 格，可與木人樁並排擺放。'],
    ['專業放映機','家具城（電器類）購買；活動期間亦可能於兌換商店出現。','戶外放映、庭園夜間布置與拍照背景。','需靠近電源或充電樁才能長時間使用。'],
    ['淺黃資源回收箱','家具城（收納類）購買。','回收分類擺設、庭院布置，可提升整潔度。','佔 1×1 格，可放在屋外走道旁。'],
    ['眠月睡袍','服飾店購買或圖鑑收錄取得；屬套裝「眠月睡袍」部件。','居家風穿搭、睡衣造型，可整套搭配。','同套裝另有其他部件，集齊可對照圖鑑套裝一覽。'],
    ['絨毛天空玩偶','DIY 手作（毛線＋毛絨）製作，或家具城玩偶區購買。','房間軟裝、床邊擺設與送禮。','柔軟材質，雨天建議收進屋內。'],
    ['手作虎斑貓玩偶','DIY 手作（毛線＋毛絨＋鈕扣）製作。','玩偶收藏、房間布置與友鄰送禮。','手作成品品質受材料等級影響。'],
    ['野趣犬屋','家具城（寵物／戶外類）購買，或木料 DIY 製作。','寵物休息處、庭院布置。','建議放在屋簷或樹下避免淋雨。'],
    ['黃金大兜丸雕像','活動獎勵或成就兌換取得。','庭園地標擺設、收藏展示。','屬稀有擺設，擺放後可提升莊園評分。'],
    ['牧流雲製帽箱','家具城（收納類）購買。','帽子收納、玄關布置。','可與衣帽架搭配使用。'],
    ['拾穗麥草堆','家具城（農牧裝飾）購買，或農田收割後取得麥草自行堆疊。','農牧風庭園布置、豐收主題造景。','乾燥材質，雨天容易受潮。'],
    ['黃花仙人球盆栽','家具城（植栽類）購買，或仙人球分株繁殖。','室內外盆栽布置，耐旱好照顧。','澆水頻率低，避免積水腐根。'],
    ['落日原風滾草','野外草原採集取得。','自然風庭園布置、DIY 填充素材。','乾草類素材，可搭配麥草堆造景。'],
    ['泊光啟航氛圍燈','家具城（燈具類）購買。','夜間照明、海島風布置與拍照打光。','需充電或接電使用。'],
    ['泊光充能書櫃','家具城（書櫃／收納類）購買。','書籍收納、書房布置，部分款式可為設備充能。','佔 2×1 格，靠牆擺放較省空間。'],
    ['有電充電樁','家具城（電器類）購買。','為放映機、氛圍燈等電器供電。','需與電器相鄰放置才有效。'],
    ['果果樂實驗箱','活動商店或家具城（玩樂類）購買。','莊園玩樂擺設、果物主題布置。','屬趣味擺設，無實際種植功能。'],
    ['得閒茶爐','家具城（茶具／生活類）購買。','茶席布置、室內生活感造景。','可搭配茶具組與坐墊成套擺放。'],
    ['鶴長生書法組','家具城（文具／書房類）購買。','書房布置、書法主題造景。','含筆架與紙鎮，屬裝飾性擺設。'],
    ['時尚黑貓眼墨鏡','服飾店購買（眼鏡配件）。','遮陽造型、時尚穿搭。','屬配件類，可與帽飾疊搭。'],
    ['驕陽橙運動鞋','服飾店購買（鞋子）。','運動風穿搭、日常外出。','橙色系，適合搭配運動套裝。'],
    ['迎客松種子','種子商店購買，或松樹採集後取得。','種植成松樹，作為庭園主景。','屬樹木類，成長期較長。'],
    ['酪梨','果樹採收取得，或種子商店購買樹苗自行栽種。','直接食用、料理食材與送禮。','成熟後定期採收，可製成沙拉類料理。'],
    ['拖鞋','服飾店購買（鞋子）；亦有套裝款與節慶款。','居家穿搭、浴室與室內活動。','屬基礎鞋款，款式依套裝而異。'],
    ['帽子','服飾店購買（頭飾）；款式含草帽、針織帽與節慶帽。','遮陽、造型搭配與送禮。','完整款式清單可於穿搭頁篩選「帽子」。'],
    ['眼鏡','服飾店購買（配件）；款式含墨鏡、圓框與造型鏡。','造型搭配、遮陽與拍照。','完整款式清單可於穿搭頁篩選「眼鏡」。'],
    ['連身裙','服飾店購買或裁縫製作；款式依套裝與季節而異。','日常穿搭、約會與節慶造型。','完整款式清單可於穿搭頁篩選「連身裙」。'],
    ['冰箱','家具城（廚房家電）購買；有單門與雙門款式。','食材收納擺設、廚房布置。','屬大型家電，需預留 2×2 空間。'],
    ['浴缸','家具城（衛浴類）購買；材質含陶瓷與木製。','衛浴布置、泡澡互動與拍照。','佔 2×2 格，建議放在室內或加蓋庭園。'],
    ['玩偶','DIY 手作或家具城玩偶區購買；材質多為毛絨與毛線。','房間軟裝、床邊擺設與友鄰送禮。','款式繁多，可依主題成套收集。'],
    ['鮮花','花卉採收取得，或花店購買成束花。','送禮、花束製作、花瓶與庭園布置。','花色與雜交配方見桃心桃肺種花草。'],
    ['水果','果樹採收或商店購買；依季節與樹種不同。','料理食材、送禮與果醬製作。','完整食材清單見桃之助找食材。'],
    ['甜點','廚師檯製作（烘焙類）或商店購買。','送禮、茶會與派對餐點。','完整食譜見桃醉大廚神。'],
    ['飲品','廚師檯（釀造／沖泡）或商店購買。','送禮、茶席與日常補水。','完整食譜見桃醉大廚神。'],
    ['燒烤','廚師檯燒烤類製作，需烤爐與炭火。','派對餐點、戶外聚餐。','完整食譜見桃醉大廚神。'],
    ['燉煮料理','廚師檯燉煮類製作，多需鍋具與長時間加熱。','冬季餐點、宴客料理。','完整食譜見桃醉大廚神。'],
    ['葷菜','含肉類、海鮮等動物性食材的料理分類。','宴客與高好感度送禮。','完整食譜見桃醉大廚神。'],
    ['素菜','以蔬果、穀物為主的料理分類。','日常餐點與素食友鄰送禮。','完整食譜見桃醉大廚神。'],
    ['神祕料理','廚師檯自由研發或特殊配方取得的隱藏料理。','收藏、特殊送禮與成就。','完整食譜見桃醉大廚神。'],
    ['含水果','以水果為主要食材的料理標籤。','挑選水果系料理送禮。','完整食譜見桃醉大廚神。'],
    ['含番茄','以番茄為主要食材的料理標籤。','挑選番茄系料理送禮。','完整食譜見桃醉大廚神。'],
    ['含海鮮','以魚類、貝類等海鮮為食材的料理標籤。','挑選海鮮系料理送禮。','完整食譜見桃醉大廚神。'],
    ['趕海生物','出沒於海岸、沙灘與潮間帶的生物統稱。','圖鑑收集、料理食材與送禮。','完整清單見荒野大桃殺。'],
    ['水生生物（魚類）','生活於河流、湖泊與海域的魚類統稱。','釣魚收集、料理食材與圖鑑。','完整清單見荒野大桃殺。'],
    ['水景','以水池、噴泉、溪流為主的庭園造景類型。','庭園布置、島嶼造景。','可搭配石製與植栽類家具。'],
    ['優雅復古','穿搭與布置風格分類：蕾絲、緞帶、古典色系為主。','依風格挑選家具與穿搭送禮。','風格清單見家具與穿搭頁的風格篩選。'],
    ['戶外布置','以庭園、營地、農牧為主的布置風格分類。','戶外造景與莊園布置。','風格清單見家具頁的場合篩選。'],
    ['運動冒險','以運動、登山、探索為主的穿搭與布置風格分類。','運動風送禮與戶外造景。','風格清單見穿搭頁的風格篩選。'],
    ['浪漫幻想','以夢幻、粉紫、星月元素為主的風格分類。','約會與節慶造型送禮。','風格清單見穿搭頁的風格篩選。'],
    ['農牧裝飾','以農田、牧場、稻草元素為主的布置分類。','農牧風庭園與莊園造景。','風格清單見家具頁的場合篩選。'],
    ['學術用品','書房、文具與研究主題的用品分類。','書房布置與學術風送禮。','可搭配書櫃與書法組成套擺放。'],
    ['筆記型電腦','家具城（電器類）或電子商店購買；有紅、灰、白與彩色款式。','桌面擺設、工作與拍照場景道具。','屬裝飾性電器，多數款式無法實際操作。']
  ];
  const cat = '物品介紹';
  const MAT_KIND = new Set(['雜草','迎客松種子','鮮花','拾穗麥草堆','落日原風滾草']);
  E.forEach(e => {
    if ((DB.wiki || []).some(w => (w.name || '').trim() === e[0])) return;
    DB.wiki.push({ id: 'wk-gift-' + e[0], name: e[0], category: cat, desc: WIKI_DESCS[cat], obtain: e[1], use: e[2], note: e[3] || '', kind: MAT_KIND.has(e[0]) ? '材料' : '' });
  });
})();


function buildLookupSets(){
  if (window.__lookupReady) return;
  const recipes = new Set((DB.recipes || []).map(r => r.name));
  const ingredients = new Set((DB.ingredients || []).map(i => i.name));
  const creatures = new Set((DB.creatures || []).map(c => c.name));
  // also dish names / ingredient aliases from mats
  (DB.recipes || []).forEach(r => (r.mats || []).forEach(m => { if (m && m.name) ingredients.add(m.name); }));
  window.__LOOKUP = { recipes, ingredients, creatures };
  window.__lookupReady = true;
}
/* 名稱 → 頁籤：食譜 → 食材 → 作物／花卉／樹木／雜交 → 生物 → 其餘一律百科 */
const ENTITY_ROUTES = {
  wiki:        { input: '#wikiSearch',       render: 'renderWiki',        grid: '#wikiGrid' },
  recipes:     { input: '#recipe-local-search-input',     render: 'renderRecipes',     grid: '#recipeGrid' },
  ingredients: { input: '#ingredientSearch', render: 'renderIngredients', grid: '#ingredientGrid' },
  creatures:   { input: '#creatureSearch',   render: 'renderCreatures',   grid: '#creatureGrid' }
};
function normName(s){ return String(s == null ? '' : s).trim().replace(/^✨\s*/, ''); }

/* 顏色類名稱：維持膠囊外觀，但不做跳轉 */
function colorNameSet(){
  if (window.__COLOR_SET) return window.__COLOR_SET;
  const s = new Set(['黑色','白色','紅色','藍色','綠色','黃色','橘色','橙色','紫色','粉色','粉紅色','粉藍','粉紫','青色','棕色','咖啡色','灰色','金色','銀色','彩色','米色','淺藍','深藍','淺綠','酒紅','桃紅','奶茶色','烙黃','燦黃','紫霞','黑絨','奶黃']);
  try { Object.keys(COLOR_HEX || {}).forEach(c => s.add(c)); } catch(_){}
  (DB.furniture || []).forEach(f => (f.colors || []).forEach(c => s.add(c)));
  (DB.outfits || []).forEach(o => { if (o.color) String(o.color).split(/[、／]/).forEach(c => { const t = c.trim(); if (t) s.add(t); }); });
  window.__COLOR_SET = s;
  return s;
}
function isColorName(n){ return colorNameSet().has(normName(n)); }

/* 作物／花卉／樹木／花卉雜交 的定位資訊 */
function findPlantTarget(n){
  /* CROPS moved to external js */

  /* FLOWERS moved to external js */

  /* TREES moved to external js */

  const HYBRIDS = { sub:'hybrids', input:'',             grid:'#hybridGrid' };
  const same = (a, b) => normName(a) === normName(b);
  const has = (arr, f) => (arr || []).some(x => same(f(x), n));
  // 常見別名：水稻＝稻米
  const alias = { '水稻':'稻米' }[n] || n;
  if (has(DB.crops, x => x.name)) return Object.assign({}, CROPS, { q:n });
  if (has(DB.flowers, x => x.name)) return Object.assign({}, FLOWERS, { q:n });
  if (has(DB.trees, x => x.name)) return Object.assign({}, TREES, { q:n });
  if (has(DB.hybrids, x => x.child)) return Object.assign({}, HYBRIDS, { q:n });
  if (alias !== n && (DB.crops || []).some(x => normName(x.name) === alias)) return Object.assign({}, CROPS, { q:alias });
  // 花卉常帶顏色前綴（紫百合／白百合／粉百合）：用去色名稱或包含比對
  const stripColor = s => normName(s).replace(/^(紫|白|粉|紅|黃|藍|青|綠)/, '');
  if ((DB.flowers || []).some(f => stripColor(f.name) === n)) return Object.assign({}, FLOWERS, { q:n });
  if ((DB.crops || []).some(c => normName(c.name).indexOf(n) >= 0)) return Object.assign({}, CROPS, { q:n });
  if ((DB.trees || []).some(t => normName(t.name).indexOf(n) >= 0)) return Object.assign({}, TREES, { q:n });
  return null;
}
function findEntityTarget(name){
  const n = normName(name);
  if (!n) return null;
  if ((DB.recipes || []).some(r => normName(r.name) === n)) return { tab:'recipes', q:n };
  if ((DB.ingredients || []).some(i => normName(i.name) === n)) return { tab:'ingredients', q:n };
  const plant = findPlantTarget(n);
  if (plant) return { tab:'plants', q:n, plant };
  if ((DB.creatures || []).some(c => normName(c.name) === n)) return { tab:'creatures', q:n };
  if ((DB.creatures || []).some(c => normName(c.name).indexOf(n) >= 0)) return { tab:'creatures', q:n };
  return { tab:'wiki', q:n };
}
function classifyEntity(name){
  const t = findEntityTarget(name);
  return t ? t.tab : 'wiki';
}
function resetPlantFilters(sub){
  if (sub === 'crops'){ VIEW.plants.cropType = '全部'; const i = $('#plantSearch'); if (i) i.value = ''; }
  if (sub === 'flowers'){ VIEW.plants.flowerSeason = '不限'; VIEW.plants.flowerQuality = '全部'; const i = $('#flowerSearch'); if (i) i.value = ''; }
  if (sub === 'trees'){ const i = $('#treeSearch'); if (i) i.value = ''; }
}
function resetViewFilters(tab){
  if (tab === 'wiki') VIEW.wiki.cat = '全部';
  if (tab === 'recipes') Object.assign(VIEW.recipes, { tool:'全部', cat:'全部', lv:'不限', effect:'全部', tags:new Set(), rank:'', sort:'' });
  if (tab === 'ingredients') VIEW.ingredients.type = '全部';
  if (tab === 'creatures') Object.assign(VIEW.creatures, { type:'全部', quality:'全部', season:'不限', time:'不限', weather:'不限', location:'全部', region:'全部', unowned:false });
}
function focusEntityRow(name, gridSel){
  const rows = $$(gridSel + ' tr, ' + gridSel + ' .card');
  if (!rows.length) return;
  let aim = null;
  for (const r of rows){
    if ((r.textContent || '').indexOf(name) >= 0){ aim = r; break; }
  }
  aim = aim || rows[0];
  try { aim.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch(_){}
  if (aim.classList.contains('card')){
    aim.classList.add('flash');
    setTimeout(() => aim.classList.remove('flash'), 1400);
  }
}
function jumpToEntity(name){
  const nm = normName(name);
  if (!nm) return;
  if (isColorName(nm)) return;                    // 顏色膠囊不跳轉
  // 精確食譜名 → 桃醉大廚神
  if ((DB.recipes || []).some(function(r){ return normName(r.name) === nm; })){
    if (VIEW.recipes){ VIEW.recipes.tool='全部'; VIEW.recipes.cat='全部'; VIEW.recipes.effect='全部'; VIEW.recipes.lv='不限'; VIEW.recipes.tags=new Set(); }
    switchTab('recipes', true, true);
    setTimeout(function(){
      if (typeof window.__setRecipeLocalSearch === 'function') {
        window.__setRecipeLocalSearch(name);
      } else {
        var inp = document.getElementById('recipe-local-search-input');
        if (inp){
          inp.value = name;
          try { inp.dispatchEvent(new Event('input', { bubbles: true })); } catch(_e) {}
        }
        if (typeof renderRecipes === 'function') renderRecipes();
      }
      setTimeout(function(){ focusEntityRow(name, '#recipeGrid'); }, 60);
    }, 40);
    return;
  }
  // 精確生物名 → 荒野大桃殺
  if ((DB.creatures || []).some(function(c){ return normName(c.name) === nm; })){
    if (typeof resetCreatureFilters === 'function') resetCreatureFilters();
    else if (VIEW.creatures){ Object.assign(VIEW.creatures, {type:'全部', quality:'全部', season:'不限', time:'不限', weather:'不限', location:'全部', region:'全部'}); }
    window.__creatureFilterGuard = true;   // deep link owns the filter state
    switchTab('creatures', true, true);
    setTimeout(function(){
      const inp = $('#creatureSearch');
      if (inp) inp.value = name;
      if (typeof renderCreatures === 'function') renderCreatures();
    }, 50);
    return;
  }
  // 精確食材名 → 桃之助找食材
  if ((DB.ingredients || []).some(function(i){ return normName(i.name) === nm; })){
    switchTab('ingredients', true, true);
    setTimeout(function(){
      const inp = $('#ingredientSearch');
      if (inp) inp.value = name;
      if (typeof renderIngredients === 'function') renderIngredients();
    }, 40);
    return;
  }
  const target = findEntityTarget(nm);
  if (target.tab === 'plants'){
    VIEW.plants.sub = target.plant.sub;
    resetPlantFilters(target.plant.sub);
    switchTab('plants', true, true);
    setTimeout(() => {
      const pq = target.plant.q || target.q;
      const inp = $(target.plant.input);
      if (inp) inp.value = pq;
      if (typeof renderPlants === 'function') renderPlants();
      setTimeout(() => focusEntityRow(pq, target.plant.grid), 60);
    }, 40);
    return;
  }
  resetViewFilters(target.tab);
  switchTab(target.tab, true, true);
  setTimeout(() => {
    const route = ENTITY_ROUTES[target.tab];
    const inp = $(route.input);
    if (inp) inp.value = target.q;
    if (typeof window[route.render] === 'function') window[route.render]();
    setTimeout(() => focusEntityRow(target.q, route.grid), 60);
  }, 40);
}
function jumpToWikiName(name){ jumpToEntity(name); }

function entityTag(text, cls){
  const nm = normName(text);
  if (isColorName(nm)) return '<span class="tag ' + (cls || '') + '">' + esc(text) + '</span>';
  const t = findEntityTarget(nm);
  const tip = t ? ('點擊查看' + ({wiki:'百科',recipes:'食譜',ingredients:'食材',plants:'種植圖鑑',creatures:'生物圖鑑'}[t.tab] || '')) : '點擊查看條目';
  return '<span class="tag wiki-tag ' + (cls || '') + '" data-entity-name="' + esc(text) + '" title="' + tip + '">' + esc(text) + '</span>';
}
function wikiTag(text, cls){ return entityTag(text, cls); }


const NPC_ENCOUNTER_TIP = {
  '蠻蠻': '星海旅行前往禾夏星嶼偶遇，完成初遇見面備忘即可邀請定居。',
  '綿朵莉': '星海旅行前往「沐雪季・禾夏星嶼（H84）」偶遇結識。',
  '熱貝爾': '星海旅行前往「諾森星嶼」偶遇結識。',
  '伊佐奇': '星海旅行前往「禾夏星嶼」偶遇結識；進階可能需提交三色錦鯉。',
  '雲果': '開局主線「農田教學」必然結識（禾夏星系）。',
  '多傑朗': '星海旅行前往「禾夏星嶼」偶遇，完成制帽材料交付任務即可定居。',
  '薩飛里': '星海旅行前往「塔法星嶼」探索偶遇結識。',
  '哈佩諾': '星海旅行前往「塔法星嶼（T31）」巡查偶遇結識。',
  '緹卡': '星海旅行前往「塔法星嶼」偶遇結識。',
  '鶴玉': '星海旅行前往「沐雪季・禾夏星嶼（H84）」偶遇結識。',
  '納蕾娜': '星海旅行前往「帕沙星嶼」或活動星嶼偶遇結識。',
  '幻雪': '主線與星海旅行前往「諾森星嶼」偶遇結識。'
};



/*__DATA_END__*/
// ============================================================
// 畫面渲染
// ============================================================
const VIEW = {
  islets: { q:'', biome:'全部', goal:'全部', sort:'default' },
  guide:    { topic: 'newbie', newbieOpen: true },
  wiki:     { cat: '全部', device: 'phone', page: 60 },
  codes:    { server: 'intl' },
  events:   { sub: 'official' },
  recipes:  { tool: '全部', cat: '全部', lv: '不限', effect: '全部', tags: new Set(), rank: '', sort: '', page: 60 },
  gifts:    { npc: '全部' },
  reverse:  { mode: '全部' },
  creatures:{ type: '全部', quality: '全部', season: '不限', time: '不限', weather: '不限', location: '全部', region: '全部', unowned: false, sort: '', page: 60 },
  plants:   { sub: 'crops', cropType: '全部', flowerSeason: '不限', flowerQuality: '全部', materialType: '全部', unifiedCat: '全部', page: 60, anchor: '' },
  furniture:{ cat: '全部', quality: '不限', color: '不限', material: '不限', diy: false, gacha: false, unowned: false, page: 60 },
  outfits:  { part: '全部', quality: '全部', source: '全部', color: '全部', style: '全部', page: 60, mode: 'item', q: '' },
  ingredients:{ type: '全部', page: 100 },
  gather:   { type: '全部', page: 60 }
};

function countBy(arr, fn){
  const map = {};
  arr.forEach(x => { const k = fn(x); if (k == null || k === '') return; map[k] = (map[k] || 0) + 1; });
  return map;
}
function chip(label, active, k, v, count){
  const shown = (typeof L === 'function') ? L(label) : label;
  return '<button class="chip' + (active ? ' active' : '') + '" type="button" data-k="' + k + '" data-v="' + esc(v) + '">' + shown + (count == null ? '' : ' <b>' + count + '</b>') + '</button>';
}
function tag(text, cls){ return '<span class="tag ' + (cls || '') + '">' + esc(text) + '</span>'; }
function qualityTag(q){
  if (!q || q === 'null' || q === 'undefined') return '';
  const cls = q === '特等' ? 'gold' : q === '珍稀' ? '' : q === '優質' ? 'blue' : q === '奇異' ? 'purple' : '';
  const label = (q === '特優' || q === '頂級') ? q : q + '品質';
  return '<span class="tag ' + cls + ' q-' + esc(q) + '">' + esc(label) + '</span>';
}
function collectBox(item){
  return '<input class="collect" type="checkbox" data-collect="' + esc(item.id) + '" aria-label="標記 ' + esc(item.name || '') + ' 已收集"' + (isCollected(item) ? ' checked' : '') + '>';
}
function cardActions(item, extra){
  return '<div class="card-actions">' + (extra || '') +
    (item.custom ? '<button class="mini-btn danger" type="button" data-del-custom="' + esc(item.id) + '">刪除自訂</button>' : '') +
    '</div>';
}
function emptyBox(text){
  return '<div class="empty"><span class="big">🔍</span>' + esc(text) + '</div>';
}
function pageButtons(list, page, key){
  const remain = Math.max(0, list.length - page);
  if (!remain) return '';
  return '<button class="btn ghost small" type="button" data-more="' + key + '">載入更多（剩 ' + remain + '）</button>' +
    '<button class="btn ghost small" type="button" data-all="' + key + '">顯示全部 ' + list.length + ' 筆</button>';
}

// ---------- 頂部統計 ----------



// (已移除資料鎖定過濾，完整保留原始生成資料庫)



function renderStats(){
  const fishCount = DB.creatures.filter(c => c.category === '魚類').length;
  const stats = [
    { labelKey:'stat.recipes', count:DB.recipes.length, tab:'recipes' },
    { labelKey:'stat.crops', count:DB.crops.length, tab:'plants', sub:'crops' },
    { labelKey:'stat.fish', count:fishCount, tab:'creatures' },
    { labelKey:'stat.creatures', count:DB.creatures.length, tab:'creatures' },
    { labelKey:'stat.npcs', count:DB.npcs.length, tab:'gifts' },
    { labelKey:'stat.furniture', count:DB.furniture.length, tab:'furniture' },
    { labelKey:'stat.outfits', count:DB.outfits.length, tab:'outfits' }
  ];
  const el = $('#statPills');
  if (!el) return;
  el.innerHTML = stats.map(s =>
    '<button class="stat" type="button" data-tab="' + s.tab + '" data-sub="' + (s.sub || '') + '"><b>' + nf(s.count) + '</b> ' + esc(t(s.labelKey)) + '</button>'
  ).join('');
}

// ---------- 綜合攻略 ----------
// 攻略頁以「前七天路線」為預設，下面才是抓蟹、名錄與避坑。
/* GUIDE_TOPICS moved to external js */


// 「條目索引」2026-12-04 的完整名錄，已轉繁體；只作查漏補缺，數值與配方仍以遊戲內圖鑑為準。
const WIKI_FULL_FISH = ["暗雷龍","暗紋東方魨","白斑狗魚","白雲金絲魚","半光密光鰓魚","斑腰單孔魨","豹鰈","薄荷炫彩燈魚","暴君銀板","豹鰨","豹紋魟","鞭尾魟","伯氏妊麗魚","彩虹鯛","彩虹鱥","彩虹雷龍","彩虹鰍","彩虹仙女龍魚","彩石鰟鮍","草繩恐龍魚","草魚","赤紅","赤魟","池沼公魚","大黃魚","大馬哈魚","大頭蚓鰻","大牙斑鮃","帶紋狗魚","淡黑鑷麗魚","淡紅墨頭魚","地圖魚","帝王鮭","帝王三間魚","電光毒藥燈","東星斑","多寶魚","多鱗沙粒魟","鱷雀鱔","翻車魨","翡翠斑馬魚","費氏舌鰨","革鰺","弓紋刺蓋魚","鮭魚","海草龍魚","黑斑狗魚","黑斑條尾魟","黑帶軟棘魚","黑鮪","黑魚","黑珍珠鱂","黑珍珠鱂","橫帶唇魚","紅薄荷神仙魚","虹彩鸚嘴魚","紅點石斑魚","紅鮭","紅綠燈魚","紅衫魚","紅紋刺鰍","紅紋鱖","紅月雷龍","紅鑽吸鰍","虹鱒","虎河魨","花鰍","花尾燕魟","花鮨","花鯔","皇帝星斑","黃腳立","黃金蝶魚","黃金鰈魚","黃金鱂","黃金突額隆頭魚","黃鰭金槍魚","黃身海豬魚","鰉魚","鰶魚","鯽魚","甲尻魚","角扳機魨","角鰨","金翅雀鯛","金黃突額隆頭魚","金球魨","金鱒","巨骨舌魚","孔雀鮃","藍斑條尾魟","藍刺尾魚","藍帶荷包魚","藍刀魚","藍鰭金槍魚","藍唐王魚","藍翼藍珍珠","老虎斑","鹿斑淺黃錦鯉","羅非魚","馬口魚","玫瑰鿕","玫瑰鮍","美麗月蝶魚","七彩水晶旗","青點鸚嘴魚","青鱂","青鱔","青衣魚","青魚","青竹魚","三色錦鯉","沙丁魚","閃光銀板","蛇仔魚","獅鮃","食蚊魚","雙帶狐狸魚","水虎魚","四線拉隆魚","松毬魚","太陽魚","糖果斑點鰍","鯷魚","香擬花鮨","箱魨","香魚","小丑魚","小盾鱧","小黃魚","小鱗犬牙魚","寫鯉","雪麗旗鱂","鱈魚","亞東鮭","一眉道人魚","銀鯧","銀龍魚","陰影鈍鱸","銀魚","櫻鱒","月亮魚","雲紋蛇鱔","宅泥魚","哲羅鮭","遮目魚","真多棘鱗魨","主刺蓋魚","燭光魚"];
const WIKI_FULL_DISHES = ["百果甜甜圈","斑斕桃包","菠蘿燴飯","菠香煨魚串","菠香煨魚串","草莓奶蛋糕","潮汐優格","炒鮮蔬","炒蟹貝","橙香桃包","熾汁多果串燒","刺鍋海膽蒸蛋","地三鮮","冬蟲夏草煲","獨角仙米麵包","多彩萃蔬汁","多果流彩撈飯","番茄烤薯餅","番茄龍蝦湯","番茄炸魚披薩","番筍紅宋湯","馥郁瓜果茶","甘蔬米酪","穀物粥","裹裹蝦炸魚","果蔬沙拉","果酥烤魚","果味爆米花","果香魚壺","海岸風情串燒","海膽龍蝦湯","海燴焗飯","海鮮大鋪麵","海鮮粥","禾夏果米釀","禾夏果一杯","禾夏米麥奶","和煦花果茶","紅穗絳桃包","轟炸大菇肉","胡蘿蔔燉肉","花果罐罐奶","花香蜜瓜派","火龍果芒酪酪","家常什錦砂鍋","家常什錦燒烤","家常什錦飲","茄茄擂辣飯","健康金玉沙拉","薑餅曲奇","晶彩蒸魚飯","靚仔魚蝦湯","菌菇湯","菌菇鮮魚羹","卡拉紅汁燉肉","烤米布丁","辣龍蝦過海","藍莓厚乳鬆餅","藍莓桃包","烈火蘿蘿","琉璃水果派","露營方便烤魚","麥烘蛋糕","滿滿大燴菜","漫香果麥奶","莓果拌拌碗","莓莓花乳","美味海風披薩","夢幻百香溢滿杯","夢幻草莓奶蛋糕","夢幻衝擊土豆派","夢幻番茄湯汁麵","夢幻海岸蝦魚筵","夢幻海貝海鮮燴","夢幻海膽叢林筵","夢幻胡蘿蔔濃湯","夢幻茄鯗丸子宴","夢幻錦繡香蔬宴","夢幻金玉滿堂飯","夢幻捲心仙春捲","夢幻流心菠蘿撻","夢幻流心火蛋糕","夢幻麥千層漢堡","夢幻奇蹟蒜龍蝦","夢幻熗爆辣鮮飯","夢幻全家福塔可","夢幻三仙過海魚","夢幻什錦砂鍋","夢幻什錦燒烤","夢幻什錦飲","夢幻舒身沙拉","夢幻雙色升魚筵","夢幻水果烤蝦拼盤","夢幻蒜辣蟹肉煲","夢幻蒜蓉海鮮咖","夢幻甜瓜莓夢汁","夢幻鮮風龍蝦鍋","夢幻星莓漫遊派","夢幻魚鮮壽司","綿綿麥奶","蕈菇果蔬串燒","年糕蔬菇麵","年有餘慶羹","暖暖陽湯麵","奇蹟盛宴暢飲桶","奇蹟盛宴大鍋燉","奇蹟盛宴大烤串","奇蹟盛宴豐年飯","奇蹟盛宴極火炒","奇蹟盛宴甜點塔","奇蹟盛宴瓦罐湯","奇蹟盛宴炸串碗","恰卡貝羹","沁涼水果麵","青蔬果汁","慶祝時刻蛋糕","肉餅蒸蛋","三色果米糕","三色蔬焗飯","莎莎醬辣捲餅","神秘的菜","神秘的茶","神秘的果汁","神秘的烘焙","拾貝粥","時蔬燒烤派對","時魚湯","蔬風烤魚","樹果一號派對","蔬山土豆泥","水果烤蝦拼盤","四時蔬果湯","酥脆茄盒","蒜香流心奶麵包","塔法果昔","湯汁番茄魚","甜餅果茶","甜瓜花茶","甜瓜珍色花茶","天然沙拉","恬恬莓米釀","恬恬米果釀","田園蔬薈披薩","外婆菜飯","握魚大手卷","無限捲心暖湯鍋","鮮篤魚湯","鮮風龍蝦鍋","鮮果叻沙海鮮","鮮莓慕雪蛋糕","香米糕","鄉蔬小麥麵","鄉村風味粥","新春餃子","新春湯圓","絢爛果汁","陽光菠菠蛋糕","羊羊得意糕","魚蔬大拉麵","魚香焗飯","原香醇麥蛋糕","雲朵小餅乾","珍蔬麥飲","珍稀什錦砂鍋","珍稀什錦燒烤","珍稀什錦飲","珍蟹醃篤鮮","蒸海鮮","炙魚烤蝦貝","竹香蘋果冰"];
const WIKI_FULL_NPCS = ["艾莎莎尼","多傑朗","格連","哈佩諾","鶴玉","幻雪","蠻蠻","綿朵莉","莫白","墨爾斯","納蕾娜","熱貝爾","薩飛裡","緹卡","伊佐奇","雲果"];
const WIKI_FULL_SEA = ["螯龍蝦","白對蝦","斑馬螳螂蝦","斑蘑海膽","扁趾寄居蟹","博比特蟲","波紋龍蝦","彩虹蝴蝶蝦","彩虹螳螂蝦","草莓蟹","醜招潮蟹","大王具足蟲","豆形拳蟹","斷溝龍蝦","肥胖禿頭蟹","疙瘩拳蟹","海螯蝦","海菠蘿","海膽","海葵岩蝦","海神後海螯蝦","海仙人掌","海燕海星","漢堡貝","紅斑新岩瓷蟹","紅石蟹","紅紋寄居蟹","紅紋新岩瓷蟹","紅星梭子蟹","虎紋對蝦","花斑箱蟹","皇金鮑","火焰海膽","寄居蟹","脊尾齒指蝦蛄","機械蝦","錦繡龍蝦","骷髏熊貓海鞘","藍巨海菊蛤","藍禮服海膽","藍龍蝦","六腕輻射海星","裸掌盾牌蟹","綠海膽","綠岩龍蝦","玫瑰龍蝦","美人蝦","美味優遊蟹","密刺盲龍蝦","蜜蜂蝦","密毛龍蝦","擬海螯蝦","女神鳥尾蛤","盤鮑","盤鯧","皮皮蝦","普通黃道蟹","清白招潮蟹","青蟹","雀尾螳螂蝦","深海珊瑚蟹","勝利黎明蟹","十三齒琴蝦蛄","水晶蟹","梭子蟹","太陽海星","糖果條紋蝦","天使紅蝦","心鳥蛤","猩猩海菊蛤","秀麗硬殼寄居蟹","眼斑龍蝦","椰子螺","醫生蝦","擁劍梭子蟹","油畫海扇蛤","雜色龍蝦","長矛龍蝦","掌頭海葵","招潮蟹","正直愛潔蟹","珠貝","竹蟶","紫海扇蛤","紫礁螯蝦"];

let photoTarget = 'crab1';

function crabArt(){
  return '<svg viewBox="0 0 520 300" role="img" aria-label="星布谷地趕海抓蟹與拍照模式示意圖">' +
    '<defs>' +
      '<linearGradient id="seaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e1065"/><stop offset="48%" stop-color="#7c3aed"/><stop offset="100%" stop-color="#c4b5fd"/></linearGradient>' +
      '<linearGradient id="sandG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5e6c8"/><stop offset="100%" stop-color="#e7cfa5"/></linearGradient>' +
    '</defs>' +
    '<rect width="520" height="300" fill="url(#seaG)"/>' +
    '<circle cx="52" cy="48" r="2" fill="#fff" opacity=".8"/><circle cx="438" cy="38" r="2.4" fill="#fff" opacity=".85"/><circle cx="474" cy="92" r="1.8" fill="#fff" opacity=".7"/><circle cx="92" cy="94" r="1.6" fill="#fff" opacity=".6"/>' +
    '<path d="M0 205 Q110 182 220 200 T520 196 L520 300 L0 300 Z" fill="url(#sandG)"/>' +
    '<path d="M0 207 Q110 184 220 202 T520 198" stroke="#fff" stroke-width="3" opacity=".45" fill="none"/>' +
    '<path d="M110 236 Q180 214 250 232" stroke="#c89e6a" stroke-width="2" opacity=".6" fill="none"/>' +
    '<path d="M300 258 Q360 238 430 250" stroke="#c89e6a" stroke-width="2" opacity=".6" fill="none"/>' +
    '<g transform="translate(272 218)">' +
      '<ellipse cx="0" cy="8" rx="42" ry="26" fill="#f97316"/><ellipse cx="0" cy="10" rx="30" ry="17" fill="#fb923c" opacity=".6"/>' +
      '<path d="M-30 2 C-46 -14 -58 -18 -70 -8" stroke="#ea580c" stroke-width="9" fill="none" stroke-linecap="round"/>' +
      '<path d="M30 2 C46 -14 58 -18 70 -8" stroke="#ea580c" stroke-width="9" fill="none" stroke-linecap="round"/>' +
      '<path d="M-64 -4 C-74 -22 -84 -20 -88 -6 C-92 8 -80 10 -72 -2" fill="none" stroke="#f97316" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M64 -4 C74 -22 84 -20 88 -6 C92 8 80 10 72 -2" fill="none" stroke="#f97316" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M-25 22 L-38 38 M-8 28 L-13 46 M14 28 L18 46 M31 20 L45 34" stroke="#ea580c" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="-14" cy="-8" r="5" fill="#fff"/><circle cx="-14" cy="-8" r="2.3" fill="#3b0764"/><circle cx="14" cy="-8" r="5" fill="#fff"/><circle cx="14" cy="-8" r="2.3" fill="#3b0764"/>' +
      '<path d="M-8 18 Q0 24 8 18" stroke="#9a3412" stroke-width="3" fill="none"/>' +
    '</g>' +
    '<g opacity=".9"><path d="M28 30 H72 M28 30 V74 M492 30 H448 M492 30 V74 M28 270 H72 M28 270 V226 M492 270 H448 M492 270 V226" stroke="#fff" stroke-width="4" fill="none"/>' +
      '<rect x="26" y="26" width="132" height="34" rx="17" fill="rgba(255,255,255,.9)"/><text x="42" y="49" font-size="16" font-weight="800" fill="#5b21b6">📷 拍照／自拍</text>' +
      '<rect x="26" y="240" width="210" height="32" rx="16" fill="rgba(59,7,100,.72)"/><text x="42" y="261" font-size="14" font-weight="700" fill="#fff">先定格，再慢慢靠近</text>' +
    '</g>' +
    '<circle cx="446" cy="228" r="26" fill="#fff" opacity=".92"/><circle cx="446" cy="228" r="15" fill="#7c3aed"/><circle cx="446" cy="228" r="7" fill="#fff"/>' +
    '</svg>';
}

function photoSlot(slot, label, hint){
  const data = (state.photos && state.photos[slot]) || '';
  return '<div class="photo-slot-wrap">' +
    '<button class="photo-slot' + (photoTarget === slot ? ' active' : '') + '" type="button" data-photo-select="' + slot + '" aria-label="選取' + esc(label) + '圖片框">' +
      (data ? '<img src="' + esc(data) + '" alt="' + esc(label) + '">' : '<span class="ph-empty"><span class="cam">📷</span><b>點此放入你的圖片</b><small>' + esc(hint || '上傳或按 Ctrl+V 貼上') + '</small></span>') +
      '<span class="ph-label">' + esc(label) + '</span>' +
    '</button>' +
    '<div class="photo-tools"><button type="button" data-pick-photo="' + slot + '">＋ 上傳圖片</button>' +
      (data ? '<button type="button" class="danger" data-clear-photo="' + slot + '">清除</button>' : '') +
      '<span>先點圖片框，再按 Ctrl+V 貼上</span></div>' +
  '</div>';
}

function nameCloud(list){
  return '<div class="namecloud">' + list.map(n => '<span>' + esc(n) + '</span>').join('') + '</div>';
}

function selectPhotoSlot(slot, quiet){
  photoTarget = slot;
  $$('.photo-slot').forEach(el => el.classList.toggle('active', el.dataset.photoSelect === slot));
  if (!quiet) toast('已選取「' + (slot === 'crab2' ? '我的抓蟹圖片 ②' : '我的抓蟹圖片 ①') + '」，可按 Ctrl+V 貼上，或按「＋ 上傳圖片」。');
}

function resizePhotoFile(file, slot){
  if (!file || !/^image\//.test(file.type || '')){ toast('請選擇圖片檔（JPG／PNG／WebP）。'); return; }
  if (file.size > 12 * 1024 * 1024){ toast('圖片超過 12MB，請先壓縮再上傳。'); return; }
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const maxSide = 1100;
      let w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
      const scale = Math.min(1, maxSide / Math.max(w, h));
      w = Math.max(1, Math.round(w * scale)); h = Math.max(1, Math.round(h * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      let data;
      try { data = canvas.toDataURL('image/jpeg', 0.82); }
      catch (err){ data = String(reader.result || ''); }
      if (!data){ toast('圖片處理失敗，換一張試試。'); return; }
      state.photos = state.photos || {};
      state.photos[slot] = data;
      saveState();
      if (state.activeTab === 'guide') renderGuide();
      toast('圖片已放入「' + (slot === 'crab2' ? '我的抓蟹圖片 ②' : '我的抓蟹圖片 ①') + '」。');
    };
    img.onerror = () => toast('圖片讀取失敗，換一張試試。');
    img.src = String(reader.result || '');
  };
  reader.onerror = () => toast('圖片讀取失敗，換一張試試。');
  reader.readAsDataURL(file);
}

const GUIDE_CONTENT = {
  home: '',
  escape: ''
};

function guideNewbieHTML(){
  return (
    '<div class="panel" id="newbiePanel" hidden>' +
      '<div class="guide-route-head"><h3>🗓️ 新手開荒避坑指南｜前七天</h3><span class="route-badge">Day 1–7</span><span class="route-badge">國際服公測</span></div>' +
      '<p class="note">以下整理自玩家實測與公開攻略習慣，版本不同以遊戲內為準。能升就升，卡住不必硬衝。</p>' +
      '<div class="day-grid">' +
        '<article class="day-card"><span class="dnum">DAY 1</span><h4>開荒、種植、煮鍋</h4><p>跟主線拿工具，種下露卡樹並澆水，解鎖基礎烹飪與田地。</p><span class="must">今天重點：<b>露卡樹升級、田地擴張、種下第一批作物</b></span></article>' +
        '<article class="day-card"><span class="dnum">DAY 2</span><h4>星海、每日任務</h4><p>開啟星海相關內容，完成每日任務養成節奏。</p><span class="must">今天重點：<b>釣魚／捉蟲入門、跑完每日</b></span></article>' +
        '<article class="day-card"><span class="dnum">DAY 3–4</span><h4>訂單與體力</h4><p>星訂單與料理回體，避免把稀有食材當雜物賣掉。</p><span class="must">今天重點：<b>看收購價再賣、留稀有材料</b></span></article>' +
        '<article class="day-card"><span class="dnum">DAY 5–7</span><h4>友鄰、圖鑑、活動中心</h4><p>解鎖活動中心後優先「致種星人的一封信」「種星成長禮」「樹下七日七盞茶」。</p><span class="must">今天重點：<b>完成奇蹟花車廣播故事備忘 → 開活動中心</b></span></article>' +
      '</div>' +
      '<div class="guide-callout" style="margin-top:12px"><span class="ico">💌</span><div><b>送禮小提醒：</b>大部分水果都是泛用禮物很方便，但送最愛禮物好感加倍！</div></div>' +
    '</div>'
  );
}


// ---------- 冷溫熱知識題庫（首頁隨機＋攻略模塊共用） ----------
/* KNOWLEDGE_TIPS moved to external js */

/* formatKnowledgeTip in tips.js */

/* pickRandomKnowledgeTip in tips.js */

/* renderHeroRandTip in tips.js */


function guideEscapeHTML(){
  const personal = (state.personalGuides || []).map((g, i) =>
    '<article class="card" data-pg="' + i + '">' +
      '<h3>' + esc(g.title) + '</h3>' +
      '<div class="desc">' + esc(g.body) + '</div>' +
      (g.image ? '<div style="margin-top:8px"><img src="' + esc(g.image) + '" alt="" style="max-width:100%;border-radius:12px"></div>' : '') +
      '<div class="card-actions"><button class="mini-btn danger" type="button" data-del-pg="' + i + '">刪除</button></div>' +
    '</article>'
  ).join('');
  return (
    '<div class="panel" style="margin-top:14px">' +
      '<div class="guide-route-head"><h3>🙈 桃避可恥但有用：常用逃課攻略</h3><span class="route-badge">玩家實測</span></div>' +
      '<article class="day-card" style="margin-top:12px">' +
        '<span class="dnum">📸 必看</span>' +
        '<h4>用拍照自拍功能抓蟹與海洋生物不會逃跑</h4>' +
        '<p>趕海／抓蟹時若直接衝過去，生物常會逃走。改用<strong>相機自拍視角</strong>靠近；解除拍照後不移動不會嚇到動物，可能適應解除方向將會事半功倍。</p>' +
        '<div class="crab-steps">' +
          '<div class="crab-step"><span class="n">1</span><b>打開相機</b><p>進入拍照模式，切到<strong>自拍／前置視角</strong>。</p></div>' +
          '<div class="crab-step"><span class="n">2</span><b>慢慢靠近</b><p>用自拍畫面對準螃蟹或海洋生物，避免角色正面衝刺。</p></div>' +
          '<div class="crab-step"><span class="n">3</span><b>鎖定捕捉</b><p>距離夠近後結束拍照或依遊戲提示執行捕捉。</p></div>' +
          '<div class="crab-step"><span class="n">4</span><b>注意事項</b><p>⚠ 仍可能因距離或驚動失敗；雨天／夜間出沒種類不同，以圖鑑為準。</p></div>' +
        '</div>' +
        '<div class="guide-crab-img" style="margin-top:12px">' +
          '<img src="./01.png" alt="拍照抓蟹海洋生物逃課攻略" class="guide-full-img" data-lightbox="1" data-fallback="./01.jpg" />' +
        '</div>' +
      '</article>' +
      '<div class="section-head" style="margin-top:18px"><h2>📝 我的個人逃課攻略</h2><p>點下方按鈕新增文字攻略（僅存在本機瀏覽器）。</p></div>' +
      '<div class="grid" id="personalGuideGrid">' + (personal || '<div class="empty"><span class="big">📝</span>還沒有個人攻略，點下方按鈕新增。</div>') + '</div>' +
      '<div class="bottom-add"><button class="btn" type="button" data-action="open-personal-guide">➕ 新增個人攻略</button></div>' +
    '</div>'
  );
}

function renderGuide(){
  if (!VIEW.guide) VIEW.guide = { topic:'newbie', newbieOpen:true };
  const expanded = !!VIEW.guide.newbieOpen;
  const topicsEl = $('#guideTopics');
  if (topicsEl){
    topicsEl.innerHTML = GUIDE_TOPICS.map(t =>
      '<button class="chip' + ((VIEW.guide.topic||'newbie') === t[0] ? ' active' : '') + '" type="button" data-guide-topic="' + t[0] + '">' + t[1] + '</button>'
    ).join('');
  }
  let newbie = '';
  let escape = '';
  try { newbie = guideNewbieHTML(); } catch(e){ newbie = '<p class="note">新手指南載入失敗</p>'; }
  try { escape = guideEscapeHTML(); } catch(e){ escape = '<p class="note">逃課攻略載入失敗</p>'; }
  if (expanded) newbie = newbie.replace(' hidden', '');
  else if (newbie.indexOf('hidden') === -1) newbie = newbie.replace('id="newbiePanel"', 'id="newbiePanel" hidden');
  const tipsHTML = '<div class="panel" id="guideTipsPanel" style="margin-top:0.75rem">' +
    '<div class="knowledge-grid">' +
      '<div class="knowledge-card cold">' +
        '<h4>❄️ 冷知識</h4>' +
        '<ul class="guide-tips-list">' +
          '<li><b>送禮回饋與創想卡機制</b>：友鄰回贈物品或家具創想卡時，若選擇「已經擁有」或「拒絕收下」，有機會改為回收該卡片並改送碎錢或其他資源。</li>' +
          '<li><b>3 星稀有生物免費展示櫃</b>：抓到 3 星昆蟲或魚類想炫耀又怕佔背包？按 E 打開背包直接「丟在地上」，只要不開放訪客採集權限，好友拿不走也不會刷新消失。</li>' +
        '</ul>' +
      '</div>' +
      '<div class="knowledge-card warm">' +
        '<h4>♨️ 溫知識</h4>' +
        '<ul class="guide-tips-list">' +
          '<li><b>多餘創想卡用途</b>：重複獲得或閒置多餘的家具創想卡不要浪費，可以留著找 <a href="#" class="npc-jump" data-action="goto-npc" data-npc-name="綿朵莉" style="color:var(--purple);text-decoration:underline;text-underline-offset:2px;font-weight:800">羊羊NPC（綿朵莉）</a> 兌換獎勵。</li>' +
          '<li><b>重複送禮好感遞減</b>：連續兩天贈送同一位友鄰完全相同的禮物，會降低好感度加成，建議每天輪替不同喜好的物品贈送。</li>' +
          '<li><b>閱讀友鄰背景故事領碎錢</b>：打開友鄰檔案把每個角色的「背景故事（Backstory）」完整滑到底讀完，系統會直接獎勵碎錢。</li>' +
          '<li><b>對 NPC 做動作有專屬彩蛋</b>：在友鄰旁邊使用「躺下」動作或揮舞「捕蟲網」，每個 NPC 都會觸發截然不同的驚訝或吐槽台詞；深夜任務欄出現休息提醒後跟 NPC 對話，還會有深夜限定台詞。</li>' +
          '<li><b>堆雪人隱藏互動（冬天限定）</b>：地上滾出的小雪球按 R 可以輕輕放下，把 2 個大雪球推在一起就能組合成雪人。</li>' +
          '<li><b>區域植物負載上限與蘑菇機制</b>：地圖同一個區塊擺太多植物會有負載上限；種樹時要注意保留周圍空地，否則樹下無法自然生成蘑菇。</li>' +
        '</ul>' +
      '</div>' +
      '<div class="knowledge-card hot">' +
        '<h4>🔥 熱知識</h4>' +
        '<ul class="guide-tips-list">' +
          '<li><b>異變花與果王培育關鍵</b>：想要培育稀有 <a href="#" class="wiki-jump" data-guide-topic="flower-breed">異變花</a> 或農作物 <a href="#" class="wiki-jump" data-guide-topic="crop">果王</a>，必須依規定相鄰擺放且<strong>每日持續澆水</strong>維持濕潤（缺水會導致無法觸發變異），邀請好友或友鄰幫忙澆水還能大幅提升變異機率。<strong>培育成功後千萬不能採摘，因為一旦採摘就會降低稀有度。</strong></li>' +
          '<li><b>無限體力「時魚湯」公式</b>：釣 2 條魚（僅消耗 4 點體力）拿去煮湯變成「時魚湯」，喝下可直接恢復 40 點體力，淨賺 36 點體力實現永動機！</li>' +
          '<li><b>雜草與花朵可做肥料</b>：拔下的雜草與花朵別丟，能製作肥料。此外可以用灌木叢圍著樹木的其中一邊來限制蘑菇生長方向，並利用星球編輯功能批量撿起收穫。</li>' +
        '</ul>' +
      '</div>' +
    '</div></div>';

  const lukaHTML = '<div class="panel" id="lukaGrowthPanel" style="margin-top:16px;scroll-margin-top:100px">' +
    '<div class="panel-title">🌳 星球成長・露卡樹等級獎勵</div>' +
    '<p class="note" style="margin-top:8px">露卡樹升級會解鎖星球建設、裝飾與系統功能。下表為整理自公開攻略的等級方向（細節以遊戲內為準）。</p>' +
    '<div class="table-wrap" style="margin-top:8px"><table><thead><tr><th>等級區間</th><th>重點解鎖方向</th><th>開荒建議</th></tr></thead><tbody>' +
    '<tr><td>Lv.1–3</td><td>基礎田地、簡易工具、初期友鄰互動</td><td>跟著前七天路線穩產量與體力</td></tr>' +
    '<tr><td>Lv.4–6</td><td>更多作物／捕蟲釣魚、裝飾空間擴大</td><td>開始雜交花與經濟作物</td></tr>' +
    '<tr><td>Lv.7–9</td><td>進階建設、星海相關內容入口</td><td>衝圖鑑與限時活動</td></tr>' +
    '<tr><td>更高</td><td>完整星球自訂、後期成就與套裝</td><td>對照「桃逃圖鑑」補齊收集</td></tr>' +
    '</tbody></table></div></div>';

  const el = $('#guideContent');
  if (el) {
    el.innerHTML =
      '<details class="guide-collapse-block panel" id="guideNewbieAnchor" open style="scroll-margin-top:100px">' +
        '<summary class="guide-sum">🧭 新手開荒攻略（新手開荒地）<span class="collapse-hint">點擊展開／收合</span></summary>' +
        '<div class="collapse-body">' + newbie + '</div>' +
      '</details>' +
      '<details class="guide-collapse-block panel" id="guideTipsAnchor" open style="scroll-margin-top:100px;margin-top:12px">' +
        '<summary class="guide-sum">💡 桃告訴你：冷・溫・熱知識<span class="collapse-hint">點擊展開／收合</span></summary>' +
        '<div class="collapse-body">' + tipsHTML + '</div>' +
      '</details>' +
      '<details class="guide-collapse-block panel" id="guideEscapeAnchor" open style="scroll-margin-top:100px;margin-top:12px">' +
        '<summary class="guide-sum">🙈 桃避可恥但有用（逃課攻略）<span class="collapse-hint">點擊展開／收合</span></summary>' +
        '<div class="collapse-body">' + escape + '</div>' +
      '</details>' +
      '<details class="guide-collapse-block panel" id="lukaGrowthPanelWrap" open style="scroll-margin-top:100px;margin-top:12px">' +
        '<summary class="guide-sum">🌳 星球成長・露卡樹等級獎勵<span class="collapse-hint">點擊展開／收合</span></summary>' +
        '<div class="collapse-body">' + lukaHTML + '</div>' +
      '</details>';
  }
  // sticky nav visibility（nav 已移出 view，需在攻略分頁顯示）
  const sticky = document.getElementById('guideStickyNav');
  if (sticky) {
    const on = !!(state && state.activeTab === 'guide');
    sticky.hidden = !on;
    if (on) sticky.removeAttribute('hidden');
    else sticky.setAttribute('hidden', '');
  }
}


function wikiCats(){
  const counts = countBy(DB.wiki, w => w.category);
  return ['全部'].concat(Object.keys(WIKI_CAT_COUNTS)).map(cat =>
    chip(cat + (cat === '全部' ? '' : ''), VIEW.wiki.cat === cat, 'wiki.cat', cat, cat === '全部' ? DB.wiki.length : (counts[cat] || 0))
  ).join('');
}
function renderWikiDevice(){
  const panel = $('#wikiDevicePanel');
  panel.hidden = false;
  if (VIEW.wiki.device === 'phone'){
    panel.innerHTML = '<b>📱 手機操作：</b>左側虛擬搖桿移動，右側滑動轉視角；雙指縮放地圖；長按物品可查看名稱。拍照模式在右上角，點擊快門即可保存。';
  } else {
    panel.innerHTML = '<b>🖥️ 電腦操作：</b>WASD 移動、滑鼠轉視角、Shift 衝刺、E 互動、F 拍照、M 開地圖。Esc 可關閉當前介面。';
  }
}
function renderWiki(){
  $('#wikiCats').innerHTML = wikiCats();
  $$('#wikiDevice .chip').forEach(b => b.classList.toggle('active', b.dataset.device === VIEW.wiki.device));
  renderWikiDevice();
  const q = ($('#wikiSearch').value || '').trim().toLowerCase();
  let list = DB.wiki.filter(w => {
    const catOk = VIEW.wiki.cat === '全部' || w.category === VIEW.wiki.cat;
    const qOk = !q || (w.name + ' ' + w.category + ' ' + w.desc + ' ' + w.obtain + ' ' + w.use).toLowerCase().includes(q);
    return catOk && qOk;
  });
  $('#wikiTotal').textContent = list.length;
  const visible = list.slice(0, VIEW.wiki.page);
  $('#wikiGrid').innerHTML = visible.length ? visible.map(w =>
    '<article class="card wiki-card" data-id="' + esc(w.id) + '">' +
      (w.kind ? '<span class="wiki-kind">' + esc(w.kind) + '</span>' : '') +
      '<h3>📖 ' + esc(w.name) + '</h3>' +
      '<div class="sub">' + esc(w.category) + '</div>' +
      '<div class="kv"><span>怎麼取得</span><b>' + esc(w.obtain) + '</b></div>' +
      '<div class="kv"><span>可以用來</span><b>' + esc(w.use) + '</b></div>' +
      (w.note ? '<div class="desc">' + esc(w.note) + '</div>' : '') +
    '</article>'
  ).join('') : emptyBox('沒有符合的百科條目，換個關鍵字試試。');
  $('#wikiMore').innerHTML = pageButtons(list, VIEW.wiki.page, 'wiki');
}

// ---------- 兌換碼 ----------
function parseDate(str){
  if (!str || str.includes('未公布')) return null;
  const normalized = str.replace(/\./g, '/').replace(/\s+/g, ' ').replace(/\s*前\s*$/, '').trim();
  const d = new Date(normalized.replace('/', '-').replace('/', '-'));
  return isNaN(d.getTime()) ? null : d;
}
function expiryLabel(str){
  const d = parseDate(str);
  if (!d) return '期限未公布';
  const now = new Date();
  const diff = d.getTime() - now.getTime();
  if (diff <= 0) return '已過期';
  const days = Math.ceil(diff / 86400000);
  return str.replace(/\s*前\s*$/, '') + ' 前（剩 ' + days + ' 天）';
}
function renderCodes(){
  if (!VIEW.codes) VIEW.codes = { server: 'intl' };
  const isCN = VIEW.codes.server === 'cn';
  const tabs = $('#codeServerTabs');
  if (tabs){
    tabs.querySelectorAll('[data-code-server]').forEach(b => {
      b.classList.toggle('active', (b.getAttribute('data-code-server') || b.dataset.codeServer) === VIEW.codes.server);
    });
  }

  // Dual independent modules: reorder + dim inactive server
  const intlMod = document.getElementById('intlCodeModule');
  const cnMod = document.getElementById('cnCodeModule');
  if (intlMod && cnMod){
    if (isCN){
      cnMod.style.order = '1';
      intlMod.style.order = '2';
      cnMod.classList.remove('server-dimmed');
      intlMod.classList.add('server-dimmed');
    } else {
      intlMod.style.order = '1';
      cnMod.style.order = '2';
      intlMod.classList.remove('server-dimmed');
      cnMod.classList.add('server-dimmed');
    }
  }

  const claimedIntl = (DB.codes || []).filter(c => state.codes[c.id]).length;
  const claimedCN = (DB.codesCN || []).filter(c => state.codes[c.id]).length;
  const sumEl = $('#codeSummary');
  if (sumEl){
    if (isCN){
      sumEl.innerHTML = '🇨🇳 國服兌換碼 <b>' + (DB.codesCN || []).length + '</b> 組（已標記 <b>' + claimedCN + '</b>）。國際服序號與此不通用。';
    } else {
      sumEl.innerHTML = '🌍 國際服 / 台港澳服 <b>' + (DB.codes || []).length + '</b> 組、已領取 <b>' + claimedIntl + '</b> 組。最後核對：2026-12-26。';
    }
  }

  // Always render both grids so order swap keeps content visible
  const cnWrap = $('#cnCodeGrid');
  if (cnWrap){
    cnWrap.innerHTML = (DB.codesCN || []).map(c => {
      const isClaimed = !!state.codes[c.id];
      // Avoid third-party site names on frontend; keep generic source labels
      const src = String(c.source || '國服活動').replace(/TapTap|Bilibili|B站|米遊社|好遊快爆|微博|4399/gi, '官方／社群');
      const note = String(c.note || '國服專用，以遊戲內郵件為準。').replace(/TapTap|Bilibili|B站|米遊社|好遊快爆|微博|4399/gi, '官方／社群');
      const redeemUrl = 'https://hoyoverse.com?code=' + encodeURIComponent(c.code);
      const codeLink = '<a href="' + redeemUrl + '" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline;text-underline-offset:2px">' + esc(c.code) + '</a>';
      return '<article class="card" data-id="' + esc(c.id) + '"' + (isClaimed ? ' style="opacity:.72"' : '') + '>' +
        '<h3>🇨🇳 ' + codeLink + '</h3>' +
        '<div class="desc">' + esc(note) + '</div>' +
        '<div class="kv"><span>期限</span><b>' + esc(c.expiry || '以公告為準') + '</b></div>' +
        '<div class="card-actions">' +
          '<button class="mini-btn" type="button" data-copy-code="' + esc(c.id) + '">📋 一鍵複製</button>' +
          '<button class="mini-btn" type="button" data-claim-code="' + esc(c.id) + '">' + (isClaimed ? '✓ 已領取' : '標記已領取') + '</button>' +
        '</div></article>';
    }).join('') || emptyBox('目前沒有國服碼。');
  }

  const codeGrid = $('#codeGrid');
  if (codeGrid){
    const isCodeExpired = function(c){
      try {
        if (c.available === false) return true;
        const d = parseDate(c.expiry);
        if (!d) return false;
        return d.getTime() <= Date.now();
      } catch(e){ return false; }
    };
    const list = (DB.codes || []).slice().sort(function(a,b){
      const ae = isCodeExpired(a) ? 1 : 0;
      const be = isCodeExpired(b) ? 1 : 0;
      if (ae !== be) return ae - be;
      // keep relative order otherwise
      return 0;
    });
    codeGrid.innerHTML = list.map(c => {
      const isClaimed = !!state.codes[c.id];
      const expired = isCodeExpired(c);
      const redeemUrl = 'https://hoyoverse.com?code=' + encodeURIComponent(c.code);
      const codeLink = '<a href="' + redeemUrl + '" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline;text-underline-offset:2px">' + esc(c.code) + '</a>';
      // 過期卡不顯示「新」角標
      const newBadge = (!expired && c.isNew) ? '<span class="code-new-badge">🍑 新</span>' : '';
      const expText = expiryLabel(c.expiry);
      const expHtml = expired
        ? '<span class="code-expired-text">' + esc(expText) + '</span>'
        : esc(expText);
      const statusBadge = expired ? '<span class="code-expired-badge">已過期</span>' : '';
      return '<article class="card' + (expired ? ' code-card-expired' : '') + '" data-id="' + esc(c.id) + '" style="position:relative;overflow:visible' + (isClaimed ? ';opacity:.72' : '') + '">' +
        newBadge + statusBadge +
        '<h3>🎟️ ' + codeLink + '</h3>' +
        (c.rewards && c.rewards.length
          ? '<div class="tags" style="margin-top:6px">' + c.rewards.map(r => tag((r.icon || '🎁') + ' ' + r.name + ' ×' + r.qty, 'gold')).join('') + '</div>'
          : '<div class="desc">' + esc(c.note || '兌換後在遊戲內郵件箱領取獎勵。') + '</div>') +
        '<div class="kv" style="margin-top:7px"><span>期限</span><b>' + expHtml + '</b></div>' +
        '<div class="kv"><span>來源</span><b>' + esc(c.source || '玩家整理') + '</b></div>' +
        '<div class="card-actions">' +
          '<button class="mini-btn" type="button" data-copy-code="' + esc(c.id) + '">📋 一鍵複製</button>' +
          '<button class="mini-btn" type="button" data-claim-code="' + esc(c.id) + '">' + (isClaimed ? '✅ 已領取' : '標記已領取') + '</button>' +
          (c.custom ? '<button class="mini-btn danger" type="button" data-del-custom="' + esc(c.id) + '">刪除</button>' : '') +
        '</div></article>';
    }).join('');
  }
}

// ---------- 活動 ----------
function renderSnowGuideHTML(){
  return '<div class="snow-guide" id="snowGuideRoot">' +
    '<div class="panel" id="snowGuideTop">' +
      '<div class="panel-title">❄️ 沐雪季・冬日得閒時 · 活動時間與季末提醒</div>' +
      '<p style="margin:8px 0 6px;font-size:0.8125rem;line-height:1.7"><b>開放時間：</b>2026/12/11 06:00 ～ 2027/02/22 05:59（UTC+8，共約 73 天）。</p>' +
      '<p style="margin:0 0 8px;font-size:0.8125rem;line-height:1.7"><b>參與條件：</b>完成前置「初見星海旅行」任務（最快遊玩第 2 天可達成）後自動解鎖。</p>' +
      '<ul class="snow-guide-list">' +
        '<li><span class="warn-line">限定友鄰入住期限</span>：必須在活動結束前於星海與鶴玉、綿朵莉、熱貝爾分別<strong>相遇兩次</strong>並將<strong>親密度提升至 2 級以上</strong>，才能邀請回自家星球定居；一旦季末奇季星球離開，未達標便無法再受邀入住。</li>' +
        '<li><span class="warn-line">紀念禮兌換截止</span>：季末結束後「紀念禮」與「奇遇紀念禮」將關閉兌換，未用完的「雪泉阿奇寶」會自動轉化為一般「足跡」；未送出的雙人副卡則會退還「星果」（普通副卡 400、奇遇副卡 700）。</li>' +
        '<li><span class="warn-line">星海地圖保留</span>：季節結束後「沐雪季星海（禾夏 H84 區）」依然會常駐保留，不怕絕版漏拿基礎特產。</li>' +
      '</ul>' +
    '</div>' +
    '<div class="panel">' +
      '<div class="panel-title">✅ 沐雪季每日必做清單</div>' +
      '<ul class="snow-guide-list">' +
        '<li><b>① 解完「每日足跡」4 項任務</b>：每天刷新 4 個雪季日常（如堆雪人、拜訪友鄰、星海採集、贈禮等），領取「雪泉阿奇寶」（有買旅行季卡每日額外多拿 1 個）。</li>' +
        '<li><b>② 交付「雪泉阿奇寶」推進紀念禮</b>：將當天拿到的阿奇寶送給鶴玉、綿朵莉或熱貝爾，持續推進 0/72 階獎勵進度。</li>' +
        '<li><b>③ 清掃自家星球「冬季小雪堆」</b>：季節期間每天在星球上會刷新小雪堆，清掃可收集「冰晶」用來兌換冬季限定家具。</li>' +
        '<li><b>④ 買滿每日 3 個星錨＆探索雪嶼</b>：在「絡米星聯」買滿每日 3 個星錨（持有上限 10 個），前往沐雪季星海推動友鄰相遇次數、採集三色冰凌花並蒐集 48 種限定生物。</li>' +
      '</ul>' +
      '<div class="snow-guide-actions"><button type="button" class="btn small" data-action="goto-snow-daily">前往蜜桃社畜打卡鐘 ➔</button></div>' +
    '</div>' +
    '<div class="panel">' +
      '<div class="panel-title">💌 三大限定友鄰</div>' +
      '<div class="snow-npc-grid">' +
        '<div class="snow-npc-card"><h4>♨️ 鶴玉（溫泉館老闆）</h4><p>負責經營古風溫泉館，擅長養生茶道與作物照料；喜歡古風裝飾，可解鎖專屬溫泉互動。</p><button type="button" class="mini-btn" data-action="goto-npc" data-npc-name="鶴玉">前往NPC詳細卡片 ➔</button></div>' +
        '<div class="snow-npc-card"><h4>🐑 綿朵莉（玩偶設計師）</h4><p>擅長手作編織與園藝；親密度達 2 級後可用多餘家具創想卡兌換手工玩偶（每日限換 1 個）。</p><button type="button" class="mini-btn" data-action="goto-npc" data-npc-name="綿朵莉">前往NPC詳細卡片 ➔</button></div>' +
        '<div class="snow-npc-card"><h4>🐺 熱貝爾（寶石小匠）</h4><p>擅長採礦與礦脈勘探；每日可玩猜石頭小遊戲拿流金石，親密度 6 級後能加速家園礦點刷新。</p><button type="button" class="mini-btn" data-action="goto-npc" data-npc-name="熱貝爾">前往NPC詳細卡片 ➔</button></div>' +
      '</div>' +
    '</div>' +
    '<div class="panel">' +
      '<div class="panel-title">🧭 核心玩法指南（對應遊戲介面五大入口）</div>' +
      '<ul class="snow-guide-list">' +
        '<li><b>每日足跡（每日 4 項任務）</b>：每天刷新 4 個雪季日常任務，完成可獲得「雪泉阿奇寶」。<br><b>實用技巧：</b>堆雪人時將小雪球輕放疊起可合成大雪人；記得先解每日足跡拿阿奇寶，再去找三位友鄰推進進度。</li>' +
        '<li><b>紀念禮（進度 0/72）</b>：將「雪泉阿奇寶」贈送給鶴玉、綿朵莉或熱貝爾，可累積各自進度（3 位共 72 階獎勵），兌換冬季限定服裝、家具藍圖（「不知寒梅」、「螢雪岩」、「毛絨偶憩」系列）與專屬互動動作。零氪玩家只要勤解每日足跡就能拿滿基礎免費線獎勵。</li>' +
        '<li><b>📖 沐雪季故事（冬日故事上卷、下卷）完整解鎖與推進攻略</b><br><b>前置解鎖門檻：</b>必須先完成主線備忘「初次星海旅行」，並在自家星球建好「星球車站」，隨後在活動介面領取莫白贈送的「有名溫泉券」，搭乘列車前往專屬場景「雪泉星球」才能正式開啟故事線。<br><b>故事・上卷（第 1 卷，2026/12/16 06:00 正式開放）：</b>開季後第 4 天解鎖上卷劇情。進入雪泉星球後，依劇情指引與三位限定友鄰（鶴玉、綿朵莉、熱貝爾）互動，完成指定季節任務、採集雪季素材與推進事件解鎖章節進度，過程中可收集專屬「章節紀念照片」與角色引言。<br><b>故事・下卷（後續章節，隨階段解鎖）：</b>採時間分段解鎖制（故事介面內會顯示下一卷開放倒數）。全數通關後可獲得大量紀念代幣與露芽，並解鎖「奇蹟星鈴」兌換資格以及完整冬季溫泉紀念合照。<br><b>防卡關提醒：</b>若故事進度無法往下推進，請先檢查當天「每日足跡」是否已解完，或確認是否還有未交付的友鄰見面任務與特定雪季採集物。</li>' +
        '<li><b>沐雪季星海（禾夏 H84 區）</b>：從禾夏星海地圖邊緣的「沐雪星門」進入，內含 12 座雪景星嶼、14 顆漂流星與 48 種當季限定生物（集齊 48 種可領限定家具「萬象之書」與稱號「風雨無阻的探索者」）。' +
          '<div class="snow-guide-actions"><button type="button" class="btn ghost small" data-action="goto-flower-breed">查看冰凌花雜交配方 ➔</button></div></li>' +
        '<li><b>旅行季卡選購指南</b>：分為免費線、一般「旅行季卡」與進階「奇遇旅行季卡」（奇遇版額外贈送 300 露芽、30 個雪泉阿奇寶、稱號「此時無事小神仙」，並能解鎖粉調「雪泉溫泉水」露卡果實、「霜華圓舞曲手杖」與「照雪棲梅溫泉池」等大獎）。若買雙人版季卡，記得在 24 小時內將副卡送出給好友（超時未領會自動退回背包）。</li>' +
      '</ul>' +
    '</div>' +
    '<div class="panel">' +
      '<div class="panel-title">⚠️ 沐雪季開荒避坑與高效率攻略</div>' +
      '<ul class="snow-guide-list">' +
        '<li><b>星錨規劃：</b>優先用星錨開滿 8 座一階雪嶼，才能解鎖 4 座二階隱藏雪嶼（如霜夜微風之嶼、雪原嶼等）。</li>' +
        '<li><b>星嶼採集順序：</b>進入雪嶼先挖樹與採花草（扣除生態值較少），最後再敲石頭，最大化單次登島收益。</li>' +
        '<li><b>多餘創想卡別丟：</b>活動期間抽到重複的家具創想卡，可留著找綿朵莉兌換每日手工玩偶。</li>' +
      '</ul>' +
    '</div>' +
    '<div class="panel">' +
      '<div class="panel-title">🔔 星禮節・冬季聖誕限定活動詳細流程（12/16 ～ 12/28）</div>' +
      '<p style="margin:8px 0 10px;font-size:0.8125rem;line-height:1.7"><b>活動時間：</b>2026/12/16 06:00 ～ 2026/12/28 05:59（伺服器時間），總計為期 12 天。</p>' +
      '<ul class="snow-guide-list">' +
        '<li><b>階段一｜星禮鈴鐺打氣球（12/16 活動首日開放）</b>：活動期間，自家星球的天空會定時飄過「星禮氣球」，地面則會刷新掉落「星禮鈴鐺」。每天記得繞行自家星球一圈撿起鈴鐺，拿起鈴鐺瞄準空中的星禮氣球投擲，擊破氣球後會掉下包裝好的節日禮盒，拾取開啟即可獲得限定「星禮家具」與節日小禮。同期間「絡米電視購」也會限時上架整套的「星禮家具套組」與「星禮服飾套裝」，想湊齊全套聖誕佈置的玩家記得定期查看商店庫存。</li>' +
        '<li><b>階段二｜星禮交換・遙寄星禮（12/20 ～ 12/25，活動第 5 天開放）</b>：前往找莫白對話，了解「星禮交換」的跨星球送禮規則。在自家星球抬頭觀星，等待天空中出現閃亮的「禮物星」並將其鎖定，選擇一份要送出的禮物、寫下給陌生種星人的祝福語，即可執行「遙寄星禮」。重要提醒：禮物與祝福語一旦送出便無法撤回或修改，送出前請先確認背包物品；寄出完成後，一定要記得向莫白領取「星禮交換襪」並親手掛在家中牆壁上，否則聖誕節當天會無法接收回禮。</li>' +
        '<li><b>階段三｜星禮前夜與領取聖誕回禮（12/24 ～ 12/28，活動第 9～10 天開放）</b>：在星禮節前夜（活動第 9～10 天）先找莫白對話，可觸發並了解星禮前夜的節日劇情細節。12/25 星禮節當天起，回到家中點擊牆上掛好的「星禮交換襪」，即可拆開其他玩家寄來的驚喜回禮；最後別忘了再找莫白對話一次，即可免費學會「星禮節限定節日菜譜」。</li>' +
      '</ul>' +
    '</div>' +
  '</div>';
}
function renderEvents(){
  if (!VIEW.events) VIEW.events = { sub: 'official' };
  const sub = VIEW.events.sub || 'official';
  document.querySelectorAll('#eventSubtabs .subtab').forEach(function(b){
    b.classList.toggle('active', (b.getAttribute('data-event-sub') || '') === sub);
  });
  const grid = $('#eventGrid');
  const snow = $('#snowEventGrid');
  if (sub === 'snow') {
    if (grid){
      grid.hidden = true;
      grid.setAttribute('hidden', '');
      grid.style.display = 'none';
      grid.innerHTML = '';
    }
    if (snow){
      snow.hidden = false;
      snow.removeAttribute('hidden');
      snow.style.display = 'block';
      snow.className = '';
      const snowList = (DB.events || []).filter(function(e){ return e.cat === 'snow'; });
      const cardsHtml = snowList.length
        ? '<div class="grid" style="margin-bottom:18px">' + snowList.map(function(e){
            return '<article class="card event-card" data-skip-decorate="1" data-id="' + esc(e.id) + '">' +
              '<h3>' + esc(e.name) + '</h3>' +
              '<div class="sub">' + esc(e.date || '') + ' · <span class="tag">' + esc(e.status || '奇季限定') + '</span></div>' +
              '<div class="kv"><span>活動期間</span><b>' + esc(e.date || '待補充') + '</b></div>' +
              '<div class="kv"><span>活動獎勵</span><b>' + esc(e.reward || '待補充') + '</b></div>' +
              '<div class="kv"><span>參與／兌換方式</span><b>' + esc(e.how || e.desc || '待補充') + '</b></div>' +
              '<div class="desc"><b>活動說明</b><br>' + esc(e.desc || '') + '</div>' +
            '</article>';
          }).join('') + '</div>'
        : '';
      snow.innerHTML = cardsHtml + renderSnowGuideHTML();
    }
    return;
  }
  const list = (DB.events || []).filter(function(e){ return e.cat !== 'snow'; });
  const html = list.map(function(e){
    return '<article class="card event-card" data-skip-decorate="1" data-id="' + esc(e.id) + '">' +
      '<h3>📣 ' + esc(e.name) + '</h3>' +
      '<div class="sub">' + esc(e.date || '') + ' · <span class="tag">' + esc(e.status || '') + '</span></div>' +
      '<div class="kv"><span>活動期間</span><b>' + esc(e.date || '待補充') + '</b></div>' +
      '<div class="kv"><span>活動獎勵</span><b>' + esc(e.reward || '待補充') + '</b></div>' +
      '<div class="kv"><span>參與／兌換方式</span><b>' + esc(e.how || e.desc || '待補充') + '</b></div>' +
      '<div class="desc"><b>活動說明</b><br>' + esc(e.desc || '') + '</div>' +
    '</article>';
  }).join('') || emptyBox('目前沒有官方活動資料。');
  if (grid){
    grid.hidden = false;
    grid.removeAttribute('hidden');
    grid.style.display = '';
    grid.innerHTML = html;
  }
  if (snow){
    snow.hidden = true;
    snow.setAttribute('hidden', '');
    snow.style.display = 'none';
    snow.innerHTML = '';
  }
}



// ---------- 食譜 ----------
function recipeMatches(){
  var rawQ = '';
  try {
    var el = document.getElementById('recipe-local-search-input') || document.getElementById('recipeSearch');
    rawQ = el ? String(el.value || '') : '';
  } catch(_e){ rawQ = ''; }
  var q = rawQ.trim().toLowerCase();
  // 簡繁雙向
  var pairs = [
    ['魚','鱼'],['壺','壶'],['龍','龙'],['蝦','虾'],['貝','贝'],['鮮','鲜'],['湯','汤'],
    ['飯','饭'],['麵','面'],['餃','饺'],['餅','饼'],['鍋','锅'],['爐','炉'],['醬','酱'],
    ['籠','笼'],['蔥','葱'],['蘿','萝'],['蔔','卜'],['鵝','鹅'],['鴨','鸭'],['雞','鸡'],
    ['豬','猪'],['鹽','盐'],['壽','寿'],['絲','丝'],['裡','里'],['萬','万'],['與','与'],
    ['為','为'],['這','这'],['個','个'],['來','来'],['時','时'],['過','过'],['還','还'],
    ['會','会'],['說','说'],['對','对'],['從','从'],['開','开'],['關','关'],['門','门'],
    ['東','东'],['西','西'],['南','南'],['北','北'],['米','米'],['香','香'],['果','果']
  ];
  function toBoth(s){
    s = String(s == null ? '' : s);
    var a = s, b = s, i, t, simp;
    for (i = 0; i < pairs.length; i++){
      t = pairs[i][0]; simp = pairs[i][1];
      if (t !== simp){
        a = a.split(simp).join(t);
        b = b.split(t).join(simp);
      }
    }
    return (a + ' ' + b).toLowerCase();
  }
  var qParts = q ? q.split(/\s+/).filter(Boolean) : [];
  var list = DB.recipes || [];
  return list.filter(function(r){
    try {
      if (!r) return false;
      var V = (typeof VIEW !== 'undefined' && VIEW.recipes) ? VIEW.recipes : {};
      if (V.tool && V.tool !== '全部' && String(r.tool || '') !== String(V.tool)) return false;
      if (V.cat && V.cat !== '全部' && String(r.cat || '') !== String(V.cat)) return false;
      if (V.lv && V.lv !== '不限' && String(r.lv == null ? '' : r.lv) !== String(V.lv)) return false;
      if (V.effect && V.effect !== '全部' && String(r.effect || '') !== String(V.effect)) return false;
      if (V.rank && String(r.rank || '') !== String(V.rank)) return false;
      if (V.tags && V.tags.size){
        var tagsArr = Array.isArray(r.tags) ? r.tags : [];
        var miss = false;
        V.tags.forEach(function(t){ if (tagsArr.indexOf(t) < 0) miss = true; });
        if (miss) return false;
      }
      if (qParts.length){
        var matsStr = '';
        try {
          if (Array.isArray(r.mats)) {
            matsStr = r.mats.map(function(m){
              if (!m) return '';
              if (typeof m === 'string') return m;
              return String(m.name || m.item || '');
            }).join(' ');
          } else {
            matsStr = String(r.mats || '');
          }
        } catch(_m){ matsStr = ''; }
        var tagsStr = '';
        try { tagsStr = Array.isArray(r.tags) ? r.tags.join(' ') : String(r.tags || ''); } catch(_t){ tagsStr = ''; }
        var hay = [
          r.name, r.tool, r.cat, r.effect, r.taste, r.style, r.desc, r.obtain, r.note, r.source,
          tagsStr, matsStr
        ].map(function(x){ return String(x == null ? '' : x); }).join(' ');
        var hayL = hay.toLowerCase();
        var hayBoth = toBoth(hay);
        for (var i = 0; i < qParts.length; i++){
          var part = qParts[i];
          if (!part) continue;
          if (hayL.indexOf(part) >= 0) continue;
          var flipped = toBoth(part);
          var hit = false;
          var pf = flipped.split(/\s+/);
          for (var j = 0; j < pf.length; j++){
            if (pf[j] && hayBoth.indexOf(pf[j]) >= 0){ hit = true; break; }
          }
          if (!hit) return false;
        }
      }
      return true;
    } catch (err) {
      return false;
    }
  });
}

function renderRecipeFilters(){
  const toolCounts = countBy(DB.recipes, r => r.tool);
  const catCounts = countBy(DB.recipes, r => r.cat);
  const effectCounts = countBy(DB.recipes, r => r.effect);
  const tagCounts = {};
  DB.recipes.forEach(r => (r.tags || []).forEach(t => { tagCounts[t] = (tagCounts[t] || 0) + 1; }));
  $('#recipeTools').innerHTML =
    chip('全部', VIEW.recipes.tool === '全部', 'recipes.tool', '全部', DB.recipes.filter(r => r.tool).length) +
    ['煮鍋','烤箱','榨汁機','料理台'].filter(t => (toolCounts[t] || 0) > 0).map(t => chip(t, VIEW.recipes.tool === t, 'recipes.tool', t, toolCounts[t] || 0)).join('');
  $('#recipeCats').innerHTML =
    chip('全部', VIEW.recipes.cat === '全部', 'recipes.cat', '全部', DB.recipes.filter(r => r.cat).length) +
    ['簡單','招牌','宴客','秘製','什錦'].filter(c => (catCounts[c] || 0) > 0).map(c => chip(c, VIEW.recipes.cat === c, 'recipes.cat', c, catCounts[c] || 0)).join('');
  $('#recipeLevels').innerHTML =
    chip('不限', VIEW.recipes.lv === '不限', 'recipes.lv', '不限') +
    Array.from({length:9}, (_, i) => i + 1).filter(n => DB.recipes.some(r => r.lv === n)).map(n => chip('Lv.' + n, String(VIEW.recipes.lv) === String(n), 'recipes.lv', String(n), DB.recipes.filter(r => r.lv === n).length)).join('');
  $('#recipeEffects').innerHTML =
    chip('全部', VIEW.recipes.effect === '全部', 'recipes.effect', '全部') +
    ['大力敲伐','大力播灑','快速翻土','輕盈潛行','釣魚之力','快樂傳遞'].filter(e => (effectCounts[e] || 0) > 0).map(e => chip(e, VIEW.recipes.effect === e, 'recipes.effect', e, effectCounts[e] || 0)).join('');
  // ===== 我有材料：四大分類獨立收合 + 總控連動 =====
  if (!VIEW.recipes.ingCatOpen) VIEW.recipes.ingCatOpen = { veg:false, fruit:false, sea:false, other:false };
  const allTagsSorted = Object.keys(tagCounts).filter(t => (tagCounts[t] || 0) > 0)
    .sort((a, b) => tagCounts[b] - tagCounts[a]);
  const CAT_DEFS = [
    { key:'veg',   icon:'🥬', title:'蔬菜與菇類',
      match: function(t){ return /蔬菜|胡蘿蔔|番茄|高麗菜|小黃瓜|黃瓜|馬鈴薯|茄子|辣椒|竹筍|大蒜|蘑菇|菇類|洋蔥|南瓜|玉米|蒜|薑|青蔬|捲心|時蔬|地瓜|芋頭|萵苣|菠菜|芹菜|綠蔬/.test(t); } },
    { key:'fruit', icon:'🍎', title:'水果與鮮花',
      match: function(t){ return /水果|蘋果|芒果|鳳梨|草莓|甜瓜|藍莓|鮮花|花|黃色水果|紅色水果|綠色水果|奇異果|櫻桃|火龍果|葡萄|柑橘|檸檬|百香|藍莓|桃|莓|瓜|果/.test(t) && !/蔬果或|魚|蝦|貝|肉|奶|蛋|麥|米|穀/.test(t); } },
    { key:'sea',   icon:'🦐', title:'海鮮與魚類',
      match: function(t){ return /魚類|海鮮|龍蝦|蝦|蟹|貝類|淡水魚|海魚|海膽|章魚|烏賊|蛤|蠔|蠔|寄居|對蝦|蝦蛄|梭子蟹|海帶|水產|魚/.test(t); } },
    { key:'other', icon:'🌾', title:'穀物、肉蛋奶與其他',
      match: function(t){ return true; } }
  ];
  const used = new Set();
  const catLists = CAT_DEFS.map(function(def){
    const list = allTagsSorted.filter(function(t){
      if (used.has(t)) return false;
      if (def.key === 'other') return true;
      if (def.match(t)) { used.add(t); return true; }
      return false;
    });
    if (def.key === 'other') list.forEach(function(t){ used.add(t); });
    return { def: def, tags: list };
  });
  const PREVIEW = 6;
  let collapsedRemain = 0;
  let allExpanded = true;
  const catHtml = catLists.map(function(c){
    const open = !!(VIEW.recipes.ingCatOpen[c.def.key]);
    if (!open) allExpanded = false;
    const preview = c.tags.slice(0, PREVIEW);
    const rest = c.tags.slice(PREVIEW);
    if (!open) collapsedRemain += rest.length;
    const chipBtn = function(t){
      const on = VIEW.recipes.tags.has(t);
      return '<button class="chip' + (on ? ' active' : '') + '" type="button" data-k="recipes.tag" data-v="' + esc(t) + '">' + esc(L(t)) + ' <b>' + (tagCounts[t] || 0) + '</b></button>';
    };
    const headChips = preview.map(chipBtn).join('');
    const restChips = rest.map(chipBtn).join('');
    const toggleLabel = open ? '收合 ▲' : ('展開 ▼' + (rest.length ? ' <b>(' + rest.length + ')</b>' : ''));
    return '<div class="ing-cat-row" data-ing-cat="' + c.def.key + '" style="display:flex;flex-wrap:wrap;align-items:center;gap:6px">' +
      '<span style="font-weight:800;font-size:0.8125rem;color:var(--purple);min-width:7.5rem">' + c.def.icon + ' ' + c.def.title + '</span>' +
      '<button type="button" class="chip status ing-cat-toggle" data-action="toggle-ing-cat" data-ing-cat="' + c.def.key + '" style="color:#5b3a82;background:linear-gradient(180deg,#f3e8ff,#ede4ff);border:1px solid rgba(124,58,237,.35);font-weight:800;padding:4px 10px;font-size:0.75rem">' + toggleLabel + '</button>' +
      '<div class="chips" style="display:contents">' + headChips + '</div>' +
      '<div class="chips ing-cat-rest" data-ing-cat-rest="' + c.def.key + '" style="display:' + (open ? 'contents' : 'none') + '">' + restChips + '</div>' +
    '</div>';
  }).join('');
  const byCat = document.getElementById('recipeIngredientsByCat');
  if (byCat) byCat.innerHTML = catHtml || '<span style="color:var(--muted);font-size:0.75rem">目前尚無已核對的材料分類。</span>';
  // legacy hidden container
  const legacy = document.getElementById('recipeIngredients');
  if (legacy) legacy.innerHTML = '';
  const moreEl = document.getElementById('recipeMoreIngredients');
  if (moreEl) { moreEl.innerHTML = ''; moreEl.hidden = true; moreEl.style.display = 'none'; }
  const allBtn = document.getElementById('toggleAllIngredientsBtn') || document.querySelector('#recipeMoreWrap [data-action="toggle-all-ingredients"]');
  if (allBtn) {
    if (allExpanded) {
      allBtn.innerHTML = '收合全部食材 ▲';
      allBtn.classList.add('active');
    } else {
      allBtn.innerHTML = '展開全部食材 <b>(' + collapsedRemain + ')</b> ▼';
      allBtn.classList.remove('active');
    }
  }

  $('#recipeQuick').innerHTML =
    '<button class="chip' + (VIEW.recipes.rank === '特優' ? ' active' : '') + '" type="button" data-k="recipes.rank" data-v="特優">' + L('💜 只看特優（紫）') + '</button>' +
    '<button class="chip' + (VIEW.recipes.rank === '頂級' ? ' active' : '') + '" type="button" data-k="recipes.rank" data-v="頂級">' + L('💛 只看頂級（金）') + '</button>' +
    '<button class="chip" type="button" data-action="recipe-random">' + L('🎲 隨機推薦料理') + '</button>';
}
function recipeCard(r){
  const T = (k, fb) => { const s = t(k); return (s && s !== k) ? s : fb; };
  const hasMats = (r.mats || []).length > 0;
  const pending = '<span class="pending">' + T('card.pending', '資料待補充') + '</span>';
  const effTxt = r.effectDetail || r.effect || '';
  const catTxt = r.cat ? T('cat.' + r.cat, r.cat) : '';
  const styleTxt = r.style || '';
  const subParts = [
    r.tool ? T('kind.' + r.tool, r.tool) : '',
    catTxt,
    styleTxt,
    r.region ? (r.region + '風味') : ''
  ].filter(Boolean);
  const matHtml = hasMats
    ? r.mats.map(m => '<span class="wiki-tag" data-entity-name="' + esc(m.name) + '" title="查食材">' + esc(m.name) + '</span> ×' + (m.qty > 1 ? m.qty : 1)).join('、')
    : pending;
  const tagsMeta = [
    (r.rank && r.rank !== '普通' ? qualityTag(r.rank) : ''),
    (r.taste && r.taste !== '待補充' ? tag('調味 ' + r.taste) : ''),
    (r.isMiracle ? tag('奇蹟', 'gold') : '')
  ].filter(Boolean).join('');
  const luckHtml = (r.luck)
    ? ('<div class="kv"><span>✨ 運氣好變成</span><b><span class="wiki-tag" data-entity-name="' + esc(r.luck) + '">' + esc(r.luck) + '</span>' + (r.luckStam ? (' · 體力 ' + r.luckStam) : '') + '</b></div>')
    : '';
  const lvTxt = (r.lv != null && r.lv !== '') ? ('廚藝 ' + r.lv + ' 級') : '待補充';
  const _stam = (r.stam != null && r.stam !== '') ? r.stam : r.stamina;
  const stamTxt = (_stam != null && _stam !== '') ? ('體力 ' + _stam) : '待補充';
  const obtainTxt = r.obtain || r.source || '';
  const descTxt = r.desc || '';
  const prepBtn = '<button class="mini-btn" type="button" data-prep-add="' + esc(r.id) + '" title="加入烹飪備料計算機">＋ 備料</button>';
  return '<article class="card recipe-card' + (isCollected(r) ? ' collected' : '') + '" data-id="' + esc(r.id) + '">' +
    collectBox(r) +
    '<h3><span class="wiki-tag" data-entity-name="' + esc(r.name) + '" title="查食譜">' + esc(r.name) + '</span></h3>' +
    '<div class="sub">' + (subParts.length ? esc(subParts.join(' · ')) : (hasMats ? '' : pending)) + '</div>' +
    (tagsMeta ? '<div class="recipe-tags">' + tagsMeta + '</div>' : '') +
    '<div class="kv"><span>' + T('card.stam','恢復體力') + '</span><b>' + esc(String(stamTxt)) + '</b></div>' +
    '<div class="kv"><span>' + T('card.cookLv','廚藝等級') + '</span><b>' + esc(String(lvTxt)) + '</b></div>' +
    '<div class="kv"><span>' + T('card.flavor','調味') + '</span><b>' + esc(r.taste || '待補充') + '</b></div>' +
    '<div class="kv"><span>' + T('card.mats','所需材料') + '</span><b>' + matHtml + '</b></div>' +
    (effTxt ? '<div class="kv"><span>' + T('card.effect','特殊效果') + '</span><b>' + esc(effTxt) + '</b></div>' : '') +
    luckHtml +
    (obtainTxt ? '<div class="kv"><span>' + T('card.obtain','食譜取得') + '</span><b>' + esc(obtainTxt) + '</b></div>' : '') +
    (descTxt ? '<div class="desc">' + esc(descTxt) + '</div>' : '') +
    '<div class="card-actions">' + prepBtn + '</div>' +
    '</article>';
}

function renderPrep(){
  const items = state.prep.map(p => {
    const r = DB.recipes.find(x => x.id === p.id);
    return r ? { r, qty: p.qty } : null;
  }).filter(Boolean);
  $('#prepCount').textContent = items.reduce((n, x) => n + x.qty, 0) + ' 道';
  if (!items.length){
    $('#prepList').innerHTML = '<span style="color:var(--muted);font-size:0.75rem">還沒加入任何料理。點食譜卡片上的「＋ 備料」開始計算。</span>';
    $('#prepTotal').innerHTML = '';
    return;
  }
  $('#prepList').innerHTML = items.map(x =>
    '<span class="prep-item">' + esc(x.r.name) + ' ×' + x.qty + '<button type="button" data-prep-remove="' + esc(x.r.id) + '" aria-label="移除">✕</button></span>'
  ).join('');
  const totals = {};
  items.forEach(x => x.r.mats.forEach(m => { totals[m.name] = (totals[m.name] || 0) + m.qty * x.qty; }));
  $('#prepTotal').innerHTML = '<b style="font-size:0.75rem;color:var(--purple)">總食材：</b> ' +
    Object.keys(totals).map(k => '<span class="total-chip">' + esc(k) + ' ×' + totals[k] + '</span>').join('');
}
function renderRecipes(){
  if (VIEW.recipes && !(VIEW.recipes.tags instanceof Set)) VIEW.recipes.tags = new Set();

  renderRecipeFilters();
let list = recipeMatches();
  if (VIEW.recipes.sort){
    const [field, dir] = VIEW.recipes.sort.split('-');
    list.sort((a, b) => {
      const va = (field === 'stamina' ? a.stamina : field === 'price' ? a.price : a.lv) ?? -1;
      const vb = (field === 'stamina' ? b.stamina : field === 'price' ? b.price : b.lv) ?? -1;
      return dir === 'asc' ? va - vb : vb - va;
    });
  }
  $('#recipeCountTop').textContent = list.length;
  $('#recipeCount').textContent = list.length;
  $('#recipeGrid').innerHTML = list.slice(0, VIEW.recipes.page).map(recipeCard).join('') || emptyBox('沒有符合的料理，試著減少材料條件或換個關鍵字。');
  $('#recipeMore').innerHTML = pageButtons(list, VIEW.recipes.page, 'recipes');
  renderPrep();
}

// ---------- NPC core data (restored) ----------
const WIKI_NPCS = [
  {"name":"雲果","job":"種植家","system":"Hexia","birthday":"9月19日","loves":["外婆菜飯","竹香蘋果冰","蘋果","竹子"],"likes":["農牧裝飾","綠色","紅色","肥料","竹製","神祕料理"],"hates":["黑色","塑膠"]},
  {"name":"伊佐奇","job":"斗蟲訓練師","system":"Hexia","birthday":"7月22日","loves":["獨角仙","野趣犬屋","黃金大兜丸雕像","獨角仙米麵包"],"likes":["甲蟲","黃色","戶外布置","運動冒險","木製"],"hates":["水生生物（魚類）","優雅復古"]},
  {"name":"多傑朗","job":"制帽師","system":"Hexia","birthday":"5月2日","loves":["冬蟲夏草煲","牧流雲製帽箱"],"likes":["紅色","橘色","浪漫幻想","藤草","含海鮮","燒烤","帽子"],"hates":["甲蟲","金屬"]},
  {"name":"蠻蠻","job":"武打演員","system":"Hexia","birthday":"2月22日","loves":["桃林俠風木人樁","桃林俠風梅花樁","專業放映機"],"likes":["黑色","白色","含水果","拖鞋"],"hates":["淺黃資源回收箱","辣椒"]},
  {"name":"薩飛里","job":"探險向導","system":"Taffeh","birthday":"8月8日","loves":["拾穗麥草堆","黃花仙人球盆栽","手作虎斑貓玩偶","驕陽橙運動鞋","落日原風滾草"],"likes":["燒烤","棕色","藤草"],"hates":["果蔬沙拉","浴缸","飲品"]},
  {"name":"哈佩諾","job":"星海巡查員","system":"Taffeh","birthday":"12月7日","loves":["泊光啟航氛圍燈","卡拉紅醬燉肉","泊光充能書櫃","有電充電樁"],"likes":["彩色","燉煮料理","木製","眼鏡"],"hates":["筆記型電腦","玻璃"]},
  {"name":"緹卡","job":"農學生","system":"Taffeh","birthday":"8月16日","loves":["酪梨","時尚黑貓眼墨鏡","百果甜甜圈","果果樂實驗箱"],"likes":["毛線","木製","綠色","水果","農牧裝飾","含水果"],"hates":["雜草","學術用品"]},
  {"name":"熱貝爾","job":"寶石小匠","system":"Norvan","birthday":"2月9日","loves":["流金石","轟炸大菇肉"],"likes":["綠色","石製","青色","葷菜","冰箱"],"hates":["素菜","優雅復古","塑膠"]},
  {"name":"綿朵莉","job":"玩偶設計師","system":"Norvan","birthday":"7月5日","loves":["雜草","眠月睡袍","雲朵小餅乾","絨毛天空玩偶"],"likes":["玩偶","藍色","白色","連身裙","含番茄","鮮花"],"hates":["金屬","海岸生物","含海鮮"]},
  {"name":"鶴玉","job":"温泉館老板","system":"Hexia","birthday":"2月15日","loves":["鶴長生書法組","地三鮮","得閒茶爐","迎客松種子"],"likes":["白色","黑色","甜點","浴缸","水景"],"hates":["葷菜"]}
];

const NPC_DATA = [
  { name:'蠻蠻', emoji:'🥋', birthday:'2月22日', loves:['桃林俠風木人樁','桃林俠風梅花樁','專業放映機'], likes:['黑色','白色','含水果','拖鞋'], hates:['淺黃資源回收箱','辣椒'], normal:'含水果料理（水果茶／水果點心）、拖鞋、黑白配色服飾或家具。', quote:'平時可送含水果的料理、拖鞋或黑白配色的服飾／家具；切記別送辣椒（她怕上火）。', job:'武打演員' },
  { name:'綿朵莉', emoji:'🐑', birthday:'7月5日', loves:['雜草','眠月睡袍','雲朵小餅乾','絨毛天空玩偶'], likes:['玩偶','藍色','白色','連身裙','含番茄','鮮花'], hates:['金屬','海岸生物','含海鮮'], normal:'雜草（直接拔，300%）、藍／白色鮮花、含番茄料理。', quote:'最省心！直接拔一根雜草就是指定喜愛（300%）；也可送藍／白色鮮花或含番茄的料理。怕金屬（靜電）。', job:'玩偶設計師' },
  { name:'熱貝爾', emoji:'🐺', birthday:'2月9日', loves:['流金石','轟炸大菇肉'], likes:['綠色','石製','青色','葷菜','冰箱'], hates:['素菜','優雅復古','塑膠'], normal:'流金石（挖礦，300%）、各類葷菜、石製／綠青色物件。', quote:'挖礦產出的流金石直接命中喜愛（300%）；平時送各類葷菜或石製／綠青色物件都很穩，千萬別送素菜。', job:'寶石小匠' },
  { name:'伊佐奇', emoji:'🦊', birthday:'7月22日', loves:['獨角仙','野趣犬屋','黃金大兜丸雕像','獨角仙米麵包'], likes:['甲蟲','黃色','戶外布置','運動冒險','木製'], hates:['水生生物（魚類）','優雅復古'], normal:'獨角仙（捕蟲，300%）、任意甲蟲、黃色鮮花。', quote:'捕蟲抓獨角仙即為喜愛（300%），其他任意甲蟲或黃色鮮花也有 200% 好感；嚴禁送魚！', job:'斗蟲訓練師' },
  { name:'雲果', emoji:'🍎', birthday:'9月19日', loves:['外婆菜飯','竹香蘋果冰','蘋果','竹子'], likes:['農牧裝飾','綠色','紅色','肥料','竹製','神祕料理'], hates:['黑色','塑膠'], normal:'蘋果、竹子（採集，300%）、神祕料理、肥料。', quote:'超好養！直接摘蘋果或砍竹子就是喜愛（300%）；烹飪失敗做出的神祕料理和肥料她都很喜歡，別直接丟掉。', job:'種植家' },
  { name:'多傑朗', emoji:'🎩', birthday:'5月2日', loves:['冬蟲夏草煲','牧流雲製帽箱'], likes:['紅色','橘色','浪漫幻想','藤草','含海鮮','燒烤','帽子'], hates:['甲蟲','金屬'], normal:'燒烤料理、含海鮮料理、紅／橘色鮮花、帽子。', quote:'平時可送燒烤類料理、含海鮮料理、紅／橘色鮮花或帽子；注意他非常怕甲蟲（與伊佐奇正好相反）。', job:'制帽師' },
  { name:'薩飛里', emoji:'🗺️', birthday:'8月8日', loves:['拾穗麥草堆','黃花仙人球盆栽','手作虎斑貓玩偶','驕陽橙運動鞋','落日原風滾草'], likes:['燒烤','棕色','藤草'], hates:['果蔬沙拉','浴缸','飲品'], normal:'燒烤料理（如烤魚）、藤草／棕色家具與物件。', quote:'日常推薦送各類燒烤料理或藤草／棕色家具與物件；別送飲料、浴缸與果蔬沙拉。', job:'探險向導' },
  { name:'哈佩諾', emoji:'🧭', birthday:'12月7日', loves:['泊光啟航氛圍燈','卡拉紅醬燉肉','泊光充能書櫃','有電充電樁'], likes:['彩色','燉煮料理','木製','眼鏡'], hates:['筆記型電腦','玻璃'], normal:'卡拉紅醬燉肉（300%）、任意燉煮料理、彩色鮮花、木製物品。', quote:'可烹飪卡拉紅醬燉肉（300%）或其他任意燉煮料理（200%），也喜歡彩色鮮花／服飾與木製物品；切記避開玻璃材質與筆電。', job:'星海巡查員' },
  { name:'緹卡', emoji:'🌾', birthday:'8月16日', loves:['酪梨','時尚黑貓眼墨鏡','百果甜甜圈','果果樂實驗箱'], likes:['毛線','木製','綠色','水果','農牧裝飾','含水果'], hates:['雜草','學術用品'], normal:'酪梨（300%）、任意水果、含水果料理。', quote:'直接送酪梨就是喜愛（300%）！其他任意水果或含水果料理也有 200% 好感。雖反感「學術用品」標籤，但指定喜愛果果樂實驗箱；千萬不要把雜草送給她。', job:'農學生' },
  { name:'鶴玉', emoji:'♨️', birthday:'2月15日', loves:['鶴長生書法組','地三鮮','得閒茶爐','迎客松種子'], likes:['白色','黑色','甜點','浴缸','水景'], hates:['葷菜'], normal:'迎客松種子、地三鮮（300%）、甜點、白／黑色鮮花。', quote:'直接送迎客松種子或烹飪地三鮮即可拿 300%；平時可送甜點或白／黑色鮮花與物件；吃素，切記別送葷菜。', job:'温泉館老板' },
  { name:'納蕾娜', emoji:'🎻', birthday:'6月8日', loves:[], likes:[], hates:[], normal:'遊戲內目前尚無公開送禮資料。', quote:'遊戲的送禮資料裡沒有納蕾娜，喜愛、好感、反感都還沒有資料。', job:'譜曲師' },
  { name:'幻雪', emoji:'❄️', birthday:'9月9日', loves:[], likes:[], hates:[], normal:'遊戲內目前尚無公開送禮資料。', quote:'遊戲的送禮資料裡沒有幻雪，喜愛、好感、反感都還沒有資料。', job:'神秘學研習生' },
  { name:'莫白', emoji:'🍵', birthday:'—', loves:[], likes:[], hates:[], normal:'待補充', quote:'星球生活協理員與友鄰調查員。', job:'生活協理員', type:'staff' },
  { name:'艾莎莎尼', emoji:'🚀', birthday:'—', loves:[], likes:[], hates:[], normal:'待補充', quote:'負責星海航行與星嶼探索接駁。', job:'星海飛車手', type:'staff' },
  { name:'格連', emoji:'🛒', birthday:'—', loves:[], likes:[], hates:[], normal:'待補充', quote:'經營格連商店，販售種子與日常道具。', job:'商店老闆', type:'staff' },
  { name:'墨爾斯', emoji:'🔬', birthday:'—', loves:[], likes:[], hates:[], normal:'待補充', quote:'負責萬象館生物捐贈與生態研究。', job:'生態學家', type:'staff' }
];
/* duplicate NPC_DATA removed */

// NPC_ENCOUNTER_TIP already present
const HOST_GUIDE = {
  '雲果': { ok:'外婆菜飯、竹香蘋果冰、和煦花果茶（水果／甜點類）', no:'海鮮料理（蒸海鮮、魚湯等）、冰冷食物' },
  '伊佐奇': { ok:'獨角仙米麵包、果蔬烤串、草莓奶蛋糕（甜品／果汁）', no:'水生物料理（魚類、蝦蟹貝類）、優雅復古擺設' },
  '哈佩諾': { ok:'卡拉紅汁燉肉、胡蘿蔔燉肉、暖暖陽湯麵、香氣熱食', no:'泥土／雜草相關（如直接用雜草做的料理或裝飾）' },
  '多傑朗': { ok:'冬蟲夏草煲、海岸風情串燒、肉類料理', no:'泥土類、創意工具元素' },
  '熱貝爾': { ok:'轟炸大菇肉、肉餅蒸蛋、胡蘿蔔燉肉（大塊肉食）', no:'素菜料理（炒鮮蔬、天然沙拉、青蔬果汁等）' },
  '納蕾娜': { ok:'潮汐優格、炒蟹貝、拾貝粥、花茶', no:'含辣椒料理（辣味蛤蜊濃湯、香辣捲餅等）、噴繪機械' },
  '綿朵莉': { ok:'雲朵小餅乾、青蔬果汁、含番茄料理（番茄烤薯餅等）、鮮花茶', no:'含海鮮料理（魚、蝦、蟹、貝類）、金屬材質' },
  '緹卡': { ok:'百果甜甜圈、塔法果昔、馥郁瓜果茶（所有水果／作物類）', no:'泥土類、工業機械元素' },
  '薩飛里': { ok:'蔬風烤魚、海岸風情串燒、高熱量戶外熱食', no:'精緻瓷器擺設' },
  '蠻蠻': { ok:'果香魚壺、和煦花果茶、海岸風情串燒（運動／清爽風格）', no:'易碎瓷器、盆栽植物擺設' },
  '鶴玉': { ok:'地三鮮、馥郁瓜果茶、清淡茶飲與熱點', no:'生鮮魚腥（生魚片／壽司類）、冰冷金屬元素' },
  '幻雪': { ok:'琉璃水果派、和煦花果茶、甜點', no:'泥土／雜草相關' }
};

// Build NPC list from NPC_DATA (12 neighbors)
if (typeof NPC_DATA !== 'undefined' && Array.isArray(NPC_DATA)) {
  DB.npcs = [];
  NPC_DATA.forEach(function(n, i){
    DB.npcs.push(Object.assign({
      id: 'np-' + (i + 1),
      type: 'npc',
      desc: n.quote || '',
      note: n.normal || ''
    }, n));
  });
}


// Daily rotation gifts & encounter tips (Traditional Chinese, international server)
const NPC_ROTATION = {
  '蠻蠻': { normal: '桃林俠風木人樁／桃林俠風梅花樁（300% 喜愛，DIY 成本低）、拖鞋或含水果料理（200% 好感，三者輪替）', quote: '星海旅行前往禾夏星嶼偶遇，完成初遇見面備忘即可邀請定居；送禮避開辣椒類料理即可。' },
  '綿朵莉': { normal: '雜草（300% 喜愛，拔草零成本）、雲朵小餅乾（300% 喜愛）、任意花朵（200% 好感，與雜草隔天輪替）', quote: '星海旅行前往「沐雪季・禾夏星嶼（H84）」偶遇結識；平常拔草留著隔天輪流送花與餅乾，成本幾乎為零。' },
  '熱貝爾': { normal: '流金石（300% 喜愛，敲礦直接獲得）、石製基礎家具、葷菜料理（200% 好感，三者輪替）', quote: '星海旅行前往「諾森星嶼」偶遇結識；挖礦產出的流金石直接命中 300% 喜愛，千萬別送素菜。' },
  '伊佐奇': { normal: '獨角仙（300% 喜愛，樹幹隨手抓零成本）、其他甲蟲／木製基礎小物（200% 好感，輪流送）', quote: '星海旅行前往「禾夏星嶼」偶遇結識；抓蟲時把獨角仙與其他甲蟲分開留著隔天輪替送最划算。' },
  '雲果': { normal: '蘋果／竹子（皆為 300% 喜愛且採集零成本）、竹製小物或肥料袋（200% 好感）', quote: '開局主線「農田教學」必然結識（禾夏星系）；只要每天輪流送「蘋果」與「竹子」，就能零成本天天拿 300% 滿額親密度。' },
  '多傑朗': { normal: '天然纖維頭飾（帽子類）、燒烤菜餚（皆為 200% 好感，取得容易適合輪替；有材料可做 300% 冬蟲夏草煲）', quote: '星海旅行前往「禾夏星嶼」偶遇，完成制帽材料交付任務即可定居；避開甲蟲與金屬類物品。' },
  '薩飛里': { normal: '拾穗麥草垛／黃花仙人球盆栽（300% 喜愛，DIY 成本極低）、天然纖維（200% 好感，三者輪替）', quote: '星海旅行前往「塔法星嶼」探索偶遇結識；善用野外採集的天然纖維與簡易盆栽輪流送即可快速刷滿好感。' },
  '哈佩諾': { normal: '木製小物、眼鏡、燉菜料理（皆為 200% 好感，取得門檻低；有食材可煮 300% 卡拉紅汁燴肉）', quote: '星海旅行前往「塔法星嶼（T31）」巡查偶遇結識；避開玻璃製品與筆記型電腦。' },
  '緹卡': { normal: '酪梨（300% 喜愛，搖果樹零成本）、含水果料理、木製小物（200% 好感，三者輪替）', quote: '星海旅行前往「塔法星嶼」偶遇結識；自家星嶼種植酪梨樹後，每天搖果實搭配木製小物輪流送最省事。' },
  '鶴玉': { normal: '地三鮮（300% 喜愛，家常蔬菜即可烹飪）、得閒茶爐（300% 喜愛）、任意甜點（200% 好感，三者輪替）', quote: '星海旅行前往「沐雪季・禾夏星嶼（H84）」偶遇結識；切記不可送任何含魚或含海鮮的料理。' },
  '納蕾娜': { normal: '碎貝殼（海邊撿拾零成本）、任意沙灘／趕海生物、藍色小物（200% 好感，三者輪替最省錢）', quote: '星海旅行前往「帕沙星嶼」或活動星嶼偶遇結識；海邊撿的碎貝殼與趕海小生物輪流送即可輕鬆衝高好感。' },
  '幻雪': { normal: '各種蝴蝶（200% 好感，空中捕蟲零成本，多抓幾種輪替）、紫色小物、羽筆星空書（300% 喜愛）', quote: '主線與星海旅行前往「諾森星嶼」偶遇結識；平時順手抓幾隻不同品種的蝴蝶輪流送，零成本又不會觸發重複衰減。' }
};
function applyNpcRotation(){
  try {
    (DB.npcs || []).forEach(function(n){
      const r = NPC_ROTATION[n.name];
      if (!r) return;
      if (r.normal) n.normal = r.normal;
      if (r.quote) { n.quote = r.quote; n.desc = r.quote; }
    });
  } catch (e) {}
}

if (typeof applyNpcRotation === "function") applyNpcRotation();
if (typeof rebuildReverseFromNpcs === 'function') rebuildReverseFromNpcs();

/* NPC_EXTRA moved to external js */


try {
  (DB.npcs || []).forEach(function(n){
    const x = NPC_EXTRA[n.name];
    if (!x) return;
    n.skillOk = x.skillOk; n.skillNo = x.skillNo;
    n.special = x.special; n.homeRole = x.home; n.travelRole = x.travel;
  });
} catch (e) {}


// ---------- 友鄰送禮 ----------
const GIFT_LEGEND = [
  ['每天 1 次','每位友鄰每天可以送 1 次禮物。'],
  ['🔄 避免連續送同款','連續兩天送同一位友鄰完全相同的物品，會觸發「重複收到」嫌膩台詞，親密度加成會衰減！建議準備 2～3 種低成本喜愛／好感小物隔天輪替。'],
  ['摯星日','送禮親密度變雙倍。'],
  ['❤️ 喜愛 300%','指定物品，好感大幅提升。'],
  ['💛 好感 200%','喜歡的標籤（顏色、材質、類型）。'],
  ['🙂 普通 100%','不踩雷的普通禮物。'],
  ['😡 反感','會直接退回，別送。']
];
function renderGiftLegend(){
  $('#giftLegend').innerHTML = GIFT_LEGEND.map(g => '<div class="legend-card' + (String(g[0]).indexOf('避免連續') >= 0 ? ' highlight-rule' : '') + '"><b>' + g[0] + '</b>' + g[1] + '</div>').join('');
}
function renderNpcChips(){
  $('#npcChips').innerHTML =
    '<button class="chip npc-chip' + (VIEW.gifts.npc === '全部' ? ' active' : '') + '" type="button" data-k="gifts.npc" data-v="全部">👥 全部友鄰 <b>' + DB.npcs.length + '</b></button>' +
    DB.npcs.map(n => '<button class="chip npc-chip' + (VIEW.gifts.npc === n.name ? ' active' : '') + '" type="button" data-k="gifts.npc" data-v="' + esc(n.name) + '"><span class="npc-avatar">' + n.emoji + '</span>' + esc(n.name) + '</button>').join('');
}
/* duplicate HOST_GUIDE removed */



const HOST_LINK_TERMS = [
  // —— 具體食譜全名（最長優先）——
  '鮮果叻沙海鮮','家常什錦燒烤','果酥烤魚','熾汁多果串燒','麥烘蛋糕','烤米布丁','花果罐罐奶','晶彩蒸魚飯','蒸海鮮','家常什錦鍋','家常什錦砂鍋','菌菇鮮魚羹','時魚湯','百果甜甜圈','水果嘉年華甜甜圈','夢幻鄉村肉派','海岸風情串燒','海岸風情烤串','和煦花果茶','馥郁瓜果茶','竹香蘋果冰','竹筍蘋果冰沙','胡蘿蔔燉肉','暖暖陽湯麵','肉餅蒸蛋','卡拉紅汁燉肉','卡拉紅醬燉肉','冬蟲夏草煲','轟炸大菇肉','天然沙拉','青蔬果汁','番茄烤薯餅','番茄薯餅','果蔬烤串','水果烤串','蔬風烤魚','果香魚壺','果香魚壺','果香烤魚','獨角仙米麵包','甲蟲飯糰','潮汐優格','琉璃水果派','塔法果昔','雲朵小餅乾','雲朵餅乾','外婆菜飯','地三鮮','炒蟹貝','拾貝粥','炒鮮蔬','清炒時蔬','鮮花茶','瓜果茶',
  // —— 「含XX料理／XX料理／XX菜餚」完整片語（顯示完整，搜尋只取前綴）——
  '含番茄料理','含海鮮料理','含水果料理','含魚料理','素菜料理','葷菜料理','魚類料理','肉類料理','水果料理','海鮮料理','蔬菜菜餚','肉類菜餚','燒烤菜餚','燉煮料理',
  // —— 具體物品／食材／生物 ——
  '桃林俠風木人樁','桃林俠風梅花樁','黃花仙人球盆栽','拾穗麥草垛','拾穗麥草堆','羽筆星空書','得閒茶爐','鶴長生書法組','獨角仙','三色錦鯉','流金石','碎貝殼','天然纖維','肥料袋','酪梨','蘋果','竹子','雜草','拖鞋','眼鏡','浴缸','時鐘','辣椒','番茄','小麥','木材','木板','花朵','鮮花','金屬材質','金屬',
  // —— 分類短詞（須排在長片語之後匹配；仍列入以便括號內單獨詞）——
  '含番茄','含海鮮','含水果','含魚','素菜','葷菜','甜點','飲品','燒烤','燉菜','甲蟲','蝴蝶','沙灘生物','趕海生物','趕海生物','魚類','木製','石製','竹製','海鮮','蝦蟹','貝類','水生生物','魚','蝦','蟹'
];
/** 點擊後實際搜尋／篩選用：顯示文字可含「料理／菜餚」，搜尋關鍵字不含它們 */
const CATEGORY_JUMP = {
  '時魚湯':{tab:'recipes', q:'時魚湯', tag:''},
  '菌菇鮮魚羹':{tab:'recipes', q:'菌菇鮮魚羹', tag:''},
  '家常什錦砂鍋':{tab:'recipes', q:'家常什錦砂鍋', tag:''},
  '家常什錦鍋':{tab:'recipes', q:'家常什錦砂鍋', tag:''},
  '蒸海鮮':{tab:'recipes', q:'蒸海鮮', tag:''},
  '晶彩蒸魚飯':{tab:'recipes', q:'晶彩蒸魚飯', tag:''},
  '花果罐罐奶':{tab:'recipes', q:'花果罐罐奶', tag:''},
  '烤米布丁':{tab:'recipes', q:'烤米布丁', tag:''},
  '麥烘蛋糕':{tab:'recipes', q:'麥烘蛋糕', tag:''},
  '熾汁多果串燒':{tab:'recipes', q:'熾汁多果串燒', tag:''},
  '果酥烤魚':{tab:'recipes', q:'果酥烤魚', tag:''},
  '家常什錦燒烤':{tab:'recipes', q:'家常什錦燒烤', tag:''},
  '鮮果叻沙海鮮':{tab:'recipes', q:'鮮果叻沙海鮮', tag:''},

  '番茄薯餅':{tab:'recipes', q:'番茄烤薯餅', tag:''},
  '番茄烤薯餅':{tab:'recipes', q:'番茄烤薯餅', tag:''},
  '鮮花茶':{tab:'recipes', q:'鮮花茶', tag:''},
  '雲朵餅乾':{tab:'recipes', q:'雲朵小餅乾', tag:''},
  '雲朵小餅乾':{tab:'recipes', q:'雲朵小餅乾', tag:''},
  '青蔬果汁':{tab:'recipes', q:'青蔬果汁', tag:''},
  '炒鮮蔬':{tab:'recipes', q:'炒鮮蔬', tag:''},
  '天然沙拉':{tab:'recipes', q:'天然沙拉', tag:''},
  '地三鮮':{tab:'recipes', q:'地三鮮', tag:''},
  '獨角仙米麵包':{tab:'recipes', q:'獨角仙米麵包', tag:''},
  '馥郁瓜果茶':{tab:'recipes', q:'馥郁瓜果茶', tag:''},
  '和煦花果茶':{tab:'recipes', q:'和煦花果茶', tag:''},
  '肉餅蒸蛋':{tab:'recipes', q:'肉餅蒸蛋', tag:''},
  '胡蘿蔔燉肉':{tab:'recipes', q:'胡蘿蔔燉肉', tag:''},
  '夢幻鄉村肉派':{tab:'recipes', q:'夢幻鄉村肉派', tag:''},
  '甲蟲飯糰':{tab:'recipes', q:'甲蟲飯糰', tag:''},
  '水果烤串':{tab:'recipes', q:'水果烤串', tag:''},
  '果香烤魚':{tab:'recipes', q:'果香烤魚', tag:''},
  '果香壺魚':{tab:'recipes', q:'果香魚壺', tag:''},
  '果香魚壺':{tab:'recipes', q:'果香魚壺', tag:''},
  '蔬風烤魚':{tab:'recipes', q:'蔬風烤魚', tag:''},
  '海岸風情烤串':{tab:'recipes', q:'海岸風情串燒', tag:''},
  '海岸風情串燒':{tab:'recipes', q:'海岸風情串燒', tag:''},
  '冬蟲夏草煲':{tab:'recipes', q:'冬蟲夏草煲', tag:''},
  '轟炸大菇肉':{tab:'recipes', q:'轟炸大菇肉', tag:''},
  '卡拉紅汁燉肉':{tab:'recipes', q:'卡拉紅醬燉肉', tag:''},
  '卡拉紅醬燉肉':{tab:'recipes', q:'卡拉紅醬燉肉', tag:''},
  '外婆菜飯':{tab:'recipes', q:'外婆菜飯', tag:''},
  '潮汐優格':{tab:'recipes', q:'潮汐優格', tag:''},
  '琉璃水果派':{tab:'recipes', q:'琉璃水果派', tag:''},
  '炒蟹貝':{tab:'recipes', q:'炒蟹貝', tag:''},
  '拾貝粥':{tab:'recipes', q:'拾貝粥', tag:''},
  '塔法果昔':{tab:'recipes', q:'塔法果昔', tag:''},
  '瓜果茶':{tab:'recipes', q:'瓜果茶', tag:''},
  '清炒時蔬':{tab:'recipes', q:'清炒時蔬', tag:''},
  '果蔬烤串':{tab:'recipes', q:'果蔬烤串', tag:''},
  '暖暖陽湯麵':{tab:'recipes', q:'暖暖陽湯麵', tag:''},
  '竹筍蘋果冰沙':{tab:'recipes', q:'竹香蘋果冰', tag:''},
  '竹香蘋果冰':{tab:'recipes', q:'竹香蘋果冰', tag:''},
  '水果嘉年華甜甜圈':{tab:'recipes', q:'百果甜甜圈', tag:''},
  '百果甜甜圈':{tab:'recipes', q:'百果甜甜圈', tag:''},
  '含番茄料理':{tab:'recipes', q:'番茄', tag:'番茄'},
  '含海鮮料理':{tab:'recipes', q:'', tag:'葷菜', q:'葷菜', tag:'海鮮'},
  '含水果料理':{tab:'recipes', q:'水果', tag:'水果類'},
  '含魚料理':{tab:'recipes', q:'', tag:'葷菜', q:'葷菜', tag:'魚類'},
  '素菜料理':{tab:'recipes', q:'', tag:'素菜', q:'素菜'},
  '葷菜料理':{tab:'recipes', q:'', tag:'葷菜', q:'葷菜'},
  '魚類料理':{tab:'recipes', q:'', tag:'葷菜', q:'葷菜', tag:'魚類'},
  '肉類料理':{tab:'recipes', q:'', tag:'葷菜', q:'葷菜'},
  '水果料理':{tab:'recipes', q:'水果', tag:'水果類'},
  '海鮮料理':{tab:'recipes', q:'', tag:'葷菜', q:'葷菜', tag:'海鮮'},
  '蔬菜菜餚':{tab:'recipes', q:'', tag:'素菜', q:'素菜'},
  '肉類菜餚':{tab:'recipes', q:'', tag:'葷菜', q:'葷菜'},
  '燒烤菜餚':{tab:'recipes', q:'燒烤', tag:''},
  '燉煮料理':{tab:'recipes', q:'燉', tag:''},
  '含番茄':{tab:'recipes', q:'番茄', tag:'番茄'},
  '含海鮮':{tab:'recipes', q:'', tag:'葷菜', q:'葷菜', tag:'海鮮'},
  '含水果':{tab:'recipes', q:'水果', tag:'水果類'},
  '含魚':{tab:'recipes', q:'', tag:'葷菜', q:'葷菜', tag:'魚類'},
  '素菜':{tab:'recipes', q:'', tag:'素菜', q:'素菜'},
  '葷菜':{tab:'recipes', q:'', tag:'葷菜', q:'葷菜'},
  '甜點':{tab:'recipes', q:'甜點', tag:''},
  '飲品':{tab:'recipes', q:'飲品', tag:''},
  '燒烤':{tab:'recipes', q:'燒烤', tag:''},
  '燉菜':{tab:'recipes', q:'燉', tag:''},
  '甲蟲':{tab:'creatures', q:'甲蟲', type:'昆蟲'},
  '蝴蝶':{tab:'creatures', q:'蝴蝶', type:'昆蟲'},
  '魚類':{tab:'creatures', q:'', type:'魚類'},
  '魚':{tab:'creatures', q:'', type:'魚類'},
  '蝦':{tab:'creatures', q:'蝦', type:'趕海生物'},
  '蟹':{tab:'creatures', q:'蟹', type:'趕海生物'},
  '貝類':{tab:'creatures', q:'貝', type:'趕海生物'},
  '蝦蟹':{tab:'creatures', q:'蟹', type:'趕海生物'},
  '沙灘生物':{tab:'creatures', q:'', type:'趕海生物'},
  '趕海生物':{tab:'creatures', q:'', type:'趕海生物'},
  '趕海生物':{tab:'creatures', q:'', type:'趕海生物'},
  '水生生物':{tab:'creatures', q:'', type:'魚類'},
  '海鮮':{tab:'recipes', q:'海鮮', tag:'海鮮'},
  '木製':{tab:'furniture', q:'木'},
  '石製':{tab:'furniture', q:'石'},
  '竹製':{tab:'furniture', q:'竹'},
  '花朵':{tab:'plants', plantSub:'flowers', q:''},
  '鮮花':{tab:'plants', plantSub:'flowers', q:''},
  '木材':{tab:'plants', plantSub:'materials', q:'木'},
  '木板':{tab:'wiki', q:'木板'},
  '天然纖維':{tab:'wiki', q:'天然纖維'},
  '肥料袋':{tab:'plants', plantSub:'crops', q:'肥料'},
  '金屬':{tab:'furniture', q:'金屬'},
  '金屬材質':{tab:'furniture', q:'金屬'}
};
function escapeRegExp(s){
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
function linkifyHost(text){
  const raw = String(text || '');
  if (!raw) return '';
  // 去重並依長度降序，避免短詞切碎長詞（如「番茄」切碎「番茄薯餅」）
  const seen = {};
  const terms = HOST_LINK_TERMS.filter(function(t){
    if (!t || seen[t]) return false; seen[t] = 1; return true;
  }).sort(function(a,b){ return b.length - a.length; });
  if (!terms.length) return esc(raw);
  const re = new RegExp('(' + terms.map(escapeRegExp).join('|') + ')', 'g');
  const parts = [];
  let last = 0, m;
  while ((m = re.exec(raw)) !== null){
    // 防護：若匹配落在上一段之後才處理（RegExp 已保證）
    if (m.index < last) continue;
    if (m.index > last) parts.push(esc(raw.slice(last, m.index)));
    const term = m[1];
    // data-wiki-name 存「顯示詞」；實際跳轉由 CATEGORY_JUMP 或 jumpToEntity 處理
    if (CATEGORY_JUMP[term]){
      parts.push('<a href="#" class="wiki-jump cat-jump" data-cat-jump="' + esc(term) + '">' + esc(term) + '</a>');
    } else {
      parts.push('<a href="#" class="wiki-jump" data-wiki-name="' + esc(term) + '">' + esc(term) + '</a>');
    }
    last = m.index + term.length;
    re.lastIndex = last; // 強制從匹配結束處繼續，防止重疊回退
  }
  if (last < raw.length) parts.push(esc(raw.slice(last)));
  return parts.join('');
}
function resetCreatureFilters(){
  VIEW.creatures = Object.assign(VIEW.creatures || {}, {
    type: '全部', quality: '全部', season: '不限', time: '不限', weather: '不限',
    location: '全部', region: '全部', unowned: false, sort: '', page: 36
  });
  const inp = $('#creatureSearch');
  if (inp) inp.value = '';
}
function resetRecipeFilters(){
  const keepMore = !!(VIEW.recipes && VIEW.recipes.moreIngredientsOpen);
  VIEW.recipes = Object.assign(VIEW.recipes || {}, {
    tool: '全部', cat: '全部', lv: '不限', effect: '全部', tags: new Set(),
    rank: '', sort: '', page: 36, moreIngredientsOpen: keepMore
  });
  const inp = $('#recipe-local-search-input');
  if (inp) inp.value = '';
}
function jumpCategoryTerm(term){
  const cat = CATEGORY_JUMP[term];
  if (!cat){ jumpToEntity(term); return; }
  try {
    if (cat.tab === 'recipes'){
      resetRecipeFilters();
      // 葷素走 diet 篩選；其餘 tag 走 tags
      if (cat.diet) VIEW.recipes.diet = cat.diet;
      else if (cat.tag) VIEW.recipes.tags.add(cat.tag);
      switchTab('recipes', true, true);
      setTimeout(function(){
        var qval = (cat.diet || cat.tag) ? '' : (cat.q || '');
        if (typeof window.__setRecipeLocalSearch === 'function') {
          window.__setRecipeLocalSearch(qval);
        } else {
          var inp = document.getElementById('recipe-local-search-input');
          if (inp){
            inp.value = qval;
            try { inp.dispatchEvent(new Event('input', { bubbles: true })); } catch(_e) {}
          }
          if (typeof renderRecipes === 'function') renderRecipes();
        }
      }, 50);
      return;
    }
    if (cat.tab === 'creatures'){
      resetCreatureFilters();
      VIEW.creatures.type = cat.type || '全部';
      window.__creatureFilterGuard = true;   // deep link owns the filter state
      switchTab('creatures', true, true);
      setTimeout(function(){
        const inp = $('#creatureSearch');
        // 分類跳轉（趕海／魚／蟲）清空搜尋；具體名才填
        if (inp) inp.value = cat.q || '';
        if (typeof renderCreatures === 'function') renderCreatures();
      }, 50);
      return;
    }
    if (cat.tab === 'plants'){
      VIEW.plants = VIEW.plants || {};
      VIEW.plants.sub = cat.plantSub || 'crops';
      switchTab('plants', true, true);
      setTimeout(function(){
        const map = {crops:'#plantSearch', flowers:'#flowerSearch', trees:'#treeSearch', materials:'#materialSearch'};
        const inp = $(map[VIEW.plants.sub] || '#plantSearch');
        if (inp) inp.value = cat.q || '';
        if (typeof renderPlants === 'function') renderPlants();
      }, 40);
      return;
    }
    if (cat.tab === 'furniture'){
      switchTab('furniture', true, true);
      setTimeout(function(){
        const inp = $('#furnitureSearch');
        if (inp) inp.value = cat.q || term;
        if (typeof renderFurniture === 'function') renderFurniture();
      }, 40);
      return;
    }
    jumpToEntity(cat.q || term);
  } catch (e) { console.error(e); jumpToEntity(term); }
}


function giftCard(n){
  const line = (label, arr, cls) => '<div class="gift-line"><span class="lab">' + label + '</span>' + (arr && arr.length ? arr.map(x => wikiTag(x, cls)).join('') : '<span class="tag">尚無資料</span>') + '</div>';
  const hg = HOST_GUIDE[n.name];
  const hostBlock = hg
    ? ('<div class="host-guide"><div class="hg-title">🍽️ 作客宴請指南</div>' +
       '<div class="hg-row"><b class="hg-ok">🍽️ 作客推薦：</b>' + linkifyHost(hg.ok) + '</div>' +
       '<div class="hg-row"><b class="hg-no">🚫 作客避雷：</b>' + linkifyHost(hg.no) + '</div></div>')
    : '';
  const specialTip = n.special
    ? ('<div class="npc-encounter-tip">💡 ' + esc(n.special) + '</div>')
    : '';
  const skillTags = (n.skillOk || n.skillNo)
    ? ('<span class="npc-skill-tags">' +
        (n.skillOk ? '<span class="npc-skill-tag ok">擅長：' + esc(n.skillOk) + '</span>' : '') +
        (n.skillNo ? '<span class="npc-skill-tag no">不擅長：' + esc(n.skillNo) + '</span>' : '') +
      '</span>')
    : '';
  const roleBlock = (n.homeRole || n.travelRole)
    ? ('<div class="npc-role-block">' +
        (n.homeRole ? '<div><b>🏠 自家星球：</b>' + esc(n.homeRole) + '</div>' : '') +
        (n.travelRole ? '<div><b>🌊 星海旅行（同行）：</b>' + esc(n.travelRole) + '</div>' : '') +
      '</div>')
    : '';
  return '<article class="card npc-card" data-id="' + esc(n.id) + '" data-skill-ok="' + esc(n.skillOk || '') + '" data-skill-no="' + esc(n.skillNo || '') + '">' +
    '<div class="npc-head"><span class="npc-avatar-big">' + n.emoji + '</span><div><h3>' + esc(n.name) + (n.job ? ' <small style="font-weight:700;color:var(--muted)">｜' + esc(n.job) + '</small>' : '') + '</h3>' + specialTip +
    '<div class="birthday" style="display:flex;align-items:center;flex-wrap:wrap;gap:6px">🎂 ' + esc(n.birthday) + skillTags + '</div></div></div>' +
    line('❤️ 喜愛 300%', n.loves, 'gold') +
    line('💛 好感 200%', n.likes, '') +
    line('😡 反感（退回）', n.hates, 'red') +
    '<div class="npc-note"><b>🎁 平常送：</b>' + linkifyHost(n.normal) + '</div>' +
    roleBlock +
    '<div class="desc">💡 ' + linkifyHost(n.quote || n.desc || '') + '</div>' +
    hostBlock +
    cardActions(n, '<button class="mini-btn" type="button" data-action="reverse-npc" data-npc-name="' + esc(n.name) + '">🔎 反查物品</button>') +
  '</article>';
}

function renderHostBanquetGuide(){
  const box = document.getElementById('hostBanquetGuide');
  if (!box) return;
  const qEl = document.getElementById('giftSearch');
  const q = ((qEl && qEl.value) || (VIEW.gifts && VIEW.gifts.q) || '').trim().toLowerCase();
  const keys = (box.getAttribute('data-search-keys') || '').toLowerCase();
  if (q && keys.indexOf(q) < 0) {
    // also allow partial match on any keyword token
    const tokens = keys.split(/\s+/);
    const hit = tokens.some(function(t){ return t && (t.indexOf(q) >= 0 || q.indexOf(t) >= 0); });
    if (!hit) { box.hidden = true; return; }
  }
  box.hidden = false;
  const dish = function(name){
    // Prefer CATEGORY_JUMP / linkifyHost pipeline for 100% consistent jump behavior
    if (typeof linkifyHost === 'function') return linkifyHost(name);
    return '<a href="#" class="wiki-jump" data-wiki-name="' + esc(name) + '">' + esc(name) + '</a>';
  };
  const row = function(name, meta){
    return '<li><b>' + dish(name) + '</b><span class="meta">' + esc(meta) + '</span></li>';
  };
  box.innerHTML =
    '<div class="hbg-title">🍽 作客宴請指南｜對話選項零種田高性價比料理推薦</div>' +
    '<p class="hbg-lead">依作客對話八大分類整理的零種田／低成本料理。點料理名可直接跳轉「桃醉大廚神」精準搜尋該食譜。</p>' +
    '<div class="hbg-grid">' +
      '<div class="hbg-cat"><h4>🥣 羹湯</h4><ul>' +
        row('肉餅蒸蛋','煮鍋｜簡單｜Lv.1｜體力 40｜肉 ×1 + 蛋 ×1（格連雜貨鋪每日購買，零採集成本）') +
        row('時魚湯','煮鍋｜簡單｜Lv.1｜體力 40｜魚類 ×2（海邊或河邊釣 2 條普通魚即可）') +
        row('菌菇鮮魚羹','煮鍋｜簡單｜Lv.2｜體力 50｜菇類 ×1 + 魚類 ×1') +
      '</ul></div>' +
      '<div class="hbg-cat"><h4>🍲 燉煮料理</h4><ul>' +
        row('家常什錦砂鍋','煮鍋｜簡單｜Lv.1｜體力 40｜素食或葷菜 ×2（隨手放 2 個水果、鮮花、肉或蛋皆可；亦稱家常什錦鍋）') +
        row('蒸海鮮','煮鍋｜簡單｜Lv.2｜體力 50｜海鮮 ×2（沙灘撿貝類、螃蟹或海膽即可）') +
        row('果香魚壺','煮鍋｜簡單｜Lv.3｜體力 70｜水果類 ×1 + 魚類（紫色）×1（蠻蠻作客高好感推薦）') +
      '</ul></div>' +
      '<div class="hbg-cat"><h4>🍚 主食</h4><ul>' +
        row('晶彩蒸魚飯','煮鍋｜簡單｜Lv.2｜體力 50｜穀物類 ×1 + 淡水魚 ×1（僅需 2 樣基礎材料）') +
        row('拾貝粥','煮鍋｜簡單｜Lv.2｜體力 50｜穀物類 ×1 + 貝類 ×1（沙灘撿貝類搭配基礎穀物即可）') +
      '</ul></div>' +
      '<div class="hbg-cat"><h4>🥤 飲品（果汁 / 花果茶）</h4><ul>' +
        row('和煦花果茶','煮鍋｜簡單｜Lv.1｜體力 30｜水果類或鮮花 ×1 + 鮮花 ×1（摘花＋摘樹果，近乎零成本）') +
        row('馥郁瓜果茶','煮鍋｜簡單｜Lv.1｜體力 35｜水果類 ×2（直接摘 2 顆島上樹生水果即可）') +
        row('花果罐罐奶','榨汁機｜簡單｜Lv.2｜體力 45｜奶 ×1 + 水果類或鮮花 ×1（商店買奶＋摘花或果）') +
      '</ul></div>' +
      '<div class="hbg-cat"><h4>🍰 甜點</h4><ul>' +
        row('烤米布丁','烤箱｜簡單｜Lv.2｜體力 50｜稻米 ×1 + 奶 ×1（僅需 2 樣材料，附帶大力敲伐一階）') +
        row('麥烘蛋糕','烤箱｜簡單｜Lv.2｜體力 50｜穀物類 ×1 + 蛋 ×1（商店買蛋＋基礎穀物）') +
      '</ul></div>' +
      '<div class="hbg-cat"><h4>🍢 燒烤</h4><ul>' +
        row('熾汁多果串燒','烤箱｜簡單｜Lv.1｜體力 35｜水果類 ×2（摘 2 顆樹生水果就能烤）') +
        row('果酥烤魚','烤箱｜簡單｜Lv.3｜體力 60｜水果類 ×1 + 魚類（紫色）×1（樹果＋釣魚即可）') +
        row('家常什錦燒烤','烤箱｜簡單｜Lv.1｜體力 40｜素食或葷菜 ×2（任意 2 個日常食材即可）') +
      '</ul></div>' +
      '<div class="hbg-cat"><h4>🍳 熱炒料理</h4><ul>' +
        row('鮮果叻沙海鮮','煮鍋｜簡單｜Lv.2｜體力 55｜水果類 ×1 + 海鮮 ×1（摘樹果＋沙灘趕海，完全免種田）') +
        row('炒蟹貝','煮鍋｜簡單｜Lv.2｜體力 55｜蟹類 ×1 + 貝類 ×1（沙灘趕海一次湊齊）') +
      '</ul></div>' +
      '<div class="hbg-cat"><h4>🍟 炸物</h4><ul>' +
        row('番茄烤薯餅','烤箱｜簡單｜Lv.2｜體力 50｜馬鈴薯 ×1 + 番茄 ×1') +
      '</ul></div>' +
    '</div>' +
    '<div class="hbg-tip"><b>省力避坑提示：</b>純「炸物」分類多數需要農作物；若對話出現「炸物」但手邊無種田材料，建議優先選同時出現的另外兩個分類，或選「<b>你來決定吃什麼吧！</b>」。</div>';
}

function renderGifts(){
  renderGiftLegend();
  renderNpcChips();
  if (!VIEW.gifts) VIEW.gifts = { npc: '全部', skill: '', q: '' };
  let list = DB.npcs.slice();
  if (VIEW.gifts.npc && VIEW.gifts.npc !== '全部') list = list.filter(n => n.name === VIEW.gifts.npc);
  const skill = VIEW.gifts.skill || '';
  if (skill) {
    list = list.filter(function(n){
      const ok = String(n.skillOk || '');
      if (!ok) return false;
      // 精準只比對「擅長」欄位，不誤抓不擅長／特殊功能／介紹文字
      if (skill === '伐木敲擊') return /伐木|敲擊/.test(ok);
      if (skill === '草木採集') return /草木|花卉|除草|野花/.test(ok) || (ok.indexOf('採集') >= 0 && ok.indexOf('物資採集') < 0 && ok.indexOf('灘塗') < 0);
      if (skill === '星海探索') return /探索|星海|航路|探險/.test(ok);
      if (skill === '趕海') return ok.indexOf('趕海') >= 0 || ok.indexOf('灘塗') >= 0 || ok.indexOf('吸引水產') >= 0;
      if (skill === '採集') return ok.indexOf('採集') >= 0;
      return ok.indexOf(skill) >= 0;
    });
  }
  const qEl = document.getElementById('giftSearch');
  const q = ((qEl && qEl.value) || VIEW.gifts.q || '').trim().toLowerCase();
  VIEW.gifts.q = q;
  if (q) {
    list = list.filter(function(n){
      return (n.name + ' ' + (n.job||'') + ' ' + (n.birthday||'') + ' ' + (n.skillOk||'') + ' ' + (n.skillNo||'') + ' ' + (n.special||'') + ' ' + (n.homeRole||'') + ' ' + (n.travelRole||'') + ' ' + (n.normal||'') + ' ' + (n.quote||'') + ' ' + (n.loves||[]).join(' ') + ' ' + (n.likes||[]).join(' ') + ' ' + (n.hates||[]).join(' ')).toLowerCase().indexOf(q) >= 0;
    });
  }
  // skill chip active states
  document.querySelectorAll('[data-npc-skill]').forEach(function(b){
    b.classList.toggle('active', (b.getAttribute('data-npc-skill') || '') === skill);
  });
  $('#giftGrid').innerHTML = list.map(giftCard).join('') || emptyBox('沒有符合的友鄰。');
  if (typeof renderHostBanquetGuide === 'function') renderHostBanquetGuide();
  if (typeof renderReverse === 'function') renderReverse();
}

// ---------- 送禮反查 ----------
function expandReverseQuery(q){
  if (!q) return [];
  const raw = q.toLowerCase().trim();
  const tokens = new Set([raw]);
  raw.split(/[\s,，、+/＋]+/).forEach(t => { if (t) tokens.add(t); });
  const SYN = {
    '水果茶': ['水果','茶','花茶','水果類','甜點'],
    '水果': ['水果','水果類','甜點','鮮花','紅色'],
    '茶': ['茶','花茶','茶葉'],
    '花茶': ['花茶','茶','鮮花','紫色'],
    '海鮮': ['海鮮','魚類','水生物','趕海生物','含海鮮'],
    '魚': ['魚','魚類','海鮮'],
    '甲蟲': ['甲蟲','獨角仙','昆蟲'],
    '昆蟲': ['昆蟲','甲蟲','獨角仙'],
    '木': ['木製','木人樁','木'],
    '木製': ['木製','木人樁','木材'],
    '木材': ['木製','木材','木人樁'],
    '布': ['布料','布藝','絲帶','帽子'],
    '布料': ['布料','布藝','絲帶'],
    '石': ['石製','流金石','石'],
    '石製': ['石製','流金石'],
    '運動': ['運動','戶外','紅色','木製'],
    '音樂': ['音樂','樂譜','紫色'],
    '園藝': ['種子','肥料','作物','綠色','泥土'],
    '種子': ['種子','肥料','作物'],
    '探險': ['探險','地圖','指南針','戶外','棕色'],
    '帽子': ['帽子','禮帽','絲帶','布料'],
    '玩偶': ['玩偶','絨毛','雜草','藍色','白色'],
    '雜草': ['雜草','玩偶'],
    '甜點': ['甜點','水果','星願點心','鮮花'],
    '辣椒': ['辣椒','含辣椒'],
    '金屬': ['金屬','工業機械'],
    '藍色': ['藍色','藍'],
    '紫色': ['紫色','紫'],
    '紅色': ['紅色','紅'],
    '綠色': ['綠色','綠'],
    '白色': ['白色','白'],
    '粉色': ['粉色','粉']
  };
  Object.keys(SYN).forEach(k => {
    if (raw.includes(k.toLowerCase()) || k.toLowerCase().includes(raw)) {
      SYN[k].forEach(x => tokens.add(x.toLowerCase()));
    }
  });
  // also expand any token that is a key
  Array.from(tokens).forEach(t => {
    Object.keys(SYN).forEach(k => {
      if (t.includes(k.toLowerCase()) || k.toLowerCase().includes(t)) {
        SYN[k].forEach(x => tokens.add(x.toLowerCase()));
      }
    });
  });
  return Array.from(tokens).filter(Boolean);
}

/** 由 DB.npcs 的 loves / likes / hates 重建 DB.reverse（指定物品 + 標籤） */
function rebuildReverseFromNpcs(){
  try {
    const map = Object.create(null);
    const ensure = function(item, type){
      const key = String(item || '').trim();
      if (!key) return null;
      if (!map[key]) map[key] = { item: key, type: type || '標籤', love: [], like: [], hate: [], conflict: false };
      if (type === '指定物品') map[key].type = '指定物品';
      return map[key];
    };
    const addUnique = function(arr, name){
      if (!name) return;
      if (arr.indexOf(name) < 0) arr.push(name);
    };
    (DB.npcs || []).forEach(function(n){
      if (!n || !n.name || n.type === 'staff') return;
      (n.loves || []).forEach(function(it){
        const row = ensure(it, '指定物品');
        if (row) addUnique(row.love, n.name);
      });
      (n.likes || []).forEach(function(it){
        const row = ensure(it, '標籤');
        if (row) addUnique(row.like, n.name);
      });
      (n.hates || []).forEach(function(it){
        const row = ensure(it, '標籤');
        if (row) addUnique(row.hate, n.name);
      });
    });
    Object.keys(map).forEach(function(k){
      const r = map[k];
      r.conflict = (r.love.length > 0 || r.like.length > 0) && r.hate.length > 0;
    });
    DB.reverse = Object.keys(map).map(function(k){ return map[k]; })
      .sort(function(a, b){
        if (a.type !== b.type) return a.type === '指定物品' ? -1 : 1;
        return a.item.localeCompare(b.item, 'zh-Hant');
      });
  } catch (e) { console.warn('rebuildReverseFromNpcs', e); }
}

function renderReverse(){
  const modes = ['全部','指定物品','標籤','有人愛有人討厭'];
  $('#reverseModes').innerHTML = modes.map(m =>
    '<button class="chip' + (VIEW.reverse.mode === m ? ' active' : '') + '" type="button" data-k="reverse.mode" data-v="' + m + '">' + m + '</button>'
  ).join('');
  const qRaw = ($('#reverseSearch').value || '').trim();
  const q = qRaw.toLowerCase();
  const tokens = expandReverseQuery(q);
  let list = DB.reverse.filter(r => {
    if (VIEW.reverse.mode === '指定物品' && r.type !== '指定物品') return false;
    if (VIEW.reverse.mode === '標籤' && r.type !== '標籤') return false;
    if (VIEW.reverse.mode === '有人愛有人討厭' && !r.conflict) return false;
    if (q){
      const hay = (r.item + ' ' + r.type + ' ' + r.love.join(' ') + ' ' + r.like.join(' ') + ' ' + r.hate.join(' ')).toLowerCase();
      // 模糊：任一 token 命中即可（含關聯詞）
      if (!tokens.some(t => hay.includes(t))) return false;
    }
    return true;
  });
  const cnt = list.length;
  if ($('#reverseCount')) $('#reverseCount').textContent = cnt;
  // 依語言更新「共 n 筆」完整標籤，避免 i18n 把 {n} 殘留
  const lab = $('#reverseCountLabel');
  if (lab){
    const lang = state.lang || 'zh-TW';
    if (lang === 'en') lab.innerHTML = '<b id="reverseCount">' + cnt + '</b> results';
    else if (lang === 'ja') lab.innerHTML = '共 <b id="reverseCount">' + cnt + '</b> 件';
    else if (lang === 'zh-CN') lab.innerHTML = '共 <b id="reverseCount">' + cnt + '</b> 笔';
    else lab.innerHTML = '共 <b id="reverseCount">' + cnt + '</b> 筆';
  }
  const people = names => names.length ? names.map(n => '<span class="mini-person">' + esc(n) + '</span>').join('') : '<span style="color:var(--muted)">—</span>';
  const lovers = names => names.length ? names.map(n => '<span class="mini-person love">' + esc(n) + '</span>').join('') : '<span style="color:var(--muted)">—</span>';
  const haters = names => names.length ? names.map(n => '<span class="mini-person hate">' + esc(n) + '</span>').join('') : '<span style="color:var(--muted)">—</span>';
  $('#reverseBody').innerHTML = list.map(r =>
    '<tr><td><b>' + esc(r.item) + '</b> <span class="tag">' + esc(r.type) + '</span>' + (r.conflict ? ' <span class="tag red">衝突</span>' : '') + '</td>' +
    '<td>' + lovers(r.love) + '</td><td>' + people(r.like) + '</td><td>' + haters(r.hate) + '</td></tr>'
  ).join('') || '<tr><td colspan="4" style="text-align:center;padding:26px;color:var(--muted)">沒有符合的資料。</td></tr>';
}

// ---------- 生物圖鑑 ----------
// Single source of truth: the dataset fields below are normalised ONCE, then every chip,
// card and match rule reads those same canonical strings. No hard-coded tag arrays.
const CREATURE_LOCATION_ALIASES = {
  '樹木': '樹木枝幹上', '樹幹': '樹木枝幹上', '枝幹上': '樹木枝幹上', '樹木枝幹上': '樹木枝幹上',
  '灌木叢': '灌木叢附近', '灌木叢附近': '灌木叢附近',
  '原木場': '原木場／礦石堆', '礦石堆': '原木場／礦石堆', '原木場／礦石堆': '原木場／礦石堆',
  '作物': '作物附近', '作物附近': '作物附近', '花欉': '花叢', '花叢': '花叢',
  '花朵附近': '花叢', '草地': '地上', '地面': '地上', '海邊': '潮間帶', '沙灘': '潮間帶',
  '潮汐帶': '潮間帶', '港間帶': '潮間帶', '礦石': '原木場／礦石堆', '濕布下': '瀑布下'
};
const CREATURE_LOCATION_ORDER = ['潮間帶','近海','河流','平原湖泊','山地湖泊','瀑布下','空中','地上','樹木枝幹上','灌木叢附近','花叢','作物附近','原木場／礦石堆','其他'];
const CREATURE_REGION_ORDER = ['各地','禾夏','塔法','星海・禾夏','星海・塔法','星海・沐雪季','星海'];
const CREATURE_SEASON_KEYS = ['春季','夏季','秋季','冬季'];
const CREATURE_TIME_KEYS = ['白天','夜晚'];
const CREATURE_WEATHER_KEYS = ['雨天限定','下雪限定'];
const CREATURE_QUALITY_ORDER = ['特等','珍稀','普通'];
const CREATURE_QUALITY_LABELS = { '特等': '金色品質', '珍稀': '紫色品質', '普通': '白色品質' };

function normalizeCreatureRegion(v){
  const s = String(v == null ? '' : v).trim();
  if (!s || s === '全地區' || s === '全部' || s === '各地') return '各地';
  const star = /星嶼|星海|H83|T31|沐雪|海闊|魚蕩|魚躍|冬魚|春水|潛淵|滄|澹|灘/;
  if (/禾夏/.test(s)) return star.test(s) ? '星海・禾夏' : '禾夏';
  if (/塔法/.test(s)) return star.test(s) ? '星海・塔法' : '塔法';
  if (/沐雪/.test(s)) return '星海・沐雪季';
  if (star.test(s)) return '星海';
  return s;
}
function normalizeCreatureKeys(){
  (DB.creatures || []).forEach(function(c){
    const loc = String(c.location == null ? '' : c.location).trim();
    c.location = CREATURE_LOCATION_ALIASES[loc] || loc || '其他';
    c.region = normalizeCreatureRegion(c.region);
  });
}
normalizeCreatureKeys();

function seasonMatch(c, key){
  if (key === '不限') return true;
  const s = String(c.season == null ? '全年' : c.season);
  if (!s || s === '全年') return true;          // all-year creatures are available in every season
  return s.indexOf(key.charAt(0)) >= 0;
}
function sortedKeys(counts, order){
  return Object.keys(counts).filter(function(k){ return counts[k] > 0; }).sort(function(a, b){
    const ia = order.indexOf(a), ib = order.indexOf(b);
    if (ia === -1 && ib === -1) return String(a).localeCompare(String(b), 'zh-Hant');
    if (ia === -1) return 1;
    if (ib === -1) return -1;
    return ia - ib;
  });
}
// Hard guardrail: a bucket whose count is 0 is never turned into a DOM button.
function renderCountChips(sel, counts, order, key, current, allValue, allLabel, allCount, labelFn){
  const el = $(sel);
  if (!el) return [];
  const keys = sortedKeys(counts, order);
  el.innerHTML = chip(allLabel, current === allValue, key, allValue, allCount) +
    keys.map(function(k){
      const label = labelFn ? labelFn(k) : k;
      return chip(label, current === k, key, k, counts[k]);
    }).join('');
  return keys;
}
function keepValid(obj, key, keys, allValue){
  if (obj[key] !== allValue && keys.indexOf(obj[key]) === -1) obj[key] = allValue;
}

function creatureMatches(){
  const q = (($('#creatureSearch') || {}).value || '').trim().toLowerCase();
  const V = VIEW.creatures;
  return (DB.creatures || []).filter(function(c){
    if (V.type !== '全部' && c.category !== V.type) return false;
    if (V.quality !== '全部' && c.quality !== V.quality) return false;
    if (V.season !== '不限' && !seasonMatch(c, V.season)) return false;
    if (V.time !== '不限' && c.time !== V.time && c.time !== '全天') return false;
    if (V.weather !== '不限' && c.weather !== V.weather && c.weather !== '不限') return false;
    if (V.location !== '全部' && c.location !== V.location) return false;
    if (V.region !== '全部' && c.region !== V.region) return false;
    if (V.unowned && isCollected(c)) return false;
    if (q) {
      var hay = (c.name + ' ' + (c.nameEn || '') + ' ' + (c.dexNo || '') + ' ' + c.category + ' ' + c.location + ' ' + c.region + ' ' + (c.desc || '')).toLowerCase();
      var qn = q.replace(/^no\.?/, '').replace(/^0+/, '');
      var dexOk = c.dexNo && (String(c.dexNo).toLowerCase().indexOf(qn) >= 0 || String(parseInt(c.dexNo,10)) === qn);
      if (!hay.includes(q) && !dexOk) return false;
    }
    return true;
  });
}

function renderCreatureFilters(){
  const all = DB.creatures || [];
  const V = VIEW.creatures;

  // Counts are derived from the live dataset, never from a hard-coded list.
  const typeCounts = countBy(all, function(c){ return c.category; });
  const qualityCounts = countBy(all, function(c){ return c.quality; });
  const locCounts = countBy(all, function(c){ return c.location; });
  const regCounts = countBy(all, function(c){ return c.region; });
  const seasonCounts = {};
  CREATURE_SEASON_KEYS.forEach(function(s){ seasonCounts[s] = all.filter(function(c){ return seasonMatch(c, s); }).length; });
  const timeCounts = {};
  CREATURE_TIME_KEYS.forEach(function(t){ timeCounts[t] = all.filter(function(c){ return c.time === t || c.time === '全天'; }).length; });
  const weatherCounts = {};
  CREATURE_WEATHER_KEYS.forEach(function(w){ weatherCounts[w] = all.filter(function(c){ return c.weather === w; }).length; });

  // Keep every selection inside the existing buckets (stale value -> back to 全部).
  keepValid(V, 'type', sortedKeys(typeCounts, ['魚類','昆蟲','趕海生物']), '全部');
  keepValid(V, 'quality', sortedKeys(qualityCounts, CREATURE_QUALITY_ORDER), '全部');
  keepValid(V, 'season', sortedKeys(seasonCounts, CREATURE_SEASON_KEYS), '不限');
  keepValid(V, 'time', sortedKeys(timeCounts, CREATURE_TIME_KEYS), '不限');
  keepValid(V, 'weather', sortedKeys(weatherCounts, CREATURE_WEATHER_KEYS), '不限');
  keepValid(V, 'location', sortedKeys(locCounts, CREATURE_LOCATION_ORDER), '全部');
  keepValid(V, 'region', sortedKeys(regCounts, CREATURE_REGION_ORDER), '全部');

  const typeEl = $('#creatureTypes');
  if (typeEl){
    typeEl.innerHTML = ['全部'].concat(sortedKeys(typeCounts, ['魚類','昆蟲','趕海生物'])).map(function(t){
      const n = t === '全部' ? all.length : typeCounts[t];
      return '<button class="subtab' + (V.type === t ? ' active' : '') + '" type="button" data-k="creatures.type" data-v="' + t + '">' + esc(t) + ' <b>' + n + '</b></button>';
    }).join('');
  }
  renderCountChips('#creatureQuality', qualityCounts, CREATURE_QUALITY_ORDER, 'creatures.quality', V.quality, '全部', '全部', all.length, function(k){ return CREATURE_QUALITY_LABELS[k] || k; });
  renderCountChips('#creatureSeason', seasonCounts, CREATURE_SEASON_KEYS, 'creatures.season', V.season, '不限', '不限', null);
  renderCountChips('#creatureTime', timeCounts, CREATURE_TIME_KEYS, 'creatures.time', V.time, '不限', '不限', null);
  renderCountChips('#creatureWeather', weatherCounts, CREATURE_WEATHER_KEYS, 'creatures.weather', V.weather, '不限', '不限', null);
  renderCountChips('#creatureLocation', locCounts, CREATURE_LOCATION_ORDER, 'creatures.location', V.location, '全部', '全部', all.length);
  renderCountChips('#creatureRegion', regCounts, CREATURE_REGION_ORDER, 'creatures.region', V.region, '全部', '全部', all.length);

  const otherEl = $('#creatureOther');
  if (otherEl){
    otherEl.innerHTML = '<button class="chip' + (V.unowned ? ' active' : '') + '" type="button" data-toggle="creatures.unowned">只看還沒收集</button>';
  }
  const cc = collectedCount(all);
  $('#creatureCollected').textContent = cc;
  $('#creatureTotal').textContent = all.length;
}
function creatureCard(c){
  const locLine = [c.location, c.region].filter(Boolean).join(' · ');
  const timeLine = [c.season || '全年', c.time || '全天', (c.weather && c.weather !== '不限' ? c.weather : '任意天氣')].join(' · ');
  const sizeTxt = (c.size && String(c.size).trim() && String(c.size).trim() !== '待補充') ? String(c.size).replace(/釐|厘/g, '公分') : '';
  return '<article class="card" data-id="' + esc(c.id) + '" data-skip-decorate="1">' +
    '<span class="card-kind">' + esc(c.category || '生物') + '</span>' +
    collectBox(c) +
    '<h3>' + (c.dexNo ? ('<span class="dex-badge">No.' + esc(c.dexNo) + '</span>') : '') + '<span class="wiki-tag" data-entity-name="' + esc(c.name) + '" title="查生物">' + esc(c.name) + '</span></h3>' +
    '<div class="sub">' + esc(locLine) + '</div>' +
    '<div class="tags">' + qualityTag(c.quality) + tag(c.season || '全年', 'green') + tag(c.time || '全天') + tag(c.weather || '不限', c.weather && c.weather !== '不限' ? 'blue' : '') + '</div>' +
    '<div class="kv"><span>出沒地點</span><b>' + esc(locLine) + '</b></div>' +
    '<div class="kv"><span>時段／天氣</span><b>' + esc(timeLine) + '</b></div>' +
    (sizeTxt ? '<div class="kv"><span>體長</span><b>' + esc(sizeTxt) + '</b></div>' : '') +
    (c.desc ? '<div class="desc">' + esc(c.desc) + '</div>' : '') +
    (c.note ? '<div class="desc" style="color:var(--purple);font-weight:700">⚠ ' + esc(c.note) + '</div>' : '') +
    cardActions(c) +
  '</article>';
}
function renderCreatures(){
  renderCreatureFilters();
  const list = creatureMatches();
  $('#creatureCount').textContent = list.length;
  // The catalog is rendered in full (no pagination) so the tab always shows every match.
  $('#creatureGrid').innerHTML = list.map(creatureCard).join('') || emptyBox('沒有符合的生物，換個地點或季節試試。');
  const moreEl = $('#creatureMore');
  if (moreEl) moreEl.innerHTML = '';
}

// ---------- 種植 ----------
function renderPlantSubtabs(){
  const anchor = VIEW.plants.anchor || '';
  // Top anchor capsules: each jumps to its matching section on the long-scroll page.
  const items = [
    ['fertilizer',       'plants.jump.fertilizer',     '🧪 肥料專區'],
    ['crops-trees',      'plants.jump.cropsTrees',     '🌾 農作物異變'],
    ['flowers-hybrids',  'plants.jump.flowersHybrids', '🌸 花與雜交'],
    ['materials',        'plants.jump.materials',      '🔍 搜尋與綜合圖鑑']
  ];
  $('#plantSubtabs').innerHTML = items.map(x =>
    '<button class="subtab' + (anchor === x[0] ? ' active' : '') + '" type="button" data-plant-jump="' + x[0] + '" data-i18n="' + x[1] + '">' + x[2] + '</button>'
  ).join('');
}
// Plants scroll-spy: highlight the capsule matching the section currently in view.
const PLANT_SPY_ORDER = ['fertilizer', 'crops-trees', 'flowers-hybrids', 'materials'];
function plantScrollSpy(){
  if (state.activeTab !== 'plants') return;
  const spy = $('#plantSubtabs');
  if (!spy) return;
  // A section is "current" when its header has crossed the sticky line; pick the closest passed header.
  const LINE = 260;
  let current = '', bestTop = -Infinity;
  $$('[data-plant-target]').forEach(function(el){
    const top = el.getBoundingClientRect().top;
    if (top <= LINE && top > bestTop){ bestTop = top; current = el.getAttribute('data-plant-target'); }
  });
  if (!current) current = PLANT_SPY_ORDER[0];
  VIEW.plants.anchor = current;
  spy.querySelectorAll('.subtab').forEach(function(b){
    b.classList.toggle('active', b.getAttribute('data-plant-jump') === current);
  });
}
window.addEventListener('scroll', function(){ plantScrollSpy(); }, { passive: true });
const MARKET_NOTE = '※ 以上為基礎參考售價，實際賣出價格會受到「農市」每日價格波動影響（每日 12:00、20:00 刷新）。';
function P(v){ return (v==null||v===''||String(v)==='null'||String(v)==='undefined')?'待補充':v; }
function renderCrops(){
  const _ps = $('#plantSearch');
  const q = ((_ps && _ps.value) || '').trim().toLowerCase();
  const typeCounts = countBy(DB.crops || [], c => c.category);
  let cropTypeHtml = chip('全部', VIEW.plants.cropType === '全部', 'plants.cropType', '全部', (DB.crops||[]).length);
  ['蔬菜作物','水果作物','穀類作物'].forEach(function(t0){
    const n0 = (typeCounts && typeCounts[t0]) || 0;
    if (n0 > 0) cropTypeHtml += chip(t0, VIEW.plants.cropType === t0, 'plants.cropType', t0, n0);
  });
  const _ct = $('#cropTypes'); if (_ct) _ct.innerHTML = cropTypeHtml;
  const _cfl = $('#cropFormLegend');
  if (_cfl) _cfl.innerHTML = (CROP_FORM_DEFS || []).map(f =>
    '<div class="form-item"><b>' + esc(f[0]) + '</b><span>' + esc(f[1]) + '</span></div>'
  ).join('');
  let list = (DB.crops || []).filter(c => {
    if (VIEW.plants.cropType !== '全部' && c.category !== VIEW.plants.cropType) return false;
    if (q && !(c.name + ' ' + c.category + ' ' + c.seedSource + ' ' + c.hybrid + ' ' + c.note).toLowerCase().includes(q)) return false;
    return true;
  });
  const _cc = $('#cropCount'); if (_cc) _cc.textContent = list.length;
  const _cg = $('#cropGrid');
  if (!_cg) return;
  _cg.innerHTML = list.map(c => {
    const FORM_NAMES = CROP_FORM_DEFS.map(f => f[0]);
    const srcForms = (c.forms || []);
    const forms = FORM_NAMES.map((n, k) => {
      const f = srcForms[k] || {};
      const price = (f.price == null || f.price === '' || String(f.price) === 'null') ? null : f.price;
      const market = f.market || null;
      return '<div class="form-cell" title="' + esc(f.full || n) + '"><span class="emoji">' + (f.emoji || '🍑') + '</span><b>' + n + '</b><br>' +
        '<span class="price">' + (price == null ? '🪙 待補充' : '🪙 ' + price) + '</span>' +
        (market ? '<br><span class="mkt">農市 ' + esc(market) + '</span>' : '') + '</div>';
    }).join('');
    const srcRain = (c.rainbow || []);
    const rainbowList = Array.from({length: 4}, (_, k) => {
      const r = srcRain[k] || {};
      const label = r.name || ('煥彩果王 ' + '①②③④'[k]);
      const price = (r.price == null || r.price === '' || String(r.price) === 'null') ? null : r.price;
      return '<span class="rainbow-pill">' + esc(label) + '<b>' + (price == null ? '待補充' : price) + '</b></span>';
    });
    const rainbow = rainbowList.join('');
    return '<article class="card plant-card' + (isCollected(c) ? ' collected' : '') + '" data-id="' + esc(c.id) + '">' +
      collectBox(c) +
      '<div class="plant-top"><div><h3>' + esc(c.name) + '</h3><div class="sub">' + esc(c.category) + ' · 5 種形態 · ' + (c.rainbowCount || c.rainbow.length || 4) + ' 種煥彩果王</div></div></div>' +
      '<div class="form-grid">' + forms + '</div>' +
      '<div class="crop-rainbow"><span style="font-size:0.6562rem;color:var(--muted);font-weight:800">煥彩果王：</span>' + rainbow + '</div>' +
      '<div class="kv" style="margin-top:8px"><span>種子來源</span><b>' + esc(c.seedSource) + '</b></div>' +
            '<div class="kv"><span>成熟時間</span><b>' + esc(c.growTime || '待補充') + (c.harvest ? ' · ' + esc(c.harvest) : '') + '</b></div>' +
      '' +
      '<div class="desc market-note">' + MARKET_NOTE + '</div>' +
      '<div class="desc">' + esc(c.desc) + '</div>' +
      (c.note ? '<div class=\"desc\" style=\"color:var(--purple);font-weight:700\">⚠ ' + esc(c.note) + '</div>' : '') +
      '<div class="desc">🧬 ' + esc(c.hybrid) + '</div>' +
      cardActions(c) +
    '</article>';
  }).join('') || emptyBox('找不到這種作物。');
}
function renderFlowers(){
  const q = (($('#plantSearch') && $('#plantSearch').value) || ($('#flowerSearch') && $('#flowerSearch').value) || '').trim().toLowerCase();
  const qc = countBy(DB.flowers, f => f.quality);
  const seasonCounts = countBy(DB.flowers, f => f.season || '全年');
  let seasonChips = chip('不限', VIEW.plants.flowerSeason === '不限', 'plants.flowerSeason', '不限', DB.flowers.length);
  ['全年','沐雪季','春季','夏季','秋季','冬季'].forEach(s => {
    const n = seasonCounts[s] || 0;
    if (n > 0) seasonChips += chip(s, VIEW.plants.flowerSeason === s, 'plants.flowerSeason', s, n);
  });
  const _fs = $('#flowerSeasons'); if (_fs) _fs.innerHTML = seasonChips;
  let qChips = chip('全部', VIEW.plants.flowerQuality === '全部', 'plants.flowerQuality', '全部', DB.flowers.length);
  ['普通','優質','珍稀','特等'].forEach(q2 => {
    const n = qc[q2] || 0;
    if (n > 0) qChips += chip(q2, VIEW.plants.flowerQuality === q2, 'plants.flowerQuality', q2, n);
  });
  const _fq = $('#flowerQuality'); if (_fq) _fq.innerHTML = qChips;
  let list = DB.flowers.filter(f => {
    if (VIEW.plants.flowerSeason && VIEW.plants.flowerSeason !== '不限') {
      if (f.season !== VIEW.plants.flowerSeason) return false;
    }
    if (VIEW.plants.flowerQuality !== '全部' && f.quality !== VIEW.plants.flowerQuality) return false;
    if (q) {
      const hay = (
        (f.name||'') + ' ' + (f.color||'') + ' ' + (f.species||'') + ' ' +
        (f.seedSource||'') + ' ' + (f.desc||'') + ' ' + (f.note||'') + ' ' +
        (f.qualityLabel||'') + ' ' + (f.season||'') + ' ' +
        ((f.hybrid && f.hybrid.mother) || '') + ' ' + ((f.hybrid && f.hybrid.father) || '')
      ).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  const _fc = $('#flowerCount'); if (_fc) _fc.textContent = list.length;
  const _fg = $('#flowerGrid'); if (!_fg) return;
  _fg.innerHTML = list.map(f => {
    const qLabel = f.qualityLabel || ((f.quality||'') + (f.color ? '（' + f.color + '）' : ''));
    let hybridTxt = '基礎色（商店／探索）';
    if (f.hybrid && (f.hybrid.mother || f.hybrid.father)) {
      hybridTxt = (f.hybrid.mother === f.hybrid.father)
        ? (esc(f.hybrid.mother) + '（自交）')
        : (esc(f.hybrid.mother) + ' ＋ ' + esc(f.hybrid.father));
    }
    return '<article class="card plant-card' + (isCollected(f) ? ' collected' : '') + '" data-id="' + esc(f.id) + '">' +
      collectBox(f) +
      '<h3>🌸 ' + esc(f.name) + '</h3>' +
      '<div class="sub">' + esc(f.species||'') + ' · ' + esc(f.season||'') + '</div>' +
      '<div class="tags">' + tag(qLabel, f.quality==='特等'?'gold':(f.quality==='珍稀'?'':'blue')) + qualityTag(f.quality) + (f.price!=null?tag('🪙 ' + f.price, 'gold'):'') + '</div>' +
      '<div class="kv"><span>種子來源</span><b>' + esc(f.seedSource) + '</b></div>' +
      '<div class="kv"><span>成熟時間</span><b>' + esc(f.growTime || '待補充') + '</b></div>' +
      '<div class="kv"><span>雜交配方</span><b>' + hybridTxt + '</b></div>' +
      '<div class="desc">' + esc(f.desc) + '</div>' +
      (f.note ? '<div class="desc" style="color:var(--purple);font-weight:700">⚠ ' + esc(f.note) + '</div>' : '') +
      cardActions(f) +
    '</article>';
  }).join('') || emptyBox('沒有符合的花色。');
}
function renderTrees(){
  const q = (($('#plantSearch') && $('#plantSearch').value) || ($('#treeSearch') && $('#treeSearch').value) || '').trim().toLowerCase();
  let list = DB.trees.filter(t => !q || (t.name + ' ' + t.seedSource + ' ' + t.desc + ' ' + t.note + ' ' + (t.size||'') + ' ' + (t.growTime||'')).toLowerCase().includes(q));
  const _tc = $('#treeCount'); if (_tc) _tc.textContent = list.length;
  const _tg = $('#treeGrid'); if (!_tg) return;
  _tg.innerHTML = list.map(t =>
    '<article class="card plant-card' + (isCollected(t) ? ' collected' : '') + '" data-id="' + esc(t.id) + '">' +
      collectBox(t) +
      '<h3>🌳 ' + esc(t.name) + '</h3>' +
      '<div class="sub">' + esc(t.size) + '</div>' +
      '<div class="kv"><span>種子來源</span><b>' + esc(t.seedSource) + '</b></div>' +
      '<div class="kv"><span>成熟時間</span><b>' + esc(t.growTime || '待補充') + '</b></div>' +
      '<div class="desc">' + esc(t.desc) + '</div>' +
      (t.note ? '<div class="desc" style="color:var(--purple);font-weight:700">⚠ ' + esc(t.note) + '</div>' : '') +
      cardActions(t) +
    '</article>'
  ).join('') || emptyBox('找不到這種樹木。');
}
function renderHybrids(){
  const _hc = $('#hybridCount'); if (_hc) _hc.textContent = (DB.hybrids||[]).length;
  const list = DB.hybrids || [];
  const el = $('#hybridGrid');
  if (!el) return;
  el.innerHTML = list.map(h =>
    '<article class="card plant-card" data-id="' + esc(h.id) + '">' +
      '<h3>🌸 ' + esc(h.child || h.name || '雜交') + '</h3>' +
      '<div class="sub">' + esc((h.season!=null&&h.season!=='')?h.season:'待補充') + ' · 成功率 ' + (h.rate!=null?h.rate+'%':'待補充') + '</div>' +
      '<div class="kv"><span>母本</span><b>' + esc(h.mother || '—') + '</b></div>' +
      '<div class="kv"><span>父本</span><b>' + esc(h.father || '—') + '</b></div>' +
      (h.note ? '<div class="desc">⚠ ' + esc(h.note) + '</div>' : '') +
    '</article>'
  ).join('') || emptyBox('尚無雜交配方資料。');
}
function renderMaterials(){
  const q = ((($('#plantSearch')&&$('#plantSearch').value)||($('#materialSearch')&&$('#materialSearch').value)||'')).trim().toLowerCase();
  const typeCounts = countBy(DB.materials, m => m.type);
  const types = ['木材','樹枝','礦石','黏著劑','野草','海灘','特殊素材'];
  let matChips = chip('全部', VIEW.plants.materialType === '全部', 'plants.materialType', '全部', DB.materials.length);
  types.forEach(function(tp){
    const n = typeCounts[tp] || 0;
    if (n > 0) matChips += chip(tp, VIEW.plants.materialType === tp, 'plants.materialType', tp, n);
  });
  const _mt = $('#materialTypes'); if (_mt) _mt.innerHTML = matChips;
  let list = DB.materials.filter(m => {
    if (VIEW.plants.materialType !== '全部' && m.type !== VIEW.plants.materialType) return false;
    if (q && !(m.name + ' ' + m.en + ' ' + m.type + ' ' + m.desc + ' ' + m.source + ' ' + m.use).toLowerCase().includes(q)) return false;
    return true;
  });
  const _mc = $('#materialCount'); if (_mc) _mc.textContent = list.length;
  const _mg = $('#materialGrid'); if (!_mg) return;
  _mg.innerHTML = list.map(m =>
    '<article class="card plant-card" data-id="' + esc(m.id) + '">' +
      '<span class="card-kind">' + esc(m.type) + '</span>' +
      '<h3>🪵 ' + esc(m.name) + (m.en ? ' <span class="mat-en">' + esc(m.en) + '</span>' : '') + '</h3>' +
      '<div class="sub">' + esc(m.type) + '</div>' +
      '<div class="kv"><span>取得</span><b>' + esc(m.source) + '</b></div>' +
      '<div class="kv"><span>用途</span><b>' + esc(m.use) + '</b></div>' +
      '<div class="desc">' + esc(m.desc) + '</div>' +
      (m.note ? '<div class=\"desc\" style=\"color:var(--purple);font-weight:700\">⚠ ' + esc(m.note) + '</div>' : '') +
      cardActions(m) +
    '</article>'
  ).join('') || emptyBox('找不到這種素材。');
}
function renderPlantUnifiedChips(){
  try {
    if (!VIEW.plants.unifiedCat) VIEW.plants.unifiedCat = '全部';
    const nc = (DB.crops || []).length;
    const nf = (DB.flowers || []).length;
    const nt = (DB.trees || []).length;
    const nm = (DB.materials || []).length;
    const total = nc + nf + nt + nm;
    let html = '';
    const add = (label, key, n) => {
      if (n <= 0 && key !== '全部') return;
      html += chip(label, VIEW.plants.unifiedCat === key, 'plants.unifiedCat', key, key === '全部' ? null : n);
    };
    add('全部', '全部', total);
    add('農作物', 'crops', nc);
    add('花朵', 'flowers', nf);
    add('樹木', 'trees', nt);
    add('素材', 'materials', nm);
    const el = $('#plantUnifiedCats');
    if (el) el.innerHTML = html;
  } catch (e) { console.error(e); }
}
function applyPlantUnifiedVisibility(){
  const cat = (VIEW.plants && VIEW.plants.unifiedCat) || '全部';
  const showC = cat === '全部' || cat === 'crops';
  const showF = cat === '全部' || cat === 'flowers';
  const showT = cat === '全部' || cat === 'trees';
  const showM = cat === '全部' || cat === 'materials';
  const cropGrid = $('#cropGrid'); if (cropGrid) cropGrid.style.display = showC ? '' : 'none';
  const cropPanel = $('#plantCropPanel'); // keep search visible
  const flowerPanel = $('#plantFlowerPanel'); if (flowerPanel) flowerPanel.style.display = showF ? '' : 'none';
  const treePanel = $('#plantTreePanel'); if (treePanel) treePanel.style.display = showT ? '' : 'none';
  const hybridPanel = $('#plantHybridPanel'); if (hybridPanel) hybridPanel.style.display = showF ? '' : 'none';
  const matPanel = $('#plantMaterialPanel'); if (matPanel) matPanel.style.display = showM ? '' : 'none';
  const matWrap = $('#materialGridWrap'); if (matWrap) matWrap.style.display = showM ? '' : 'none';

  const breed = $('#flowerBreedPanel'); if (breed) breed.style.display = showF || cat === '全部' ? '' : 'none';
  const cropGuide = $('#cropGuidePanel'); if (cropGuide) cropGuide.style.display = showC || cat === '全部' ? '' : 'none';
  const cropTypesRow = $('#cropTypesRow'); if (cropTypesRow) cropTypesRow.style.display = showC ? '' : 'none';
}
function updatePlantUnifiedCount(){
  const el = $('#plantUnifiedCount');
  if (!el) return;
  let n = 0;
  const cc = $('#cropCount'); if (cc && (!$('#cropGrid') || $('#cropGrid').style.display !== 'none')) n += parseInt(cc.textContent, 10) || 0;
  const fc = $('#flowerCount'); if (fc && (!$('#plantFlowerPanel') || $('#plantFlowerPanel').style.display !== 'none')) n += parseInt(fc.textContent, 10) || 0;
  const tc = $('#treeCount'); if (tc && (!$('#plantTreePanel') || $('#plantTreePanel').style.display !== 'none')) n += parseInt(tc.textContent, 10) || 0;
  const mc = $('#materialCount'); if (mc && (!$('#plantMaterialPanel') || $('#plantMaterialPanel').style.display !== 'none')) n += parseInt(mc.textContent, 10) || 0;
  el.textContent = n;
}
function renderPlants(){
  try { renderPlantSubtabs(); } catch(_e) { console.warn('renderPlantSubtabs', _e); }
  try { renderPlantUnifiedChips(); } catch(_e) { console.warn('renderPlantUnifiedChips', _e); }
  const pcp = $('#plantCropPanel'); if (pcp) pcp.hidden = false;
  const fz = $('#fertilizerPanel'); if (fz) fz.hidden = false;
  if ($('#cropGrid')) $('#cropGrid').hidden = false;
  if ($('#plantFlowerPanel')) $('#plantFlowerPanel').hidden = false;
  if ($('#plantTreePanel')) $('#plantTreePanel').hidden = false;
  if ($('#plantHybridPanel')) $('#plantHybridPanel').hidden = false;
  if ($('#plantMaterialPanel')) $('#plantMaterialPanel').hidden = false;
  // sync material search from unified
  try {
    const u = $('#plantSearch');
    const m = $('#materialSearch');
    if (u && m) m.value = u.value;
  } catch(_){}
  // 各自 try，避免單一子渲染失敗讓整頁花草停留在 0
  try { renderCrops(); } catch(_e) { console.warn('renderCrops', _e); }
  try { renderFlowers(); } catch(_e) { console.warn('renderFlowers', _e); }
  try { renderTrees(); } catch(_e) { console.warn('renderTrees', _e); }
  try { renderHybrids(); } catch(_e) { console.warn('renderHybrids', _e); }
  try { renderMaterials(); } catch(_e) { console.warn('renderMaterials', _e); }
  try { applyPlantUnifiedVisibility(); } catch(_e) {}
  try { updatePlantUnifiedCount(); } catch(_e) {}
}
window.renderPlants = renderPlants;
window.renderCrops = renderCrops;
window.renderFlowers = renderFlowers;
window.renderTrees = renderTrees;
window.renderMaterials = renderMaterials;


// ---------- 家具 ----------
function furnitureMatches(){
  const q = (($('#furnitureSearch') && $('#furnitureSearch').value) || '').trim().toLowerCase();
  return (DB.furniture || []).filter(function(f){
    const colors = Array.isArray(f.colors) ? f.colors : [];
    const mats = Array.isArray(f.materials) ? f.materials : [];
    if (VIEW.furniture.cat !== '全部' && f.category !== VIEW.furniture.cat) return false;
    if (VIEW.furniture.quality !== '不限' && f.quality !== VIEW.furniture.quality) return false;
    if (VIEW.furniture.color !== '不限' && colors.indexOf(VIEW.furniture.color) < 0) return false;
    if (VIEW.furniture.material !== '不限' && mats.indexOf(VIEW.furniture.material) < 0) return false;
    if (VIEW.furniture.diy && !f.diy) return false;
    if (VIEW.furniture.gacha && !(f.source.includes('星海') || f.name.includes('星海'))) return false;
    if (VIEW.furniture.unowned && isCollected(f)) return false;
    if (q && !(f.name + ' ' + f.category + ' ' + f.colors.join(' ') + ' ' + f.materials.join(' ') + ' ' + f.desc + ' ' + f.source).toLowerCase().includes(q)) return false;
    return true;
  });
}
function renderFurnitureFilters(){
  const list = DB.furniture || [];
  const catCounts = countBy(list, function(f){ return f.category; });
  const qualityCounts = countBy(list, function(f){ return f.quality; });
  const colorCounts = countBy(list.flatMap(function(f){ return Array.isArray(f.colors) ? f.colors : []; }), function(c){ return c; });
  const matCounts = countBy(list.flatMap(function(f){ return Array.isArray(f.materials) ? f.materials : []; }), function(m){ return m; });
  $('#furnitureCats').innerHTML = chip('全部', VIEW.furniture.cat === '全部', 'furniture.cat', '全部', DB.furniture.length) +
    ['座椅','桌椅','床與衛浴','燈具','電器與設備','擺飾','牆面與地板','植物','戶外','其他'].map(c =>
      chip(c + ' <b>' + (catCounts[c] || 0) + '</b>', VIEW.furniture.cat === c, 'furniture.cat', c)
    ).join('');
  $('#furnitureQuality').innerHTML = chip('不限', VIEW.furniture.quality === '不限', 'furniture.quality', '不限') +
    ['奇異','特等','珍稀','優質','普通'].map(q => chip(q + ' <b>' + (qualityCounts[q] || 0) + '</b>', VIEW.furniture.quality === q, 'furniture.quality', q)).join('');
  $('#furnitureColor').innerHTML = chip('不限', VIEW.furniture.color === '不限', 'furniture.color', '不限') +
    Object.keys(FURNITURE_COLOR_COUNTS).map(c => chip(c + ' <b>' + (colorCounts[c] || 0) + '</b>', VIEW.furniture.color === c, 'furniture.color', c)).join('');
  $('#furnitureMaterial').innerHTML = chip('不限', VIEW.furniture.material === '不限', 'furniture.material', '不限') +
    Object.keys(FURNITURE_MATERIAL_COUNTS).map(m => chip(m + ' <b>' + (matCounts[m] || 0) + '</b>', VIEW.furniture.material === m, 'furniture.material', m)).join('');
  $('#furnitureOther').innerHTML =
    '<button class="chip' + (VIEW.furniture.diy ? ' active' : '') + '" type="button" data-toggle="furniture.diy">🛠️ 可以 DIY</button>' +
    '<button class="chip' + (VIEW.furniture.gacha ? ' active' : '') + '" type="button" data-toggle="furniture.gacha">⛵ 星海喚舟</button>' +
    '<button class="chip' + (VIEW.furniture.unowned ? ' active' : '') + '" type="button" data-toggle="furniture.unowned">只看還沒有的</button>';
  const cc = collectedCount(DB.furniture);
  $('#furnitureCollected').textContent = cc;
  $('#furnitureTotal').textContent = DB.furniture.length;
  $('#furnitureBar').style.width = (DB.furniture.length ? cc / DB.furniture.length * 100 : 0) + '%';
}
function furnitureCard(f){
  const colors = Array.isArray(f.colors) ? f.colors : (f.color ? [f.color] : []);
  const mats = Array.isArray(f.materials) ? f.materials : (f.material ? [f.material] : []);
  const dots = colors.map(function(c){
    return '<span class="color-dot" title="' + esc(c) + '" style="background:' + (COLOR_HEX[c] || '#ccc') + '"></span>';
  }).join('');
  colors.forEach(function(c){ if (!COLOR_HEX[c]) COLOR_HEX[c] = '#ccc'; });
  const matLabel = mats.length ? mats.join('、') : (f.material || '待補充');
  const colorLabel = colors.length ? colors.join('、') : '待補充';
  const src = f.source || '待補充';
  const isDiy = !!(f.diy && f.diyMats && f.diyMats.length);
  const matsHtml = isDiy
    ? f.diyMats.map(function(m){
        return '<span class="tag wiki-tag" data-entity-name="' + esc(m.name) + '">' + esc(m.name + '×' + m.qty) + '</span>';
      }).join('')
    : '';
  return '<article class="card furniture-card" data-id="' + esc(f.id) + '">' +
    collectBox(f) +
    '<h3>' + esc(f.name) + '</h3>' +
    '<div class="sub">' + esc(f.category || '') + (f.quality ? ' · ' + esc(f.quality) : '') + '</div>' +
    '<div class="tags">' + qualityTag(f.quality) + colors.map(function(c){ return tag(c); }).join('') + mats.map(function(m){ return wikiTag(m); }).join('') + '</div>' +
    '<div class="kv" style="margin-top:7px"><span>材質</span><b>' + esc(matLabel) + '</b></div>' +
    '<div class="kv"><span>顏色</span><b>' + dots + ' ' + esc(colorLabel) + '</b></div>' +
    '<div class="kv"><span>佔地</span><b>' + esc(f.size || '待補充') + '</b></div>' +
    '<div class="kv"><span>來源</span><b>' + esc(src) + '</b></div>' +
    '<div class="kv"><span>製作材料</span><b>' + (isDiy ? matsHtml : '無（非製作取得）') + '</b></div>' +
    (f.desc ? '<div class="desc">' + esc(f.desc) + '</div>' : '') +
    (isDiy ? '<div class="card-actions"><button class="mini-btn" type="button" data-add-cart="' + esc(f.id) + '">＋ 加入計算</button></div>' : '') +
    cardActions(f) +
  '</article>';
}
function renderCart(){
  const entries = state.cart.map(id => DB.furniture.find(f => f.id === id)).filter(Boolean);
  $('#cartCount').textContent = entries.length + ' 件';
  if (!entries.length){
    $('#cartList').innerHTML = '<span style="font-size:0.75rem;color:var(--muted)">尚未加入家具。點 DIY 家具卡片上的「＋ 加入計算」。</span>';
    return;
  }
  const totals = {};
  entries.forEach(f => f.diyMats.forEach(m => { totals[m.name] = (totals[m.name] || 0) + m.qty; }));
  $('#cartList').innerHTML = Object.keys(totals).map(k => '<span class="total-chip wiki-tag" data-entity-name="' + esc(k) + '" title="點擊查看材料取得方式">' + esc(k) + ' ×' + totals[k] + '</span>').join('');
}
function renderFurniture(){
  renderFurnitureFilters();
  const list = furnitureMatches();
  $('#furnitureCount').textContent = list.length;
  $('#furnitureGrid').innerHTML = list.slice(0, VIEW.furniture.page).map(furnitureCard).join('') || emptyBox('沒有符合的家具，試著放寬顏色或材質。');
  $('#furnitureMore').innerHTML = pageButtons(list, VIEW.furniture.page, 'furniture');
  renderCart();
}

// ---------- 穿搭 ----------
function outfitMatches(){
  const q = (($('#outfitSearch') && $('#outfitSearch').value) || (VIEW.outfits && VIEW.outfits.q) || '').trim().toLowerCase();
  const V = VIEW.outfits || {};
  return (DB.outfits || []).filter(function(o){
    if (V.part && V.part !== '全部' && o.part !== V.part) return false;
    if (V.quality && V.quality !== '全部' && o.quality !== V.quality) return false;
    if (V.source && V.source !== '全部' && o.source !== V.source) return false;
    if (V.color && V.color !== '全部' && o.color !== V.color) return false;
    if (V.style && V.style !== '全部' && o.style !== V.style && o.setStyle !== V.style) return false;
    if (q) {
      const hay = [o.name, o.part, o.color, o.style, o.setStyle, o.source, o.set, o.desc, o.note].join(' ').toLowerCase();
      if (hay.indexOf(q) < 0) return false;
    }
    return true;
  });
}
function renderOutfitFilters(){
  const list = DB.outfits || [];
  const partCounts = countBy(list, function(o){ return o.part; });
  const qualityCounts = countBy(list, function(o){ return o.quality; });
  const sourceCounts = countBy(list, function(o){ return o.source; });
  const colorCounts = countBy(list, function(o){ return o.color; });
  const styleCounts = countBy(list, function(o){ return o.style || o.setStyle; });
  const V = VIEW.outfits || {};
  const partsEl = $('#outfitParts');
  if (partsEl) partsEl.innerHTML =
    chip('全部', !V.part || V.part === '全部', 'outfits.part', '全部', list.length) +
    Object.keys(OUTFIT_PART_COUNTS).map(function(p){ return chip(p, V.part === p, 'outfits.part', p, partCounts[p] || 0); }).join('');
  const qEl = $('#outfitQuality');
  if (qEl) qEl.innerHTML =
    chip('全部', !V.quality || V.quality === '全部', 'outfits.quality', '全部', list.length) +
    ['普通','優質','珍稀','特等','奇異'].map(function(q){ return chip(q, V.quality === q, 'outfits.quality', q, qualityCounts[q] || 0); }).join('');
  const sEl = $('#outfitSource');
  if (sEl) sEl.innerHTML =
    chip('全部', !V.source || V.source === '全部', 'outfits.source', '全部', list.length) +
    OUTFIT_SOURCES.map(function(s){ return chip(s, V.source === s, 'outfits.source', s, sourceCounts[s] || 0); }).join('');
  const cEl = $('#outfitColors');
  if (cEl) {
    const colors = Object.keys(colorCounts).filter(Boolean).sort(function(a,b){ return colorCounts[b]-colorCounts[a]; });
    cEl.innerHTML =
      chip('全部', !V.color || V.color === '全部', 'outfits.color', '全部', list.length) +
      colors.map(function(c){ return chip(c, V.color === c, 'outfits.color', c, colorCounts[c] || 0); }).join('');
  }
  const stEl = $('#outfitStyles');
  if (stEl) {
    const styles = Object.keys(styleCounts).filter(Boolean).sort(function(a,b){ return styleCounts[b]-styleCounts[a]; });
    stEl.innerHTML =
      chip('全部', !V.style || V.style === '全部', 'outfits.style', '全部', list.length) +
      styles.map(function(s){ return chip(s, V.style === s, 'outfits.style', s, styleCounts[s] || 0); }).join('');
  }
}
function renderOutfits(){
  renderOutfitFilters();
  const mode = (VIEW.outfits && VIEW.outfits.mode) || 'item';
  const note = $('#outfitSetNote');
  if (note) note.hidden = mode !== 'set';
  if (mode === 'set') {
    const sets = (DB.outfitSets || OUTFIT_SETS || []).slice();
    const q = ((VIEW.outfits && VIEW.outfits.q) || '').trim().toLowerCase();
    const filtered = q ? sets.filter(s => (s.name + s.style).toLowerCase().includes(q)) : sets;
    $('#outfitCount').textContent = filtered.length;
    $('#outfitGrid').innerHTML = filtered.map(s => {
      const members = (DB.outfits || []).filter(o => o.set === s.name);
      const got = members.filter(o => state.collected && state.collected[o.id]).length;
      return '<article class="card">' +
        '<h3>🎀 ' + esc(s.name) + '</h3>' +
        '<div class="sub">套裝 · 約 ' + (s.pieces || members.length || '?') + ' 件 · ' + esc(s.style || '') + '</div>' +
        '<div class="tags">' + tag(s.style || '套裝') + tag('穿搭整理') + '</div>' +
        '<div class="kv" style="margin-top:6px"><span>本站已連動單品</span><b>' + members.length + ' 件</b></div>' +
        '<div class="kv"><span>已收集</span><b>' + got + ' / ' + members.length + '</b></div>' +
        '<div class="desc">點「查看單品」切回單品模式並篩此套裝名稱。</div>' +
        '<div class="card-actions"><button class="mini-btn" type="button" data-outfit-set-filter="' + esc(s.name) + '">👗 查看單品</button></div>' +
      '</article>';
    }).join('') || emptyBox('沒有符合的套裝。');
    $('#outfitMore').innerHTML = '';
    return;
  }
  const list = outfitMatches();
  $('#outfitCount').textContent = list.length;
  if ($('#outfitCollected')) $('#outfitCollected').textContent = (DB.outfits||[]).filter(function(o){ return state.collected && state.collected[o.id]; }).length;
  if ($('#outfitTotal')) $('#outfitTotal').textContent = (DB.outfits||[]).length;
  $('#outfitGrid').innerHTML = list.slice(0, VIEW.outfits.page).map(function(o){
    const setLabel = o.set ? esc(o.set) : '散件（無所屬套裝）';
    const mats = (o.materials && o.materials.length)
      ? o.materials.map(function(m){ return '<span class="wiki-tag" data-entity-name="' + esc(m.name) + '">' + esc(m.name) + '</span>×' + esc(m.qty); }).join('、')
      : '';
    return '<article class="card" data-id="' + esc(o.id) + '">' +
      '<div class="outfit-head">' +
        '<h3 style="margin:0">👗 ' + esc(o.name) + '</h3>' +
        '<span class="outfit-head-right">' +
          '<span class="tag">' + esc(o.part || '') + '</span>' +
          '<input class="outfit-check" type="checkbox" data-collect="' + esc(o.id) + '" aria-label="標記 ' + esc(o.name || '') + ' 已收集"' + (isCollected(o) ? ' checked' : '') + '>' +
        '</span>' +
      '</div>' +
      '<div class="tags" style="margin-top:6px">' + qualityTag(o.quality) + tag(o.source || '待補充') + tag(o.color || '待補充') + tag(o.style || o.setStyle || '待補充') + '</div>' +
      '<div class="kv" style="margin-top:6px"><span>品質</span><b>' + esc(o.quality || '待補充') + '</b></div>' +
      '<div class="kv"><span>來源</span><b>' + esc(o.source || '待補充') + '</b></div>' +
      '<div class="kv"><span>顏色</span><b>' + esc(o.color || '待補充') + '</b></div>' +
      '<div class="kv"><span>風格</span><b>' + esc(o.style || o.setStyle || '待補充') + '</b></div>' +
      '<div class="kv"><span>所屬套裝</span><b>' + setLabel + (o.set && o.setPieces ? '（約 ' + o.setPieces + ' 件）' : '') + '</b></div>' +
      (mats ? '<div class="kv"><span>材料</span><b>' + mats + '</b></div>' : '') +
      '<div class="desc">' + esc(o.desc || o.note || '待補充') + '</div>' +
      (o.custom ? '<div class="card-actions"><button class="mini-btn danger" type="button" data-del-custom="' + esc(o.id) + '">刪除自訂</button></div>' : '') +
    '</article>';
  }).join('') || emptyBox('沒有符合的穿搭，試著清除篩選或換個關鍵字。');
  $('#outfitMore').innerHTML = pageButtons(list, VIEW.outfits.page, 'outfits');
}

// ---------- 星海喚舟 ----------
let lastGacha = [];
function drawGachaOne(){
  state.gacha.pulls++;
  state.gacha.sinceSSR++;
  let rarity;
  if (state.gacha.sinceSSR >= 60) rarity = 'SSR';
  else {
    const n = R();
    rarity = n < 0.05 ? 'SSR' : (n < 0.25 ? 'SR' : 'R');
  }
  if (rarity === 'SSR') state.gacha.sinceSSR = 0;
  const pool = DB.gacha.filter(g => g.rarity === rarity);
  return pick(pool.length ? pool : DB.gacha);
}
function gachaPull(times){
  const results = [];
  for (let i = 0; i < times; i++) results.push(drawGachaOne());
  if (times === 10 && !results.some(r => r.rarity === 'SR' || r.rarity === 'SSR')){
    results[9] = pick(DB.gacha.filter(g => g.rarity === 'SR'));
  }
  lastGacha = results;
  state.gacha.history = results.map(r => r.rarity + '・' + r.name).concat(state.gacha.history).slice(0, 18);
  saveState();
  renderBoat();
  const n = results.filter(r => r.rarity === 'SSR').length;
  toast(n ? ('🌠 抽到 SSR ×' + n + '！') : '抽卡完成，帶回 ' + times + ' 件星海寶物。');
}
function renderBoat(){
  const g = state.gacha;
  $('#gachaPulls').textContent = g.pulls;
  $('#gachaPity').textContent = '距離 SSR 保底還有 ' + Math.max(0, 60 - g.sinceSSR) + ' 抽';
  $('#gachaResults').innerHTML = lastGacha.map((r, i) =>
    '<div class="pull ' + r.rarity + '" style="animation-delay:' + (i * 30) + 'ms">' +
      '<span class="emoji">' + r.emoji + '</span>' +
      '<span class="rar">' + r.rarity + '</span><br>' + esc(r.name) +
    '</div>'
  ).join('') || '<span style="color:var(--muted);font-size:0.75rem">按上方按鈕開始抽卡。</span>';
  $('#gachaHistory').innerHTML = g.history.length ? g.history.map(h => '<span>' + esc(h) + '</span>').join('') : '<span style="color:var(--muted);font-size:0.75rem">還沒有紀錄。</span>';
  $('#gachaPool').innerHTML = DB.gacha.map(x => tag(x.emoji + ' ' + x.name + '・' + x.rarity, x.rarity === 'SSR' ? 'gold' : x.rarity === 'SR' ? '' : 'blue')).join('');
}

// ---------- 食材對照 ----------
function renderIngredients(){
  if (!VIEW.ingredients) VIEW.ingredients = { type: '全部', page: 60 };
  if (VIEW.ingredients.page == null || VIEW.ingredients.page < 1) VIEW.ingredients.page = 100;
  if (!VIEW.ingredients.type) VIEW.ingredients.type = '全部';
  const ings = DB.ingredients || [];
  const typeCounts = countBy(ings, i => i.type);
  const q = (($('#ingredientSearch') || {}).value || '').trim().toLowerCase();
  const typesEl = $('#ingredientTypes');
  if (typesEl) typesEl.innerHTML = chip('全部', VIEW.ingredients.type === '全部', 'ingredients.type', '全部', ings.length) +
    Object.keys(typeCounts).map(t => chip(t + ' <b>' + typeCounts[t] + '</b>', VIEW.ingredients.type === t, 'ingredients.type', t)).join('');
  let list = ings.filter(i => {
    if (VIEW.ingredients.type !== '全部' && i.type !== VIEW.ingredients.type) return false;
    if (q && !(i.name + ' ' + i.type + ' ' + (i.source||'') + ' ' + (i.desc||'')).toLowerCase().includes(q)) return false;
    return true;
  });
  const countEl = $('#ingredientCount');
  if (countEl) countEl.textContent = list.length;
  const gridEl = $('#ingredientGrid');
  if (!gridEl) { console.warn('ingredientGrid missing'); return; }
  gridEl.innerHTML = list.slice(0, VIEW.ingredients.page).map(i => {
    // Recipes that consume this ingredient (safe lookup — never break the grid)
    let used = [];
    try {
      const recipes = Array.isArray(DB.recipes) ? DB.recipes : [];
      used = recipes.filter(function(r){
        if (!r) return false;
        try {
          if ((r.mats || []).some(function(m){ return m && m.name && (m.name === i.name || String(m.name).indexOf(i.name) >= 0); })) return true;
          return (r.tags || []).indexOf(i.name) >= 0;
        } catch (_e) { return false; }
      }).slice(0, 6).map(function(r){ return r.name; }).filter(Boolean);
    } catch (_e) { used = []; }
    const usedHtml = used.length
      ? used.map(function(n){ return '<span class="wiki-tag" data-entity-name="' + esc(n) + '" title="查食譜">' + esc(n) + '</span>'; }).join('、')
      : '多道隱藏食譜';
    // Compact card: icon + name + type badge, then obtain / used-in
    return '<article class="card" data-id="' + esc(i.id) + '" data-skip-decorate="1">' +
      '<span class="card-kind">' + esc(i.type || '') + '</span>' +
      '<h3><span class="ing-icon" aria-hidden="true">' + esc(i.icon || '🍑') + '</span> <span class="wiki-tag" data-entity-name="' + esc(i.name) + '" title="查食材">' + esc(i.name) + '</span></h3>' +
      '<div class="kv kv-stack"><span>取得</span><b>' + esc(i.source || '待補充') + '</b></div>' +
      '<div class="kv kv-stack"><span>可用於</span><b>' + usedHtml + '</b></div>' +
      (typeof cardActions === 'function' ? cardActions(i) : '') +
    '</article>';
  }).join('') || emptyBox('找不到這種食材。');
  const moreEl = $('#ingredientMore'); if (moreEl) moreEl.innerHTML = pageButtons(list, VIEW.ingredients.page, 'ingredients');
}


// ---------- 採集素材（兌換券／活動代幣／純製作材料）----------
const GATHER_DEFS = [
  // [名稱, 英文, 類型, 遊戲內描述, 來源, 用途]
  ['萬象禮券','Myriad Voucher','兌換券','萬象商店通用的禮券，可用來兌換限定家具、服飾與稀有素材，票面印著旋轉的星球紋樣。','活動獎勵、星海航行結算、每日委託累積兌換取得。','於萬象商店兌換限定家具、服飾與稀有製作素材。'],
  ['街樂果凍','Street Jelly','活動代幣','街頭音樂祭的活動代幣，做成甜味果凍的模樣，據說集滿一整袋會散發音樂聲。','街樂祭活動期間完成攤位小遊戲與舞台任務取得。','於街樂祭兌換攤兌換限定擺設、樂器與活動服飾。'],
  ['讚讚果凍','Praise Jelly','活動代幣','按讚累積的活動代幣，質地彈牙，捏一下會發出「讚」的一聲。','活動期間替友鄰的佈置與照片按讚、或收到他人按讚時取得。','於讚讚商店兌換活動限定家具、貼圖與裝飾。'],
  ['禮帽魔術券','Top Hat Ticket','兌換券','魔術秀主題活動的入場兼兌換券，邊角壓著一頂小禮帽浮雕。','完成魔術秀活動任務、開啟活動抽獎箱取得。','於魔術秀商店兌換禮帽、魔術道具與舞台佈景。'],
  ['奇蹟星鈴','Miracle Star Bell','活動代幣','星型的許願鈴鐺，搖響後能兌換當期限定的奇蹟商品。','星鈴許願活動、流星雨夜於星嶼採集取得。','於奇蹟商店兌換限定家具與星海主題裝飾。'],
  ['友鄰服飾幣','Neighbor Outfit Coin','兌換券','友鄰交換制度中流通的服飾專用幣，正面刻著兩個手牽手的小人。','與友鄰交換物品、完成友鄰委託與好感度獎勵取得。','於友鄰服飾店兌換服裝、鞋帽與配件。'],
  ['碎木','Wood Scraps','木材','砍伐後散落的木屑與短木片，是最基礎的木料，堆在一起時帶著新鮮樹脂味。','砍伐島上樹木取得，樹樁周圍與林間地面也常散落。','生火、堆肥與木板加工的初階材料。'],
  ['熱木','Heatwood','木材','生長在火山地帶的木材，握在手裡仍有餘溫，切面呈暗紅。','火山星嶼的熱帶樹木砍伐取得。','溫室設備、爐具與耐熱家具製作。'],
  ['銀杏木','Ginkgo Wood','木材','淡黃色木紋細緻均勻，帶著淡淡果香，打磨後光澤溫潤。','秋季於銀杏樹砍伐取得。','高級家具、樂器與飾品底座製作。'],
  ['龍血樹木','Dragon Blood Wood','木材','切口會滲出暗紅樹脂的稀有木材，木紋如血線般蜿蜒。','龍血樹砍伐取得，需較高斧頭等級。','稀有家具、紅色染料與高價收購出售。'],
  ['杉木','Cedar Wood','木材','筆直輕盈並帶清冽木香，是搭建房屋最常用的木材。','山地與寒帶森林砍伐取得。','建材、樑柱與戶外家具製作。'],
  ['原木','Log','木材','完整的一段樹幹，木料充足，年輪清晰可見。','砍伐成樹取得。','加工為木板與木樑，用於大型家具與建築。'],
  ['竹子','Bamboo','木材','中空有節、韌性極佳，敲起來會發出清脆聲響。','竹林採集取得。','竹製家具、籬笆、釣竿與水管制作。'],
  ['猢猻木','Baobab Wood','木材','粗壯儲水的樹幹，質地偏鬆軟，切面像海綿。','草原星嶼的猢猻木砍伐取得。','收納類家具、木桶與雕刻擺設。'],
  ['仙人掌纖維','Cactus Fiber','木材','從仙人掌表皮抽出的纖維，耐磨耐旱，拉扯時不易斷。','沙漠星嶼仙人掌採集取得。','布料、繩索與沙漠風家具製作。'],
  ['寒松木','Frostpine Wood','木材','寒帶松木纖維緊密，帶著松脂與霜的氣味。','雪地星嶼寒松砍伐取得。','冬季家具、節慶佈置與木屋建材。'],
  ['樹枝','Twig','樹枝','隨手可撿的細枝，長短不一，常被拿來當作引火材料。','樹下撿拾、砍伐樹木時掉落取得。','DIY 小物、營火與籬笆製作。'],
  ['果樹樹枝','Fruit Tree Branch','樹枝','帶著果香的枝條，切口新鮮時可以接穗。','果樹修剪與採收時取得。','果樹嫁接、果園佈置與 DIY 材料。'],
  ['楓木樹枝','Maple Branch','樹枝','葉形如楓、木質偏紅，秋天時整枝都是橙紅色。','秋季於楓樹周邊撿拾取得。','秋季佈置、紅色染料與木製飾品。'],
  ['銀杏樹枝','Ginkgo Branch','樹枝','帶著金黃葉片的枝條，風乾後仍不易落葉。','銀杏樹下撿拾取得。','花環、秋季佈置與書籤類小物。'],
  ['碎石','Stone Shard','礦石','敲碎後的小石塊，邊角鋒利，堆起來可以當簡易地基。','敲碎石堆取得。','石磚、鋪路與石系家具製作。'],
  ['鐵礦石','Iron Ore','礦石','含鐵的暗灰礦石，重量扎實，斷面有金屬光澤。','礦脈敲取取得。','熔煉成鐵錠，用於工具升級與機械家具。'],
  ['石英','Quartz','礦石','透明結晶體，能折射光線，敲下來時會發出細微共鳴。','礦脈與洞窟採集取得。','玻璃、燈具與裝飾品製作。'],
  ['流金石','Flowstone','礦石','表面有流動金屬光澤的礦石，光線下像液體在石頭裡滾動。','洞窟深處礦脈取得。','高級金屬零件、飾品製作，也是熱貝爾的指定喜愛。'],
  ['輝銅石','Bornite','礦石','帶藍紫虹彩的銅礦，氧化後顏色會更加鮮豔。','礦脈敲取取得。','銅錠、電器零件與彩色染料。'],
  ['基礎銅礦','Copper Ore','礦石','常見的紅褐色銅礦，是早期機械零件的主要來源。','礦脈敲取取得。','銅錠、電線與機械零件製作。'],
  ['隕星礦石','Meteorite Ore','礦石','天外墜落後凝結的礦石，表面帶星塵狀紋理。','流星雨後於星嶼地表拾取。','星海系列家具與特殊裝備製作。'],
  ['鹽塊','Salt Block','礦石','結晶鹽塊，鹹味濃厚，敲碎後可當粗鹽使用。','鹽湖與海邊岩層採集取得。','調味、食材保存與雪地融雪。'],
  ['黏土','Clay','礦石','濕軟可塑，捏在手中會留下清楚指痕。','河岸與低窪地採集取得。','陶器、磚塊與陶瓷家具製作。'],
  ['未知原石','Unknown Raw Stone','礦石','無法辨識成分的原石，敲開前沒人知道裡面是什麼。','深層礦脈與星嶼裂縫取得。','鑑定後可加工為稀有素材或收藏出售。'],
  ['樹膠','Tree Resin','黏著劑','樹木流出的天然膠質，遇冷會凝固、加熱後恢復黏性。','砍伐樹木時收集、樹幹定點採集取得。','黏著劑、家具修補與 DIY 接合。'],
  ['合成樹膠','Synthetic Resin','黏著劑','以樹膠與化學材料調製而成，黏性更強且乾得更快。','於工作台以樹膠合成取得。','高強度黏著、DIY 組裝與防水修補。'],
  ['雜草','Weed','野草','隨處可見的野草，拔起來還帶著泥土與草香。','島上草地拔除取得。','肥料、餵食牧場動物與 DIY 填充素材。'],
  ['碎貝殼','Shell Fragment','海灘','被海浪磨碎的貝殼碎片，邊緣圓潤，顏色潔白。','沙灘撿拾取得。','飾品、風鈴與鈣質肥料製作。'],
  ['珊瑚枝','Coral Branch','海灘','淺海折斷的珊瑚枝，離水後仍保留著粉橘色澤。','潮間帶採集取得。','海洋風家具、飾品與水族擺設。'],
  ['純淨雪花','Pure Snowflake','特殊素材','未受汙染的雪花結晶，落在掌心不會立刻融化。','雪地星嶼空中接取、雪停後於乾淨雪面採集。','冰系家具、冷飲與節慶佈置。'],
  ['雪晶','Snow Crystal','特殊素材','凝結成晶的雪，硬度較高，敲下來像小冰塊。','雪堆與冰面敲取取得。','冰雕、冷凍保存與冬季家具製作。']
];

function initGather(){
  // 原本的「桃採素材」分頁已移除：兌換券併入百科、其餘素材併入種花草
  if (initGather.done) return;
  initGather.done = true;
  GATHER_DEFS.forEach((g, i) => {
    const [name, en, type, desc, source, use] = g;
    if (type === '兌換券' || type === '活動代幣'){
      DB.wiki.push({
        id: 'wk-v-' + (i + 1), name: name, category: '兌換券與活動代幣', kind: '兌換券與活動代幣',
        obtain: source, use: use, note: desc
      });
    } else {
      DB.materials.push({ id: 'mt-' + (i + 1), name: name, en: en, type: type, source: source, use: use, desc: desc, note: '' });
    }
  });
}

// ---------- 每日清單 ----------
const DAILY_GROUPS = [
  { title:'❄️ 沐雪季限定（冬日得閒時）', icon:'❄️', snow:true, tasks:[
    ['s1','完成「每日足跡」4 項雪季任務','每日刷新，領取雪泉阿奇寶；季卡每日額外 +1 個','重複'],
    ['s2','交付「雪泉阿奇寶」推進紀念禮','贈送給鶴玉、綿朵莉或熱貝爾，推進 0/72 階限定獎勵','重複'],
    ['s3','清掃自家星球「冬季小雪堆」','每日刷新，清掃收集冰晶兌換冬季限定家具','重複'],
    ['s4','探索「沐雪季星海（禾夏 H84 區）」','推進三位限定友鄰相遇次數、採三色冰凌花與 48 種限定生物','重複']
  ]},
  { title:'🪐 星球上', icon:'🌍', tasks:[
    ['d0','⚓ 每日必買：星海旅行「星錨」（每日限購 3 個）','每日 06:00 刷新限購次數，星錨是前往星嶼探索、蒐集稀有木材礦石與偶遇新友鄰的核心消耗品，建議每天上線第一時間買滿 3 個！','重複'],
    ['d1','採作物和花澆水','遊戲說「每天澆水，作物才會長得好」；每天澆水，還有機會培育出新的花色。','重複'],
    ['d2','看作物收購價、賣作物','作物收購價每天 12 點和 20 點更新，會隨市場需求上漲或下跌。','隨機'],
    ['d3','逛逛連商店','商店每天都會更新。','隨機'],
    ['d4','烹飪料理','用流理臺烹飪，學會更多食譜可以提升廚師等級；重複烹飪拿到的經驗每天有上限。','重複'],
    ['d4b','星配送','初始每日 2 次，升級後可增加次數。','重複']
  ]},
  { title:'💌 友鄰', icon:'👥', tasks:[
    ['d5','找每位友鄰聊天','每天第一次和友鄰聊天，會提升親密度。','隨機'],
    ['d6','送每位友鄰一份禮物','每天可以送一次；送喜愛和好感的禮物會額外增加親密度，反感的禮物會被退回。','重複'],
    ['d7','邀請聚餐（每週 2 次）','每週最多 2 次。送禮與宴請可參考「💌 桃好全星系NPC」頁（點此跳轉）。','隨機'],
    ['d8','參加友鄰活動','友鄰偶爾會邀請你參加晚餐、運動或音樂會。','隨機']
  ]},
  { title:'🌱 種植與花卉', icon:'🌿', tasks:[
    ['d9','播種或補種','把成熟的作物採收後補上新的種子。','重複'],
    ['d10','施肥或除草','雜草會搶養分，施肥可提升果實品質。','重複'],
    ['d11','澆水','每天澆水一次；雨天可以偷懶。','重複'],
    ['d12','採收花卉','稀有花色採收會退化，想保留就先別採。','重複'],
    ['d12b','鮮花雜交','每日品質上限參考：藍 10、紫 8、金 6（以遊戲內實際判定為準）。','重複']
  ]},
  { title:'🔎 探索與收集', icon:'🧭', tasks:[
    ['d13','每天 2 條魚王','鎖定魚王出沒水域與時段，品質與售價更高。','隨機'],
    ['d14','堆雪人 3 次','沐雪季／雪地玩法；完成次數以遊戲內為準。','隨機'],
    ['d15','採集野生素材','碎木、石頭、藤草與野果都順手撿；並留意沙灘上的漂流星。','重複'],
    ['d16','飛流星 3 顆','星海／沙灘相關的漂流星或飛流星進度，以當日可採為準。','隨機'],
    ['d30','伐重要樹木如(竹子/龍血樹)','星嶼採伐竹子、龍血樹等重要樹木素材。','重複']
  ]},
  { title:'🧺 商店與整理', icon:'🛒', tasks:[
    ['d17','查看市集收購價','先看今天高價收購什麼，再決定賣哪一批。','隨機'],
    ['d18','檢查購買自己和好友商店的家具','逛自己與好友的商店，補齊想要的家具。','重複'],
    ['d19','在洛米電視購買星錨 ×3','於洛米電視購買星錨 3 個（注意不要超過 10 個上限）。','重複'],
    ['d20','購買自己和好友商店的種子','補齊作物／花卉種子，方便隔日播種。','重複'],
    ['d21','查看活動頁','限時活動常常有免費獎勵。','隨機'],
    ['d22','領取每日獎勵','別忘了信箱與每日登入獎勵。','重複'],
    ['d23','好友星球採集','每日 3 次。','重複'],
    ['d24','寄售架（天 5 開放）','每格上架 1 次；購買其他玩家商品每日 3 次。','重複'],
    ['d25','友情禮盒（天 6 開放）','每個玩家可送 1 個；收取每日有上限。','重複'],
    ['d26','見面禮（天 6 開放）','可上架 3 個；可無限拿，每位玩家各 1 個。','重複']
  ]},
  { title:'✨ 可選行為', icon:'🎯', tasks:[
    ['d27','街樂果凍','星空街市 80、果凍飲料 50／日（以遊戲內為準）。','隨機'],
    ['d28','魔術券','兌換 10 個；抽獎額外最多再得 3 個／日。','隨機']
  ]}
];
function renderDaily(){
  const all = DAILY_GROUPS.flatMap(g => g.tasks);
  const done = all.filter(t => state.daily[t[0]]).length;
  const doneEl = $('#dailyDone');
  if (doneEl) doneEl.textContent = done + ' / ' + all.length;
  const bar = $('#dailyBar');
  if (bar) bar.style.width = (all.length ? (done / all.length * 100) : 0) + '%';
  const groupsEl = $('#dailyGroups');
  if (!groupsEl) return;
  groupsEl.innerHTML = DAILY_GROUPS.map((g, gi) => {
    const groupDone = g.tasks.filter(t => state.daily[t[0]]).length;
    const allOn = groupDone === g.tasks.length && g.tasks.length > 0;
    const selLabel = allOn ? '☑ 取消全選' : '☑ 一鍵全選';
    const snowCls = g.snow ? ' snow-daily' : '';
    const snowLink = g.snow ? '<a href="#" class="snow-guide-link" data-action="goto-snow-guide">查看沐雪季攻略 ➔</a>' : '';
    return '<div class="daily-group' + snowCls + '" data-daily-group="' + gi + '"' + (g.snow ? ' id="snowDailyGroup"' : '') + '><div class="daily-group-head"><button type="button" class="daily-select-all' + (allOn ? ' active' : '') + '" data-daily-select-all="' + gi + '" aria-label="一鍵全選此分區">' + selLabel + '</button><span>' + g.icon + '</span><h3>' + esc(g.title.replace(/^\S+\s+/, '')) + '</h3>' + snowLink + '<span class="count">' + groupDone + ' / ' + g.tasks.length + '</span></div><div class="daily-tasks">' +
      g.tasks.map(t => {
        const checked = !!state.daily[t[0]];
        let desc = esc(t[2]);
        if (t[0] === 'd7') {
          desc = desc.replace('💌 桃好全星系NPC', '<a href="#" class="daily-jump" data-tab="gifts">💌 桃好全星系NPC</a>');
        }
        return '<label class="daily-task' + (checked ? ' done' : '') + '"><input type="checkbox" data-daily="' + t[0] + '"' + (checked ? ' checked' : '') + '><span class="task-text"><b>' + esc(t[1]) + '</b><span class="task-desc">' + desc + '</span></span><span class="mode">' + esc(t[3]) + '</span></label>';
      }).join('') + '</div></div>';
  }).join('');
}

// Daily 100% completion modal helpers (body-level, mobile-safe)
function dailyCompleteI18n(){
  const lang = (typeof state !== 'undefined' && state.lang) || document.documentElement.lang || 'zh-TW';
  const map = {
    'zh-TW': { title: '🎉 恭喜你肝帝！你真的太棒了！', lead: '今日打卡清單已全部完成，休息一下再繼續種星吧～', btn: '太棒了 / 關閉' },
    'zh-CN': { title: '🎉 恭喜你肝帝！你真的太棒了！', lead: '今日打卡清单已全部完成，休息一下再继续种星吧～', btn: '太棒了 / 关闭' },
    'en': { title: '🎉 Congrats, Hardcore Grinder! You are amazing!', lead: 'You finished every daily checklist item. Take a short break, then keep planting stars.', btn: 'Awesome / Close' },
    'ja': { title: '🎉 お疲れさま！全部クリアだね！', lead: '今日のチェックリストを全部完了しました。少し休んでからまた星を育てよう。', btn: 'すごい / 閉じる' }
  };
  return map[lang] || map['zh-TW'];
}
function showDailyCompleteModal(){
  const modal = document.getElementById('dailyCompleteModal');
  if (!modal) return;
  const t = dailyCompleteI18n();
  const title = document.getElementById('dailyCompleteTitle');
  const lead = document.getElementById('dailyCompleteLead');
  const btn = document.getElementById('dailyCompleteCloseBtn');
  if (title) title.textContent = t.title;
  if (lead) lead.textContent = t.lead;
  if (btn) btn.textContent = t.btn;
  // Ensure modal is a direct child of body (avoid transform/overflow clipping on mobile)
  if (modal.parentElement !== document.body){
    document.body.appendChild(modal);
  }
  modal.hidden = false;
  modal.removeAttribute('hidden');
  modal.style.display = 'flex';
}
function hideDailyCompleteModal(){
  const modal = document.getElementById('dailyCompleteModal');
  if (!modal) return;
  modal.hidden = true;
  modal.setAttribute('hidden', '');
  modal.style.display = 'none';
}
function checkDailyAllComplete(){
  // Dynamic count from actual checkboxes in the DOM (includes newly added items)
  const boxes = document.querySelectorAll('#dailyGroups input[type="checkbox"][data-daily]');
  const totalItems = boxes.length;
  if (totalItems <= 0) return;
  let checkedItems = 0;
  boxes.forEach(function(cb){ if (cb.checked) checkedItems++; });
  if (checkedItems === totalItems){
    showDailyCompleteModal();
  }
}
function onDailyCheckboxChange(input){
  if (!input || !input.getAttribute) return;
  const id = input.getAttribute('data-daily');
  if (!id) return;
  if (!state.daily) state.daily = {};
  // Read the NEW checked state after the change event has applied
  state.daily[id] = !!input.checked;
  try { saveState(); } catch (_) {}
  // Update row style without full re-render (keeps focus / avoids mobile flicker)
  const label = input.closest('.daily-task');
  if (label) label.classList.toggle('done', !!input.checked);
  // Refresh counters
  const all = DAILY_GROUPS.flatMap(g => g.tasks);
  const done = all.filter(t => state.daily[t[0]]).length;
  const doneEl = $('#dailyDone');
  if (doneEl) doneEl.textContent = done + ' / ' + all.length;
  const bar = $('#dailyBar');
  if (bar) bar.style.width = (all.length ? (done / all.length * 100) : 0) + '%';
  // Group counts
  document.querySelectorAll('#dailyGroups .daily-group').forEach(function(groupEl, gi){
    const g = DAILY_GROUPS[gi];
    if (!g) return;
    const countEl = groupEl.querySelector('.daily-group-head .count');
    if (countEl){
      const groupDone = g.tasks.filter(t => state.daily[t[0]]).length;
      countEl.textContent = groupDone + ' / ' + g.tasks.length;
    }
  });
  // Trigger celebration after state + localStorage are updated
  checkDailyAllComplete();
}
function dailyCycleKey(now = new Date()){
  const d = new Date(now);
  if (d.getHours() < 6) d.setDate(d.getDate() - 1);
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].join('-');
}
function maybeResetDaily(){
  const key = dailyCycleKey();
  if (state.dailyStamp && state.dailyStamp !== key && Object.keys(state.daily).length){
    state.daily = {};
    if (state.activeTab === 'daily') renderDaily();
    toast('每日清單已於 06:00 自動清空。');
  }
  if (state.dailyStamp !== key){
    state.dailyStamp = key;
    saveState();
  }
}
function updateCountdowns(){
  const now = new Date();
  function nextAt(hour){
    const d = new Date(now);
    d.setHours(hour, 0, 0, 0);
    if (d <= now) d.setDate(d.getDate() + 1);
    return d;
  }
  function fmt(ms){
    const total = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    return h + ' 小時 ' + m + ' 分';
  }
  const six = nextAt(6);
  const twelve = nextAt(12);
  $('#dailyReset').textContent = fmt(six - now);
  $('#priceReset').textContent = fmt(twelve - now);
}

// ---------- 收集進度 ----------
function progressCategories(){
  return [
    { key:'recipes', label:'食譜', icon:'🍲', items:DB.recipes || [], tab:'recipes' },
    { key:'creatures', label:'生物圖鑑', icon:'🐟', items:DB.creatures || [], tab:'creatures' },
    { key:'crops', label:'農作物', icon:'🌾', items:DB.crops || [], tab:'plants', sub:'crops' },
    { key:'flowers', label:'花卉', icon:'🌺', items:DB.flowers || [], tab:'plants', sub:'flowers' },
    { key:'trees', label:'樹木', icon:'🌳', items:DB.trees || [], tab:'plants', sub:'trees' },
    { key:'furniture', label:'家具', icon:'🪑', items:DB.furniture || [], tab:'furniture' },
    { key:'outfits', label:'穿搭', icon:'👗', items:DB.outfits || [], tab:'outfits' }
  ];
}
function renderProgress(){
  const cats = progressCategories();
  const total = cats.reduce((n, c) => n + c.items.length, 0);
  const done = cats.reduce((n, c) => n + collectedCount(c.items), 0);
  $('#progressTotal').textContent = nf(done) + ' / ' + nf(total);
  $('#progressRows').innerHTML = cats.map(c => {
    const d = collectedCount(c.items);
    const pct = c.items.length ? d / c.items.length * 100 : 0;
    return '<div class="prog-row"><span class="ico">' + c.icon + '</span><span class="name">' + c.label + '</span><span class="nums">' + d + ' / ' + c.items.length + '</span><span class="bar"><i style="width:' + pct + '%"></i></span><button class="arrow" type="button" data-goto="' + c.tab + '" data-sub="' + (c.sub || '') + '" aria-label="前往 ' + c.label + '">→</button></div>';
  }).join('');
}

// ---------- 自訂新增 ----------
function renderAddFields(){
  const type = $('#addType').value;
  const wrap = $('#addFields');
  const f = (label, id, placeholder, value) => '<label class="field">' + label + '<input id="add_' + id + '" maxlength="60" placeholder="' + placeholder + '" value="' + (value || '') + '"></label>';
  const sel = (label, id, options) => '<label class="field">' + label + '<select id="add_' + id + '">' + options.map(o => '<option>' + o + '</option>').join('') + '</select></label>';
  let html = '';
  if (type === 'recipe'){
    html = '<div class="form-cols">' + sel('廚具','tool',['煮鍋','烤箱','榨汁機','料理台']) + sel('分類','cat',['簡單','招牌','宴客','秘製','什錦']) +
      sel('廚師等級','lv',['1','2','3','4','5','6','7','8','9']) + sel('效果','effect',['','大力敲伐','大力播灑','快速翻土','輕盈潛行','釣魚之力','快樂傳遞']) +
      f('基礎體力','stamina','例如 40') + f('售價','price','例如 20') + f('材料（逗號分隔）','mats','小麥、水果類') + f('取得方式','obtain','自由研發／商店購買') + '</div>';
  } else if (type === 'creature'){
    html = '<div class="form-cols">' + sel('類別','category',['魚類','昆蟲','趕海生物']) + sel('品質','quality',['普通','珍稀','特等']) +
      f('出沒地點','location','例如 河流／花叢') + f('等級需求','level','例如 釣竿 Lv.3') + sel('季節','season',['全年','春季','夏季','冬季']) +
      sel('時段','time',['全天','白天','夜晚']) + sel('天氣','weather',['不限','雨天限定','下雪限定']) + f('地區','region','例如 禾夏') + f('售價','price','例如 35') + '</div>';
  } else if (type === 'crop'){
    html = '<div class="form-cols">' + sel('種類','category',['蔬菜作物','水果作物','穀類作物']) + f('種子來源','seedSource','種子商店／雜交') +
      sel('園藝等級','level',['1','2','3','4','5','6','7','8','9']) + f('成熟時間','growTime','例如 2 天') + f('售價','price','例如 150') + f('雜交配方','hybrid','例如 番茄＋辣椒') + '</div>';
  } else if (type === 'flower'){
    html = '<div class="form-cols">' + f('花色','color','紫／白／粉') + sel('品質','quality',['普通','優質','珍稀','特等']) +
      sel('季節','season',['全年','春季','夏季','冬季']) + f('種子來源','seedSource','花房購買／雜交') + sel('園藝等級','level',['1','2','3','4','5','6','7','8','9']) +
      f('成熟時間','growTime','例如 3 天') + f('售價','price','例如 300') + f('雜交母本','mother','例如 紫玫瑰') + f('雜交父本','father','例如 白百合') + '</div>';
  } else if (type === 'tree'){
    html = '<div class="form-cols">' + f('種子來源','seedSource','樹苗商店／森林採集') + sel('園藝等級','level',['1','2','3','4','5','6','7','8','9']) +
      f('成熟時間','growTime','例如 5 天') + f('售價','price','例如 400') + f('尺寸','size','例如 3×3') + '</div>';
  } else if (type === 'furniture'){
    html = '<div class="form-cols">' + sel('分類','category',Object.keys(FURNITURE_CAT_COUNTS)) + sel('品質','quality',['普通','優質','珍稀','特等','奇異']) +
      f('顏色（逗號分隔）','colors','棕色、白色') + f('材質（逗號分隔）','materials','木製、金屬') + f('尺寸','size','例如 2×1') +
      sel('來源','source',FURNITURE_SOURCE_POOL) + sel('製作等級','level',['1','2','3','4','5','6','7','8','9']) + f('DIY 材料','diyMats','碎木×5、釘子×2') + f('售價','price','例如 180') + '</div>';
  } else if (type === 'outfit'){
    html = '<div class="form-cols">' + sel('部位','part',Object.keys(OUTFIT_PART_COUNTS)) + sel('品質','quality',['普通','優質','珍稀','特等','奇異']) +
      f('顏色','color','例如 紫') + sel('來源','source',OUTFIT_SOURCES) + sel('製作等級','level',['1','2','3','4','5','6','7','8','9']) +
      f('材料','materials','布料×3、緞帶×1') + f('套裝效果','set','例如 星海套裝 +5% 好感') + '</div>';
  } else if (type === 'npc'){
    html = '<div class="form-cols">' + f('生日','birthday','例如 5月20日') + f('喜愛（逗號分隔）','loves','物品A、物品B') +
      f('好感（逗號分隔）','likes','木製、白色') + f('反感（逗號分隔）','hates','塑膠、辣椒') + f('平常送','normal','含水果料理、木製小物') + '</div>';
  } else if (type === 'code'){
    html = '<div class="form-cols">' + f('兌換碼','code','例如 PTPL1204XXXX') + f('獎勵（逗號分隔）','rewards','碎錢×100、露芽×30') +
      f('期限','expiry','例如 2027/02/24 23:59') + f('來源','source','官方／玩家整理／聯名合作') + '</div>';
  } else {
    html = '<div class="form-cols">' + sel('類型','category',['蔬菜','水果','穀物','乳製品','蛋類','魚類','肉類','海鮮','菇類','調味','特殊']) +
      f('取得方式','source','農田種植／商店購買') + f('解鎖等級','level','例如 Lv.2') + f('售價','price','例如 30') + f('可用於','used','例如 番茄湯、沙拉') + '</div>';
  }
  wrap.innerHTML = html;
}

// ---------- 全站搜尋 ----------
function rebuildSearchIndex(){
  ALL_SEARCH_ROWS = [];
  const kw = (...parts) => parts.map(x => Array.isArray(x) ? x.join(' ') : String(x == null ? '' : x)).join(' ');
  DB.recipes.forEach(r => ALL_SEARCH_ROWS.push({ id:r.id, tab:'recipes', sub:'', icon:'🍲', name:r.name, subtitle:[r.tool, r.cat, (r.lv != null ? 'Lv.' + r.lv : '')].filter(Boolean).join(' · ') || '資料待補充', type:'食譜', keywords:kw(r.tool, r.cat, r.effect, r.taste, r.rank, r.obtain, r.tags, r.mats.map(m => m.name), r.desc, r.note) }));
  DB.creatures.forEach(c => ALL_SEARCH_ROWS.push({ id:c.id, tab:'creatures', sub:'', icon:'🐟', name:c.name, subtitle:c.category + ' · ' + c.location + ' · ' + c.region, type:'生物', keywords:kw(c.nameEn, c.category, c.quality, c.season, c.time, c.weather, c.location, c.region, c.level, c.desc, c.note) }));
  DB.flowers.forEach(f => ALL_SEARCH_ROWS.push({ id:f.id, tab:'plants', sub:'flowers', icon:'🌸', name:f.name, subtitle:f.color + ' · ' + f.season + ' · Lv.' + f.level, type:'花卉', keywords:kw(f.color, f.quality, f.season, f.seedSource, f.growTime, f.hybrid.mother, f.hybrid.father, f.desc, f.note) }));
  DB.trees.forEach(t => ALL_SEARCH_ROWS.push({ id:t.id, tab:'plants', sub:'trees', icon:'🌳', name:t.name, subtitle:t.size + ' · Lv.' + t.level, type:'樹木', keywords:kw(t.quality, t.seedSource, t.growTime, t.size, t.price, t.desc, t.note) }));
  DB.crops.forEach(c => ALL_SEARCH_ROWS.push({ id:c.id, tab:'plants', sub:'crops', icon:'🌾', name:c.name, subtitle:c.category + ' · ' + c.seedSource, type:'作物', keywords:kw(c.category, c.seedSource, c.growTime, c.price, c.forms.map(f => f.name), c.rainbow.map(f => f.name), c.hybrid, c.desc) }));
  DB.furniture.forEach(f => ALL_SEARCH_ROWS.push({ id:f.id, tab:'furniture', sub:'', icon:'🪑', name:f.name, subtitle:f.category + ' · ' + f.colors.join('、'), type:'家具', keywords:kw(f.category, f.quality, f.colors, f.materials, f.size, f.source, f.level, f.diyMats.map(m => m.name), f.price, f.desc, f.note) }));
  DB.outfits.forEach(o => ALL_SEARCH_ROWS.push({ id:o.id, tab:'outfits', sub:'', icon:'👗', name:o.name, subtitle:o.part + ' · ' + o.color, type:'穿搭', keywords:kw(o.part, o.quality, o.color, o.source, o.level, o.set, o.materials.map(m => m.name), o.price, o.desc, o.note) }));
   (DB.islets||[]).forEach(it => ALL_SEARCH_ROWS.push({ id:it.id, tab:'islets', sub:'', icon:'🪐', name:it.name, subtitle:(it.galaxy||'') + ' · ' + (it.reward||''), type:'星嶼', keywords:kw(it.galaxy, it.no, it.reward, it.puzzle, it.guide, it.eco, it.produce, it.note, it.open, it.season) }));
  DB.npcs.forEach(n => ALL_SEARCH_ROWS.push({ id:n.id, tab:'gifts', sub:'', icon:'💌', name:n.name, subtitle:'生日 ' + n.birthday + ' · 喜愛 ' + n.loves.length + ' 項', type:'友鄰', keywords:kw(n.birthday, n.loves, n.likes, n.hates, n.normal, n.desc) }));
  DB.codes.forEach(c => ALL_SEARCH_ROWS.push({ id:c.id, tab:'codes', sub:'', icon:'🎁', name:c.code, subtitle:c.source + ' · ' + c.expiry, type:'兌換碼', keywords:kw(c.source, c.expiry, c.note, c.rewards.map(r => r.name), c.custom ? '自訂' : '') }));
  (DB.codesCN || []).forEach(c => ALL_SEARCH_ROWS.push({ id:c.id, tab:'codes', sub:'', icon:'🇨🇳', name:c.code, subtitle:c.source + ' · 國服', type:'兌換碼', keywords:kw(c.source, c.note, '國服 中國大陸 平台 頭像') }));
  DB.ingredients.forEach(i => ALL_SEARCH_ROWS.push({ id:i.id, tab:'ingredients', sub:'', icon:'🍑', name:i.name, subtitle:i.type + ' · ' + i.source, type:'食材', keywords:kw(i.type, i.source, i.level, i.price, i.used, i.desc) }));
  DB.wiki.forEach(w => ALL_SEARCH_ROWS.push({ id:w.id, tab:'wiki', sub:'', icon:'📖', name:w.name, subtitle:w.category, type:'百科', keywords:kw(w.category, w.content) }));
  ALL_SEARCH_ROWS.push({ id:'cropguide', tab:'plants', sub:'', icon:'🧬', name:'作物種植與異變培育攻略', subtitle:'豐碩／奇異／夢幻果王 · 3×3 與 2×2 陣型', type:'攻略', keywords:kw('異變 突變 變異 豐碩 奇異 夢幻果王 果王 種植 種田 澆水 施肥 生長肥料 健壯肥 碩果累累肥 水稻 小麥 番茄 辣椒 捲心菜 九宮格 鏟子 連根挖起 農學 六級') });
}

function showSearchResults(q){
  const box = $('#searchDropdown');
  const clear = $('#globalClear');
  if (!q){
    box.hidden = true;
    box.innerHTML = '';
    clear.classList.remove('show');
    return;
  }
  clear.classList.add('show');
  const query = q.toLowerCase();
  const hits = ALL_SEARCH_ROWS.filter(r =>
    (r.name + ' ' + r.subtitle + ' ' + r.type + ' ' + (r.keywords || '')).toLowerCase().includes(query)
  ).slice(0, 30);
  box.hidden = false;
  box.innerHTML = hits.length ? hits.map(r =>
    '<button class="search-hit" type="button" data-search-jump="' + esc(r.id) + '">' +
      '<span class="ico">' + r.icon + '</span>' +
      '<span class="txt"><b>' + esc(r.name) + '</b><small>' + esc(r.subtitle) + '</small></span>' +
      '<span class="kind">' + esc(r.type) + '</span>' +
    '</button>'
  ).join('') : '<div class="search-empty">全站找不到「' + esc(q) + '」，換個關鍵字試試。</div>';
}

function jumpToSearchRow(id){
  const row = ALL_SEARCH_ROWS.find(r => r.id === id);
  if (!row) return;
  try {
    if (row.id === 'cropguide'){
      switchTab('plants', false);
      const panel = $('#cropGuidePanel');
      if (panel){
        panel.open = true;
        setTimeout(function(){
          const y = panel.getBoundingClientRect().top + window.pageYOffset - 128;
          window.scrollTo(0, Math.max(0, y));
        }, 350);
      }
      closeGlobalSearch();
      return;
    }
    if (row.sub && VIEW && VIEW.plants) VIEW.plants.sub = row.sub;
    switchTab(row.tab, true, true);
    const searchMap = {
      recipes:'#recipe-local-search-input', creatures:'#creatureSearch', furniture:'#furnitureSearch',
      outfits:'#outfitSearch', ingredients:'#ingredientSearch', wiki:'#wikiSearch',
      islets:'#isletSearch', gifts:'#giftSearch', codes:'#codeSearch'
    };
    setTimeout(function(){
      try {
        if (searchMap[row.tab]){
          const input = document.querySelector(searchMap[row.tab]);
          if (input){
            input.value = row.name;
            input.dispatchEvent(new Event('input', { bubbles:true }));
          }
        }
        // re-render active tab filters
        if (row.tab === 'recipes' && typeof renderRecipes === 'function') renderRecipes();
        if (row.tab === 'creatures' && typeof renderCreatures === 'function') renderCreatures();
        if (row.tab === 'plants' && typeof renderPlants === 'function') renderPlants();
        if (row.tab === 'furniture' && typeof renderFurniture === 'function') renderFurniture();
        if (row.tab === 'outfits' && typeof renderOutfits === 'function') renderOutfits();
        if (row.tab === 'gifts' && typeof renderGifts === 'function') renderGifts();
        if (row.tab === 'islets' && typeof renderIslets === 'function') renderIslets();
        if (row.tab === 'wiki' && typeof renderWiki === 'function') renderWiki();
        if (row.tab === 'ingredients' && typeof renderIngredients === 'function') renderIngredients();
      } catch(e){}
      setTimeout(function(){
        // Scroll to matching card
        const view = document.getElementById('view-' + row.tab) || document.querySelector('.view.active');
        let card = null;
        if (view){
          const cards = view.querySelectorAll('.card, article, .npc-card, .prog-row');
          for (let i=0;i<cards.length;i++){
            const h = cards[i].querySelector('h3, .name, .card-title');
            const txt = (h ? h.textContent : cards[i].textContent) || '';
            if (txt.indexOf(row.name) >= 0){ card = cards[i]; break; }
          }
        }
        if (card){
          card.scrollIntoView({ behavior:'smooth', block:'center' });
          card.classList.add('search-flash');
          setTimeout(function(){ card.classList.remove('search-flash'); }, 1600);
        }
      }, 280);
    }, 80);
  } catch(e){ console.error(e); }
  closeGlobalSearch();
}



const TAB_LABELS = {
  guide:'本該桃過的坑', events:'過期就爛限時活動', codes:'多汁禮包碼', gifts:'桃好全星系NPC',
  shops:'桃價還價雜貨鋪', creatures:'荒野大桃殺', plants:'桃心桃肺種花草', recipes:'桃醉大廚神',
  ingredients:'桃之助找食材', wiki:'桃空心思百科', islets:'桃逛星嶼', furniture:'桃冶性情裝潢',
  outfits:'桃氣滿分穿搭', achievements:'桃李滿門榮譽榜', daily:'蜜桃社畜打卡鐘', progress:'桃逃圖鑑'
};
function closeGlobalSearch(){
  var gs = document.getElementById('globalSearch');
  var gsd = document.getElementById('searchDropdown');
  var gsc = document.getElementById('globalClear');
  if (gs) gs.value = '';
  if (gsd){ gsd.hidden = true; gsd.innerHTML = ''; }
  if (gsc) gsc.classList.remove('show');
}

function searchAll(query){
  const q = String(query || '').trim().toLowerCase();
  if (!q) return [];
  if (!ALL_SEARCH_ROWS || !ALL_SEARCH_ROWS.length){
    try { if (typeof rebuildSearchIndex === 'function') rebuildSearchIndex(); } catch(e){}
  }
  const tokens = q.split(/\s+/).filter(Boolean);
  const scored = [];
  (ALL_SEARCH_ROWS || []).forEach(function(row){
    const hay = (row.name + ' ' + (row.subtitle||'') + ' ' + (row.type||'') + ' ' + (row.keywords||'') + ' ' + (row.nameEn||'')).toLowerCase();
    let ok = true;
    for (let i=0;i<tokens.length;i++){
      if (hay.indexOf(tokens[i]) < 0){ ok = false; break; }
    }
    if (!ok) return;
    // Prefer name matches
    let score = 0;
    const n = (row.name||'').toLowerCase();
    if (n === q) score += 100;
    else if (n.indexOf(q) === 0) score += 80;
    else if (n.indexOf(q) >= 0) score += 50;
    tokens.forEach(function(tok){ if (n.indexOf(tok) >= 0) score += 10; });
    scored.push({ row: row, score: score });
  });
  scored.sort(function(a,b){ return b.score - a.score; });
  return scored.map(function(s){ return s.row; });
}

function renderGlobalSearch(query){
  const gsd = document.getElementById('searchDropdown');
  const gsc = document.getElementById('globalClear');
  if (!gsd) return;
  const q = String(query || '').trim();
  if (gsc) gsc.classList.toggle('show', !!q);
  if (!q){
    gsd.hidden = true;
    gsd.innerHTML = '';
    return;
  }
  if (typeof rebuildSearchIndex === 'function' && (!ALL_SEARCH_ROWS || ALL_SEARCH_ROWS.length < 10)){
    try { rebuildSearchIndex(); } catch(e){}
  }
  const rows = searchAll(q).slice(0, 30);
  gsd.hidden = false;
  if (!rows.length){
    gsd.innerHTML = '<div class="search-empty" style="padding:12px 14px;color:var(--muted);font-size:0.8125rem">沒有符合「' + String(q).replace(/[<>&]/g,'') + '」的結果</div>';
    return;
  }
  gsd.innerHTML = rows.map(function(r){
    const tabName = TAB_LABELS[r.tab] || r.type || r.tab || '';
    const sub = (r.subtitle || r.type || '').replace(/[<>&]/g,'');
    const name = String(r.name||'').replace(/[<>&]/g,'');
    const icon = r.icon || '🔎';
    return '<button type="button" class="search-hit" data-search-jump="' + String(r.id||'').replace(/"/g,'') + '" data-search-tab="' + String(r.tab||'') + '" data-search-name="' + name.replace(/"/g,'') + '">' +
      '<span class="sh-icon">' + icon + '</span>' +
      '<span class="sh-body"><span class="sh-name">' + name + '</span>' +
      '<span class="sh-meta"><span class="sh-tab">[' + tabName + ']</span> ' + sub + '</span></span>' +
      '</button>';
  }).join('');
}

function closeGlobalSearch(){
  const gs = document.getElementById('globalSearch');
  const gsd = document.getElementById('searchDropdown');
  const gsc = document.getElementById('globalClear');
  if (gs) gs.value = '';
  if (gsd){ gsd.hidden = true; gsd.innerHTML = ''; }
  if (gsc) gsc.classList.remove('show');
}
window.renderGlobalSearch = renderGlobalSearch;
window.searchAll = searchAll;
window.closeGlobalSearch = closeGlobalSearch;


function flash(id){
  const el = document.querySelector('[data-id="' + id.replace(/"/g, '\\"') + '"]');
  if (!el) return;
  el.classList.add('flash');
  setTimeout(() => el.classList.remove('flash'), 1400);
  el.scrollIntoView({ behavior:'smooth', block:'center' });
}

// ---------- 分頁切換 ----------

function staggerCards(container){
  if (!container) return;
  const cards = container.querySelectorAll('.card, .day-card, .daily-group, .prog-row');
  cards.forEach((c, i) => {
    const delay = Math.min(i * 55, 650);
    c.style.animation = 'none';
    void c.offsetWidth; // reflow → 重播進場
    c.style.animation = '';
    c.style.animationDelay = delay + 'ms';
    c.style.animationFillMode = 'forwards';
  });
}

// ============================================================
// 全站資料清理（僅保留已核對名稱）＋ 卡片右上角類型標籤
// ============================================================
function nullFields(obj, keys){
  keys.forEach(k => {
    if (!obj || !(k in obj)) return;
    const v = obj[k];
    if (Array.isArray(v)) obj[k] = [];
    else if (typeof v === 'number') obj[k] = null;
    else obj[k] = '';
  });
}



// ---------- 生物／作物真實資料（站內整理，2026-12） ----------
const WIKI_CRE = {"一眉道人魚": {"q": "紫色", "c": "水生生物", "reg": "魚蕩四季", "loc": "平原湖泊", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "1.50 - 2.50 公分", "price": 56.0, "desc": "請注意！它喜歡對比自己小的魚類重拳出擊。", "no": "7"}, "七彩水晶旗": {"q": "紫色", "c": "水生生物", "reg": "星嶼之澹（塔法）", "loc": "河流", "sea": "全年", "time": "白天", "wea": "任意天氣", "size": "1.50 - 2.50 公分", "price": 49.0, "desc": "有多閃耀，取決於它的身體有多健康。", "no": "46"}, "三色錦鯉": {"q": "紫色", "c": "水生生物", "reg": "星嶼之澹（禾夏）", "loc": "平原湖泊", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "36.00 - 72.00 公分", "price": 45.0, "desc": "會不會帶來好運，取決於好運的定義是什麼。", "no": "1"}, "東星斑": {"q": "紫色", "c": "水生生物", "reg": "冬魚潛淵", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "8.00 - 16.00 公分", "price": 36.0, "desc": "東星斑的生物習性，尚在研究中……", "no": "124"}, "主刺蓋魚": {"q": "紫色", "c": "水生生物", "reg": "海闊任魚躍", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "20.00 - 40.00 公分", "price": 36.0, "desc": "一種很好地詮釋了什麼叫“魚大十八變”的魚。", "no": "58"}, "雲紋蛇鱔": {"q": "紫色", "c": "水生生物", "reg": "冬魚潛淵", "loc": "近海", "sea": "冬季", "time": "夜晚", "wea": "任意天氣", "size": "60.00 - 120.00 公分", "price": null, "desc": "雲紋蛇鱔的生物習性，尚在研究中……", "no": "96"}, "亞東鮭": {"q": "金色", "c": "水生生物", "reg": "春水魚遊", "loc": "瀑布下", "sea": "春季、夏季", "time": "全天", "wea": "任意天氣", "size": "36.00 - 72.00 公分", "price": 221.0, "desc": "來去自如，是它的信條。", "no": "114"}, "伯氏妊麗魚": {"q": "紫色", "c": "水生生物", "reg": "魚躍河川·冰雪", "loc": "河流", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "16.00 - 32.00 公分", "price": null, "desc": "伯氏妊麗魚的生物習性，尚在研究中……", "no": "110"}, "寫鯉": {"q": "紫色", "c": "水生生物", "reg": "魚躍河川·冰雪", "loc": "河流", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "36.00 - 72.00 公分", "price": null, "desc": "寫鯉的生物習性，尚在研究中……", "no": "113"}, "半光密光鰓魚": {"q": "紫色", "c": "水生生物", "reg": "魚躍海淵·冰雪", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "3.00 - 5.00 公分", "price": null, "desc": "半光密光鰓魚的生物習性，尚在研究中……", "no": "131"}, "雙帶狐狸魚": {"q": "紫色", "c": "水生生物", "reg": "海闊任魚躍", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "20.00 - 40.00 公分", "price": 55.0, "desc": "有劇毒，不過去掉毒刺後可放心食用。", "no": "85"}, "哲羅鮭": {"q": "金色", "c": "水生生物", "reg": "春水魚遊", "loc": "山地湖泊", "sea": "春季、夏季", "time": "全天", "wea": "任意天氣", "size": "100.00 - 190.00 公分", "price": 286.0, "desc": "傳言中的“大紅魚水怪”，會是哲羅鮭嗎？", "no": "112"}, "四線拉隆魚": {"q": "紫色", "c": "水生生物", "reg": "星嶼之滄（塔法）", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "", "price": 45.0, "desc": "", "no": "|-"}, "地圖魚": {"q": "紫色", "c": "水生生物", "reg": "魚蕩四季·特產", "loc": "平原湖泊", "sea": "全年", "time": "白天", "wea": "任意天氣", "size": "20.00 - 40.00 公分", "price": 52.0, "desc": "地圖魚的“地圖”沒有標註寶藏的位置。", "no": "27"}, "多寶魚": {"q": "白色", "c": "水生生物", "reg": "星嶼之滄（禾夏）", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "", "price": null, "desc": "", "no": "|-"}, "多鱗沙粒魟": {"q": "金色", "c": "水生生物", "reg": "魚躍河川·冰雪", "loc": "河流", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "", "price": null, "desc": "", "no": "|-"}, "大頭蚓鰻": {"q": "星嶼特產", "c": "河魚", "reg": "", "loc": "", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "", "price": null, "desc": "", "no": ""}, "大牙斑鮃": {"q": "白色", "c": "水生生物", "reg": "星嶼之滄（塔法）", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "16.00 - 32.00 公分", "price": 14.0, "desc": "偽裝成海床是為了偷襲獵物。", "no": "91"}, "大馬哈魚": {"q": "紫色", "c": "水生生物", "reg": "魚蕩四季", "loc": "河流", "sea": "冬季", "time": "全天", "wea": "雪天", "size": "36.00 - 72.00 公分", "price": 33.0, "desc": "大馬哈魚的生物習性，尚在研究中……", "no": "97"}, "大黃魚": {"q": "紫色", "c": "水生生物", "reg": "海闊任魚躍", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "36.00 - 72.00 公分", "price": 47.0, "desc": "學名就是大黃魚，不是長大了的小黃魚。", "no": "59"}, "太陽魚": {"q": "紫色", "c": "水生生物", "reg": "魚蕩四季", "loc": "河流", "sea": "全年", "time": "白天", "wea": "任意天氣", "size": "8.00 - 16.00 公分", "price": 47.0, "desc": "它應該不希望自己可以剛好放在煎鍋裡。", "no": "11"}, "孔雀鮃": {"q": "金色", "c": "水生生物", "reg": "魚躍海淵·冰雪", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "", "price": null, "desc": "", "no": "|-"}, "宅泥魚": {"q": "紫色", "c": "水生生物", "reg": "春水魚遊", "loc": "近海", "sea": "春季、夏季", "time": "白天", "wea": "任意天氣", "size": "6.00 - 10.00 公分", "price": 49.0, "desc": "在花枝招展的珊瑚魚中，走黑白復古風的另類。", "no": "140"}, "小丑魚": {"q": "紫色", "c": "水生生物", "reg": "海闊任魚躍", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "1.50 - 2.50 公分", "price": 47.0, "desc": "三文魚刺身未必有它鮮豔。", "no": "84"}, "小盾鱧": {"q": "金色", "c": "水生生物", "reg": "星嶼之澹（禾夏）", "loc": "平原湖泊", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "100.00 - 190.00 公分", "price": 217.0, "desc": "長得再“大”，也要叫“小”盾鱧。", "no": "23"}, "小鱗犬牙魚": {"q": "紫色", "c": "水生生物", "reg": "冬魚潛淵", "loc": "近海", "sea": "冬季、春季", "time": "白天", "wea": "任意天氣", "size": "36.00 - 72.00 公分", "price": 34.0, "desc": "小鱗犬牙魚的生物習性，尚在研究中……", "no": "121"}, "小黃魚": {"q": "白色", "c": "水生生物", "reg": "星嶼之滄（禾夏）", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "", "price": 21.0, "desc": "", "no": "|-"}, "巨骨舌魚": {"q": "金色", "c": "水生生物", "reg": "冬魚潛淵", "loc": "河流", "sea": "冬季、春季", "time": "全天", "wea": "任意天氣", "size": "100.00 - 190.00 公分", "price": null, "desc": "巨骨舌魚的生物習性，尚在研究中……", "no": "91"}, "帝王三間魚": {"q": "紫色", "c": "水生生物", "reg": "星嶼之澹（塔法）", "loc": "山地湖泊", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "36.00 - 72.00 公分", "price": 48.0, "desc": "幼魚時期，就可一口吞下其他小魚。", "no": "30"}, "帝王鮭": {"q": "紫色", "c": "水生生物", "reg": "魚躍海淵·冰雪", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "36.00 - 72.00 公分", "price": null, "desc": "帝王鮭的生物習性，尚在研究中……", "no": "129"}, "帶紋狗魚": {"q": "紫色", "c": "水生生物", "reg": "魚躍河川·冰雪", "loc": "河流", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "12.00 - 24.00 公分", "price": null, "desc": "帶紋狗魚的生物習性，尚在研究中……", "no": "112"}, "弓紋刺蓋魚": {"q": "星嶼特產", "c": "海魚", "reg": "", "loc": "", "sea": "全年", "time": "夜晚", "wea": "任意天氣", "size": "", "price": null, "desc": "", "no": ""}, "彩石鰟鮍": {"q": "紫色", "c": "水生生物", "reg": "魚蕩四季", "loc": "河流", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "8.00 - 16.00 公分", "price": 47.0, "desc": "河蚌也會依賴它來生小河蚌。", "no": "38"}, "彩虹仙女龍魚": {"q": "金色", "c": "水生生物", "reg": "冬魚潛淵", "loc": "近海", "sea": "冬季、春季", "time": "全天", "wea": "任意天氣", "size": "", "price": null, "desc": "", "no": "|-"}, "彩虹雷龍": {"q": "金色", "c": "水生生物", "reg": "星嶼之澹（禾夏）", "loc": "河流", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "30.00 - 60.00 公分", "price": 208.0, "desc": "不愛動，也可以觀賞。", "no": "40"}, "彩虹鱥": {"q": "限定出沒", "c": "河魚", "reg": "", "loc": "", "sea": "冬季", "time": "全天", "wea": "任意天氣", "size": "", "price": 40.0, "desc": "", "no": ""}, "彩虹鯛": {"q": "白色", "c": "水生生物", "reg": "星嶼之澹（禾夏）", "loc": "河流", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "8.00 - 16.00 公分", "price": 21.0, "desc": "只有紅色，也能叫彩虹。", "no": "20"}, "彩虹鰍": {"q": "紫色", "c": "水生生物", "reg": "冬魚潛淵", "loc": "山地湖泊", "sea": "冬季", "time": "全天", "wea": "任意天氣", "size": "1.50 - 2.50 公分", "price": null, "desc": "彩虹鰍的生物習性，尚在研究中……", "no": "100"}, "斑腰單孔魨": {"q": "紫色", "c": "水生生物", "reg": "春水魚遊", "loc": "河流", "sea": "春季、夏季", "time": "白天", "wea": "任意天氣", "size": "8.00 - 16.00 公分", "price": 48.0, "desc": "非常兇的河魨，可能有毒，不要把手指伸到它嘴邊。", "no": "135"}, "暗紋東方魨": {"q": "白色", "c": "水生生物", "reg": "冬魚潛淵", "loc": "山地湖泊", "sea": "冬季", "time": "全天", "wea": "任意天氣", "size": "16.00 - 32.00 公分", "price": null, "desc": "暗紋東方魨的生物習性，尚在研究中……", "no": "92"}, "暗雷龍": {"q": "金色", "c": "水生生物", "reg": "春水魚遊", "loc": "山地湖泊", "sea": "春季、夏季", "time": "全天", "wea": "任意天氣", "size": "", "price": 234.0, "desc": "", "no": "|-"}, "暴君銀板": {"q": "金色", "c": "水生生物", "reg": "星嶼之澹（塔法）", "loc": "河流", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "", "price": 238.0, "desc": "", "no": "|-"}, "月亮魚": {"q": "金色", "c": "水生生物", "reg": "海闊任魚躍", "loc": "近海", "sea": "全年", "time": "夜晚", "wea": "任意天氣", "size": "110.00 - 209.00 公分", "price": 234.0, "desc": "它的存在，打破了魚都是冷血動物的刻板印象。", "no": "56"}, "松毬魚": {"q": "紫色", "c": "水生生物", "reg": "春水魚遊", "loc": "近海", "sea": "春季、夏季", "time": "全天", "wea": "任意天氣", "size": "3.00 - 5.00 公分", "price": 39.0, "desc": "“海中菠蘿”和陸地菠蘿一樣硬。", "no": "141"}, "橫帶唇魚": {"q": "紫色", "c": "水生生物", "reg": "星嶼之滄（禾夏）", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "", "price": 34.0, "desc": "", "no": "|-"}, "櫻鱒": {"q": "紫色", "c": "水生生物", "reg": "冬魚潛淵", "loc": "瀑布下", "sea": "冬季", "time": "全天", "wea": "任意天氣", "size": "36.00 - 72.00 公分", "price": null, "desc": "櫻鱒的生物習性，尚在研究中……", "no": "98"}, "水虎魚": {"q": "白色", "c": "水生生物", "reg": "魚蕩四季·特產", "loc": "河流", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "8.00 - 16.00 公分", "price": 21.0, "desc": "很兇，但僅限在水裡的時候。", "no": "25"}, "池沼公魚": {"q": "紫色", "c": "水生生物", "reg": "魚蕩四季", "loc": "河流", "sea": "冬季", "time": "全天", "wea": "雪天", "size": "3.00 - 5.00 公分", "price": 42.0, "desc": "池沼公魚的生物習性，尚在研究中……", "no": "93"}, "沙丁魚": {"q": "白色", "c": "水生生物", "reg": "海闊任魚躍", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "3.00 - 5.00 公分", "price": 19.0, "desc": "它們喜歡擠在一起，不代表它們想要成為罐頭。", "no": "60"}, "海草龍魚": {"q": "金色", "c": "水生生物", "reg": "冬魚潛淵", "loc": "近海", "sea": "冬季、春季", "time": "夜晚", "wea": "任意天氣", "size": "", "price": null, "desc": "", "no": "|-"}, "淡紅墨頭魚": {"q": "白色", "c": "水生生物", "reg": "魚躍河川·冰雪", "loc": "河流", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "1.50 - 2.50 公分", "price": null, "desc": "淡紅墨頭魚的生物習性，尚在研究中……", "no": "98"}, "淡黑鑷麗魚": {"q": "白色", "c": "水生生物", "reg": "星嶼之澹（塔法）", "loc": "河流", "sea": "全年", "time": "白天", "wea": "任意天氣", "size": "1.50 - 2.50 公分", "price": 21.0, "desc": "對它的第一印象，一般是金色，而非淡黑色。", "no": "45"}, "燭光魚": {"q": "紫色", "c": "水生生物", "reg": "春水魚遊", "loc": "近海", "sea": "春季、夏季", "time": "夜晚", "wea": "任意天氣", "size": "3.00 - 5.00 公分", "price": 40.0, "desc": "深海里會有人把燭光魚當燭臺用嗎？", "no": "142"}, "獅鮃": {"q": "紫色", "c": "水生生物", "reg": "魚躍海淵·冰雪", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "16.00 - 32.00 公分", "price": null, "desc": "獅鮃的生物習性，尚在研究中……", "no": "132"}, "玫瑰鮍": {"q": "紫色", "c": "水生生物", "reg": "春水魚遊", "loc": "平原湖泊", "sea": "春季、夏季", "time": "全天", "wea": "任意天氣", "size": "1.50 - 2.50 公分", "price": null, "desc": "對住的環境非常挑剔，住得不舒服絕對不發光。", "no": "138"}, "玫瑰鿕": {"q": "限定出沒", "c": "河魚", "reg": "", "loc": "", "sea": "春季、夏季", "time": "全天", "wea": "任意天氣", "size": "", "price": 48.0, "desc": "", "no": ""}, "甲尻魚": {"q": "紫色", "c": "水生生物", "reg": "星嶼之滄（禾夏）", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "", "price": null, "desc": "", "no": "|-"}, "電光毒藥燈": {"q": "金色", "c": "水生生物", "reg": "星嶼之澹（塔法）", "loc": "河流", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "1.50 - 2.50 公分", "price": 209.0, "desc": "起個怪名字是提高市場吸引力的捷徑。", "no": "47"}, "白雲金絲魚": {"q": "紫色", "c": "水生生物", "reg": "魚蕩四季·特產", "loc": "平原湖泊", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "1.50 - 2.50 公分", "price": 40.0, "desc": "冬天來臨之前，它會吃得比平時更多。", "no": "15"}, "白斑狗魚": {"q": "金色", "c": "水生生物", "reg": "魚躍河川·冰雪", "loc": "河流", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "", "price": null, "desc": "", "no": "|-"}, "皇帝星斑": {"q": "金色", "c": "水生生物", "reg": "春水魚遊", "loc": "近海", "sea": "春季、夏季", "time": "全天", "wea": "任意天氣", "size": "", "price": null, "desc": "", "no": "|-"}, "真多棘鱗魨": {"q": "紫色", "c": "水生生物", "reg": "魚躍海淵·冰雪", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "8.00 - 16.00 公分", "price": null, "desc": "真多棘鱗魨的生物習性，尚在研究中……", "no": "130"}, "箱魨": {"q": "紫色", "c": "水生生物", "reg": "海闊任魚躍", "loc": "近海", "sea": "全年", "time": "白天", "wea": "下雨", "size": "", "price": 42.0, "desc": "", "no": "|-"}, "糖果斑點鰍": {"q": "紫色", "c": "水生生物", "reg": "冬魚潛淵", "loc": "河流", "sea": "冬季、春季", "time": "夜晚", "wea": "任意天氣", "size": "20.00 - 40.00 公分", "price": 51.0, "desc": "糖果斑點鰍的生物習性，尚在研究中……", "no": "102"}, "紅月雷龍": {"q": "金色", "c": "水生生物", "reg": "魚蕩四季", "loc": "瀑布下", "sea": "全年", "time": "夜晚", "wea": "任意天氣", "size": "30.00 - 60.00 公分", "price": 234.0, "desc": "當原應是黑色的月鱧呈現出紅色，就變成身成“紅月雷龍”。", "no": "8"}, "紅點石斑魚": {"q": "紫色", "c": "水生生物", "reg": "魚蕩四季·特產", "loc": "近海", "sea": "全年", "time": "夜晚", "wea": "任意天氣", "size": "36.00 - 72.00 公分", "price": 39.0, "desc": "比章魚更會偷襲。", "no": "77"}, "紅紋刺鰍": {"q": "紫色", "c": "水生生物", "reg": "春水魚遊", "loc": "平原湖泊", "sea": "春季、夏季", "time": "夜晚", "wea": "任意天氣", "size": "42.00 - 84.00 公分", "price": 45.0, "desc": "雖然長得像鰻魚，但它不是鰻魚的親戚。", "no": "137"}, "紅紋鱖": {"q": "紫色", "c": "水生生物", "reg": "魚蕩四季", "loc": "河流", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "8.00 - 16.00 公分", "price": 49.0, "desc": "長得好看，也不影響食用。", "no": "43"}, "紅綠燈魚": {"q": "紫色", "c": "水生生物", "reg": "春水魚遊", "loc": "河流", "sea": "春季、夏季", "time": "全天", "wea": "任意天氣", "size": "1.50 - 2.50 公分", "price": 48.0, "desc": "在水裡，不需要遵守它“制定”的交通規則。", "no": "139"}, "紅薄荷神仙魚": {"q": "金色", "c": "水生生物", "reg": "春水魚遊", "loc": "近海", "sea": "春季、夏季", "time": "白天", "wea": "任意天氣", "size": "", "price": 200.0, "desc": "", "no": "|-"}, "紅衫魚": {"q": "白色", "c": "水生生物", "reg": "海闊任魚躍", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "16.00 - 32.00 公分", "price": 21.0, "desc": "因為過於美味，讓人忽略它其實也很美麗。", "no": "48"}, "紅鑽吸鰍": {"q": "紫色", "c": "水生生物", "reg": "魚蕩四季", "loc": "山地湖泊", "sea": "全年", "time": "夜晚", "wea": "下雨", "size": "", "price": 47.0, "desc": "", "no": "|-"}, "紅鮭": {"q": "金色", "c": "水生生物", "reg": "魚蕩四季", "loc": "河流", "sea": "全年", "time": "白天", "wea": "任意天氣", "size": "36.00 - 72.00 公分", "price": 169.0, "desc": "紅鮭在回到河流的時候，才會變成紅色。", "no": "18"}, "羅非魚": {"q": "白色", "c": "水生生物", "reg": "魚蕩四季", "loc": "河流", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "8.00 - 16.00 公分", "price": 18.0, "desc": "請不要隨意放生羅非魚，不然河裡就會全是羅非魚。", "no": "19"}, "美麗月蝶魚": {"q": "金色", "c": "水生生物", "reg": "海闊任魚躍", "loc": "近海", "sea": "全年", "time": "白天", "wea": "任意天氣", "size": "8.00 - 16.00 公分", "price": 182.0, "desc": "顧名思義，它真的很美麗。", "no": "64"}, "翡翠斑馬魚": {"q": "紫色", "c": "水生生物", "reg": "冬魚潛淵", "loc": "河流", "sea": "冬季", "time": "全天", "wea": "任意天氣", "size": "1.50 - 2.50 公分", "price": 47.0, "desc": "翡翠斑馬魚的生物習性，尚在研究中……", "no": "99"}, "翻車魨": {"q": "金色", "c": "水生生物", "reg": "冬魚潛淵", "loc": "近海", "sea": "冬季", "time": "全天", "wea": "雪天", "size": "120.00 - 216.00 公分", "price": null, "desc": "翻車魨的生物習性，尚在研究中……", "no": "95"}, "老虎斑": {"q": "白色", "c": "水生生物", "reg": "魚躍海淵·冰雪", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "60.00 - 120.00 公分", "price": null, "desc": "老虎斑的生物習性，尚在研究中……", "no": "104"}, "花尾燕魟": {"q": "金色", "c": "水生生物", "reg": "海闊任魚躍", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "75.00 - 150.00 公分", "price": 230.0, "desc": "不要被它的柔軟所迷惑，尾刺的毒性有致命危險。", "no": "52"}, "花鮨": {"q": "常規生物", "c": "海魚", "reg": "", "loc": "", "sea": "全年", "time": "夜晚", "wea": "任意天氣", "size": "", "price": 39.0, "desc": "", "no": ""}, "花鯔": {"q": "紫色", "c": "水生生物", "reg": "魚蕩四季·特產", "loc": "近海", "sea": "全年", "time": "夜晚", "wea": "任意天氣", "size": "8.00 - 16.00 公分", "price": null, "desc": "美麗很少能和美味並重，但花鯔做到了。", "no": "61"}, "花鰍": {"q": "紫色", "c": "水生生物", "reg": "魚蕩四季", "loc": "河流", "sea": "全年", "time": "夜晚", "wea": "任意天氣", "size": "3.00 - 5.00 公分", "price": 43.0, "desc": "觀賞花鰍的同時，也可以練就非凡觀察力。", "no": "44"}, "草繩恐龍魚": {"q": "金色", "c": "水生生物", "reg": "星嶼之澹（塔法）", "loc": "平原湖泊", "sea": "全年", "time": "夜晚", "wea": "任意天氣", "size": "", "price": 225.0, "desc": "", "no": "|-"}, "草魚": {"q": "白色", "c": "水生生物", "reg": "魚蕩四季", "loc": "河流", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "36.00 - 72.00 公分", "price": 18.0, "desc": "很常見的食用魚，缺點是刺太多。", "no": "2"}, "藍刀魚": {"q": "白色", "c": "水生生物", "reg": "春水魚遊", "loc": "山地湖泊", "sea": "春季、夏季", "time": "全天", "wea": "任意天氣", "size": "3.00 - 5.00 公分", "price": 21.0, "desc": "以前是噩夢，現在是香餑餑。", "no": "106"}, "藍刺尾魚": {"q": "紫色", "c": "水生生物", "reg": "星嶼之滄（塔法）", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "", "price": 53.0, "desc": "", "no": "|-"}, "藍唐王魚": {"q": "紫色", "c": "水生生物", "reg": "海闊任魚躍", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "8.00 - 16.00 公分", "price": 57.0, "desc": "尾巴那一抹明亮的黃，實在太搶眼了。", "no": "53"}, "藍帶荷包魚": {"q": "白色", "c": "水生生物", "reg": "魚蕩四季·特產", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "20.00 - 40.00 公分", "price": 16.0, "desc": "像個荷包，但裝不了食物之外的東西。", "no": "65"}, "藍斑條尾魟": {"q": "紫色", "c": "水生生物", "reg": "魚躍海淵·冰雪", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "60.00 - 95.00 公分", "price": null, "desc": "藍斑條尾魟的生物習性，尚在研究中……", "no": "134"}, "藍翼藍珍珠": {"q": "金色", "c": "水生生物", "reg": "星嶼之澹（塔法）", "loc": "山地湖泊", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "3.00 - 5.00 公分", "price": 183.0, "desc": "膽子不大，領地意識很強。", "no": "32"}, "藍鰭金槍魚": {"q": "金色", "c": "水生生物", "reg": "星嶼之滄（禾夏）", "loc": "近海", "sea": "全年", "time": "夜晚", "wea": "任意天氣", "size": "", "price": null, "desc": "", "no": "|-"}, "薄荷炫彩燈魚": {"q": "紫色", "c": "水生生物", "reg": "魚躍河川·冰雪", "loc": "河流", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "1.50 - 2.50 公分", "price": null, "desc": "薄荷炫彩燈魚的生物習性，尚在研究中……", "no": "109"}, "虎河魨": {"q": "紫色", "c": "水生生物", "reg": "冬魚潛淵", "loc": "近海", "sea": "冬季、春季", "time": "夜晚", "wea": "任意天氣", "size": "16.00 - 32.00 公分", "price": null, "desc": "虎河魨的生物習性，尚在研究中……", "no": "95"}, "虹彩鸚嘴魚": {"q": "金色", "c": "水生生物", "reg": "星嶼之滄（塔法）", "loc": "近海", "sea": "全年", "time": "白天", "wea": "任意天氣", "size": "", "price": null, "desc": "", "no": "|-"}, "虹鱒": {"q": "紫色", "c": "水生生物", "reg": "魚蕩四季", "loc": "山地湖泊", "sea": "全年", "time": "白天", "wea": "任意天氣", "size": "36.00 - 72.00 公分", "price": 49.0, "desc": "有些水下彩虹奇觀，有可能只是虹鱒經過。", "no": "3"}, "蛇仔魚": {"q": "白色", "c": "水生生物", "reg": "魚蕩四季", "loc": "瀑布下", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "3.00 - 5.00 公分", "price": 21.0, "desc": "很多人還是更習慣喊它苦力泥鰍。", "no": "35"}, "角扳機魨": {"q": "白色", "c": "水生生物", "reg": "魚躍海淵·冰雪", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "8.00 - 16.00 公分", "price": null, "desc": "角扳機魨的生物習性，尚在研究中……", "no": "103"}, "角鰨": {"q": "星嶼特產", "c": "海魚", "reg": "", "loc": "", "sea": "全年", "time": "夜晚", "wea": "任意天氣", "size": "", "price": null, "desc": "", "no": ""}, "豹紋魟": {"q": "金色", "c": "水生生物", "reg": "星嶼之滄（禾夏）", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "", "price": 159.0, "desc": "", "no": "|-"}, "豹鰈": {"q": "紫色", "c": "水生生物", "reg": "魚躍海淵·冰雪", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "16.00 - 32.00 公分", "price": null, "desc": "豹鰈的生物習性，尚在研究中……", "no": "133"}, "豹鰨": {"q": "星嶼特產", "c": "海魚", "reg": "", "loc": "", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "", "price": null, "desc": "", "no": ""}, "費氏舌鰨": {"q": "金色", "c": "水生生物", "reg": "星嶼之澹（禾夏）", "loc": "河流", "sea": "全年", "time": "夜晚", "wea": "任意天氣", "size": "", "price": 190.0, "desc": "", "no": "|-"}, "赤紅": {"q": "紫色", "c": "水生生物", "reg": "冬魚潛淵", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "60.00 - 95.00 公分", "price": null, "desc": "赤紅的生物習性，尚在研究中……", "no": "122"}, "赤魟": {"q": "常規生物", "c": "海魚", "reg": "", "loc": "", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "", "price": 40.0, "desc": "", "no": ""}, "遮目魚": {"q": "白色", "c": "水生生物", "reg": "海闊任魚躍", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "12.00 - 24.00 公分", "price": 21.0, "desc": "吃得雜，所以長得快。", "no": "83"}, "金球魨": {"q": "紫色", "c": "水生生物", "reg": "春水魚遊", "loc": "河流", "sea": "春季、夏季", "time": "全天", "wea": "任意天氣", "size": "6.00 - 10.00 公分", "price": 48.0, "desc": "不會膨脹的河魨，可能有毒，請不要食用。", "no": "136"}, "金翅雀鯛": {"q": "白色", "c": "水生生物", "reg": "春水魚遊", "loc": "近海", "sea": "春季、夏季", "time": "全天", "wea": "任意天氣", "size": "3.00 - 5.00 公分", "price": 21.0, "desc": "金翅指的是魚翅，不是指能飛上天的那種翅。", "no": "107"}, "金鱒": {"q": "金色", "c": "水生生物", "reg": "魚蕩四季", "loc": "山地湖泊", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "36.00 - 72.00 公分", "price": 234.0, "desc": "金鱒比虹鱒更尊貴，但吃著沒有明顯區別。", "no": "17"}, "金黃突額隆頭魚": {"q": "星嶼特產", "c": "海魚", "reg": "", "loc": "", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "", "price": null, "desc": "", "no": ""}, "銀魚": {"q": "白色", "c": "水生生物", "reg": "魚躍河川·冰雪", "loc": "河流", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "3.00 - 5.00 公分", "price": null, "desc": "銀魚的生物習性，尚在研究中……", "no": "97"}, "銀鯧": {"q": "白色", "c": "水生生物", "reg": "海闊任魚躍", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "20.00 - 40.00 公分", "price": 21.0, "desc": "釣上了銀色的盤子不要扔，那可能是銀鯧。", "no": "51"}, "銀龍魚": {"q": "金色", "c": "水生生物", "reg": "魚躍河川·冰雪", "loc": "河流", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "", "price": null, "desc": "", "no": "|-"}, "閃光銀板": {"q": "紫色", "c": "水生生物", "reg": "冬魚潛淵", "loc": "河流", "sea": "冬季、春季", "time": "白天", "wea": "任意天氣", "size": "8.00 - 16.00 公分", "price": 36.0, "desc": "閃光銀板的生物習性，尚在研究中……", "no": "101"}, "陰影鈍鱸": {"q": "紫色", "c": "水生生物", "reg": "魚蕩四季", "loc": "河流", "sea": "全年", "time": "夜晚", "wea": "任意天氣", "size": "8.00 - 16.00 公分", "price": 51.0, "desc": "“光即是影”，陰影鈍鱸也是一種太陽魚。", "no": "14"}, "雪麗旗鱂": {"q": "紫色", "c": "水生生物", "reg": "魚躍河川·冰雪", "loc": "河流", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "4.00 - 8.00 公分", "price": null, "desc": "雪麗旗鱂的生物習性，尚在研究中……", "no": "111"}, "青點鸚嘴魚": {"q": "紫色", "c": "水生生物", "reg": "星嶼之滄（禾夏）", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "", "price": 35.0, "desc": "", "no": "|-"}, "青竹魚": {"q": "紫色", "c": "水生生物", "reg": "星嶼之澹（禾夏）", "loc": "河流", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "36.00 - 72.00 公分", "price": 53.0, "desc": "臉紅，是因為成熟，不是因為害羞。", "no": "22"}, "青衣魚": {"q": "金色", "c": "水生生物", "reg": "海闊任魚躍", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "36.00 - 72.00 公分", "price": 256.0, "desc": "“青衣”聽上去很柔弱，實際上它能一口咬碎海膽。", "no": "50"}, "青魚": {"q": "白色", "c": "水生生物", "reg": "魚蕩四季·特產", "loc": "河流", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "36.00 - 72.00 公分", "price": 21.0, "desc": "和草魚很像，和草魚一樣美味。", "no": "12"}, "青鱂": {"q": "常規生物", "c": "河魚", "reg": "", "loc": "", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "", "price": 49.0, "desc": "", "no": ""}, "青鱔": {"q": "紫色", "c": "水生生物", "reg": "魚蕩四季", "loc": "平原湖泊", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "1.50 - 2.50 公分", "price": null, "desc": "觀賞青鱔的最好角度，是自上而下。", "no": "13"}, "革鰺": {"q": "紫色", "c": "水生生物", "reg": "春水魚遊", "loc": "近海", "sea": "春季、夏季", "time": "全天", "wea": "任意天氣", "size": "36.00 - 72.00 公分", "price": 45.0, "desc": "看上去很美味，實際上不太美味。", "no": "144"}, "鞭尾魟": {"q": "金色", "c": "水生生物", "reg": "星嶼之滄（塔法）", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "", "price": 220.0, "desc": "", "no": "|-"}, "食蚊魚": {"q": "白色", "c": "水生生物", "reg": "魚蕩四季", "loc": "河流", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "1.50 - 2.50 公分", "price": 19.0, "desc": "人類希望食蚊魚多多食蚊，但它還是要吃一些不該吃的。", "no": "6"}, "香擬花鮨": {"q": "金色", "c": "水生生物", "reg": "星嶼之滄（禾夏）", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "", "price": null, "desc": "", "no": "|-"}, "香魚": {"q": "白色", "c": "水生生物", "reg": "春水魚遊", "loc": "河流", "sea": "春季、夏季", "time": "全天", "wea": "任意天氣", "size": "12.00 - 24.00 公分", "price": 21.0, "desc": "不只有黃瓜會有黃瓜香，香魚也有。", "no": "105"}, "馬口魚": {"q": "白色", "c": "水生生物", "reg": "魚蕩四季", "loc": "河流", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "12.00 - 24.00 公分", "price": 21.0, "desc": "“馬口”好胃口。", "no": "37"}, "鰶魚": {"q": "白色", "c": "水生生物", "reg": "魚蕩四季·特產", "loc": "近海", "sea": "全年", "time": "白天", "wea": "任意天氣", "size": "3.00 - 5.00 公分", "price": null, "desc": "在被發掘出價值之前，它被叫做“爛船丁”。", "no": "74"}, "鮭魚": {"q": "白色", "c": "水生生物", "reg": "海闊任魚躍", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "36.00 - 72.00 公分", "price": 18.0, "desc": "生活在海水裡的鮭魚，都是成年的鮭魚。", "no": "67"}, "鯽魚": {"q": "白色", "c": "水生生物", "reg": "冬魚潛淵", "loc": "河流", "sea": "冬季", "time": "全天", "wea": "任意天氣", "size": "8.00 - 16.00 公分", "price": 18.0, "desc": "鯽魚的生物習性，尚在研究中……", "no": "93"}, "鯷魚": {"q": "常規生物", "c": "海魚", "reg": "", "loc": "", "sea": "全年", "time": "白天", "wea": "任意天氣", "size": "", "price": 16.0, "desc": "", "no": ""}, "鱷雀鱔": {"q": "金色", "c": "水生生物", "reg": "冬魚潛淵", "loc": "山地湖泊", "sea": "冬季", "time": "全天", "wea": "任意天氣", "size": "", "price": null, "desc": "", "no": "|-"}, "鰉魚": {"q": "金色", "c": "水生生物", "reg": "冬魚潛淵", "loc": "平原湖泊", "sea": "冬季、春季", "time": "全天", "wea": "任意天氣", "size": "", "price": null, "desc": "", "no": "|-"}, "鱈魚": {"q": "紫色", "c": "水生生物", "reg": "冬魚潛淵", "loc": "近海", "sea": "冬季", "time": "全天", "wea": "雪天", "size": "36.00 - 72.00 公分", "price": null, "desc": "鱈魚的生物習性，尚在研究中……", "no": "94"}, "鹿斑淺黃錦鯉": {"q": "紫色", "c": "水生生物", "reg": "魚蕩四季", "loc": "山地湖泊", "sea": "全年", "time": "全天", "wea": "下雨", "size": "36.00 - 72.00 公分", "price": 44.0, "desc": "在缸裡，還是在鍋裡，很多時候取決於外表。", "no": "36"}, "黃腳立": {"q": "白色", "c": "水生生物", "reg": "冬魚潛淵", "loc": "近海", "sea": "冬季", "time": "全天", "wea": "任意天氣", "size": "8.00 - 16.00 公分", "price": 19.0, "desc": "黃腳立的生物習性，尚在研究中……", "no": "94"}, "黃身海豬魚": {"q": "紫色", "c": "水生生物", "reg": "春水魚遊", "loc": "近海", "sea": "春季、夏季", "time": "全天", "wea": "任意天氣", "size": "1.50 - 2.50 公分", "price": 51.0, "desc": "要掰開它的嘴巴，才能看到它像“豬”的部分。", "no": "143"}, "黃金突額隆頭魚": {"q": "金色", "c": "水生生物", "reg": "魚躍海淵·冰雪", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "110.00 - 209.00 公分", "price": null, "desc": "黃金突額隆頭魚的生物習性，尚在研究中……", "no": "111"}, "黃金蝶魚": {"q": "限定出沒", "c": "海魚", "reg": "", "loc": "", "sea": "春季、夏季", "time": "全天", "wea": "任意天氣", "size": "", "price": 198.0, "desc": "", "no": ""}, "黃金鰈魚": {"q": "金色", "c": "水生生物", "reg": "春水魚遊", "loc": "近海", "sea": "春季、夏季", "time": "全天", "wea": "任意天氣", "size": "", "price": null, "desc": "", "no": "|-"}, "黃金鱂": {"q": "紫色", "c": "水生生物", "reg": "星嶼之澹（禾夏）", "loc": "平原湖泊", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "1.50 - 2.50 公分", "price": 51.0, "desc": "像黃金一樣金燦燦，但賣不出黃金的價。", "no": "21"}, "黃鰭金槍魚": {"q": "金色", "c": "水生生物", "reg": "星嶼之滄（塔法）", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "", "price": 165.0, "desc": "", "no": "|-"}, "黑帶軟棘魚": {"q": "紫色", "c": "水生生物", "reg": "海闊任魚躍", "loc": "近海", "sea": "全年", "time": "夜晚", "wea": "任意天氣", "size": "20.00 - 40.00 公分", "price": 44.0, "desc": "為了在洞穴裡生存，它只得將棘刺變軟。", "no": "55"}, "黑斑條尾魟": {"q": "金色", "c": "水生生物", "reg": "魚躍海淵·冰雪", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "", "price": null, "desc": "", "no": "|-"}, "黑斑狗魚": {"q": "金色", "c": "水生生物", "reg": "魚躍河川·冰雪", "loc": "河流", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "", "price": null, "desc": "", "no": "|-"}, "黑珍珠鱂": {"q": "紫色", "c": "水生生物", "reg": "星嶼之澹（塔法）", "loc": "平原湖泊", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "", "price": null, "desc": "", "no": "|-"}, "黑魚": {"q": "紫色", "c": "水生生物", "reg": "魚躍河川·冰雪", "loc": "河流", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "30.00 - 60.00 公分", "price": null, "desc": "黑魚的生物習性，尚在研究中……", "no": "114"}, "黑鮪": {"q": "金色", "c": "水生生物", "reg": "魚躍海淵·冰雪", "loc": "近海", "sea": "全年", "time": "全天", "wea": "任意天氣", "size": "100.00 - 190.00 公分", "price": 286.0, "desc": "黑鮪的生物習性，尚在研究中……", "no": "110"}};
const WIKI_CROP = {"馬鈴薯": {"grow": "未記錄", "seed": "馬鈴薯苗、馬鈴薯苗", "src": "格連商店購買種子後種植；首次收穫解鎖對應配方", "varc": "9 種（含各色果王）", "forms": ["瘦小馬鈴薯", "馬鈴薯", "奇異馬鈴薯", "豐碩馬鈴薯", "夢幻果王馬鈴薯", "芝粉果王馬鈴薯", "瑰黃果王馬鈴薯", "春翠果王馬鈴薯", "紫霓果王馬鈴薯"], "note": "在成熟變異株旁補種同種幼苗並持續澆水，有機率長出，佔 4 格"}, "小麥": {"grow": "1 天成熟", "seed": "小麥苗", "src": "格連商店購買種子後種植；首次收穫解鎖對應配方", "varc": "9 種（含各色果王）", "forms": ["瘦小小麥", "小麥", "奇異小麥", "豐碩小麥", "夢幻果王小麥", "湖青果王小麥", "芝粉果王小麥", "春翠果王小麥", "青雲果王小麥"], "note": "在成熟變異株旁補種同種幼苗並持續澆水，有機率長出，佔 4 格"}, "稻米": {"grow": "1 天成熟", "seed": "水稻苗", "src": "格連商店購買種子後種植；首次收穫解鎖對應配方", "varc": "9 種（含各色果王）", "forms": ["瘦小水稻", "水稻", "奇異水稻", "豐碩水稻", "夢幻果王水稻", "蓮紫果王水稻", "芝粉果王水稻", "春翠果王水稻", "青雲果王水稻"], "note": "在成熟變異株旁補種同種幼苗並持續澆水，有機率長出，佔 4 格"}, "火龍果": {"grow": "未記錄", "seed": "火龍果苗", "src": "格連商店購買種子後種植；首次收穫解鎖對應配方", "varc": "9 種（含各色果王）", "forms": ["瘦小火龍果", "火龍果", "奇異火龍果", "豐碩火龍果", "夢幻果王火龍果", "蓮紫果王火龍果", "晴藍果王火龍果", "春翠果王火龍果", "紫霓果王火龍果"], "note": "在成熟變異株旁補種同種幼苗並持續澆水，有機率長出，佔 4 格"}, "玉米": {"grow": "3 天成熟", "seed": "玉米苗、玉米苗", "src": "格連商店購買種子後種植；首次收穫解鎖對應配方", "varc": "9 種（含各色果王）", "forms": ["瘦小玉米", "玉米", "奇異玉米", "豐碩玉米", "夢幻果王玉米", "蓮紫果王玉米", "晴藍果王玉米", "春翠果王玉米", "青雲果王玉米"], "note": "在成熟變異株旁補種同種幼苗並持續澆水，有機率長出，佔 4 格"}, "番茄": {"grow": "2 天成熟", "seed": "番茄苗、番茄苗", "src": "格連商店購買種子後種植；首次收穫解鎖對應配方", "varc": "9 種（含各色果王）", "forms": ["瘦小番茄", "番茄", "奇異番茄", "豐碩番茄", "夢幻果王番茄", "芝粉果王番茄", "瑰黃果王番茄", "春翠果王番茄", "紫霓果王番茄"], "note": "在成熟變異株旁補種同種幼苗並持續澆水，有機率長出，佔 4 格"}, "百香果": {"grow": "未記錄", "seed": "百香果苗、百香果苗", "src": "格連商店購買種子後種植；首次收穫解鎖對應配方", "varc": "9 種（含各色果王）", "forms": ["瘦小百香果", "百香果", "奇異百香果", "豐碩百香果", "夢幻果王百香果", "芝粉果王百香果", "春翠果王百香果", "晴藍果王百香果", "翠雨果王百香果"], "note": "在成熟變異株旁補種同種幼苗並持續澆水，有機率長出，佔 4 格"}, "胡蘿蔔": {"grow": "未記錄", "seed": "胡蘿蔔苗、胡蘿蔔苗", "src": "格連商店購買種子後種植；首次收穫解鎖對應配方", "varc": "9 種（含各色果王）", "forms": ["瘦小胡蘿蔔", "胡蘿蔔", "奇異胡蘿蔔", "豐碩胡蘿蔔", "夢幻果王胡蘿蔔", "湖青果王胡蘿蔔", "春翠果王胡蘿蔔", "蓮紫果王胡蘿蔔", "黃霧果王胡蘿蔔"], "note": "在成熟變異株旁補種同種幼苗並持續澆水，有機率長出，佔 4 格"}, "草莓": {"grow": "未記錄", "seed": "草莓苗、草莓苗", "src": "格連商店購買種子後種植；首次收穫解鎖對應配方", "varc": "9 種（含各色果王）", "forms": ["瘦小草莓", "草莓", "奇異草莓", "豐碩草莓", "夢幻果王草莓", "瑰黃果王草莓", "晴藍果王草莓", "蓮紫果王草莓", "藍霜果王草莓"], "note": "在成熟變異株旁補種同種幼苗並持續澆水，有機率長出，佔 4 格"}, "藍莓": {"grow": "未記錄", "seed": "藍莓苗、藍莓苗", "src": "格連商店購買種子後種植；首次收穫解鎖對應配方", "varc": "9 種（含各色果王）", "forms": ["瘦小藍莓", "藍莓", "奇異藍莓", "豐碩藍莓", "夢幻果王藍莓", "湖青果王藍莓", "瑰黃果王藍莓", "蓮紫果王藍莓", "翠雨果王藍莓"], "note": "在成熟變異株旁補種同種幼苗並持續澆水，有機率長出，佔 4 格"}, "辣椒": {"grow": "未記錄", "seed": "辣椒苗", "src": "格連商店購買種子後種植；首次收穫解鎖對應配方", "varc": "9 種（含各色果王）", "forms": ["瘦小辣椒", "辣椒", "奇異辣椒", "豐碩辣椒", "夢幻果王辣椒", "蓮紫果王辣椒", "春翠果王辣椒", "芝粉果王辣椒", "藍霜果王辣椒"], "note": "在成熟變異株旁補種同種幼苗並持續澆水，有機率長出，佔 4 格"}};

function applyWikiNature(){
  function normCreatureCategory(raw, fallback){
    const s = String(raw || '');
    if (/魚|水生/.test(s)) return '魚類';
    if (/蟲|昆蟲|陸/.test(s)) return '昆蟲';
    if (/海|趕海|潮|海岸|甲殼|貝/.test(s)) return '趕海生物';
    if (fallback === '魚類' || fallback === '昆蟲' || fallback === '趕海生物' || fallback === '趕海生物') return fallback === '趕海生物' ? '趕海生物' : fallback;
    return fallback || '魚類';
  }
  function normCreatureQuality(raw){
    const s = String(raw || '').replace(/品質/g,'');
    if (/金|特等|夢幻/.test(s)) return '特等';
    if (/紫|珍稀|稀有/.test(s)) return '珍稀';
    if (/白|普通|一般/.test(s)) return '普通';
    if (s === '特等' || s === '珍稀' || s === '普通') return s;
    return s || '普通';
  }
  function normSize(sz){
    if (sz == null || sz === '' || sz === '|') return '';
    return String(sz).replace(/釐|厘/g,'公分').replace(/公分米/g,'公分').replace(/cm/gi,'公分').trim();
  }
  function normWeather(w){
    const s = String(w || '');
    if (!s || /任意/.test(s)) return '不限';
    if (/雨/.test(s)) return '雨天限定';
    if (/雪/.test(s)) return '下雪限定';
    return s;
  }
  (DB.creatures || []).forEach(c => {
    const w = WIKI_CRE[c.name];
    if (!w) {
      // 仍清理單位與等級
      c.level = null;
      if (c.size) c.size = normSize(c.size);
      return;
    }
    c.quality = normCreatureQuality(w.q);
    c.category = normCreatureCategory(w.c, c.category);
    c.region = w.reg || c.region || '';
    c.location = w.loc || c.location || '';
    c.season = w.sea || c.season || '全年';
    c.time = w.time || c.time || '全天';
    c.weather = normWeather(w.wea);
    c.size = normSize(w.size);
    if (w.price != null && w.price !== '') c.price = w.price;
    if (w.desc) c.desc = String(w.desc).replace(/厘/g,'公分');
    c.level = null;
    c.note = '';
    c.dataSource = '';
  });
  (DB.crops || []).forEach(c => {
    if (c.dataSource && false) return;
    const w = WIKI_CROP[c.name];
    if (!w) return;
    c.growTime = w.grow; c.seedSource = w.seed; c.source = w.src;
    c.forms = (w.forms || []).slice(); c.hybrid = w.note || '';
    c.desc = ''; c.note = ''; c.price = null; c.level = null;
    c.dataSource = '';
  });
}

// ---------- 食譜真實資料（站內整理，國際服繁體用語） ----------
const WIKI_COOK = {"家常什錦飲":{"t":"榨汁機","c":"簡單","s":30,"e":"","m":["素菜/葷菜","素菜/葷菜"],"d":""},"家常什錦砂鍋":{"t":"煮鍋","c":"簡單","s":30,"e":"","m":["素菜/葷菜","素菜/葷菜"],"d":""},"家常什錦燒烤":{"t":"烤箱","c":"簡單","s":30,"e":"","m":["素菜/葷菜","素菜/葷菜"],"d":""},"珍稀什錦砂鍋":{"t":"煮鍋","c":"簡單","s":50,"e":"釣魚之力","m":["素菜/葷菜","素菜/葷菜"],"d":"釣魚之力一階*25秒"},"珍稀什錦飲":{"t":"榨汁機","c":"簡單","s":50,"e":"大力敲伐","m":["素菜/葷菜","素菜/葷菜"],"d":"大力敲伐一階*6次"},"珍稀什錦燒烤":{"t":"烤箱","c":"簡單","s":50,"e":"釣魚之力","m":["素菜/葷菜","素菜/葷菜"],"d":"釣魚之力一階*25秒"},"夢幻什錦飲":{"t":"榨汁機","c":"簡單","s":110,"e":"大力播灑","m":["素菜/葷菜","素菜/葷菜"],"d":"大力播灑二階*8次"},"夢幻什錦砂鍋":{"t":"煮鍋","c":"簡單","s":110,"e":"輕盈潛行","m":["素菜/葷菜","素菜/葷菜"],"d":"輕盈潛行二階*40秒"},"夢幻什錦燒烤":{"t":"烤箱","c":"簡單","s":110,"e":"快速翻土","m":["素菜/葷菜","素菜/葷菜"],"d":"快速翻土二階*70秒"},"甜餅果茶":{"t":"煮鍋","c":"秘製","s":35,"e":"","m":["小麥","水果類"],"d":""},"卡拉紅醬燉肉":{"t":"煮鍋","c":"秘製","s":90,"e":"快速翻土","m":["葷菜","穀物"],"d":"快速翻土二階*70秒"},"轟炸大菇肉":{"t":"煮鍋","c":"秘製","s":90,"e":"大力敲伐","m":["海鮮","菇類"],"d":"大力敲伐二階*9次"},"竹香蘋果冰":{"t":"煮鍋","c":"秘製","s":60,"e":"大力敲伐","m":["水果類","竹筍"],"d":"大力敲伐一階*6次"},"橙香桃包":{"t":"煮鍋","c":"秘製","s":80,"e":"大力播灑","m":["小麥","黃色水果"],"d":"大力播灑一階*4次"},"紅穗絳桃包":{"t":"烤箱","c":"秘製","s":80,"e":"大力播灑","m":["小麥","紅色水果"],"d":"大力播灑一階*4次"},"露營方便烤魚":{"t":"烤箱","c":"秘製","s":90,"e":"釣魚之力","m":["魚","魚"],"d":"釣魚之力二階*40秒"},"雲朵小餅乾":{"t":"烤箱","c":"秘製","s":70,"e":"快樂傳遞","m":["小麥","奶"],"d":"快樂傳遞二階*1秒"},"百果甜甜圈":{"t":"烤箱","c":"秘製","s":80,"e":"快樂傳遞","m":["水果類","小麥"],"d":"快樂傳遞二階*1秒"},"獨角仙米麵包":{"t":"煮鍋","c":"秘製","s":80,"e":"大力敲伐","m":["稻米","水果類"],"d":"大力敲伐一階*6次"},"冬蟲夏草煲":{"t":"煮鍋","c":"秘製","s":80,"e":"大力播灑","m":["蔬菜類","菇類","竹筍"],"d":"大力播灑一階*4次"},"琉璃水果派":{"t":"烤箱","c":"秘製","s":80,"e":"大力敲伐","m":["水果類","小麥","奶"],"d":"大力敲伐一階*6次"},"地三鮮":{"t":"煮鍋","c":"秘製","s":80,"e":"大力播灑","m":["茄子","土豆","辣椒"],"d":"大力播灑一階*4次"},"斑斕桃包":{"t":"煮鍋","c":"秘製","s":80,"e":"快速翻土","m":["小麥","綠色水果"],"d":"快速翻土一階*40秒"},"藍莓桃包":{"t":"煮鍋","c":"秘製","s":80,"e":"大力播灑","m":["小麥","藍色水果"],"d":"大力播灑一階*4次"},"潮汐優格":{"t":"榨汁機","c":"秘製","s":90,"e":"快速翻土","m":["水果類","貝類"],"d":"快速翻土二階*70秒"},"新春餃子":{"t":"煮鍋","c":"秘製","s":60,"e":"","m":["穀物","魚"],"d":""},"新春湯圓":{"t":"煮鍋","c":"秘製","s":50,"e":"","m":["稻米","稻米"],"d":""},"羊羊得意糕":{"t":"煮鍋","c":"秘製","s":50,"e":"","m":["水果類","稻米"],"d":""},"年有餘慶羹":{"t":"煮鍋","c":"秘製","s":60,"e":"","m":["魚","稻米"],"d":""},"鮮莓慕雪蛋糕":{"t":"烤箱","c":"秘製","s":90,"e":"","m":["小麥","草莓","奶","水果類"],"d":""},"陽光菠菠蛋糕":{"t":"烤箱","c":"秘製","s":90,"e":"","m":["小麥","菠蘿","奶","水果類"],"d":""},"原香醇麥蛋糕":{"t":"烤箱","c":"秘製","s":90,"e":"","m":["小麥","小麥","奶","水果類"],"d":""},"薑餅曲奇":{"t":"烤箱","c":"秘製","s":50,"e":"","m":["蛋","奶","小麥"],"d":""},"慶祝時刻蛋糕":{"t":"烤箱","c":"秘製","s":50,"e":"","m":["水果類","穀物"],"d":""},"和煦花果茶":{"t":"煮鍋","c":"簡單","s":30,"e":"","m":["水果/鮮花","鮮花"],"d":""},"馥郁瓜果茶":{"t":"煮鍋","c":"簡單","s":30,"e":"","m":["水果類","水果類"],"d":""},"菌菇湯":{"t":"煮鍋","c":"簡單","s":30,"e":"","m":["菇類","菇類"],"d":""},"絢爛果汁":{"t":"榨汁機","c":"簡單","s":30,"e":"","m":["水果類","水果類"],"d":""},"熾汁多果串燒":{"t":"烤箱","c":"簡單","s":30,"e":"","m":["水果類","水果類"],"d":""},"肉餅蒸蛋":{"t":"煮鍋","c":"簡單","s":35,"e":"","m":["肉","蛋"],"d":""},"天然沙拉":{"t":"煮鍋","c":"簡單","s":35,"e":"","m":["水果/鮮花","菇類"],"d":""},"恬恬米果釀":{"t":"榨汁機","c":"簡單","s":35,"e":"","m":["水果類","穀物"],"d":""},"青蔬果汁":{"t":"榨汁機","c":"簡單","s":35,"e":"","m":["水果類","蔬菜類"],"d":""},"甘蔬米酪":{"t":"榨汁機","c":"簡單","s":35,"e":"","m":["稻米","蔬菜類"],"d":""},"花果罐罐奶":{"t":"榨汁機","c":"簡單","s":35,"e":"","m":["奶","水果/鮮花"],"d":""},"烈火蘿蘿":{"t":"榨汁機","c":"簡單","s":35,"e":"","m":["菠蘿","胡蘿蔔"],"d":""},"麥烘蛋糕":{"t":"烤箱","c":"簡單","s":35,"e":"","m":["蛋","穀物"],"d":""},"烤米布丁":{"t":"烤箱","c":"簡單","s":35,"e":"大力敲伐","m":["奶","稻米"],"d":"大力敲伐一階*6次"},"番茄烤薯餅":{"t":"烤箱","c":"簡單","s":35,"e":"","m":["土豆","番茄"],"d":""},"時魚湯":{"t":"煮鍋","c":"簡單","s":40,"e":"","m":["魚","魚"],"d":""},"炒鮮蔬":{"t":"煮鍋","c":"簡單","s":40,"e":"大力播灑","m":["蔬菜類","蔬菜類"],"d":"大力播灑一階*4次"},"穀物粥":{"t":"煮鍋","c":"秘製","s":40,"e":"大力敲伐","m":["穀物","穀物"],"d":"大力敲伐一階*6次"},"番茄龍蝦湯":{"t":"煮鍋","c":"簡單","s":40,"e":"大力播灑","m":["番茄","龍蝦"],"d":"大力播灑一階*4次"},"鄉村風味粥":{"t":"煮鍋","c":"簡單","s":40,"e":"","m":["蔬菜類","穀物"],"d":""},"靚仔魚蝦湯":{"t":"煮鍋","c":"簡單","s":40,"e":"","m":["海魚","蝦"],"d":""},"菌菇鮮魚羹":{"t":"煮鍋","c":"簡單","s":40,"e":"","m":["菇類","魚"],"d":""},"海膽龍蝦湯":{"t":"煮鍋","c":"簡單","s":40,"e":"","m":["海膽","龍蝦"],"d":""},"暖暖陽湯麵":{"t":"煮鍋","c":"簡單","s":40,"e":"","m":["小麥","小麥"],"d":""},"鄉蔬小麥麵":{"t":"煮鍋","c":"簡單","s":40,"e":"","m":["小麥","蔬菜類"],"d":""},"蒸海鮮":{"t":"煮鍋","c":"簡單","s":45,"e":"","m":["海鮮","海鮮"],"d":""},"炒蟹貝":{"t":"煮鍋","c":"簡單","s":45,"e":"","m":["蟹類","貝類"],"d":""},"拾貝粥":{"t":"煮鍋","c":"簡單","s":45,"e":"","m":["貝類","穀物"],"d":""},"海鮮粥":{"t":"煮鍋","c":"簡單","s":45,"e":"","m":["海鮮","穀物"],"d":""},"湯汁番茄魚":{"t":"煮鍋","c":"簡單","s":45,"e":"","m":["番茄","淡水魚"],"d":""},"鮮果叻沙海鮮":{"t":"煮鍋","c":"簡單","s":45,"e":"","m":["水果類","海鮮"],"d":""},"菠香煨魚串":{"t":"烤箱","c":"簡單","s":45,"e":"","m":["菠蘿","魚"],"d":""},"魚香焗飯":{"t":"烤箱","c":"簡單","s":45,"e":"","m":["魚","穀物"],"d":""},"蔬風烤魚":{"t":"烤箱","c":"簡單","s":45,"e":"","m":["淡水魚","蔬菜類"],"d":""},"胡蘿蔔燉肉":{"t":"煮鍋","c":"簡單","s":50,"e":"大力敲伐","m":["胡蘿蔔","肉"],"d":"大力敲伐一階*6次"},"綿綿麥奶":{"t":"榨汁機","c":"簡單","s":50,"e":"快速翻土","m":["穀物","奶"],"d":"快速翻土一階*40秒"},"四時蔬果湯":{"t":"煮鍋","c":"簡單","s":50,"e":"快速翻土","m":["水果類","蔬菜類"],"d":"快速翻土一階*40秒"},"菠蘿燴飯":{"t":"煮鍋","c":"簡單","s":60,"e":"快速翻土","m":["菠蘿","穀物"],"d":"快速翻土一階*40秒"},"蔬山馬鈴薯泥":{"t":"煮鍋","c":"簡單","s":60,"e":"","m":["土豆","蔬菜類"],"d":""},"沁涼水果麵":{"t":"煮鍋","c":"簡單","s":60,"e":"大力播灑","m":["小麥","水果類"],"d":"大力播灑一階*4次"},"果香魚壺":{"t":"煮鍋","c":"簡單","s":70,"e":"釣魚之力","m":["魚","水果類"],"d":"釣魚之力一階*25秒"},"果酥烤魚":{"t":"烤箱","c":"簡單","s":70,"e":"釣魚之力","m":["魚","水果類"],"d":"釣魚之力一階*25秒"},"海燴焗飯":{"t":"烤箱","c":"簡單","s":70,"e":"輕盈潛行","m":["海鮮","穀物"],"d":"輕盈潛行一階*25秒"},"禾夏果一杯":{"t":"榨汁機","c":"招牌","s":40,"e":"","m":["甜瓜","蘋果","李子"],"d":""},"塔法果昔":{"t":"榨汁機","c":"招牌","s":40,"e":"","m":["仙人掌果","酪梨","芒果"],"d":""},"蕈菇果蔬串燒":{"t":"烤箱","c":"招牌","s":40,"e":"","m":["菇類","蔬菜類","水果類"],"d":""},"禾夏米麥奶":{"t":"榨汁機","c":"招牌","s":45,"e":"","m":["小麥","奶","稻米"],"d":""},"酥脆茄盒":{"t":"烤箱","c":"招牌","s":45,"e":"","m":["茄子","肉","穀物"],"d":""},"莓果拌拌碗":{"t":"煮鍋","c":"招牌","s":50,"e":"快樂傳遞","m":["火龍果","藍莓","奶"],"d":"快樂傳遞一階*1秒"},"禾夏果米釀":{"t":"榨汁機","c":"招牌","s":50,"e":"","m":["稻米","蘋果","李子"],"d":""},"多彩萃蔬汁":{"t":"榨汁機","c":"招牌","s":50,"e":"","m":["紅色水果","綠色蔬菜","黃色水果"],"d":""},"草莓奶蛋糕":{"t":"烤箱","c":"招牌","s":50,"e":"快樂傳遞","m":["奶","小麥","草莓"],"d":"快樂傳遞一階*1秒"},"香米糕":{"t":"烤箱","c":"招牌","s":50,"e":"快樂傳遞","m":["奶","穀物","稻米"],"d":"快樂傳遞一階*1秒"},"果味爆米花":{"t":"烤箱","c":"招牌","s":50,"e":"","m":["玉米","紅色水果","黃色水果"],"d":""},"蒜香流心奶麵包":{"t":"烤箱","c":"招牌","s":50,"e":"快速翻土","m":["大蒜","奶","穀物"],"d":"快速翻土一階*40秒"},"果蔬沙拉":{"t":"煮鍋","c":"招牌","s":60,"e":"","m":["黃瓜","胡蘿蔔","水果類"],"d":""},"無限捲心暖湯鍋":{"t":"煮鍋","c":"招牌","s":60,"e":"快速翻土","m":["捲心菜","肉","大蒜"],"d":"快速翻土一階*40秒"},"漫香果麥奶":{"t":"榨汁機","c":"招牌","s":60,"e":"快樂傳遞","m":["水果類","小麥","奶"],"d":"快樂傳遞一階*1秒"},"火龍果芒酪酪":{"t":"榨汁機","c":"招牌","s":60,"e":"大力播灑","m":["火龍果","奶","芒果"],"d":"大力播灑一階*4次"},"莓莓花乳":{"t":"榨汁機","c":"招牌","s":60,"e":"快樂傳遞","m":["草莓","奶","鮮花"],"d":"快樂傳遞一階*1秒"},"番茄炸魚披薩":{"t":"烤箱","c":"招牌","s":60,"e":"釣魚之力","m":["番茄","小麥","魚"],"d":"釣魚之力一階*25秒"},"田園蔬薈披薩":{"t":"烤箱","c":"招牌","s":60,"e":"快速翻土","m":["小麥","黃瓜","菇類"],"d":"快速翻土一階*40秒"},"甜瓜珍色花茶":{"t":"煮鍋","c":"招牌","s":70,"e":"大力播灑","m":["鮮花","甜瓜","甜瓜"],"d":"大力播灑一階*4次"},"刺鍋海膽蒸蛋":{"t":"煮鍋","c":"招牌","s":70,"e":"輕盈潛行","m":["海膽","蛋","蟹類"],"d":"輕盈潛行一階*25秒"},"滿滿大燴菜":{"t":"煮鍋","c":"招牌","s":70,"e":"快速翻土","m":["玉米","菇類","蔬菜類"],"d":"快速翻土一階*40秒"},"花香蜜瓜派":{"t":"烤箱","c":"招牌","s":70,"e":"大力播灑","m":["甜瓜","小麥","鮮花"],"d":"大力播灑一階*4次"},"番筍紅宋湯":{"t":"煮鍋","c":"招牌","s":70,"e":"快速翻土","m":["番茄","土豆","竹筍"],"d":"快速翻土一階*40秒"},"茄茄擂辣飯":{"t":"煮鍋","c":"招牌","s":70,"e":"大力播灑","m":["茄子","辣椒","稻米"],"d":"大力播灑一階*4次"},"莎莎醬辣捲餅":{"t":"煮鍋","c":"招牌","s":70,"e":"大力播灑","m":["辣椒","肉","穀物"],"d":"大力播灑一階*4次"},"珍蔬麥飲":{"t":"榨汁機","c":"招牌","s":70,"e":"大力播灑","m":["蔬菜類","小麥","小麥"],"d":"大力播灑一階*4次"},"海岸風情串燒":{"t":"烤箱","c":"招牌","s":70,"e":"輕盈潛行","m":["海鮮","肉","水果類"],"d":"輕盈潛行一階*25秒"},"藍莓厚乳鬆餅":{"t":"烤箱","c":"招牌","s":70,"e":"快速翻土","m":["藍莓","小麥","奶"],"d":"快速翻土一階*40秒"},"鮮篤魚湯":{"t":"煮鍋","c":"招牌","s":80,"e":"釣魚之力","m":["魚","竹筍","蔬菜類"],"d":"釣魚之力一階*25秒"},"裹裹蝦炸魚":{"t":"煮鍋","c":"招牌","s":80,"e":"釣魚之力","m":["蝦","魚","穀物"],"d":"釣魚之力一階*25秒"},"珍蟹醃篤鮮":{"t":"煮鍋","c":"招牌","s":80,"e":"大力敲伐","m":["蟹類","竹筍","竹筍"],"d":"大力敲伐一階*6次"},"健康金玉沙拉":{"t":"煮鍋","c":"招牌","s":80,"e":"大力播灑","m":["黃瓜","番茄","捲心菜"],"d":"大力播灑一階*4次"},"恰卡貝羹":{"t":"煮鍋","c":"招牌","s":80,"e":"快速翻土","m":["貝類","辣椒","蔬菜類"],"d":"快速翻土一階*40秒"},"炙魚烤蝦貝":{"t":"烤箱","c":"招牌","s":80,"e":"釣魚之力","m":["海魚","蝦","貝類"],"d":"釣魚之力一階*25秒"},"握魚大手卷":{"t":"煮鍋","c":"招牌","s":90,"e":"快速翻土","m":["稻米","海魚","蔬菜類"],"d":"快速翻土二階*70秒"},"晶彩蒸魚飯":{"t":"煮鍋","c":"招牌","s":90,"e":"釣魚之力","m":["淡水魚","稻米","蔬菜類"],"d":"釣魚之力二階*40秒"},"魚蔬大拉麵":{"t":"煮鍋","c":"招牌","s":90,"e":"快速翻土","m":["小麥","魚","蔬菜類"],"d":"快速翻土二階*70秒"},"辣龍蝦過海":{"t":"煮鍋","c":"招牌","s":90,"e":"輕盈潛行","m":["龍蝦","辣椒","水果類"],"d":"輕盈潛行二階*40秒"},"美味海風披薩":{"t":"烤箱","c":"招牌","s":110,"e":"快速翻土","m":["小麥","海鮮","蔬菜類"],"d":"快速翻土二階*70秒"},"夢幻三仙過海魚":{"t":"煮鍋","c":"招牌","s":130,"e":"釣魚之力","m":["海魚","番茄","菇類"],"d":"釣魚之力三階*60秒"},"夢幻錦繡香蔬宴":{"t":"煮鍋","c":"招牌","s":140,"e":"快速翻土","m":["蔬菜類","竹筍","鮮花"],"d":"快速翻土二階*70秒"},"夢幻奇蹟蒜龍蝦":{"t":"烤箱","c":"招牌","s":140,"e":"輕盈潛行","m":["龍蝦","大蒜","蔬菜類"],"d":"輕盈潛行三階*60秒"},"樹果一號派對":{"t":"榨汁機","c":"宴客","s":60,"e":"","m":["芒果","李子","酪梨","蘋果"],"d":""},"年糕蔬菇麵":{"t":"煮鍋","c":"宴客","s":80,"e":"大力敲伐","m":["小麥","稻米","菇類","蔬菜類"],"d":"大力敲伐一階*6次"},"三色果米糕":{"t":"烤箱","c":"宴客","s":100,"e":"大力播灑","m":["稻米","綠色水果","紅色水果","黃色水果"],"d":"大力播灑二階*8次"},"時蔬燒烤派對":{"t":"烤箱","c":"宴客","s":100,"e":"快速翻土","m":["土豆","番茄","胡蘿蔔","黃瓜"],"d":"快速翻土二階*70秒"},"多果流彩撈飯":{"t":"煮鍋","c":"宴客","s":110,"e":"快樂傳遞","m":["穀物","黃色水果","綠色水果","紅色水果"],"d":"快樂傳遞二階*1秒"},"外婆菜飯":{"t":"煮鍋","c":"宴客","s":110,"e":"快速翻土","m":["穀物","胡蘿蔔","番茄","捲心菜"],"d":"快速翻土二階*70秒"},"三色蔬焗飯":{"t":"烤箱","c":"宴客","s":110,"e":"大力播灑","m":["穀物","綠色蔬菜","紅色蔬菜","黃色蔬菜"],"d":"大力播灑二階*8次"},"鮮風龍蝦鍋":{"t":"煮鍋","c":"宴客","s":120,"e":"釣魚之力","m":["龍蝦","淡水魚","貝類","菇類"],"d":"釣魚之力二階*40秒"},"夢幻雙色升魚筵":{"t":"煮鍋","c":"宴客","s":140,"e":"釣魚之力","m":["淡水魚","綠色蔬菜","紅色蔬菜"],"d":"釣魚之力三階*60秒"},"夢幻水果烤蝦拼盤":{"t":"烤箱","c":"宴客","s":140,"e":"輕盈潛行","m":["水果類","蝦","蝦"],"d":"輕盈潛行二階*40秒"},"夢幻海膽叢林筵":{"t":"煮鍋","c":"宴客","s":150,"e":"輕盈潛行","m":["海膽","土豆","蔬菜類","水果類"],"d":"輕盈潛行二階*40秒"},"夢幻捲心仙春捲":{"t":"煮鍋","c":"宴客","s":160,"e":"釣魚之力","m":["捲心菜","肉","肉","蔬菜類"],"d":"釣魚之力三階*60秒"},"夢幻海岸蝦魚筵":{"t":"煮鍋","c":"宴客","s":170,"e":"輕盈潛行","m":["蝦","魚","蔬菜類","菇類"],"d":"輕盈潛行三階*60秒"},"夢幻海貝海鮮燴":{"t":"烤箱","c":"宴客","s":170,"e":"輕盈潛行","m":["貝類","龍蝦","菇類","蟹類"],"d":"輕盈潛行三階*60秒"},"夢幻胡蘿蔔濃湯":{"t":"煮鍋","c":"宴客","s":170,"e":"快速翻土","m":["胡蘿蔔","土豆","番茄","肉"],"d":"快速翻土三階*100秒"},"夢幻茄鯗丸子宴":{"t":"煮鍋","c":"宴客","s":170,"e":"大力敲伐","m":["茄子","肉","菇類","竹筍"],"d":"大力敲伐三階*15次"},"夢幻金玉滿堂飯":{"t":"煮鍋","c":"宴客","s":170,"e":"快速翻土","m":["稻米","肉","蛋","蔬菜類"],"d":"快速翻土三階*100秒"},"夢幻百香溢滿杯":{"t":"榨汁機","c":"宴客","s":170,"e":"大力播灑","m":["百香果","藍莓","甜瓜","芒果"],"d":"大力播灑二階*8次"},"夢幻甜瓜莓夢汁":{"t":"榨汁機","c":"宴客","s":170,"e":"快速翻土","m":["甜瓜","草莓","藍莓","蘋果"],"d":"快速翻土二階*70秒"},"夢幻草莓奶蛋糕":{"t":"烤箱","c":"宴客","s":170,"e":"大力敲伐","m":["草莓","蛋","奶","小麥"],"d":"大力敲伐三階*15次"},"夢幻麥千層漢堡":{"t":"烤箱","c":"宴客","s":170,"e":"大力播灑","m":["小麥","捲心菜","蛋","肉"],"d":"大力播灑三階*10次"},"夢幻蒜蓉海鮮咖":{"t":"烤箱","c":"宴客","s":170,"e":"輕盈潛行","m":["大蒜","龍蝦","海鮮","蟹類"],"d":"輕盈潛行三階*60秒"},"夢幻星莓漫遊派":{"t":"烤箱","c":"宴客","s":170,"e":"大力敲伐","m":["藍莓","小麥","魚","貝類"],"d":"大力敲伐三階*15次"},"夢幻魚鮮壽司":{"t":"煮鍋","c":"宴客","s":180,"e":"釣魚之力","m":["魚","稻米","稻米","蔬菜類"],"d":"釣魚之力三階*60秒"},"夢幻全家福塔可":{"t":"煮鍋","c":"宴客","s":180,"e":"輕盈潛行","m":["玉米","肉","蝦","蔬菜類"],"d":"輕盈潛行三階*60秒"},"夢幻舒身沙拉":{"t":"煮鍋","c":"宴客","s":180,"e":"大力播灑","m":["黃瓜","辣椒","蛋","蝦"],"d":"大力播灑三階*10次"},"夢幻衝擊馬鈴薯派":{"t":"烤箱","c":"宴客","s":180,"e":"大力播灑","m":["土豆","奶","肉","穀物"],"d":"大力播灑三階*10次"},"夢幻流心菠蘿撻":{"t":"烤箱","c":"宴客","s":180,"e":"大力播灑","m":["菠蘿","蛋","小麥","奶"],"d":"大力播灑三階*10次"},"夢幻流心火蛋糕":{"t":"烤箱","c":"宴客","s":180,"e":"大力播灑","m":["火龍果","小麥","奶","蛋"],"d":"大力播灑三階*10次"},"夢幻熗爆辣鮮飯":{"t":"煮鍋","c":"宴客","s":190,"e":"大力播灑","m":["辣椒","海鮮","蔬菜類","稻米"],"d":"大力播灑三階*10次"},"夢幻蒜辣蟹肉煲":{"t":"煮鍋","c":"宴客","s":190,"e":"輕盈潛行","m":["蟹類","大蒜","辣椒","肉"],"d":"輕盈潛行三階*60秒"},"夢幻番茄湯汁麵":{"t":"煮鍋","c":"宴客","s":190,"e":"快速翻土","m":["番茄","大蒜","小麥","奶"],"d":"快速翻土三階*100秒"},"海鮮大鋪麵":{"t":"煮鍋","c":"簡單","s":70,"e":"輕盈潛行","m":["海鮮","小麥"],"d":"輕盈潛行一階*25秒"},"奇蹟盛宴大鍋燉":{"t":"","c":"","s":180,"e":"","m":["燉菜"],"d":"使用對應類型食材烹飪時機率產出"},"奇蹟盛宴大烤串":{"t":"","c":"","s":180,"e":"","m":["烤串"],"d":"使用對應類型食材烹飪時機率產出"},"奇蹟盛宴豐年飯":{"t":"","c":"","s":180,"e":"","m":["主食"],"d":"使用對應類型食材烹飪時機率產出"},"奇蹟盛宴極火炒":{"t":"","c":"","s":180,"e":"","m":["炒菜"],"d":"使用對應類型食材烹飪時機率產出"},"奇蹟盛宴甜點塔":{"t":"","c":"","s":180,"e":"","m":["甜點"],"d":"使用對應類型食材烹飪時機率產出"},"奇蹟盛宴瓦罐湯":{"t":"","c":"","s":180,"e":"","m":["湯羹"],"d":"使用對應類型食材烹飪時機率產出"},"奇蹟盛宴暢飲桶":{"t":"","c":"","s":180,"e":"","m":["飲品"],"d":"使用對應類型食材烹飪時機率產出"},"奇蹟盛宴炸串碗":{"t":"","c":"","s":180,"e":"","m":["炸物"],"d":"使用對應類型食材烹飪時機率產出"},"神祕的菜":{"t":"煮鍋","c":"","s":10,"e":"","m":["無固定食材"],"d":"神祕的味道"},"神祕的茶":{"t":"煮鍋","c":"","s":null,"e":"","m":["無固定食材"],"d":"烹飪失敗產出"},"神祕的果汁":{"t":"榨汁機","c":"","s":null,"e":"","m":["無固定食材"],"d":"神祕的味道"},"神祕的烘焙":{"t":"烤箱","c":"","s":null,"e":"","m":["無固定食材"],"d":"神祕的味道"}};

function applyWikiCook(){
  (DB.recipes || []).forEach(r => {
    const w = WIKI_COOK[r.name];
    if (!w) return;
    r.tool = w.t || '';
    r.cat = w.c || '';
    r.stamina = (typeof w.s === 'number') ? w.s : null;
    r.effect = w.e || '';
    const raw = (w.m || []).slice().map(n => n.replace('土豆','馬鈴薯').replace('水稻','稻米').replace('菠蘿','鳳梨'));
    const cnt = {};
    raw.forEach(n => { cnt[n] = (cnt[n] || 0) + 1; });
    r.mats = raw.filter((n, i) => raw.indexOf(n) === i).map(n => ({ name: n, qty: cnt[n] }));
    r.tags = raw.filter((n, i) => raw.indexOf(n) === i).slice();
    r.note = w.d || '';
    r.desc = '';
    r.price = null;
    r.level = null;
    r.dataSource = '';
    r.verified = true;
  });
}

// ---------- 百科詳情補全（站內整理，國際服繁體） ----------
const EXTRA_COOK={"和煦花果茶":{"desc":"莫白用當地特產製作的茶飲。嚯嚯，陽光正好，慢慢飲。","obtain":"烹飪"},"甜瓜花茶":{"desc":"甜甜的香瓜做成的茶飲，香氣順着甜味溢滿心間。","obtain":"烹飪"},"馥郁瓜果茶":{"desc":"常見的瓜果煮成的簡單茶湯，將疲憊一掃而光。","obtain":"烹飪"},"時魚湯":{"desc":"用時下鮮魚做成的簡單魚湯，是捕魚客驕傲的證明。","obtain":"烹飪"},"蒸海鮮":{"desc":"用常見的趕海所得製作，不需太多佐料已足夠鮮美。","obtain":"烹飪"},"炒鮮蔬":{"desc":"用蔬菜炒制的簡單料理，疲憊時喫很快就有了力氣。","obtain":"烹飪"},"穀物粥":{"desc":"穀物做成的簡單菜餚，片片穀物如雲灑落胃中。","obtain":"烹飪"},"夢幻鮮風龍蝦鍋":{"desc":"魚獲和海鮮做成的簡單菜餚，就像海風一樣讓人激越！","obtain":"烹飪"},"番茄龍蝦湯":{"desc":"禾夏人鍾愛的菜餚。用不同的食材作爲“心意”。","obtain":"烹飪"},"果蔬沙拉":{"desc":"簡單的瓜果和蔬菜，補充水分和維生素。","obtain":"烹飪"},"鄉村風味粥":{"desc":"用蔬菜做成的簡單粥品，彷彿鄉野的風告慰心間。","obtain":"烹飪"},"握魚大手卷":{"desc":"稻米包裹着鮮嫩的魚肉，握在手中，喫下卻一口滿足。","obtain":"烹飪"},"炒蟹貝":{"desc":"用蟹和貝類蒸成的蒸汽海鮮，彷彿螃蟹吞吐着潮水。","obtain":"烹飪"},"靚仔魚蝦湯":{"desc":"喝完湯感覺精神抖擻，禾夏也稱爲“靚仔湯”。","obtain":"烹飪"},"夢幻海岸蝦魚筵":{"desc":"滿滿都是豐收的食物！喫完立刻就有了幹勁！","obtain":"烹飪"},"拾貝粥":{"desc":"用貝類和小麥做成的粥品，麥香與鮮甜貝類的完美融合。","obtain":"烹飪"},"刺鍋海膽蒸蛋":{"desc":"用海膽和蟹做成的菜餚，寓意美好，也叫“上岸菜”。","obtain":"烹飪"},"菌菇鮮魚羹":{"desc":"菌菇和鮮魚煮在一起，激發了彼此的鮮味。","obtain":"烹飪"},"海鮮粥":{"desc":"熬煮海鮮做成的粥，鮮得掉眉。","obtain":"烹飪"},"滿滿大燴菜":{"desc":"滿溢的食材做出的讓人滿意的菜，喫完也會有意猶未盡、大飽口福的感覺！","obtain":"烹飪"},"多果流彩撈飯":{"desc":"用水果做成的酸甜撈飯，炎炎熾日，也能激發食慾。","obtain":"烹飪"},"晶彩蒸魚飯":{"desc":"用晶粒般的頂級穀物蒸的魚。盎然的生機晶亮地溢出鍋。","obtain":"烹飪"},"湯汁番茄魚":{"desc":"水果熗煮後的湯汁進入魚肉，酸甜多汁，讓人脣齒生津。","obtain":"烹飪"},"夢幻錦繡香蔬宴":{"desc":"蔬菜如錦繡花朵包裹住肉餡，入口酥脆，咀嚼時芬芳多汁。","obtain":"烹飪"},"花香蜜瓜派":{"desc":"甜瓜和小麥做成的水果派，擁有酸甜口感，又十分飽腹。","obtain":"烹飪"},"果香魚壺":{"desc":"糖度很高的甜甜蜜瓜與魚燉煮後，彰顯出甜蜜微酸的青春質感。","obtain":"烹飪"},"夢幻雙色升魚筵":{"desc":"頂級食材已足夠驚豔，做成魚筵才恰好相配。","obtain":"烹飪"},"夢幻海貝海鮮燴":{"desc":"用罕見海鮮和鮮菇做成，是對趕海所得的至高褒獎。","obtain":"烹飪"},"鮮篤魚湯":{"desc":"竹子和鮮嫩魚肉做成的魚湯。魚肉吸飽了竹香，很鮮美。","obtain":"烹飪"},"裹裹蝦炸魚":{"desc":"彩虹螳螂蝦和魚做成的炸物。聽說在鍋裏，螳螂蝦會跳魚。","obtain":"烹飪"},"珍蟹醃篤鮮":{"desc":"不管在哪裏都緊緊抓住眼前的一切的青蟹，即便在鍋中也從未放手。","obtain":"烹飪"},"夢幻三仙過海魚":{"desc":"蘑菇和青竹魚一起炸得酥脆，分不清鮮的是蘑菇，還是魚。","obtain":"烹飪"},"竹香蘋果冰":{"desc":"雲果最愛的蘋果九九八十一種喫法，之一！","obtain":"烹飪"},"獨角仙米麪包":{"desc":"獨角仙模樣的米麪包，包有甜蜜水果餡，鬆軟可口。","obtain":"烹飪"},"轟炸大菇肉":{"desc":"像夜市“轟炸大魷魚”的菜， 看起來是肉，嚐起來……","obtain":"烹飪"},"冬蟲夏草煲":{"desc":"不是你以爲的那種蟲，也不是你以爲的那種草……","obtain":"烹飪"},"琉璃水果派":{"desc":"以水果入料的美味小蛋糕，是下午茶桌上的常駐甜品。","obtain":"烹飪"},"番筍紅宋湯":{"desc":"把好看的食物放在一起。味道？……哪有好看重要！","obtain":"烹飪"},"外婆菜飯":{"desc":"把食材和米飯亂燉在一起，燜出一鍋噴香的米飯。","obtain":"烹飪"},"夢幻魚鮮壽司":{"desc":"只用一把刀，還原魚本味。","obtain":"烹飪"},"珍稀什錦砂鍋":{"desc":"秉承匠心的珍稀什錦砂鍋，以多種珍貴食材精心煨制。","obtain":"烹飪"},"菌菇湯":{"desc":"用天然生長的菌菇做成的湯，鋪在湯底，鮮美無比。","obtain":"烹飪"},"家常什錦砂鍋":{"desc":"盛行於星系的家常什錦砂鍋，用各種特優的食材燉煮。","obtain":"烹飪"},"夢幻什錦砂鍋":{"desc":"傳說級別的奇蹟什錦砂鍋，匯聚山海精華於一鍋之中。","obtain":"烹飪"},"卡拉紅汁燉肉":{"desc":"哈佩諾家族流傳下來的祕方。使用曬乾的肉類燉煮，加入紅酒、香料等，形成棕紅色的濃稠燉菜。能量炸彈！","obtain":"烹飪"},"甜餅果茶":{"desc":"酥脆餅乾包裹住甜甜的茶飲， 咬一口杯子，口感酥脆又豐富！","obtain":"烹飪"},"地三鮮":{"desc":"立夏“嘗三鮮”真鮮。 樸實無華家常菜，土生土長的鹹鮮美味。 三種食材搭配恰到好處，營養豐富，健康養生。","obtain":"烹飪"},"海膽龍蝦湯":{"desc":"將海膽和龍蝦一起燉煮的海味佳餚， 湯碗裏盛着一片鮮美的大海。","obtain":"烹飪"},"胡蘿蔔燉肉":{"desc":"清甜的胡蘿蔔搭配軟爛肉塊， 口感恰到好處，老少咸宜。","obtain":"烹飪"},"茄茄擂辣飯":{"desc":"紫茄鮮軟，綠椒清脆，番茄酸甜， 燉出濃縮湯汁，裹滿每一粒米。","obtain":"烹飪"},"夢幻金玉滿堂飯":{"desc":"用夢幻果王水稻出產的大米炒制而成， 乳白米粒仿若珍珠，被蛋液包裹， 粒粒分明，噴香彈牙。","obtain":"烹飪"},"橙香桃包":{"desc":"桃子外形的美味包子，散發甜橙清香。 咬一口，心想事橙。","obtain":"烹飪"},"斑斕桃包":{"desc":"桃子外形的美味包子，散發草本清香。 咬一口，清香四溢。","obtain":"烹飪"},"藍莓桃包":{"desc":"桃子外形的美味包子，散發藍莓甜香。 咬一口，甜甜蜜蜜。","obtain":"烹飪"},"絢爛果汁":{"desc":"用繽紛水果做成的果蔬汁，水果在不同層次上碰撞出絢爛的口感。","obtain":"烹飪"},"漫香果麥奶":{"desc":"用水果和小麥製作的簡單果汁，彷彿撲面而來的麥浪，堆倚在舌尖。","obtain":"烹飪"},"恬恬莓米釀":{"desc":"禾夏特色的水稻和甜甜水果釀成，入口微甜，恍若禾夏初遇。","obtain":"烹飪"},"青蔬果汁":{"desc":"用吸收了飽滿晴天能量的蔬果榨汁，彷彿看到養育出蔬果的晴空流雲。","obtain":"烹飪"},"綿綿麥奶":{"desc":"用小麥壓成的綿綿麥奶，入口間彷彿嚐到了大地豐收的滋味。","obtain":"烹飪"},"禾夏米麥奶":{"desc":"禾夏特色的水稻和小麥釀成。口感豐富，似是一曲鄉野的歌。","obtain":"烹飪"},"珍蔬麥飲":{"desc":"蔬果與小麥草鮮榨的汁，不知爲什麼，喝下就感覺很輕鬆。","obtain":"烹飪"},"禾夏果米釀":{"desc":"禾夏特色的甜糯米釀，喝完只想……臥于田野，聽稻鄉合鳴。","obtain":"烹飪"},"甘蔬米酪":{"desc":"用蔬菜和稻米發酵而成的米酪，兼有蔬菜獨特的風味和米酪的酸甜。","obtain":"烹飪"},"多彩萃蔬汁":{"desc":"用蔬菜萃取，讓人放鬆的飲品，可以說是“羣英薈萃”。","obtain":"烹飪"},"潮汐優格":{"desc":"水果的清爽與略帶鹹味的酸奶混合，烈日的炎熱和乾渴一掃而空，湊近了聽還能聽到海浪的聲音。","obtain":"烹飪"},"夢幻百香溢滿杯":{"desc":"使用夢幻果王百香果製作的果汁， 百香果的酸甜在味蕾跳躍，讓人欲罷不能， 杯杯加滿，果味溢出！","obtain":"烹飪"},"塔法果昔":{"desc":"「塔法果昔」是圖鑑收錄的飲品。 風味標籤：塔法風味。 使用玻璃杯盛裝，帶有手持食物標籤。 已關聯烹飪配方；具體食材及解鎖條件以對應配方爲準。","obtain":"烹飪"},"果酥烤魚":{"desc":"先酥炸後烤的簡單烤魚，火候到位後，烤魚冒出滋滋的油。","obtain":"烹飪"},"炙魚烤蝦貝":{"desc":"需要足夠高溫才能烤出的炙熱海鮮，熱情的溫度彷彿燒乾了一汪大洋。","obtain":"烹飪"},"菠香烤魚串":{"desc":"將新鮮果實去核，塞入魚肉醃製。這樣烤出的魚肉，煨着淡淡的果香。","obtain":"烹飪"},"番茄炸魚披薩":{"desc":"將魚做成魚排，塞入小麥麪皮中烤制。星海旅行時很常見。","obtain":"烹飪"},"魚香焗飯":{"desc":"讓新鮮魚肉包裹在醃製多汁的米飯中，飄香米汁混合魚肉，烤後香酥四溢。","obtain":"烹飪"},"蔬風烤魚":{"desc":"用炸酥的蔬菜和流汁烤魚烤後的菜品，似是汪洋流動於脣齒，入嘴恣意酥脆。","obtain":"烹飪"},"水果烤蝦拼盤":{"desc":"滿滿一鍋海鮮做成的海鮮大咖，統統、放入烤盤！進到胃裏！","obtain":"烹飪"},"海岸風情烤串":{"desc":"水果和海鮮串在一起，小火、慢慢烤，鮮香與果汁混合，定義夏日滋味。","obtain":"烹飪"},"美味海風披薩":{"desc":"美味海鮮做成的披薩，捕獲激昂的海風，滿滿飽腹的味道！","obtain":"烹飪"},"海燴焗飯":{"desc":"米粒凝固了海浪的波濤，鮮美卻從波濤裏越洋而來。","obtain":"烹飪"},"夢幻奇蹟蒜龍蝦":{"desc":"蔬菜和海鮮的簡單燒烤。如果在戶外嘗試……海味將四處彌散！","obtain":"烹飪"},"熾汁多果烤串":{"desc":"用水果串成的簡單烤串。果香熾熱，漫過烤串，脣齒留香。","obtain":"烹飪"},"草莓奶蛋糕":{"desc":"水果做成的簡單蛋糕，任何時候都帶來甜蜜的滋味。","obtain":"烹飪"},"三色果米糕":{"desc":"果汁和稻米做的蒸米糕，絲絲淡淡的甜，織成舌尖的甜蜜。","obtain":"烹飪"},"蘑菇果蔬烤串":{"desc":"水果和蔬菜互相依偎的烤串，將田間互相滋養的緣分延續到烤盤。","obtain":"烹飪"},"麥烘蛋糕":{"desc":"小麥做成的簡單蛋糕。仔細咀嚼，似乎有甜甜的味道。","obtain":"烹飪"},"香米糕":{"desc":"小米做成的米糕，充滿了禾夏甜蜜的滋味。","obtain":"烹飪"},"田園蔬薈披薩":{"desc":"田園蔬菜製成的披薩，蔬香薈萃，碰撞出不一樣的田園味道。","obtain":"烹飪"},"烤米布丁":{"desc":"大米制成的布丁，甜而不膩，十分爽口。","obtain":"烹飪"},"三色蔬焗飯":{"desc":"用田園蔬菜製成的蔬菜飯，烤箱將蔬菜和米飯的香氣完全激發了。","obtain":"烹飪"},"時蔬燒烤派對":{"desc":"簡單的烤蔬菜，鮮蔬疏脆好入口。","obtain":"烹飪"},"露營方便烤魚":{"desc":"經過198次實驗，精準把握火候與時間的配比，隨時隨地享受的美味烤魚！","obtain":"烹飪"},"雲朵小餅乾":{"desc":"雲朵形狀的漸變藍白小餅乾，很好看，適合在散步時攜帶。","obtain":"烹飪"},"百果甜甜圈":{"desc":"把樹上摘的水果統統塞進甜甜圈， 看着就好喫！ 不過不能多喫，小心蛀牙……","obtain":"烹飪"},"紅穗絳桃包":{"desc":"以食後能強身健體的仙桃爲靈感， 製作出的甜蜜包子。 形似，神更似。","obtain":"烹飪"},"夢幻草莓奶蛋糕":{"desc":"用夢幻果王草莓製作的雙層奶油蛋糕， 酸酸甜甜，細膩軟糯的草莓味， 是夢中的那個味道！","obtain":"烹飪"},"夢幻星莓漫遊派":{"desc":"使用夢幻果王藍莓製作的派。 外皮鹹香，內裏是香甜誘人的流心藍莓餡， 不知爲何，每個人喫了都想推薦給別人。","obtain":"烹飪"},"蒜香流心奶麪包":{"desc":"濃郁的蒜香遇見融化的芝士， 流心滿滿，一口咔嚓脆！","obtain":"烹飪"},"鮮莓慕雪蛋糕":{"desc":"用鮮草莓和淡奶油製作的生日蛋糕， 祝你每天都有在皚皚的白雪中， 發現酸酸甜甜鮮草莓的好心情！","obtain":"烹飪"},"陽光菠菠蛋糕":{"desc":"用菠蘿和奶酪製作的生日蛋糕， 祝願你每天都有甜甜的菠蘿般—— 陽光燦爛的好心情！","obtain":"烹飪"},"原香醇麥蛋糕":{"desc":"用百分百純小麥製作的生日蛋糕， 祝你每天都有站在麥田的盡頭， 擁抱暖陽的好心情！","obtain":"烹飪"},"魚蔬大拉麪":{"desc":"用簡單魚類做成的拉麪，迎面恍若有海風撲來。","obtain":"烹飪"},"海鮮大鋪麵":{"desc":"用簡單海鮮做成的拉麪，海鮮排排鋪在面上，鮮活得像跳起來。","obtain":"烹飪"},"辣龍蝦過海":{"desc":"水果、沙灘與斜陽，讓人想到熱情水果和海鮮的一鍋燉！","obtain":"烹飪"},"沁涼水果面":{"desc":"將面煮熟後迅速放入果味湯底。晾涼的麪條筋道爽口，又沁出果香。","obtain":"烹飪"},"四時蔬果湯":{"desc":"使用四季鮮果時蔬製作的湯羹，湯羹味美，透出時節的氣息。","obtain":"烹飪"},"暖暖陽湯麪":{"desc":"用陽光曬得暖暖的麥子製作的湯麪。陽光曾暖過麥子，現在也暖了胃。","obtain":"烹飪"},"年糕蔬菇面":{"desc":"小米年糕配小麥湯麪，雙份的主食，雙份的滿足！","obtain":"烹飪"},"鄉蔬小麥麵":{"desc":"簡單蔬菜做成的小麥面。菜汁將面染上健康色彩，低卡又飽腹。","obtain":"烹飪"},"夢幻番茄湯汁面":{"desc":"使用夢幻果王番茄製作的湯汁面， 濃郁醇厚的番茄味， 光是聞一聞，就讓人胃口大開。","obtain":"烹飪"},"家常什錦飲":{"desc":"「家常什錦飲」是圖鑑收錄的飲品。 使用玻璃杯盛裝，帶有手持食物標籤。 已關聯烹飪配方；具體食材及解鎖條件以對應配方爲準。","obtain":"烹飪"},"珍稀什錦飲":{"desc":"「珍稀什錦飲」是圖鑑收錄的飲品。 使用玻璃杯盛裝，帶有手持食物標籤。 已關聯烹飪配方；具體食材及解鎖條件以對應配方爲準。","obtain":"烹飪"},"夢幻什錦飲":{"desc":"「夢幻什錦飲」是圖鑑收錄的飲品。 使用玻璃杯盛裝，帶有手持食物標籤。 已關聯烹飪配方；具體食材及解鎖條件以對應配方爲準。","obtain":"烹飪"},"家常什錦燒烤":{"desc":"「家常什錦燒烤」是圖鑑收錄的燒烤。 帶有手持食物標籤。 已關聯烹飪配方；具體食材及解鎖條件以對應配方爲準。","obtain":"烹飪"},"珍稀什錦燒烤":{"desc":"「珍稀什錦燒烤」是圖鑑收錄的燒烤。 帶有手持食物標籤。 已關聯烹飪配方；具體食材及解鎖條件以對應配方爲準。","obtain":"烹飪"},"夢幻什錦燒烤":{"desc":"「夢幻什錦燒烤」是圖鑑收錄的燒烤。 帶有手持食物標籤。 已關聯烹飪配方；具體食材及解鎖條件以對應配方爲準。","obtain":"烹飪"},"奇蹟盛宴大鍋燉":{"desc":"高端的食材，奇蹟的烹飪，巨大的美味！ 丸子、蔬菜、燉肉塊——就是地道大鍋燉， 愛喫什麼儘管挑，鍋裏都是熱乎的。","obtain":"烹飪"},"奇蹟盛宴大烤串":{"desc":"高端的食材，奇蹟的烹飪，巨大的美味！ 精選大塊肉和蔬果製作的烤串，香噴噴， 用料紮實，很少有人能一口氣喫完。","obtain":"烹飪"},"奇蹟盛宴豐年飯":{"desc":"高端的食材，奇蹟的烹飪，巨大的美味！ 豐盛到令人垂涎的海鮮飯， 一口滿足，舌尖的豪華海底遊。","obtain":"烹飪"},"奇蹟盛宴極火炒":{"desc":"高端的食材，奇蹟的烹飪，巨大的美味！ 選用最新鮮的海鮮和蔬菜製作， 煎炸燜煮樣樣不落，道道均是美味。","obtain":"烹飪"},"奇蹟盛宴甜點塔":{"desc":"高端的食材，奇蹟的烹飪，巨大的美味！ 精製麪粉加上優質水果和奶酪 華麗的外表下是更加華麗的口味。","obtain":"烹飪"},"奇蹟盛宴瓦罐湯":{"desc":"高端的食材，奇蹟的烹飪，巨大的美味！ 蔬菜和肉類長時間燉煮後溢出的精華， 全部彙集在湯底，鮮香撲鼻。","obtain":"烹飪"},"奇蹟盛宴炸串碗":{"desc":"高端的食材，奇蹟的烹飪，巨大的美味！ 海鮮和植物塊莖一起炸至金黃， 組成香酥四溢的能量炸彈！","obtain":"烹飪"},"奇蹟盛宴暢飲桶":{"desc":"高端的食材，奇蹟的烹飪，巨大的美味！ 滿滿一大桶果汁，由多種水果混合釀造而成。 派對必備，和朋友分享甜蜜！","obtain":"烹飪"},"恬恬米果釀":{"desc":"禾夏特色的水稻和甜甜水果釀成，入口微甜，恍若禾夏初遇。","obtain":"烹飪"},"樹果一號派對":{"desc":"新鮮樹果製作的氣泡果飲， 咕嘟咕嘟，清熱解暑，是時候來場樹果派對了！","obtain":"烹飪"},"夢幻甜瓜莓夢汁":{"desc":"將夢幻果王甜瓜切塊榨汁的果飲， 嘗一口，是裹着甜瓜與草莓果粒的鮮明口感， 據說能讓人想起夢幻般的美好回憶。","obtain":"烹飪"},"火龍果芒酪酪":{"desc":"火龍果與芒果製作的冰酪，奶味香濃， 挖一勺冰冰涼，熱情果香撲面而來。","obtain":"烹飪"},"烈火蘿蘿":{"desc":"菠蘿與胡蘿蔔製作的混合果飲，風味鮮明。 烈火的顏色，“燃出”健康的味道。","obtain":"烹飪"},"神祕的果汁":{"desc":"有一絲神祕……甚至，很難稱爲是果汁？","obtain":"烹飪"},"禾夏果一杯":{"desc":"禾夏特產水果製作的果汁， 酸甜清新，禾夏居民的下午茶首選。","obtain":"烹飪"},"花果罐罐奶":{"desc":"瓦罐現燉，奶香裹着花果香， 暖手又暖身，最適合秋冬時來一罐。","obtain":"烹飪"},"莓莓花乳":{"desc":"草莓甜味與花香搭配，加入濃醇牛奶， 調製出回味悠長的花香果飲，浪漫滿杯。","obtain":"烹飪"},"健康金玉沙拉":{"desc":"選用健康的蔬果搭配， 清爽的口感，在風味與色彩間達成平衡。","obtain":"烹飪"},"天然沙拉":{"desc":"新鮮花果與蘑菇拌成的天然沙拉， 清甜爽脆，不帶厚重調味的自然本味。","obtain":"烹飪"},"年有餘慶羹":{"desc":"優質魚肉搭配蔬菜製成的新春菜餚， 魚躍新春送福來！","obtain":"烹飪"},"恰卡貝羹":{"desc":"柔軟鮮美的貝肉製作出辣味湯羹， 熱情似火，彷彿置身烈日炙烤的海水中。","obtain":"烹飪"},"新春湯圓":{"desc":"用水稻磨粉製成的新春菜餚， 圓\~滾滾，胖\~嘟嘟， 願新一年的生活像湯圓一樣圓滿！","obtain":"烹飪"},"新春餃子":{"desc":"新春必備菜餚，做成元寶形狀。 咬一口元寶，新春好運來報到！","obtain":"烹飪"},"無限捲心暖湯鍋":{"desc":"精選優質肉塊與蒜瓣慢燉而成的暖湯鍋， 層層疊疊的主角捲心菜，好像怎麼都喫不完。","obtain":"烹飪"},"夢幻全家福塔可":{"desc":"夢幻果王玉米磨粉，製成餅皮， 脆口蔬菜、鮮香蝦肉，層層壘築其中， 種類多多，每一口，都是不同的體驗！","obtain":"烹飪"},"夢幻捲心仙春捲":{"desc":"用巨大的夢幻果王捲心菜製作外皮， 捲上一層又一層的蔬菜和肉， 快把春捲捆緊，當心美味外溢！","obtain":"烹飪"},"夢幻海膽叢林筵":{"desc":"跟上那顆特等海膽，穿越土豆沼澤， 進入蔬果構築的爽脆世界—— 來品味鮮美可口的叢林盛宴！","obtain":"烹飪"},"夢幻熗爆辣鮮飯":{"desc":"將夢幻果王辣椒下鍋爆炒， 口水漣漣地製作出嗆鼻爆辣海鮮飯！ 海味與辣味結合，火熱的美味由此誕生。","obtain":"烹飪"},"夢幻胡蘿蔔濃湯":{"desc":"用夢幻果王胡蘿蔔精燉， 酸甜番茄和軟糯土豆融化成濃厚湯底， 一口醇厚，餘味中，是胡蘿蔔的清甜滋味。","obtain":"烹飪"},"夢幻舒身沙拉":{"desc":"夢幻果王黃瓜搭配清香菜蔬製成的沙拉， 少許料汁增添風味，青蔬入口， 黃瓜香氣瀰漫口腔，令人通體舒泰。","obtain":"烹飪"},"夢幻茄鯗丸子宴":{"desc":"茄子塞肉炸酥，充分萃取油脂精華—— 巨大的夢幻果王茄子， 自然要大量的肉和蘑菇相配！","obtain":"烹飪"},"夢幻蒜辣蟹肉煲":{"desc":"特等螃蟹在鍋中“沉浮”一番， 經過文火燉煮，將海的精華融進湯底， 爲恰到好處的辣味與蒜香，增添一份海味。","obtain":"烹飪"},"甜瓜珍色花茶":{"desc":"甜甜的香瓜做成的茶飲，香氣順着甜味溢滿心間。","obtain":"烹飪"},"神祕的菜":{"desc":"有一絲神祕……甚至，很難稱爲是菜？","obtain":"烹飪"},"羊羊得意糕":{"desc":"用糯米和水果製成的新春特供甜點。 喫了得意糕，新春喜洋洋！","obtain":"烹飪"},"肉餅蒸蛋":{"desc":"軟嫩的蒸蛋搭配吸飽湯汁的肉餅， 鹹香滑嫩，營養與美味的結合！","obtain":"烹飪"},"莎莎醬辣捲餅":{"desc":"用料紮實、口感清爽的塔法風味捲餅， 風味獨特的辣椒是點睛之筆，夠辣才過癮。","obtain":"烹飪"},"莓果拌拌碗":{"desc":"多種水果搭配酸奶混合而成， 邊喫邊攪拌，似乎還有燃脂的功效。","obtain":"烹飪"},"菠蘿燴飯":{"desc":"酸甜菠蘿拱衛噴香米飯，粒粒飽滿金黃， 甜香與米香融合，讓人欲罷不能。","obtain":"烹飪"},"蔬山土豆泥":{"desc":"綿密沙軟的土豆拌入脆嫩鮮蔬， 柔滑鹹香，剛放進嘴裏就化開了！","obtain":"烹飪"},"鮮果叻沙海鮮":{"desc":"鮮果熬製的濃香海鮮鍋， 小火慢煮，用湯汁鎖住鮮味的精華。","obtain":"烹飪"},"鮮風龍蝦鍋":{"desc":"優選特等龍蝦，和其他魚貝做成的簡單菜餚， 喫完，就像海風一樣讓人激越！","obtain":"烹飪"},"薑餅曲奇":{"desc":"加入姜粉製作，讓曲奇酥脆香暖。 節日中交換禮物的心意， 也蘊藏在溫暖的餅乾中。","obtain":"烹飪"},"慶祝時刻蛋糕":{"desc":"鮮果與穀物搭配製作的慶祝蛋糕， 谷香質樸，甜而不膩， 爲特別的日子添上特別的心情！","obtain":"烹飪"},"果味爆米花":{"desc":"在玉米中加入水果果汁的爆米花， 顆顆酥脆，果香芬芳，看電影的好搭檔。","obtain":"烹飪"},"夢幻衝擊土豆派":{"desc":"用夢幻果王土豆烤制的超大土豆派， 表面的土豆烘烤出濃郁焦香，覆蓋油潤肉餡， 一勺挖到底，撬動多重滿足！","obtain":"烹飪"},"夢幻水果烤蝦拼盤":{"desc":"滿滿一鍋海鮮做成的海鮮大咖，統統、放入烤盤！進到胃裏！","obtain":"烹飪"},"夢幻流心火蛋糕":{"desc":"用夢幻果王火龍果熬製成濃郁果醬， 再藏進蛋糕，隨時準備噴湧而出—— 據說，有人在切蛋糕時看見了火山爆發。","obtain":"烹飪"},"夢幻流心菠蘿撻":{"desc":"穀物酥皮烘烤到酥至掉渣， 再將烘烤後的夢幻果王菠蘿覆蓋在酥皮上， 切一塊，內餡是同樣酸甜可口的菠蘿流心。","obtain":"烹飪"},"夢幻蒜蓉海鮮咖":{"desc":"使用夢幻果王大蒜進行多重調味， 金黃蒜蓉激發海鮮香氣， 海鮮汁水飽滿，入口彷彿海浪席捲舌尖。","obtain":"烹飪"},"夢幻麥千層漢堡":{"desc":"用夢幻果王小麥製作層層漢堡片， 加入各種豐富食材做成的超大漢堡， 多汁美味，是果王實力的象徵！","obtain":"烹飪"},"番茄烤薯餅":{"desc":"番茄切丁，混合土豆泥烤制而成， 酸甜軟糯，趁熱喫風味最佳。","obtain":"烹飪"},"神祕的烘焙":{"desc":"有一絲神祕…… 甚至，很難稱爲是一道菜？","obtain":"烹飪"},"菠香煨魚串":{"desc":"將新鮮果實去核，塞入魚肉醃製。這樣烤出的魚肉，煨着淡淡的果香。","obtain":"烹飪"},"藍莓厚乳鬆餅":{"desc":"軟軟的鬆餅配上厚乳與藍莓， 蓬鬆不膩，奶香濃郁，搭配藍莓讓口感更加豐富。","obtain":"烹飪"},"酥脆茄盒":{"desc":"茄子夾上肉餡，裹滿澱粉，炸至金黃， 就是一份油亮脆香的禾夏風味佳餚。","obtain":"烹飪"},"神祕的茶":{"desc":"有一絲神祕……甚至，很難稱爲是茶？","obtain":"烹飪"},"鄉村風味粥":{"desc":"用蔬菜做成的簡單粥品，彷彿鄉野的風告慰心間。","obtain":"烹飪"}};
const EXTRA_CRE={"銀魚":{"q":"白色品質","size":"3.00 - 5.00 公分","grp":"魚躍河川·冰雪","reg":"沐雪季星嶼特產","loc":"河流","sea":"全年","time":"全天","wea":"任意天氣","desc":"銀魚的生物習性，尚在研究中……"},"淡紅墨頭魚":{"q":"白色品質","size":"1.50 - 2.50 公分","grp":"魚躍河川·冰雪","reg":"沐雪季星嶼特產","loc":"河流","sea":"全年","time":"全天","wea":"任意天氣","desc":"淡紅墨頭魚的生物習性，尚在研究中……"},"薄荷炫彩燈魚":{"q":"紫色品質","size":"1.50 - 2.50 公分","grp":"魚躍河川·冰雪","reg":"沐雪季星嶼特產","loc":"河流","sea":"全年","time":"全天","wea":"任意天氣","desc":"薄荷炫彩燈魚的生物習性，尚在研究中……"},"伯氏妊麗魚":{"q":"紫色品質","size":"16.00 - 32.00 公分","grp":"魚躍河川·冰雪","reg":"沐雪季星嶼特產","loc":"河流","sea":"全年","time":"全天","wea":"任意天氣","desc":"伯氏妊麗魚的生物習性，尚在研究中……"},"雪麗旗鱂":{"q":"紫色品質","size":"4.00 - 8.00 公分","grp":"魚躍河川·冰雪","reg":"沐雪季星嶼特產","loc":"河流","sea":"全年","time":"全天","wea":"任意天氣","desc":"雪麗旗鱂的生物習性，尚在研究中……"},"帶紋狗魚":{"q":"紫色品質","size":"12.00 - 24.00 公分","grp":"魚躍河川·冰雪","reg":"沐雪季星嶼特產","loc":"河流","sea":"全年","time":"全天","wea":"任意天氣","desc":"帶紋狗魚的生物習性，尚在研究中……"},"寫鯉":{"q":"紫色品質","size":"36.00 - 72.00 公分","grp":"魚躍河川·冰雪","reg":"沐雪季星嶼特產","loc":"河流","sea":"全年","time":"全天","wea":"任意天氣","desc":"寫鯉的生物習性，尚在研究中……"},"黑魚":{"q":"紫色品質","size":"30.00 - 60.00 公分","grp":"魚躍河川·冰雪","reg":"沐雪季星嶼特產","loc":"河流","sea":"全年","time":"全天","wea":"任意天氣","desc":"黑魚的生物習性，尚在研究中……"},"角扳機魨":{"q":"白色品質","size":"8.00 - 16.00 公分","grp":"魚躍海淵·冰雪","reg":"沐雪季星嶼特產","loc":"近海","sea":"全年","time":"全天","wea":"任意天氣","desc":"角扳機魨的生物習性，尚在研究中……"},"老虎斑":{"q":"白色品質","size":"60.00 - 120.00 公分","grp":"魚躍海淵·冰雪","reg":"沐雪季星嶼特產","loc":"近海","sea":"全年","time":"全天","wea":"任意天氣","desc":"老虎斑的生物習性，尚在研究中……"},"帝王鮭":{"q":"紫色品質","size":"36.00 - 72.00 公分","grp":"魚躍海淵·冰雪","reg":"沐雪季星嶼特產","loc":"近海","sea":"全年","time":"全天","wea":"任意天氣","desc":"帝王鮭的生物習性，尚在研究中……"},"真多棘鱗魨":{"q":"紫色品質","size":"8.00 - 16.00 公分","grp":"魚躍海淵·冰雪","reg":"沐雪季星嶼特產","loc":"近海","sea":"全年","time":"全天","wea":"任意天氣","desc":"真多棘鱗魨的生物習性，尚在研究中……"},"半光密光鰓魚":{"q":"紫色品質","size":"3.00 - 5.00 公分","grp":"魚躍海淵·冰雪","reg":"沐雪季星嶼特產","loc":"近海","sea":"全年","time":"全天","wea":"任意天氣","desc":"半光密光鰓魚的生物習性，尚在研究中……"},"獅鮃":{"q":"紫色品質","size":"16.00 - 32.00 公分","grp":"魚躍海淵·冰雪","reg":"沐雪季星嶼特產","loc":"近海","sea":"全年","time":"全天","wea":"任意天氣","desc":"獅鮃的生物習性，尚在研究中……"},"豹鰈":{"q":"紫色品質","size":"16.00 - 32.00 公分","grp":"魚躍海淵·冰雪","reg":"沐雪季星嶼特產","loc":"近海","sea":"全年","time":"全天","wea":"任意天氣","desc":"豹鰈的生物習性，尚在研究中……"},"藍斑條尾魟":{"q":"紫色品質","size":"60.00 - 95.00 公分","grp":"魚躍海淵·冰雪","reg":"沐雪季星嶼特產","loc":"近海","sea":"全年","time":"全天","wea":"任意天氣","desc":"藍斑條尾魟的生物習性，尚在研究中……"},"黑鮪":{"q":"金色品質","size":"100.00 - 190.00 公分","grp":"魚躍海淵·冰雪","reg":"沐雪季星嶼特產","loc":"近海","sea":"全年","time":"全天","wea":"任意天氣","desc":"黑鮪的生物習性，尚在研究中……"},"黃金突額隆頭魚":{"q":"金色品質","size":"110.00 - 209.00 公分","grp":"魚躍海淵·冰雪","reg":"沐雪季星嶼特產","loc":"近海","sea":"全年","time":"全天","wea":"任意天氣","desc":"黃金突額隆頭魚的生物習性，尚在研究中……"},"草魚":{"q":"白色品質","size":"36.00 - 72.00 公分","grp":"魚蕩四季","reg":"全地區","loc":"河流","sea":"全年","time":"全天","wea":"任意天氣","desc":"很常見的食用魚，缺點是刺太多。"},"虹鱒":{"q":"紫色品質","size":"36.00 - 72.00 公分","grp":"魚蕩四季","reg":"全地區","loc":"山地湖泊","sea":"全年","time":"白天","wea":"任意天氣","desc":"有些水下彩虹奇觀，有可能只是虹鱒經過。"},"食蚊魚":{"q":"白色品質","size":"1.50 - 2.50 公分","grp":"魚蕩四季","reg":"全地區","loc":"河流","sea":"全年","time":"全天","wea":"任意天氣","desc":"人類希望食蚊魚多多食蚊，但它還是要喫一些不該喫的。"},"一眉道人魚":{"q":"紫色品質","size":"1.50 - 2.50 公分","grp":"魚蕩四季","reg":"禾夏","loc":"平原湖泊","sea":"全年","time":"全天","wea":"任意天氣","desc":"請注意！它喜歡對比自己小的魚類重拳出擊。"},"紅月雷龍":{"q":"金色品質","size":"30.00 - 60.00 公分","grp":"魚蕩四季","reg":"全地區","loc":"瀑布下","sea":"全年","time":"夜晚","wea":"任意天氣","desc":"當原應是黑色的月鱧呈現出紅色，就變成身成“紅月雷龍”。"},"太陽魚":{"q":"紫色品質","size":"8.00 - 16.00 公分","grp":"魚蕩四季","reg":"全地區","loc":"河流","sea":"全年","time":"白天","wea":"任意天氣","desc":"它應該不希望自己可以剛好放在煎鍋裏。"},"青鱔":{"q":"紫色品質","size":"1.50 - 2.50 公分","grp":"魚蕩四季","reg":"全地區","loc":"平原湖泊","sea":"全年","time":"全天","wea":"任意天氣","desc":"觀賞青鱔的最好角度，是自上而下。"},"陰影鈍鱸":{"q":"紫色品質","size":"8.00 - 16.00 公分","grp":"魚蕩四季","reg":"全地區","loc":"河流","sea":"全年","time":"夜晚","wea":"任意天氣","desc":"“光即是影”，陰影鈍鱸也是一種太陽魚。"},"金鱒":{"q":"金色品質","size":"36.00 - 72.00 公分","grp":"魚蕩四季","reg":"全地區","loc":"山地湖泊","sea":"全年","time":"全天","wea":"任意天氣","desc":"金鱒比虹鱒更尊貴，但喫着沒有明顯區別。"},"紅鮭":{"q":"金色品質","size":"36.00 - 72.00 公分","grp":"魚蕩四季","reg":"全地區","loc":"河流","sea":"全年","time":"白天","wea":"任意天氣","desc":"紅鮭在回到河流的時候，纔會變成紅色。"},"羅非魚":{"q":"白色品質","size":"8.00 - 16.00 公分","grp":"魚蕩四季","reg":"全地區","loc":"河流","sea":"全年","time":"全天","wea":"任意天氣","desc":"請不要隨意放生羅非魚，不然河裏就會全是羅非魚。"},"蛇仔魚":{"q":"白色品質","size":"3.00 - 5.00 公分","grp":"魚蕩四季","reg":"全地區","loc":"瀑布下","sea":"全年","time":"全天","wea":"任意天氣","desc":"很多人還是更習慣喊它苦力泥鰍。"},"鹿斑淺黃錦鯉":{"q":"紫色品質","size":"36.00 - 72.00 公分","grp":"魚蕩四季","reg":"全地區","loc":"山地湖泊","sea":"全年","time":"全天","wea":"下雨","desc":"在缸裏，還是在鍋裏，很多時候取決於外表。"},"馬口魚":{"q":"白色品質","size":"12.00 - 24.00 公分","grp":"魚蕩四季","reg":"全地區","loc":"河流","sea":"全年","time":"全天","wea":"任意天氣","desc":"“馬口”好胃口。"},"彩石鰟鮍":{"q":"紫色品質","size":"8.00 - 16.00 公分","grp":"魚蕩四季","reg":"全地區","loc":"河流","sea":"全年","time":"全天","wea":"任意天氣","desc":"河蚌也會依賴它來生小河蚌。"},"紅紋鱖":{"q":"紫色品質","size":"8.00 - 16.00 公分","grp":"魚蕩四季","reg":"全地區","loc":"河流","sea":"全年","time":"全天","wea":"任意天氣","desc":"長得好看，也不影響食用。"},"花鰍":{"q":"紫色品質","size":"3.00 - 5.00 公分","grp":"魚蕩四季","reg":"全地區","loc":"河流","sea":"全年","time":"夜晚","wea":"任意天氣","desc":"觀賞花鰍的同時，也可以練就非凡觀察力。"},"大馬哈魚":{"q":"紫色品質","size":"36.00 - 72.00 公分","grp":"魚蕩四季","reg":"全地區","loc":"河流","sea":"冬季","time":"全天","wea":"雪天","desc":"大馬哈魚的生物習性，尚在研究中……"},"池沼公魚":{"q":"紫色品質","size":"3.00 - 5.00 公分","grp":"魚蕩四季","reg":"全地區","loc":"河流","sea":"冬季","time":"全天","wea":"雪天","desc":"池沼公魚的生物習性，尚在研究中……"},"青魚":{"q":"白色品質","size":"36.00 - 72.00 公分","grp":"魚蕩四季·特產","reg":"禾夏","loc":"河流","sea":"全年","time":"全天","wea":"任意天氣","desc":"和草魚很像，和草魚一樣美味。"},"白雲金絲魚":{"q":"紫色品質","size":"1.50 - 2.50 公分","grp":"魚蕩四季·特產","reg":"禾夏","loc":"平原湖泊","sea":"全年","time":"全天","wea":"任意天氣","desc":"冬天來臨之前，它會喫得比平時更多。"},"水虎魚":{"q":"白色品質","size":"8.00 - 16.00 公分","grp":"魚蕩四季·特產","reg":"塔法","loc":"河流","sea":"全年","time":"全天","wea":"任意天氣","desc":"很兇，但僅限在水裏的時候。"},"地圖魚":{"q":"紫色品質","size":"20.00 - 40.00 公分","grp":"魚蕩四季·特產","reg":"塔法","loc":"平原湖泊","sea":"全年","time":"白天","wea":"任意天氣","desc":"地圖魚的“地圖”沒有標註寶藏的位置。"},"花鯔":{"q":"紫色品質","size":"8.00 - 16.00 公分","grp":"魚蕩四季·特產","reg":"禾夏","loc":"近海","sea":"全年","time":"夜晚","wea":"任意天氣","desc":"美麗很少能和美味並重，但花鯔做到了。"},"藍帶荷包魚":{"q":"白色品質","size":"20.00 - 40.00 公分","grp":"魚蕩四季·特產","reg":"禾夏","loc":"近海","sea":"全年","time":"全天","wea":"任意天氣","desc":"像個荷包，但裝不了食物之外的東西。"},"鰶魚":{"q":"白色品質","size":"3.00 - 5.00 公分","grp":"魚蕩四季·特產","reg":"塔法","loc":"近海","sea":"全年","time":"白天","wea":"任意天氣","desc":"在被發掘出價值之前，它被叫做“爛船丁”。"},"紅點石斑魚":{"q":"紫色品質","size":"36.00 - 72.00 公分","grp":"魚蕩四季·特產","reg":"塔法","loc":"近海","sea":"全年","time":"夜晚","wea":"任意天氣","desc":"比章魚更會偷襲。"},"紅衫魚":{"q":"白色品質","size":"16.00 - 32.00 公分","grp":"海闊任魚躍","reg":"全地區","loc":"近海","sea":"全年","time":"全天","wea":"任意天氣","desc":"因爲過於美味，讓人忽略它其實也很美麗。"},"青衣魚":{"q":"金色品質","size":"36.00 - 72.00 公分","grp":"海闊任魚躍","reg":"全地區","loc":"近海","sea":"全年","time":"全天","wea":"任意天氣","desc":"“青衣”聽上去很柔弱，實際上它能一口咬碎海膽。"},"銀鯧":{"q":"白色品質","size":"20.00 - 40.00 公分","grp":"海闊任魚躍","reg":"全地區","loc":"近海","sea":"全年","time":"全天","wea":"任意天氣","desc":"釣上了銀色的盤子不要扔，那可能是銀鯧。"},"花尾燕魟":{"q":"金色品質","size":"75.00 - 150.00 公分","grp":"海闊任魚躍","reg":"全地區","loc":"近海","sea":"全年","time":"全天","wea":"任意天氣","desc":"不要被它的柔軟所迷惑，尾刺的毒性有致命危險。"},"藍唐王魚":{"q":"紫色品質","size":"8.00 - 16.00 公分","grp":"海闊任魚躍","reg":"全地區","loc":"近海","sea":"全年","time":"全天","wea":"任意天氣","desc":"尾巴那一抹明亮的黃，實在太搶眼了。"},"黑帶軟棘魚":{"q":"紫色品質","size":"20.00 - 40.00 公分","grp":"海闊任魚躍","reg":"全地區","loc":"近海","sea":"全年","time":"夜晚","wea":"任意天氣","desc":"爲了在洞穴裏生存，它只得將棘刺變軟。"},"月亮魚":{"q":"金色品質","size":"110.00 - 209.00 公分","grp":"海闊任魚躍","reg":"全地區","loc":"近海","sea":"全年","time":"夜晚","wea":"任意天氣","desc":"它的存在，打破了魚都是冷血動物的刻板印象。"},"主刺蓋魚":{"q":"紫色品質","size":"20.00 - 40.00 公分","grp":"海闊任魚躍","reg":"全地區","loc":"近海","sea":"全年","time":"全天","wea":"任意天氣","desc":"一種很好地詮釋了什麼叫“魚大十八變”的魚。"},"大黃魚":{"q":"紫色品質","size":"36.00 - 72.00 公分","grp":"海闊任魚躍","reg":"全地區","loc":"近海","sea":"全年","time":"全天","wea":"任意天氣","desc":"學名就是大黃魚，不是長大了的小黃魚。"},"沙丁魚":{"q":"白色品質","size":"3.00 - 5.00 公分","grp":"海闊任魚躍","reg":"全地區","loc":"近海","sea":"全年","time":"全天","wea":"任意天氣","desc":"它們喜歡擠在一起，不代表它們想要成爲罐頭。"},"美麗月蝶魚":{"q":"金色品質","size":"8.00 - 16.00 公分","grp":"海闊任魚躍","reg":"全地區","loc":"近海","sea":"全年","time":"白天","wea":"任意天氣","desc":"顧名思義，它真的很美麗。"},"鮭魚":{"q":"白色品質","size":"36.00 - 72.00 公分","grp":"海闊任魚躍","reg":"全地區","loc":"近海","sea":"全年","time":"全天","wea":"任意天氣","desc":"生活在海水裏的鮭魚，都是成年的鮭魚。"},"遮目魚":{"q":"白色品質","size":"12.00 - 24.00 公分","grp":"海闊任魚躍","reg":"全地區","loc":"近海","sea":"全年","time":"全天","wea":"任意天氣","desc":"喫得雜，所以長得快。"},"小丑魚":{"q":"紫色品質","size":"1.50 - 2.50 公分","grp":"海闊任魚躍","reg":"全地區","loc":"近海","sea":"全年","time":"全天","wea":"任意天氣","desc":"三文魚刺身未必有它鮮豔。"},"雙帶狐狸魚":{"q":"紫色品質","size":"20.00 - 40.00 公分","grp":"海闊任魚躍","reg":"全地區","loc":"近海","sea":"全年","time":"全天","wea":"任意天氣","desc":"有劇毒，不過去掉毒刺後可放心食用。"},"巨骨舌魚":{"q":"金色品質","size":"100.00 - 190.00 公分","grp":"冬魚潛淵","reg":"塔法","loc":"河流","sea":"冬季、春季","time":"全天","wea":"任意天氣","desc":"巨骨舌魚的生物習性，尚在研究中……"},"櫻鱒":{"q":"紫色品質","size":"36.00 - 72.00 公分","grp":"冬魚潛淵","reg":"全地區","loc":"瀑布下","sea":"冬季","time":"全天","wea":"任意天氣","desc":"櫻鱒的生物習性，尚在研究中……"},"翡翠斑馬魚":{"q":"紫色品質","size":"1.50 - 2.50 公分","grp":"冬魚潛淵","reg":"全地區","loc":"河流","sea":"冬季","time":"全天","wea":"任意天氣","desc":"翡翠斑馬魚的生物習性，尚在研究中……"},"暗紋東方魨":{"q":"白色品質","size":"16.00 - 32.00 公分","grp":"冬魚潛淵","reg":"全地區","loc":"山地湖泊","sea":"冬季","time":"全天","wea":"任意天氣","desc":"暗紋東方魨的生物習性，尚在研究中……"},"鯽魚":{"q":"白色品質","size":"8.00 - 16.00 公分","grp":"冬魚潛淵","reg":"全地區","loc":"河流","sea":"冬季","time":"全天","wea":"任意天氣","desc":"鯽魚的生物習性，尚在研究中……"},"彩虹鰍":{"q":"紫色品質","size":"1.50 - 2.50 公分","grp":"冬魚潛淵","reg":"全地區","loc":"山地湖泊","sea":"冬季","time":"全天","wea":"任意天氣","desc":"彩虹鰍的生物習性，尚在研究中……"},"閃光銀板":{"q":"紫色品質","size":"8.00 - 16.00 公分","grp":"冬魚潛淵","reg":"塔法","loc":"河流","sea":"冬季、春季","time":"白天","wea":"任意天氣","desc":"閃光銀板的生物習性，尚在研究中……"},"糖果斑點鰍":{"q":"紫色品質","size":"20.00 - 40.00 公分","grp":"冬魚潛淵","reg":"禾夏","loc":"河流","sea":"冬季、春季","time":"夜晚","wea":"任意天氣","desc":"糖果斑點鰍的生物習性，尚在研究中……"},"鱈魚":{"q":"紫色品質","size":"36.00 - 72.00 公分","grp":"冬魚潛淵","reg":"全地區","loc":"近海","sea":"冬季","time":"全天","wea":"雪天","desc":"鱈魚的生物習性，尚在研究中……"},"虎河魨":{"q":"紫色品質","size":"16.00 - 32.00 公分","grp":"冬魚潛淵","reg":"禾夏","loc":"近海","sea":"冬季、春季","time":"夜晚","wea":"任意天氣","desc":"虎河魨的生物習性，尚在研究中……"},"小鱗犬牙魚":{"q":"紫色品質","size":"36.00 - 72.00 公分","grp":"冬魚潛淵","reg":"塔法","loc":"近海","sea":"冬季、春季","time":"白天","wea":"任意天氣","desc":"小鱗犬牙魚的生物習性，尚在研究中……"},"黃腳立":{"q":"白色品質","size":"8.00 - 16.00 公分","grp":"冬魚潛淵","reg":"全地區","loc":"近海","sea":"冬季","time":"全天","wea":"任意天氣","desc":"黃腳立的生物習性，尚在研究中……"},"赤紅":{"q":"紫色品質","size":"60.00 - 95.00 公分","grp":"冬魚潛淵","reg":"全地區","loc":"近海","sea":"全年","time":"全天","wea":"任意天氣","desc":"赤紅的生物習性，尚在研究中……"},"雲紋蛇鱔":{"q":"紫色品質","size":"60.00 - 120.00 公分","grp":"冬魚潛淵","reg":"全地區","loc":"近海","sea":"冬季","time":"夜晚","wea":"任意天氣","desc":"雲紋蛇鱔的生物習性，尚在研究中……"},"翻車魨":{"q":"金色品質","size":"120.00 - 216.00 公分","grp":"冬魚潛淵","reg":"全地區","loc":"近海","sea":"冬季","time":"全天","wea":"雪天","desc":"翻車魨的生物習性，尚在研究中……"},"東星斑":{"q":"紫色品質","size":"8.00 - 16.00 公分","grp":"冬魚潛淵","reg":"全地區","loc":"近海","sea":"全年","time":"全天","wea":"任意天氣","desc":"東星斑的生物習性，尚在研究中……"},"斑腰單孔魨":{"q":"紫色品質","size":"8.00 - 16.00 公分","grp":"春水魚遊","reg":"全地區","loc":"河流","sea":"春季、夏季","time":"白天","wea":"任意天氣","desc":"非常兇的河魨，可能有毒，不要把手指伸到它嘴邊。"},"金球魨":{"q":"紫色品質","size":"6.00 - 10.00 公分","grp":"春水魚遊","reg":"全地區","loc":"河流","sea":"春季、夏季","time":"全天","wea":"任意天氣","desc":"不會膨脹的河魨，可能有毒，請不要食用。"},"紅紋刺鰍":{"q":"紫色品質","size":"42.00 - 84.00 公分","grp":"春水魚遊","reg":"全地區","loc":"平原湖泊","sea":"春季、夏季","time":"夜晚","wea":"任意天氣","desc":"雖然長得像鰻魚，但它不是鰻魚的親戚。"},"玫瑰鮍":{"q":"紫色品質","size":"1.50 - 2.50 公分","grp":"春水魚遊","reg":"禾夏","loc":"平原湖泊","sea":"春季、夏季","time":"全天","wea":"任意天氣","desc":"對住的環境非常挑剔，住得不舒服絕對不發光。"},"哲羅鮭":{"q":"金色品質","size":"100.00 - 190.00 公分","grp":"春水魚遊","reg":"禾夏","loc":"山地湖泊","sea":"春季、夏季","time":"全天","wea":"任意天氣","desc":"傳言中的“大紅魚水怪”，會是哲羅鮭嗎？"},"香魚":{"q":"白色品質","size":"12.00 - 24.00 公分","grp":"春水魚遊","reg":"全地區","loc":"河流","sea":"春季、夏季","time":"全天","wea":"任意天氣","desc":"不只有黃瓜會有黃瓜香，香魚也有。"},"紅綠燈魚":{"q":"紫色品質","size":"1.50 - 2.50 公分","grp":"春水魚遊","reg":"塔法","loc":"河流","sea":"春季、夏季","time":"全天","wea":"任意天氣","desc":"在水裏，不需要遵守它“制定”的交通規則。"},"藍刀魚":{"q":"白色品質","size":"3.00 - 5.00 公分","grp":"春水魚遊","reg":"全地區","loc":"山地湖泊","sea":"春季、夏季","time":"全天","wea":"任意天氣","desc":"以前是噩夢，現在是香餑餑。"},"亞東鮭":{"q":"金色品質","size":"36.00 - 72.00 公分","grp":"春水魚遊","reg":"全地區","loc":"瀑布下","sea":"春季、夏季","time":"全天","wea":"任意天氣","desc":"來去自如，是它的信條。"},"金翅雀鯛":{"q":"白色品質","size":"3.00 - 5.00 公分","grp":"春水魚遊","reg":"全地區","loc":"近海","sea":"春季、夏季","time":"全天","wea":"任意天氣","desc":"金翅指的是魚翅，不是指能飛上天的那種翅。"},"宅泥魚":{"q":"紫色品質","size":"6.00 - 10.00 公分","grp":"春水魚遊","reg":"全地區","loc":"近海","sea":"春季、夏季","time":"白天","wea":"任意天氣","desc":"在花枝招展的珊瑚魚中，走黑白復古風的另類。"},"松毬魚":{"q":"紫色品質","size":"3.00 - 5.00 公分","grp":"春水魚遊","reg":"禾夏","loc":"近海","sea":"春季、夏季","time":"全天","wea":"任意天氣","desc":"“海中菠蘿”和陸地菠蘿一樣硬。"},"燭光魚":{"q":"紫色品質","size":"3.00 - 5.00 公分","grp":"春水魚遊","reg":"全地區","loc":"近海","sea":"春季、夏季","time":"夜晚","wea":"任意天氣","desc":"深海里會有人把燭光魚當燭臺用嗎？"},"黃身海豬魚":{"q":"紫色品質","size":"1.50 - 2.50 公分","grp":"春水魚遊","reg":"全地區","loc":"近海","sea":"春季、夏季","time":"全天","wea":"任意天氣","desc":"要掰開它的嘴巴，才能看到它像“豬”的部分。"},"革鰺":{"q":"紫色品質","size":"36.00 - 72.00 公分","grp":"春水魚遊","reg":"塔法","loc":"近海","sea":"春季、夏季","time":"全天","wea":"任意天氣","desc":"看上去很美味，實際上不太美味。"},"三色錦鯉":{"q":"紫色品質","size":"36.00 - 72.00 公分","grp":"星嶼之澹（禾夏）","reg":"禾夏H83區星嶼特產","loc":"平原湖泊","sea":"全年","time":"全天","wea":"任意天氣","desc":"會不會帶來好運，取決於好運的定義是什麼。"},"彩虹鯛":{"q":"白色品質","size":"8.00 - 16.00 公分","grp":"星嶼之澹（禾夏）","reg":"禾夏H83區星嶼特產","loc":"河流","sea":"全年","time":"全天","wea":"任意天氣","desc":"只有紅色，也能叫彩虹。"},"黃金鱂":{"q":"紫色品質","size":"1.50 - 2.50 公分","grp":"星嶼之澹（禾夏）","reg":"禾夏H83區星嶼特產","loc":"平原湖泊","sea":"全年","time":"全天","wea":"任意天氣","desc":"像黃金一樣金燦燦，但賣不出黃金的價。"},"青竹魚":{"q":"紫色品質","size":"36.00 - 72.00 公分","grp":"星嶼之澹（禾夏）","reg":"禾夏H83區星嶼特產","loc":"河流","sea":"全年","time":"全天","wea":"任意天氣","desc":"臉紅，是因爲成熟，不是因爲害羞。"},"小盾鱧":{"q":"金色品質","size":"100.00 - 190.00 公分","grp":"星嶼之澹（禾夏）","reg":"禾夏H83區星嶼特產","loc":"平原湖泊","sea":"全年","time":"全天","wea":"任意天氣","desc":"長得再“大”，也要叫“小”盾鱧。"},"彩虹雷龍":{"q":"金色品質","size":"30.00 - 60.00 公分","grp":"星嶼之澹（禾夏）","reg":"禾夏H83區星嶼特產","loc":"河流","sea":"全年","time":"全天","wea":"任意天氣","desc":"不愛動，也可以觀賞。"},"帝王三間魚":{"q":"紫色品質","size":"36.00 - 72.00 公分","grp":"星嶼之澹（塔法）","reg":"塔法T31區星嶼特產","loc":"山地湖泊","sea":"全年","time":"全天","wea":"任意天氣","desc":"幼魚時期，就可一口吞下其他小魚。"},"藍翼藍珍珠":{"q":"金色品質","size":"3.00 - 5.00 公分","grp":"星嶼之澹（塔法）","reg":"塔法T31區星嶼特產","loc":"山地湖泊","sea":"全年","time":"全天","wea":"任意天氣","desc":"膽子不大，領地意識很強。"},"淡黑鑷麗魚":{"q":"白色品質","size":"1.50 - 2.50 公分","grp":"星嶼之澹（塔法）","reg":"塔法T31區星嶼特產","loc":"河流","sea":"全年","time":"白天","wea":"任意天氣","desc":"對它的第一印象，一般是金色，而非淡黑色。"},"七彩水晶旗":{"q":"紫色品質","size":"1.50 - 2.50 公分","grp":"星嶼之澹（塔法）","reg":"塔法T31區星嶼特產","loc":"河流","sea":"全年","time":"白天","wea":"任意天氣","desc":"有多閃耀，取決於它的身體有多健康。"},"電光毒藥燈":{"q":"金色品質","size":"1.50 - 2.50 公分","grp":"星嶼之澹（塔法）","reg":"塔法T31區星嶼特產","loc":"河流","sea":"全年","time":"全天","wea":"任意天氣","desc":"起個怪名字是提高市場吸引力的捷徑。"},"大牙斑鮃":{"q":"白色品質","size":"16.00 - 32.00 公分","grp":"星嶼之滄（塔法）","reg":"星嶼特產","loc":"近海","sea":"全年","time":"全天","wea":"任意天氣","desc":"僞裝成海牀是爲了偷襲獵物。"},"血紅環瓢蟲":{"q":"紫色品質","size":"2.70 - 3.60 公分","grp":"蟲鳴山林·沐雪","reg":"沐雪季星嶼特產","loc":"灌木叢附近","sea":"全年","time":"全天","wea":"任意天氣","desc":"血紅環瓢蟲的生物習性，尚在研究中……"},"青山蝸牛":{"q":"紫色品質","size":"2.00 - 3.00 公分","grp":"蟲鳴山林·沐雪","reg":"沐雪季星嶼特產","loc":"花朵附近","sea":"全年","time":"全天","wea":"任意天氣","desc":"青山蝸牛的生物習性，尚在研究中……"},"虎頭蜂":{"q":"白色品質","size":"4.00 - 6.00 公分","grp":"蟲鳴山林·沐雪","reg":"沐雪季星嶼特產","loc":"樹木枝幹上","sea":"全年","time":"全天","wea":"任意天氣","desc":"虎頭蜂的生物習性，尚在研究中……"},"酢漿灰蝶":{"q":"白色品質","size":"4.60 - 7.60 公分","grp":"蟲鳴山林·沐雪","reg":"沐雪季星嶼特產","loc":"空中","sea":"全年","time":"全天","wea":"任意天氣","desc":"酢漿灰蝶的生物習性，尚在研究中……"},"白玉蝸牛":{"q":"白色品質","size":"11.00 - 17.00 公分","grp":"蟲鳴山林·沐雪","reg":"沐雪季星嶼特產","loc":"礦石","sea":"全年","time":"全天","wea":"任意天氣","desc":"白玉蝸牛的生物習性，尚在研究中……"},"藍額疏脈蜻":{"q":"紫色品質","size":"5.25 - 10.50 公分","grp":"蟲鳴山林·沐雪","reg":"沐雪季星嶼特產","loc":"河流","sea":"全年","time":"全天","wea":"任意天氣","desc":"藍額疏脈蜻的生物習性，尚在研究中……"},"金斑黑花金龜":{"q":"紫色品質","size":"6.30 - 10.50 公分","grp":"蟲鳴山林·沐雪","reg":"沐雪季星嶼特產","loc":"樹木枝幹上","sea":"全年","time":"全天","wea":"任意天氣","desc":"金斑黑花金龜的生物習性，尚在研究中……"},"行軍蟻":{"q":"紫色品質","size":"1.80 - 3.00 公分","grp":"蟲鳴山林·沐雪","reg":"沐雪季星嶼特產","loc":"草地","sea":"全年","time":"全天","wea":"任意天氣","desc":"行軍蟻的生物習性，尚在研究中……"},"步甲蟲":{"q":"白色品質","size":"2.00 - 3.40 公分","grp":"四季蟲歌·地面","reg":"全地區","loc":"草地","sea":"全年","time":"全天","wea":"任意天氣","desc":"它擁有能夠反殺青蛙的力量。"},"疆星步甲":{"q":"金色品質","size":"2.00 - 3.40 公分","grp":"四季蟲歌·地面","reg":"全地區","loc":"草地","sea":"全年","time":"全天","wea":"任意天氣","desc":"它是個冷酷無情的殺手，對它的獵物來說。"},"大黑鰓金龜":{"q":"白色品質","size":"2.00 - 3.40 公分","grp":"四季蟲歌·地面","reg":"全地區","loc":"作物附近","sea":"全年","time":"全天","wea":"任意天氣","desc":"哪裏有好喫的作物，它都知道。"},"熊蜂":{"q":"紫色品質","size":"1.80 - 2.60 公分","grp":"四季蟲歌·地面","reg":"全地區","loc":"花朵附近","sea":"全年","time":"白天","wea":"任意天氣","desc":"像熊，比熊溫柔。"},"蜜罐蟻":{"q":"白色品質","size":"1.80 - 3.00 公分","grp":"四季蟲歌·地面","reg":"全地區","loc":"草地","sea":"全年","time":"全天","wea":"任意天氣","desc":"它能證明蜜蜂和螞蟻之間存在親緣關係。"},"收穫蟻":{"q":"白色品質","size":"1.80 - 3.00 公分","grp":"四季蟲歌·地面","reg":"全地區","loc":"草地","sea":"全年","time":"全天","wea":"任意天氣","desc":"它們會建糧倉來儲存收穫回來的糧食。"},"花園蔥蝸牛":{"q":"白色品質","size":"2.00 - 3.00 公分","grp":"四季蟲歌·地面","reg":"全地區","loc":"草地","sea":"全年","time":"全天","wea":"下雨","desc":"不在花園，也會遇見花園蔥蝸牛。"},"氣步甲":{"q":"紫色品質","size":"2.00 - 3.40 公分","grp":"四季蟲歌·地面","reg":"全地區","loc":"草地","sea":"全年","time":"全天","wea":"任意天氣","desc":"它噴出來的怪味氣體，的確是……"},"茴香鳳蝶":{"q":"白色品質","size":"5.40 - 9.00 公分","grp":"四季蟲歌·地面","reg":"全地區","loc":"花朵附近","sea":"全年","time":"全天","wea":"任意天氣","desc":"喜歡喫茴香，所以叫茴香鳳蝶。"},"獨角仙":{"q":"紫色品質","size":"6.30 - 10.50 公分","grp":"四季蟲歌·視平","reg":"全地區","loc":"樹木枝幹上","sea":"全年","time":"全天","wea":"任意天氣","desc":"威武的大角只用來和同類爭鬥。"},"蠶蛾":{"q":"白色品質","size":"10.20 - 18.00 公分","grp":"四季蟲歌·視平","reg":"全地區","loc":"樹木枝幹上","sea":"全年","time":"夜晚","wea":"任意天氣","desc":"破繭而出的它，失去了進食的能力。"},"弧麗金龜":{"q":"白色品質","size":"2.70 - 3.60 公分","grp":"四季蟲歌·視平","reg":"全地區","loc":"樹木枝幹上","sea":"全年","time":"全天","wea":"任意天氣","desc":"打不過，那就“裝死”。這是弧麗金龜的策略。"},"紅天蛾":{"q":"紫色品質","size":"6.00 - 9.60 公分","grp":"四季蟲歌·視平","reg":"全地區","loc":"樹木枝幹上","sea":"全年","time":"夜晚","wea":"任意天氣","desc":"它鮮豔的紅色，專爲黑夜而設。"},"甘薯龜花金蟲":{"q":"紫色品質","size":"2.70 - 3.60 公分","grp":"四季蟲歌·視平","reg":"全地區","loc":"樹木枝幹上","sea":"全年","time":"全天","wea":"任意天氣","desc":"它可以比金幣還值錢。"},"豹紋守宮":{"q":"金色品質","size":"15.00 - 25.00 公分","grp":"四季蟲歌·視平","reg":"全地區","loc":"草地","sea":"全年","time":"全天","wea":"任意天氣","desc":"它的“豹紋”，存在多種顏色的可能性。"},"姬藍星天牛":{"q":"金色品質","size":"2.70 - 3.60 公分","grp":"四季蟲歌·視平","reg":"全地區","loc":"樹木枝幹上","sea":"冬季","time":"全天","wea":"雪天","desc":"姬藍星天牛的生物習性，尚在研究中……"},"虎斑蝶":{"q":"白色品質","size":"4.60 - 7.60 公分","grp":"四季蟲歌·高空","reg":"全地區","loc":"空中","sea":"全年","time":"全天","wea":"任意天氣","desc":"有毒，毒性來自喫的食物。"},"螢火蟲":{"q":"白色品質","size":"2.70 - 3.60 公分","grp":"四季蟲歌·高空","reg":"全地區","loc":"空中","sea":"全年","time":"夜晚","wea":"任意天氣","desc":"發不發光，全看它的心情。"},"琉璃小灰蝶":{"q":"紫色品質","size":"4.60 - 7.60 公分","grp":"四季蟲歌·高空","reg":"全地區","loc":"空中","sea":"全年","time":"全天","wea":"任意天氣","desc":"正面是“琉璃”，反面是“灰”。"},"青帶鳳蝶":{"q":"紫色品質","size":"5.40 - 9.00 公分","grp":"四季蟲歌·高空","reg":"全地區","loc":"空中","sea":"全年","time":"全天","wea":"任意天氣","desc":"破繭而出之後，就沒法再僞裝樹葉了。"},"黃蜻":{"q":"白色品質","size":"5.25 - 10.50 公分","grp":"四季蟲歌·高空","reg":"全地區","loc":"河流","sea":"全年","time":"全天","wea":"任意天氣","desc":"黃蜻，不一定都是黃色的。"},"雪蟲":{"q":"白色品質","size":"1.80 - 2.60 公分","grp":"四季蟲歌·高空","reg":"全地區","loc":"空中","sea":"冬季","time":"全天","wea":"雪天","desc":"雪蟲的生物習性，尚在研究中……"},"鋸角雪螢":{"q":"紫色品質","size":"2.70 - 3.60 公分","grp":"四季蟲歌·高空","reg":"全地區","loc":"空中","sea":"冬季","time":"全天","wea":"雪天","desc":"鋸角雪螢的生物習性，尚在研究中……"},"螳螂":{"q":"白色品質","size":"5.40 - 7.80 公分","grp":"四季蟲歌·特產","reg":"禾夏","loc":"灌木叢附近","sea":"全年","time":"全天","wea":"任意天氣","desc":"不管對手有多巨型，螳螂都會挑釁。"},"六星步甲":{"q":"白色品質","size":"2.00 - 3.40 公分","grp":"四季蟲歌·特產","reg":"塔法","loc":"草地","sea":"全年","time":"全天","wea":"任意天氣","desc":"超強鬥志，造就超強戰績。"},"太陽蛾":{"q":"紫色品質","size":"10.20 - 18.00 公分","grp":"四季蟲歌·特產","reg":"塔法","loc":"花朵附近","sea":"全年","time":"白天","wea":"任意天氣","desc":"名字裏有“太陽”，也的確喜歡在太陽下活動。"},"薩維奇鋸鍬":{"q":"金色品質","size":"6.30 - 10.50 公分","grp":"四季蟲歌·特產","reg":"塔法","loc":"空中","sea":"全年","time":"全天","wea":"任意天氣","desc":"它的鋸子，鋸不動樹。"},"蜣螂":{"q":"白色品質","size":"2.00 - 3.40 公分","grp":"四季蟲歌·特產","reg":"塔法","loc":"草地","sea":"全年","time":"白天","wea":"任意天氣","desc":"它能把很多東西搓成球。"},"黑麗翅蜻":{"q":"紫色品質","size":"5.25 - 10.50 公分","grp":"冬沐蟲歌","reg":"禾夏","loc":"河流","sea":"冬季、春季","time":"全天","wea":"任意天氣","desc":"完美地詮釋了什麼叫五彩斑斕的黑。"},"銀目天蠶蛾":{"q":"紫色品質","size":"6.00 - 9.60 公分","grp":"冬沐蟲歌","reg":"禾夏","loc":"空中","sea":"冬季","time":"全天","wea":"任意天氣","desc":"翅膀上的眼斑不是眼睛。"},"長喙天蛾":{"q":"白色品質","size":"6.00 - 9.60 公分","grp":"冬沐蟲歌","reg":"塔法","loc":"空中","sea":"冬季、春季","time":"全天","wea":"任意天氣","desc":"長喙是爲了吸蜜而演化出來的。"},"木星鼠婦":{"q":"紫色品質","size":"0.18 - 0.30 公分","grp":"冬沐蟲歌","reg":"全地區","loc":"礦石","sea":"冬季、春季","time":"全天","wea":"任意天氣","desc":"木星鼠婦的生物習性，尚在研究中……"},"小丑鼠婦":{"q":"紫色品質","size":"0.18 - 0.30 公分","grp":"冬沐蟲歌","reg":"全地區","loc":"礦石","sea":"冬季","time":"全天","wea":"任意天氣","desc":"小丑鼠婦的生物習性，尚在研究中……"},"猩紅蜻蜓":{"q":"白色品質","size":"5.25 - 10.50 公分","grp":"冬沐蟲歌","reg":"全地區","loc":"河流","sea":"冬季、春季","time":"全天","wea":"任意天氣","desc":"猩紅蜻蜓的生物習性，尚在研究中……"},"黑蜂":{"q":"白色品質","size":"1.80 - 2.60 公分","grp":"冬沐蟲歌","reg":"全地區","loc":"花朵附近","sea":"冬季、春季","time":"全天","wea":"任意天氣","desc":"黑蜂的生物習性，尚在研究中……"},"蛛蜂":{"q":"紫色品質","size":"1.80 - 2.60 公分","grp":"冬沐蟲歌","reg":"全地區","loc":"空中","sea":"冬季","time":"全天","wea":"任意天氣","desc":"蛛蜂的生物習性，尚在研究中……"},"雪人鼠婦":{"q":"紫色品質","size":"0.18 - 0.30 公分","grp":"冬沐蟲歌","reg":"全地區","loc":"礦石","sea":"冬季","time":"全天","wea":"雪天","desc":"雪人鼠婦的生物習性，尚在研究中……"},"矮酸臭蟻":{"q":"紫色品質","size":"1.80 - 3.00 公分","grp":"冬沐蟲歌","reg":"全地區","loc":"草地","sea":"冬季","time":"全天","wea":"任意天氣","desc":"矮酸臭蟻的生物習性，尚在研究中……"},"紅翡翠球馬陸":{"q":"金色品質","size":"4.00 - 6.80 公分","grp":"冬沐蟲歌","reg":"全地區","loc":"礦石","sea":"冬季、春季","time":"全天","wea":"任意天氣","desc":"紅翡翠球馬陸的生物習性，尚在研究中……"},"亮朽木甲":{"q":"金色品質","size":"2.00 - 3.40 公分","grp":"冬沐蟲歌","reg":"全地區","loc":"草地","sea":"冬季","time":"全天","wea":"任意天氣","desc":"亮朽木甲的生物習性，尚在研究中……"},"染雪毒蛾":{"q":"紫色品質","size":"6.00 - 9.60 公分","grp":"冬沐蟲歌","reg":"全地區","loc":"樹木枝幹上","sea":"冬季","time":"全天","wea":"任意天氣","desc":"染雪毒蛾的生物習性，尚在研究中……"},"細黃胡蜂":{"q":"紫色品質","size":"1.80 - 2.60 公分","grp":"冬沐蟲歌","reg":"全地區","loc":"花朵附近","sea":"冬季","time":"全天","wea":"任意天氣","desc":"細黃胡蜂的生物習性，尚在研究中……"},"波紋扁角葉甲":{"q":"紫色品質","size":"2.70 - 3.60 公分","grp":"冬沐蟲歌","reg":"全地區","loc":"灌木叢附近","sea":"冬季、春季","time":"全天","wea":"任意天氣","desc":"波紋扁角葉甲的生物習性，尚在研究中……"},"蜜蜂":{"q":"紫色品質","size":"1.80 - 2.60 公分","grp":"蟲鳴春曉","reg":"全地區","loc":"花朵附近","sea":"春季、夏季","time":"白天","wea":"任意天氣","desc":"所產的蜂蜜會是什麼口味，取決於它採了什麼花。"},"虎紋劍尾鳳蝶":{"q":"紫色品質","size":"5.40 - 9.00 公分","grp":"蟲鳴春曉","reg":"全地區","loc":"空中","sea":"春季、夏季","time":"全天","wea":"任意天氣","desc":"有“虎”有“劍”，但其實脾氣溫和。"},"鶴頂粉蝶":{"q":"白色品質","size":"4.60 - 7.60 公分","grp":"蟲鳴春曉","reg":"全地區","loc":"空中","sea":"春季、夏季","time":"全天","wea":"任意天氣","desc":"鶴頂粉蝶沒有毒性，但不代表可以喫進肚子裏。"},"麋鹿鬼豔鍬":{"q":"紫色品質","size":"6.30 - 10.50 公分","grp":"蟲鳴春曉","reg":"全地區","loc":"樹木枝幹上","sea":"春季、夏季","time":"全天","wea":"任意天氣","desc":"長麋鹿角的不一定是麋鹿，也可以是麋鹿鬼豔鍬。"},"彩豔吉丁蟲":{"q":"紫色品質","size":"2.70 - 3.60 公分","grp":"蟲鳴春曉","reg":"全地區","loc":"樹木枝幹上","sea":"春季、夏季","time":"全天","wea":"任意天氣","desc":"以食爲天的彩豔吉丁蟲，大難臨頭也不一定會逃。"},"光明女神閃蝶":{"q":"金色品質","size":"5.40 - 9.00 公分","grp":"蟲鳴春曉","reg":"塔法","loc":"空中","sea":"春季、夏季","time":"全天","wea":"任意天氣","desc":"一面華麗，一面低調。"},"月亮蛾":{"q":"紫色品質","size":"10.20 - 18.00 公分","grp":"蟲鳴春曉","reg":"塔法","loc":"花朵附近","sea":"春季、夏季","time":"白天","wea":"任意天氣","desc":"名字裏有“月亮”，但比較喜歡在太陽下活動。"},"報喜斑粉蝶":{"q":"白色品質","size":"4.60 - 7.60 公分","grp":"蟲舞星嶼（禾夏）","reg":"禾夏H83區星嶼特產","loc":"空中","sea":"全年","time":"全天","wea":"任意天氣","desc":"遇上它，不一定代表有喜事，但至少心情會不錯。"},"兩點赤鋸鍬":{"q":"紫色品質","size":"6.30 - 10.50 公分","grp":"蟲舞星嶼（禾夏）","reg":"禾夏H83區星嶼特產","loc":"空中","sea":"全年","time":"全天","wea":"任意天氣","desc":"它的鋸子，鋸不動樹。"},"帝王彩吉丁":{"q":"紫色品質","size":"6.30 - 10.50 公分","grp":"蟲舞星嶼（塔法）","reg":"塔法T31區星嶼特產","loc":"樹木枝幹上","sea":"全年","time":"全天","wea":"任意天氣","desc":"其之大，僅僅相對昆蟲而言。"},"海角蜜蜂":{"q":"白色品質","size":"1.80 - 2.60 公分","grp":"蟲舞星嶼（塔法）","reg":"塔法T31區星嶼特產","loc":"花朵附近","sea":"全年","time":"全天","wea":"任意天氣","desc":"毒性超強，小心被蟄。"},"直升機豆娘":{"q":"白色品質","size":"5.25 - 10.50 公分","grp":"蟲舞星嶼（塔法）","reg":"塔法T31區星嶼特產","loc":"空中","sea":"全年","time":"全天","wea":"下雨","desc":"它能直接把蜘蛛從蛛網上薅下來喫。"},"藍大角花金龜":{"q":"紫色品質","size":"6.30 - 10.50 公分","grp":"蟲舞星嶼（塔法）","reg":"塔法T31區星嶼特產","loc":"空中","sea":"全年","time":"全天","wea":"任意天氣","desc":"漂亮，所以價值高。"},"水晶蟹":{"q":"紫色品質","size":"9.00 - 18.00 公分","grp":"浪潮湧岸·冰雪","reg":"沐雪季星嶼特產","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":"水晶蟹的生物習性，尚在研究中……"},"秀麗硬殼寄居蟹":{"q":"紫色品質","size":"5.40 - 9.00 公分","grp":"浪潮湧岸·冰雪","reg":"沐雪季星嶼特產","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":"秀麗硬殼寄居蟹的生物習性，尚在研究中……"},"白對蝦":{"q":"白色品質","size":"6.80 - 12.00 公分","grp":"浪潮湧岸·冰雪","reg":"沐雪季星嶼特產","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":"白對蝦的生物習性，尚在研究中……"},"醜招潮蟹":{"q":"白色品質","size":"5.20 - 9.20 公分","grp":"浪潮湧岸·冰雪","reg":"沐雪季星嶼特產","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":"醜招潮蟹的生物習性，尚在研究中……"},"斑蘑海膽":{"q":"白色品質","size":"10.00 - 17.00 公分","grp":"浪潮湧岸·冰雪","reg":"沐雪季星嶼特產","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":"斑蘑海膽的生物習性，尚在研究中……"},"皇金鮑":{"q":"紫色品質","size":"4.00 - 8.00 公分","grp":"浪潮湧岸·冰雪","reg":"沐雪季星嶼特產","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":"皇金鮑的生物習性，尚在研究中……"},"擁劍梭子蟹":{"q":"紫色品質","size":"9.00 - 18.00 公分","grp":"浪潮湧岸·冰雪","reg":"沐雪季星嶼特產","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":"擁劍梭子蟹的生物習性，尚在研究中……"},"花斑箱蟹":{"q":"紫色品質","size":"9.00 - 18.00 公分","grp":"浪潮湧岸·冰雪","reg":"沐雪季星嶼特產","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":"花斑箱蟹的生物習性，尚在研究中……"},"擬海螯蝦":{"q":"紫色品質","size":"6.80 - 12.00 公分","grp":"浪潮湧岸·冰雪","reg":"沐雪季星嶼特產","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":"擬海螯蝦的生物習性，尚在研究中……"},"猩猩海菊蛤":{"q":"紫色品質","size":"12.00 - 24.00 公分","grp":"浪潮湧岸·冰雪","reg":"沐雪季星嶼特產","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":"猩猩海菊蛤的生物習性，尚在研究中……"},"大王具足蟲":{"q":"金色品質","size":"28.80 - 45.60 公分","grp":"浪潮湧岸·冰雪","reg":"沐雪季星嶼特產","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":"大王具足蟲的生物習性，尚在研究中……"},"肥胖禿頭蟹":{"q":"金色品質","size":"5.20 - 9.20 公分","grp":"浪潮湧岸·冰雪","reg":"沐雪季星嶼特產","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":"肥胖禿頭蟹的生物習性，尚在研究中……"},"螯龍蝦":{"q":"紫色品質","size":"46.00 - 66.00 公分","grp":"潮湧四季","reg":"全地區","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":"不同的螯龍蝦，會有不同的慣用“手”。"},"寄居蟹":{"q":"白色品質","size":"5.40 - 9.00 公分","grp":"潮湧四季","reg":"全地區","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":"爲了最完美的“房子”，它會不惜殺死海螺。"},"虎紋對蝦":{"q":"白色品質","size":"6.80 - 12.00 公分","grp":"潮湧四季","reg":"全地區","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":"加熱前和加熱後，它都是紅色的。"},"海膽":{"q":"白色品質","size":"10.00 - 17.00 公分","grp":"潮湧四季","reg":"全地區","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":"它會喫捲心菜。"},"正直愛潔蟹":{"q":"白色品質","size":"9.00 - 18.00 公分","grp":"潮湧四季","reg":"全地區","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":"光看名字，很難察覺到它有毒。"},"心鳥蛤":{"q":"紫色品質","size":"4.00 - 8.00 公分","grp":"潮湧四季","reg":"全地區","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":"心形之中，是一個藻類溫室。"},"裸掌盾牌蟹":{"q":"紫色品質","size":"5.20 - 9.20 公分","grp":"潮湧四季","reg":"全地區","loc":"潮汐帶","sea":"全年","time":"白天","wea":"任意天氣","desc":"“赤手空拳”，也算是一種武器。"},"藍禮服海膽":{"q":"紫色品質","size":"10.00 - 17.00 公分","grp":"潮湧四季","reg":"全地區","loc":"潮汐帶","sea":"全年","time":"夜晚","wea":"任意天氣","desc":"沒有很扎手的刺，給人感覺很有禮貌。"},"珠貝":{"q":"白色品質","size":"12.00 - 24.00 公分","grp":"潮湧四季","reg":"全地區","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":"撬開珠貝尋找珍珠，也可以看作是在開盲盒。"},"海神後海螯蝦":{"q":"金色品質","size":"14.40 - 21.60 公分","grp":"潮湧四季","reg":"全地區","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":"這個拗口的名字能被熟知，全因它太過好喫了。"},"密刺盲龍蝦":{"q":"金色品質","size":"14.40 - 21.60 公分","grp":"潮湧四季","reg":"全地區","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":"深海沒有光，於是它退化了視力。"},"火焰海膽":{"q":"金色品質","size":"","grp":"潮湧四季","reg":"全地區","loc":"潮汐帶","sea":"全年","time":"白天","wea":"任意天氣","desc":""},"勝利黎明蟹":{"q":"白色品質","size":"5.20 - 9.20 公分","grp":"潮湧四季","reg":"全地區","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":"勝利黎明蟹的“勝率”，其實並不高。"},"美人蝦":{"q":"紫色品質","size":"2.80 - 5.00 公分","grp":"潮湧四季","reg":"全地區","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":"身爲美人，當然是比較喜歡“風平浪靜”。"},"漢堡貝":{"q":"金色品質","size":"4.00 - 8.00 公分","grp":"潮湧四季","reg":"全地區","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":"像漢堡，比漢堡還要美味。"},"波紋龍蝦":{"q":"白色品質","size":"31.00 - 62.00 公分","grp":"潮湧四季","reg":"全地區","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":"沒有大鉗子的龍蝦，纔是真正的龍蝦。"},"深海珊瑚蟹":{"q":"金色品質","size":"","grp":"潮湧四季","reg":"全地區","loc":"潮汐帶","sea":"全年","time":"夜晚","wea":"任意天氣","desc":""},"海仙人掌":{"q":"白色品質","size":"","grp":"潮湧四季","reg":"全地區","loc":"潮汐帶","sea":"全年","time":"全天","wea":"下雨","desc":""},"掌頭海葵":{"q":"白色品質","size":"9.00 - 18.00 公分","grp":"潮湧四季","reg":"全地區","loc":"潮汐帶","sea":"冬季","time":"白天","wea":"雪天","desc":"掌頭海葵的生物習性，尚在研究中……"},"脊尾齒指蝦蛄":{"q":"紫色品質","size":"13.00 - 21.00 公分","grp":"潮湧四季","reg":"全地區","loc":"潮汐帶","sea":"冬季","time":"夜晚","wea":"雪天","desc":"脊尾齒指蝦蛄的生物習性，尚在研究中……"},"疙瘩拳蟹":{"q":"白色品質","size":"","grp":"潮湧四季","reg":"全地區","loc":"潮汐帶","sea":"全年","time":"全天","wea":"下雨","desc":""},"錦繡龍蝦":{"q":"紫色品質","size":"","grp":"潮湧四季·特產","reg":"禾夏","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":""},"紅紋新巖瓷蟹":{"q":"紫色品質","size":"","grp":"潮湧四季·特產","reg":"禾夏","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":""},"紅石蟹":{"q":"紫色品質","size":"5.20 - 9.20 公分","grp":"潮湧四季·特產","reg":"塔法","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":"和潮水賽跑，是爲了喫到喜歡的海藻。"},"玫瑰龍蝦":{"q":"紫色品質","size":"31.00 - 62.00 公分","grp":"潮湧四季·特產","reg":"塔法","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":"美麗，也美味。"},"油畫海扇蛤":{"q":"紫色品質","size":"12.00 - 24.00 公分","grp":"冬湧潮起","reg":"塔法","loc":"潮汐帶","sea":"冬季、春季","time":"全天","wea":"任意天氣","desc":"油畫海扇蛤的生物習性，尚在研究中……"},"椰子螺":{"q":"金色品質","size":"14.00 - 28.00 公分","grp":"冬湧潮起","reg":"全地區","loc":"潮汐帶","sea":"冬季","time":"全天","wea":"任意天氣","desc":"椰子螺的生物習性，尚在研究中……"},"紫礁螯蝦":{"q":"金色品質","size":"14.40 - 21.60 公分","grp":"冬湧潮起","reg":"全地區","loc":"潮汐帶","sea":"冬季","time":"全天","wea":"任意天氣","desc":"紫礁螯蝦的生物習性，尚在研究中……"},"草莓蟹":{"q":"紫色品質","size":"5.20 - 9.20 公分","grp":"冬湧潮起","reg":"全地區","loc":"潮汐帶","sea":"冬季","time":"夜晚","wea":"任意天氣","desc":"草莓蟹的生物習性，尚在研究中……"},"美味優遊蟹":{"q":"白色品質","size":"9.00 - 18.00 公分","grp":"冬湧潮起","reg":"全地區","loc":"潮汐帶","sea":"冬季","time":"夜晚","wea":"任意天氣","desc":"美味優遊蟹的生物習性，尚在研究中……"},"海螯蝦":{"q":"紫色品質","size":"14.40 - 21.60 公分","grp":"冬湧潮起","reg":"全地區","loc":"潮汐帶","sea":"冬季","time":"全天","wea":"任意天氣","desc":"海螯蝦的生物習性，尚在研究中……"},"海菠蘿":{"q":"白色品質","size":"9.00 - 18.00 公分","grp":"冬湧潮起","reg":"全地區","loc":"潮汐帶","sea":"冬季、春季","time":"白天","wea":"任意天氣","desc":"海菠蘿的生物習性，尚在研究中……"},"紅星梭子蟹":{"q":"紫色品質","size":"9.00 - 18.00 公分","grp":"冬湧潮起","reg":"全地區","loc":"潮汐帶","sea":"冬季、春季","time":"白天","wea":"任意天氣","desc":"紅星梭子蟹的生物習性，尚在研究中……"},"普通黃道蟹":{"q":"紫色品質","size":"9.00 - 18.00 公分","grp":"冬湧潮起","reg":"全地區","loc":"潮汐帶","sea":"冬季","time":"全天","wea":"任意天氣","desc":"普通黃道蟹的生物習性，尚在研究中……"},"清白招潮蟹":{"q":"紫色品質","size":"5.20 - 9.20 公分","grp":"冬湧潮起","reg":"禾夏","loc":"潮汐帶","sea":"冬季、春季","time":"全天","wea":"任意天氣","desc":"清白招潮蟹的生物習性，尚在研究中……"},"長矛龍蝦":{"q":"紫色品質","size":"31.00 - 62.00 公分","grp":"冬湧潮起","reg":"全地區","loc":"潮汐帶","sea":"冬季","time":"全天","wea":"任意天氣","desc":"長矛龍蝦的生物習性，尚在研究中……"},"雜色龍蝦":{"q":"金色品質","size":"","grp":"灘岸鋪春","reg":"全地區","loc":"潮汐帶","sea":"春季","time":"全天","wea":"任意天氣","desc":""},"醫生蝦":{"q":"紫色品質","size":"2.80 - 5.00 公分","grp":"灘岸鋪春","reg":"全地區","loc":"潮汐帶","sea":"春季、夏季","time":"全天","wea":"任意天氣","desc":"它會給魚“看病”，但不是所有魚都樂意。"},"皮皮蝦":{"q":"白色品質","size":"13.00 - 21.00 公分","grp":"灘岸鋪春","reg":"全地區","loc":"潮汐帶","sea":"春季","time":"夜晚","wea":"任意天氣","desc":"它的一拳能媲美子彈。"},"綠海膽":{"q":"紫色品質","size":"10.00 - 17.00 公分","grp":"灘岸鋪春","reg":"全地區","loc":"潮汐帶","sea":"春季","time":"夜晚","wea":"任意天氣","desc":"綠海膽不一定是綠色的。"},"女神鳥尾蛤":{"q":"金色品質","size":"","grp":"灘岸鋪春","reg":"塔法","loc":"潮汐帶","sea":"春季、夏季","time":"夜晚","wea":"任意天氣","desc":""},"蜜蜂蝦":{"q":"紫色品質","size":"2.80 - 5.00 公分","grp":"灘岸鋪春","reg":"全地區","loc":"潮汐帶","sea":"春季、夏季","time":"白天","wea":"任意天氣","desc":"它喜歡騎在海蔘背上，原因至今不明。"},"骷髏熊貓海鞘":{"q":"白色品質","size":"","grp":"灘岸鋪春","reg":"全地區","loc":"潮汐帶","sea":"春季、夏季","time":"全天","wea":"任意天氣","desc":""},"海葵巖蝦":{"q":"紫色品質","size":"2.80 - 5.00 公分","grp":"灘岸鋪春","reg":"塔法","loc":"潮汐帶","sea":"春季、夏季","time":"白天","wea":"任意天氣","desc":"不怕海葵有毒的刺細胞，只要不在蛻殼期。"},"豆形拳蟹":{"q":"白色品質","size":"","grp":"灘岸鋪春","reg":"禾夏","loc":"潮汐帶","sea":"春季、夏季","time":"全天","wea":"任意天氣","desc":""},"藍龍蝦":{"q":"紫色品質","size":"46.00 - 66.00 公分","grp":"灘岸鋪春","reg":"全地區","loc":"潮汐帶","sea":"春季、夏季","time":"夜晚","wea":"任意天氣","desc":"藍龍蝦的生物習性，尚在研究中……"},"竹蟶":{"q":"白色品質","size":"15.00 - 21.00 公分","grp":"灘岸鋪春","reg":"全地區","loc":"潮汐帶","sea":"春季、夏季","time":"全天","wea":"任意天氣","desc":"竹蟶的生物習性，尚在研究中……"},"博比特蟲":{"q":"金色品質","size":"60.00 - 80.00 公分","grp":"灘岸鋪春","reg":"全地區","loc":"潮汐帶","sea":"春季、夏季","time":"夜晚","wea":"任意天氣","desc":"博比特蟲的生物習性，尚在研究中……"},"十三齒琴蝦蛄":{"q":"紫色品質","size":"13.00 - 21.00 公分","grp":"灘岸鋪春","reg":"全地區","loc":"潮汐帶","sea":"春季、夏季","time":"白天","wea":"任意天氣","desc":"十三齒琴蝦蛄的生物習性，尚在研究中……"},"藍巨海菊蛤":{"q":"紫色品質","size":"","grp":"灘岸鋪春","reg":"禾夏","loc":"潮汐帶","sea":"春季、夏季","time":"全天","wea":"任意天氣","desc":""},"紅紋寄居蟹":{"q":"紫色品質","size":"","grp":"星嶼之灘（禾夏）","reg":"禾夏H83區星嶼特產","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":""},"六腕輻射海星":{"q":"紫色品質","size":"","grp":"星嶼之灘（禾夏）","reg":"禾夏H83區星嶼特產","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":""},"青蟹":{"q":"白色品質","size":"","grp":"星嶼之灘（禾夏）","reg":"禾夏H83區星嶼特產","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":""},"海燕海星":{"q":"白色品質","size":"","grp":"星嶼之灘（禾夏）","reg":"禾夏H83區星嶼特產","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":""},"太陽海星":{"q":"紫色品質","size":"","grp":"星嶼之灘（禾夏）","reg":"禾夏H83區星嶼特產","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":""},"糖果條紋蝦":{"q":"紫色品質","size":"","grp":"星嶼之灘（禾夏）","reg":"禾夏H83區星嶼特產","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":""},"彩虹蝴蝶蝦":{"q":"金色品質","size":"","grp":"星嶼之灘（禾夏）","reg":"禾夏H83區星嶼特產","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":""},"天使紅蝦":{"q":"紫色品質","size":"","grp":"星嶼之灘（塔法）","reg":"塔法T31區星嶼特產","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":""},"扁趾寄居蟹":{"q":"紫色品質","size":"","grp":"星嶼之灘（塔法）","reg":"塔法T31區星嶼特產","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":""},"梭子蟹":{"q":"白色品質","size":"","grp":"星嶼之灘（塔法）","reg":"塔法T31區星嶼特產","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":""},"盤鯧":{"q":"白色品質","size":"","grp":"星嶼之灘（塔法）","reg":"塔法T31區星嶼特產","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":""},"紫海扇蛤":{"q":"紫色品質","size":"","grp":"星嶼之灘（塔法）","reg":"塔法T31區星嶼特產","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":""},"機械蝦":{"q":"紫色品質","size":"","grp":"星嶼之灘（塔法）","reg":"塔法T31區星嶼特產","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":""},"斑馬螳螂蝦":{"q":"白色品質","size":"","grp":"星嶼之灘（塔法）","reg":"塔法T31區星嶼特產","loc":"潮汐帶","sea":"全年","time":"全天","wea":"任意天氣","desc":""}};
function applyExtraData(){
  const s2=(x=>String(x).replace(/麵/g,'面').replace(/馬鈴薯/g,'土豆'));
  (DB.recipes||[]).forEach(r=>{
    const x=EXTRA_COOK[r.name]||EXTRA_COOK[s2(r.name)];
    if(!x) return;
    if(x.desc) r.desc=x.desc;
    if(x.obtain) r.obtain=x.obtain;
    r.dataSource='';
  });
  (DB.creatures||[]).forEach(c=>{
    const y=EXTRA_CRE[c.name]||EXTRA_CRE[s2(c.name)];
    if(!y) return;
    if(y.q){ var _q=String(y.q).replace('品質',''); c.quality=/金|特等/.test(_q)?'特等':(/紫|珍稀/.test(_q)?'珍稀':(/白|普通/.test(_q)?'普通':_q)); }
    if(y.size) c.size=String(y.size).replace(/釐|厘/g,'公分');
    if(y.sea) c.season=y.sea;
    if(y.time) c.time=y.time;
    if(y.wea){ var w=String(y.wea); c.weather=/任意/.test(w)?'不限':(/雨/.test(w)?'雨天限定':(/雪/.test(w)?'下雪限定':w)); }
    if(y.loc){ var L=y.loc; if(L==='潮汐帶'||L==='港間帶') L='潮間帶'; c.location=L; }
    if(y.reg) c.region=y.reg;
    if(y.desc) c.desc=y.desc;
    if(c.category==='海洋生物'||c.category==='海岸生物') c.category='趕海生物';
    c.dataSource='';
  });
}
function sanitizeSite(){
  const F = {
    creatures: ['level','nameEn'],  // 保留出沒條件與體長售價，勿整批清空
    flowers:   ['quality','season','seedSource','level','growTime','price','hybrid','desc','note'],
    trees:     ['seedSource','level','growTime','price','size','desc','note'],
    crops:     ['seedSource','level','growTime','price','forms','rainbow','desc','note','hybrid'],
    hybrids:   ['rate','season','note'],
    furniture: [],  // preserve material/color/size/source/diyMats

    outfits:   [],  // preserve quality/source/color/style/set/desc/materials

    // Ingredients keep their obtain text; never null out source here.
    ingredients:[],
    npcs:      [],  // 保留平常送／小知識／偶遇資料，勿清空
    // Islets: keep reward/puzzle/guide/eco/produce/note from islands.js (never wipe)
    islets:    [],
    events:    [],  // keep event date/reward/desc/how
    achievements: [],
    daily:     ['time','reward','desc']
  };
  Object.keys(F).forEach(k => {
    const arr = DB[k] || [];
    arr.forEach(o => nullFields(o, F[k]));
  });

  // 兌換碼：使用者已確認 CODE_DATA 內 13 組全部正確，一律保留、不得清空或改寫
  // （清空會讓「多汁禮包碼」分頁變空，故鎖定欄位：不套用任何 null 化規則）
  DB.codes = CODE_DATA.map((c, i) => (DB.codes.find(x => x.code === c[0]) || {
    id: 'cd-' + (i + 1), code: c[0], expiry: c[1], source: c[2], rewards: c[3].slice(),
    note: '', available: true
  }));

  // 成就／課題：清空未經證實的條件與獎勵
  // ACHIEVE_DATA kept (conditions & rewards from in-game public info)
  // do not wipe a.cond / a.reward

  // 作客指南與偶遇提示：已改為依國際服攻略維護，保留不清空
  // HOST_GUIDE / NPC_ENCOUNTER_TIP 保留
  // 採集素材資料表先建立，才能掛上類型標籤
  if (typeof initGather === 'function') initGather();

  // 圖鑑總數歸零（避免顯示虛構收藏數）
  if (typeof DB.gacha !== 'undefined' && Array.isArray(DB.gacha)) DB.gacha.length = 0;

  // 友鄰資料以 友鄰檔案覆寫（生日／職業／喜愛／好感／反感）
  (DB.npcs || []).forEach(n => {
    const w = WIKI_NPCS.find(x => x.name === n.name);
    if (!w) return;
    n.birthday = w.birthday || '';
    n.job = w.job || '';
    n.loves = (w.loves || []).slice();
    n.likes = (w.likes || []).slice();
    n.hates = (w.hates || []).slice();
    n.dataSource = '友鄰檔案';
  });
  if (typeof rebuildReverseFromNpcs === 'function') rebuildReverseFromNpcs();


  // 卡片右上角類型標籤對照
  const K = {};
  const put = (id, kind) => { if (id && kind) K[id] = kind; };
  (DB.creatures || []).forEach(c => put(c.id, c.category || '生物'));
  (DB.crops || []).forEach(c => put(c.id, c.category || '農作物'));
  (DB.flowers || []).forEach(f => put(f.id, '花卉'));
  (DB.trees || []).forEach(t => put(t.id, '果樹／灌木'));
  (DB.hybrids || []).forEach(x => put(x.id, '雜交品種'));
  (DB.furniture || []).forEach(f => put(f.id, f.category || '家具'));
  (DB.outfits || []).forEach(o => put(o.id, o.part || '服飾'));
  (DB.ingredients || []).forEach(i => put(i.id, i.type || '食材'));
  (DB.npcs || []).forEach(n => put(n.id, n.type === 'staff' ? '工作人員' : '定居友鄰'));
  (DB.islets || []).forEach(i => put(i.id, '星嶼'));
  (DB.events || []).forEach(e => put(e.id, e.status || '節日活動'));
  (DB.recipes || []).forEach(r => put(r.id, r.tool || '食譜'));
  (DB.gather || []).forEach(g => put(g.id, g.type || '素材'));
  (DB.codes || []).forEach(c => put(c.id, c.available === false ? '已過期' : '限時有效'));
  (DB.crops || []).forEach(c => put(c.id, '農作物'));

  // 食譜：站內資料覆寫（材料／體力／效果／廚具／難度）
  applyWikiCook();
  applyWikiNature();
  applyExtraData();
  applyMuCrop();
  // 強制：無論目前是否已有資料，一律以 plants.js 的 initPlantData 覆寫／補齊
  try {
    window.DB = DB;
    if (typeof window.initPlantData === 'function') {
      window.initPlantData(DB);
    }
  } catch (_pe) { console.warn('plants external merge', _pe); }


  // 生物分類／品質／體長單位最終正規化（國際服繁中）
  (DB.creatures || []).forEach(c => {
    const cat = String(c.category || '');
    if (/水生|魚/.test(cat) && cat !== '魚類') c.category = '魚類';
    else if (/蟲|陸/.test(cat) && cat !== '昆蟲') c.category = '昆蟲';
    else if (/海|趕海|潮|甲殼|海岸/.test(cat) && cat !== '趕海生物') c.category = '趕海生物';
    const q = String(c.quality || '').replace(/品質/g,'');
    if (/金|特等/.test(q)) c.quality = '特等';
    else if (/紫|珍稀/.test(q)) c.quality = '珍稀';
    else if (/白|普通|一般/.test(q)) c.quality = '普通';
    else c.quality = '普通';
    if (c.size) c.size = String(c.size).replace(/釐|厘/g,'公分');
    c.level = null;
  });



  // 趕海生物：以 SEA_CORE 為準回填（避免 EXTRA 空欄覆寫）
  if (typeof SEA_CORE !== 'undefined' && Array.isArray(SEA_CORE)){
    const byName = {};
    SEA_CORE.forEach(function(row){ byName[row.name] = row; });
    (DB.creatures || []).forEach(function(c){
      if (!c || c.category !== '趕海生物') return;
      const row = byName[c.name];
      if (!row) return;
      if (!c.location) c.location = '潮間帶';
      if (!c.region) c.region = row.reg || '全地區';
      if (!c.season) c.season = row.sea || '全年';
      if (!c.time) c.time = row.time || '全天';
      if (!c.weather || c.weather === '') {
        let wea = row.wea || '任意天氣';
        if (/任意/.test(wea)) wea = '不限';
        else if (/雨/.test(wea)) wea = '雨天限定';
        else if (/雪/.test(wea)) wea = '下雪限定';
        c.weather = wea;
      }
      // 正規化潮汐帶別名
      if (c.location === '潮汐帶' || c.location === '港間帶') c.location = '潮間帶';
    });
  }
  // 昆蟲地點別名
  (DB.creatures || []).forEach(function(c){
    if (!c || c.category !== '昆蟲') return;
    const loc = c.location || '';
    if (loc === '草地') c.location = '地上';
    if (loc === '樹木') c.location = '樹木'; // keep
    if (loc === '濕布下') c.location = '瀑布下';
    if (loc === '灌木叢') c.location = '灌木叢附近';
    if (loc === '作物') c.location = '作物附近';
  });


  // 趕海星級售價（站內整理）
  (DB.creatures || []).forEach(function(c){
    if (!c || c.category !== '趕海生物') return;
    var key = c.name;
    if (typeof SHORE_PRICE_ALIAS !== 'undefined' && SHORE_PRICE_ALIAS[key]) key = SHORE_PRICE_ALIAS[key];
    var stars = (typeof SHORE_STAR_PRICES !== 'undefined') ? SHORE_STAR_PRICES[key] : null;
    if (!stars && typeof SHORE_STAR_PRICES !== 'undefined') stars = SHORE_STAR_PRICES[c.name];
    if (stars && stars.length >= 3){
      c.priceStars = stars.slice(0,3);
      c.price = stars[2]; // 最高星參考
    }
  });

  // 地點名稱校對（國際服繁中）
  (DB.creatures || []).forEach(c => {
    if (!c) return;
    if (c.location === '港間帶' || c.location === '潮汐帶') c.location = '潮間帶';
    if (c.location === '草地') c.location = '地上';
    if (c.location === '濕布下') c.location = '瀑布下';
    if (c.location === '作物') c.location = '作物附近';
    if (c.location === '灌木叢') c.location = '灌木叢附近';
    if (c.category === '海洋生物' || c.category === '海岸生物') c.category = '趕海生物';
  });

  // Final pass: run AFTER every dataset merge, so location/region keys are canonical
  // before the filter chips are built. Single source of truth for the creature tab.
  if (typeof normalizeCreatureKeys === 'function') normalizeCreatureKeys();



  // 套用 WIKI_RECIPES 欄位到既有食譜
  (DB.recipes || []).forEach(function(r){
    const w = WIKI_RECIPES[r.name];
    if (!w) return;
    if (w.ing && w.ing.length){
      r.mats = w.ing.map(function(name, i){ return { name: name, qty: (w.ingQty && w.ingQty[i]) || 1 }; });
    }
    if (w.stam != null) r.stam = w.stam;
    if (w.eff) r.effect = w.eff;
    if (w.tool) r.tool = w.tool;
    if (w.cat) r.cat = w.cat;
    if (w.style) r.style = w.style;
    if (w.region) r.region = w.region;
    if (w.taste) r.taste = w.taste;
    if (w.lv != null) r.lv = w.lv;
    if (w.luck){ r.luck = w.luck; r.luckStam = w.luckStam; }
    if (w.isMiracle) r.isMiracle = true;
    if (w.desc) r.desc = w.desc;
  });

  // 以 WIKI_RECIPES 補齊缺失食譜（目標 165+）
  (function ensureAllRecipes(){
    const have = new Set((DB.recipes || []).map(r => r.name));
    let i = 0;
    Object.keys(WIKI_RECIPES || {}).forEach(function(name){
      if (have.has(name)) return;
      const w = WIKI_RECIPES[name];
      DB.recipes.push({
        id: 'rcp-wiki-' + (++i),
        name: name,
        tool: w.tool || '',
        cat: w.cat || '',
        style: w.style || '',
        region: w.region || '',
        stam: w.stam,
        lv: w.lv,
        taste: w.taste || '待補充',
        mats: (w.ing || []).map(function(n, idx){ return { name: n, qty: (w.ingQty && w.ingQty[idx]) || 1 }; }),
        effect: w.eff || '',
        luck: w.luck || '',
        luckStam: w.luckStam,
        isMiracle: !!w.isMiracle,
        desc: w.desc || ''
      });
      have.add(name);
    });
  })();

  window.__KIND = Object.assign(window.__KIND || {}, K);
}

const VIEW_DEFAULT_KIND = {
  guide:'新手避坑', events:'節日活動', codes:'已過期', achievements:'成長成就',
  daily:'每日必做', progress:'圖鑑總覽', shops:'常駐商品', wiki:'百科'
};

function decorateCards(){
  const view = (document.querySelector('.view.active') || {}).dataset;
  const v = view ? view.view : '';
  const junk = /null|undefined|NaN/;
  const PH = '待補充';
  // Ingredient & creature cards are fully rendered by their own renderers (no placeholder injection).
  if (v === 'ingredients' || v === 'creatures') return;
  const SCHEMA = {
    ingredients: [],
    _drop_gather: [],
    recipes: [],  /* do not inject 材料/效果/取得 — card already has 所需材料/特殊效果/食譜取得 */
    creatures: [],
    crops: ['種子來源','生長時間','售價','變異型態'],
    flowers: ['品種','季節','售價'],
    furniture: ['材質','顏色','佔地','來源','製作材料'],
    outfits: ['品質','來源','顏色','風格','所屬套裝','材料'],
    wiki: ['怎麼取得','可以用來'],
    islets: ['類型與獎勵','是否有解謎機關','生態分類','特產','備註'],
    gifts: [],
    events: [],
    shops: ['價格','貨幣'],
    achievements: [],
    daily: ['獎勵','重置']
  };
  document.querySelectorAll('.card, .day-card, .prog-row').forEach(card => {
    if (card.getAttribute('data-skip-decorate') === '1') return;
    // 1) 數值欄位：不刪除，改為「待補充」
    card.querySelectorAll('.kv').forEach(kv => {
      const b = kv.querySelector('b');
      const txt = (b ? b.textContent : kv.textContent).trim();
      if (!b) return;
      if (!txt || junk.test(txt) || txt.replace(/[^0-9A-Za-z\u4e00-\u9fa5]/g,'').length < 1) b.textContent = PH;
    });
    // 1b) 形態格／煥彩藥丸／價格：不顯示 undefined
    card.querySelectorAll('.form-cell, .rainbow-pill').forEach(el => {
      if (/undefined|null|NaN/.test(el.textContent || '')) el.textContent = '待補充';
    });
    card.querySelectorAll('.price').forEach(el => {
      if (/undefined|null|NaN/.test(el.textContent || '')) el.textContent = '🪙 待補充';
    });
    // 1c) 空標籤行（如「平常送：」）補佔位
    card.querySelectorAll('.gift-line, .npc-note').forEach(el => {
      const t=(el.textContent||'').trim();
      if (/[：:]$/.test(t)) el.textContent = t + '待補充';
    });
    // 2) 描述與注意事項：保留區塊，空者顯示「圖鑑說明待補充」
    card.querySelectorAll('.desc').forEach(el => {
      const txt = (el.textContent || '').trim();
      if (!txt || junk.test(txt) || !txt.replace(/[⚠\s·–—]/g,'')) {
        const warn = txt.startsWith('⚠');
        el.textContent = warn ? '⚠ 注意事項待補充' : '圖鑑說明待補充';
        el.style.color = warn ? 'var(--muted,#8a8aa3)' : 'var(--muted,#8a8aa3)';
        el.style.fontWeight = '400';
      }
    });
    // 3) 分類副標：空者顯示「待補充」
    card.querySelectorAll('.sub').forEach(el => {
      const parts = (el.textContent || '').split(/\s*[·•]\s*/).filter(x => x && !junk.test(x));
      el.textContent = parts.length ? parts.join(' · ') : '待補充';
    });
    // 4) 缺少的欄位骨架自動補回（僅限圖鑑卡片網格，攻略卡不動）
    const GRIDS = ['achieveGrid','cnCodeGrid','codeGrid','creatureGrid','cropGrid','eventGrid','flowerGrid','furnitureGrid','materialGrid','giftGrid','hybridGrid','ingredientGrid','outfitGrid','recipeGrid','snowEventGrid','treeGrid','wikiGrid','isletGrid'];
    const gEl = card.closest('.grid');
    const inGrid = !!(gEl && GRIDS.includes(gEl.id));
    if (!inGrid) return;
    if (v === 'achievements') card.querySelectorAll('.kv').forEach(kv => { const s = kv.querySelector('span'); if (s && s.textContent.trim() === '條件') kv.remove(); });
    if (v === 'wiki') card.querySelectorAll('.kv').forEach(kv => { const s = kv.querySelector('span'); if (s && s.textContent.trim() === '用途') kv.remove(); });
    const need = SCHEMA[v] || [];
    need.forEach(label => {
      const has = Array.from(card.querySelectorAll('.kv span')).some(s => (s.textContent||'').trim() === label);
      if (has) return;
      const row = document.createElement('div');
      row.className = 'kv';
      row.innerHTML = '<span>' + label + '</span><b>' + PH + '</b>';
      const anchor = card.querySelector('.desc') || card.querySelector('.card-actions');
      if (anchor) card.insertBefore(row, anchor); else card.appendChild(row);
    });
    // 5) 保證有描述區塊
    if (!card.querySelector('.desc') && (SCHEMA[v] || []).length) {
      const d = document.createElement('div');
      d.className = 'desc'; d.textContent = '圖鑑說明待補充'; d.style.color = 'var(--muted,#8a8aa3)';
      card.insertBefore(d, card.querySelector('.card-actions') || null);
    }
    // 6) 標籤清理（只清壞值，不動正常標籤）
    card.querySelectorAll('.tag, .wiki-kind, .card-kind').forEach(t => {
      const tx = (t.textContent || '').trim();
      if (!tx || junk.test(tx)) t.remove();
    });
    // 7) 右上角類型標籤（outfits 卡片已在標題列內聯顯示部位標籤，不再注入絕對定位的 card-kind）
    if (v !== 'outfits' && !card.querySelector('.card-kind') && !card.querySelector('.wiki-kind')){
      const FALLBACK = { islets:'星嶼探索', plants:'新手教學', shops:'常駐商品', progress:'成長紀錄' };
      const kind = (card.dataset.id && window.__KIND && window.__KIND[card.dataset.id]) || VIEW_DEFAULT_KIND[v] || FALLBACK[v];
      if (kind){
        const span = document.createElement('span');
        span.className = 'card-kind';
        const dict = I18N[state.lang] || {};
        span.textContent = dict['kind.' + kind] || kind;
        if (card.querySelector('.collect')) span.style.right = '36px';
        card.insertBefore(span, card.firstChild);
      }
    }
  });
  // 8) 第二輪：攻略卡等非圖鑑網格卡也補右上角類型標籤
  const FALLBACK2 = { islets:'星嶼探索', plants:'新手教學', shops:'常駐商品', progress:'成長紀錄', events:'節日活動', gifts:'定居友鄰', daily:'每日必做', recipes:'料理', creatures:'生物', wiki:'百科' };
  document.querySelectorAll('.card, .day-card').forEach(card => {
    if (v === 'outfits') return;
    if (card.querySelector('.card-kind') || card.querySelector('.wiki-kind')) return;
    const kind = VIEW_DEFAULT_KIND[v] || FALLBACK2[v];
    if (!kind) return;
    const span = document.createElement('span');
    span.className = 'card-kind';
    const dict = I18N[state.lang] || {};
    span.textContent = dict['kind.' + kind] || kind;
    if (card.querySelector('.collect')) span.style.right = '36px';
    card.insertBefore(span, card.firstChild);
  });
}

function renderTab(tab){
  try {
    if (tab === 'guide') renderGuide();
    else if (tab === 'wiki') renderWiki();
    else if (tab === 'codes') renderCodes();
    else if (tab === 'events') renderEvents();
    else if (tab === 'recipes') renderRecipes();
    else if (tab === 'gifts') renderGifts();
    else if (tab === 'reverse') renderReverse();
    else if (tab === 'creatures') renderCreatures();
    else if (tab === 'islets') renderIslets();
    else if (tab === 'plants') renderPlants();
    else if (tab === 'furniture') renderFurniture();
    else if (tab === 'outfits') renderOutfits();
    else if (tab === 'ingredients') renderIngredients();
    else if (tab === 'shops') renderShops();
    else if (tab === 'achievements') renderAchievements();
    else if (tab === 'daily') renderDaily();
    else if (tab === 'progress') renderProgress();
    setTimeout(() => {
      try {
        document.querySelectorAll('.grid, .day-grid, #dailyGroups, #progressRows').forEach(g => staggerCards(g));
        decorateCards();
      } catch(_){}
    }, 30);
  } catch (e) {
    console.error('[renderTab]', tab, e);
  }
}


function jumpToReverseNpc(npcName){
  try {
    if (typeof rebuildReverseFromNpcs === 'function') rebuildReverseFromNpcs();
    const npc = (DB.npcs || []).find(function(n){ return n && n.name === npcName; });
    const tags = [];
    if (npc) {
      (npc.loves || []).forEach(function(t){ if (t && tags.indexOf(t) < 0) tags.push(t); });
      (npc.likes || []).forEach(function(t){ if (t && tags.indexOf(t) < 0) tags.push(t); });
    }
    const query = tags.length ? tags.join(' ') : (npcName || '');
    if (!VIEW.reverse) VIEW.reverse = { mode: '全部' };
    VIEW.reverse.mode = '全部';
    const section = document.getElementById('reverseSearch');
    const panel = section ? section.closest('.panel') || section : document.querySelector('#reverseBody');
    const target = document.querySelector('[data-i18n="reverse.title"]') || section;
    if (section) {
      section.value = query;
      section.focus();
      section.classList.add('flash-input');
      setTimeout(function(){ section.classList.remove('flash-input'); }, 1400);
      if (typeof renderReverse === 'function') renderReverse();
    }
    const el = target || panel;
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 100;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  } catch (e) { console.error(e); }
}



function ensureClearFilterButtons(){
  // Keep a single clear button per filter panel; remove duplicates
  document.querySelectorAll('.filter-clear-row').forEach(function(row){
    const parent = row.parentElement;
    if (!parent) return;
    const rows = parent.querySelectorAll(':scope > .filter-clear-row');
    for (let i=1;i<rows.length;i++) rows[i].remove();
  });
  // Also collapse multiple clear buttons inside the same panel block
  document.querySelectorAll('.panel').forEach(function(panel){
    const clears = panel.querySelectorAll('.btn-clear-filters');
    if (clears.length <= 1) return;
    // keep the last one only (bottom-right)
    for (let i=0;i<clears.length-1;i++){
      const row = clears[i].closest('.filter-clear-row');
      if (row) row.remove(); else clears[i].remove();
    }
  });
  // Translate remaining clear buttons
  document.querySelectorAll('.btn-clear-filters').forEach(function(b){
    if (typeof L === 'function') b.textContent = L('↺ 清空所有已選標籤');
  });
}


function resetAllFiltersForView(view){
  try {
    if (view === 'achievements' || !view) {
      if (!VIEW.achievements) VIEW.achievements = {};
      VIEW.achievements.kind = '全部';
      VIEW.achievements.cat = '全部';
      VIEW.achievements.q = '';
      const inp = document.getElementById('achieveSearch'); if (inp) inp.value = '';
      if (typeof renderAchievements === 'function') renderAchievements();
    }

    if (view === 'outfits' || !view) {
      if (VIEW.outfits) Object.assign(VIEW.outfits, { part:'全部', quality:'全部', source:'全部', color:'全部', style:'全部', page:60 });
      const inp = $('#outfitSearch'); if (inp) inp.value = '';
      if (typeof renderOutfits === 'function') renderOutfits();
    }

    if (view === 'creatures' || !view) {
      if (typeof resetCreatureFilters === 'function') resetCreatureFilters();
      else if (VIEW.creatures) Object.assign(VIEW.creatures,{type:'全部',quality:'全部',season:'不限',time:'不限',weather:'不限',location:'全部',region:'全部',unowned:false});
      const inp=$('#creatureSearch'); if(inp) inp.value='';
      if (typeof renderCreatures==='function') renderCreatures();
    }
    if (view === 'recipes' || !view) {
      if (typeof resetRecipeFilters === 'function') resetRecipeFilters();
      else if (VIEW.recipes) Object.assign(VIEW.recipes,{tool:'全部',cat:'全部',lv:'不限',effect:'全部',tags:new Set(),rank:'',sort:''});
      const inp=$('#recipe-local-search-input'); if(inp) inp.value='';
      if (typeof renderRecipes==='function') renderRecipes();
    }
    if (view === 'plants' || !view) {
      VIEW.plants = Object.assign(VIEW.plants||{},{sub: VIEW.plants&&VIEW.plants.sub||'crops'});
      ['plantSearch','flowerSearch','treeSearch','materialSearch'].forEach(function(id){ const el=document.getElementById(id); if(el) el.value=''; });
      if (typeof renderPlants==='function') renderPlants();
    }
    if (view === 'wiki' || !view) {
      const inp=$('#wikiSearch'); if(inp) inp.value='';
      if (VIEW.wiki) Object.assign(VIEW.wiki,{cat:'全部',q:''});
      if (typeof renderWiki==='function') renderWiki();
    }
    if (view === 'islets' || !view) {
      const inp=$('#isletSearch'); if(inp) inp.value='';
      if (VIEW.islets) Object.assign(VIEW.islets,{q:'',region:'全部'});
      if (typeof renderIslets==='function') renderIslets();
    }
    if (view === 'gifts' || view === 'npc' || !view) {
      const inp=$('#giftSearch')||$('#npcSearch'); if(inp) inp.value='';
      if (typeof renderGifts==='function') renderGifts();
    }
    if (view === 'furniture' || !view) {
      const inp=$('#furnitureSearch'); if(inp) inp.value='';
      if (VIEW.furniture) Object.assign(VIEW.furniture,{cat:'全部'});
      if (typeof renderFurniture==='function') renderFurniture();
    }
    if (view === 'outfit' || view === 'fashion' || !view) {
      const inp=$('#outfitSearch')||$('#fashionSearch'); if(inp) inp.value='';
      if (typeof renderOutfit==='function') renderOutfit();
      if (typeof renderFashion==='function') renderFashion();
    }
    if (view === 'ingredients' || !view) {
      const inp=$('#ingredientSearch'); if(inp) inp.value='';
      if (typeof renderIngredients==='function') renderIngredients();
    }
  } catch(e){ console.error(e); }
}
window.resetAllFiltersForView = resetAllFiltersForView;

function openTimeGuidePanel(which){
  try {
    switchTab('wiki', true, true);
    const id = which === 'key' ? 'keyTimePanel' : 'tideTimePanel';
    const open = function(){
      const panel = document.getElementById(id);
      if (!panel){ console.warn('time panel missing', id); return; }
      try { panel.open = true; } catch (e) {}
      panel.setAttribute('open', '');
      const y = panel.getBoundingClientRect().top + window.pageYOffset - 100;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      panel.classList.add('flash');
      setTimeout(function(){ panel.classList.remove('flash'); }, 1400);
    };
    setTimeout(open, 120);
    setTimeout(open, 350); // 二次確保展開
  } catch (e) { console.error(e); }
}
window.openTimeGuidePanel = openTimeGuidePanel;
window.__openTide = function(){ openTimeGuidePanel('tide'); };
window.__openKeyTime = function(){ openTimeGuidePanel('key'); };


function switchTab(tab, scroll = true, doRender = true){
  try {
    var pv = document.getElementById('view-privacy');
    if (pv){ pv.hidden = true; pv.setAttribute('hidden',''); pv.classList.remove('active'); pv.style.display=''; }
  } catch(_){}

  if (!document.getElementById('view-' + tab)) return;
  $$('.tab').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  $$('.view').forEach(v => {
    const on = v.dataset.view === tab;
    v.classList.toggle('active', on);
    if (v.id !== 'view-privacy') {
      v.hidden = false;
      v.removeAttribute('hidden');
      if (on) v.style.display = '';
    }
  });
  // Entering "荒野大桃殺" always starts from 全部 / 不限, so the grid can never open on 共 0 種.
  // Deep links set window.__creatureFilterGuard = true just before switching, to keep their own filter.
  if (tab === 'creatures' && state.activeTab !== 'creatures'){
    if (!window.__creatureFilterGuard && typeof resetCreatureFilters === 'function') resetCreatureFilters();
    window.__creatureFilterGuard = false;
  }
  state.activeTab = tab;
  try {
    const sticky = document.getElementById('guideStickyNav');
    if (sticky) {
      if (tab === 'guide') { sticky.hidden = false; sticky.removeAttribute('hidden'); }
      else { sticky.hidden = true; sticky.setAttribute('hidden', ''); }
    }
  } catch(_){}

  saveState();
  if (doRender) renderTab(tab);
  if (tab === 'plants' && typeof plantScrollSpy === 'function') setTimeout(plantScrollSpy, 0);
  setTimeout(ensureClearFilterButtons, 0);
  if (scroll){
    const view = document.getElementById('view-' + tab);
    if (view){
      const nav = document.querySelector('.tab-nav');
      const navH = nav ? nav.offsetHeight : 48;
      const stickyTop = window.innerWidth > 720 ? 61 : 0;
      const top = view.getBoundingClientRect().top + window.pageYOffset - stickyTop - navH - 10;
      window.scrollTo({ top: Math.max(0, top), behavior:'smooth' });
    }
  }
}

// ============================================================
// 備份 / 自訂新增 / 事件委派 / 初始化
// ============================================================
function backupPayload(){
  return {
    app:'peach-valley-guide',
    v: 2,
    savedAt: new Date().toISOString(),
    theme: state.theme,
    collected: state.collected,
    custom: state.custom,
    daily: state.daily,
    codes: state.codes,
    prep: state.prep,
    cart: state.cart,
    gacha: state.gacha,
    photos: state.photos
  };
}
function encodeBackup(){
  const json = JSON.stringify(backupPayload());
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  bytes.forEach(b => { bin += String.fromCharCode(b); });
  return btoa(bin);
}
function decodeBackup(text){
  const t = String(text || '').trim();
  if (!t) throw new Error('備份內容是空的。');
  if (t.startsWith('{')) return JSON.parse(t);
  const bin = atob(t.replace(/\s+/g, ''));
  const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}
function downloadBackup(){
  const code = encodeBackup();
  const blob = new Blob(['有毒多汁水蜜桃的星布谷地攻略｜備份代碼\n\n' + code], { type:'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  const stamp = new Date().toISOString().slice(0, 10);
  a.href = URL.createObjectURL(blob);
  a.download = '星布谷地備份_' + stamp + '.txt';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 600);
  toast('已下載備份檔案，也可以直接貼上裡面的代碼。');
}
async function copyText(text, okMessage){
  try {
    await navigator.clipboard.writeText(text);
    toast(okMessage || '已複製到剪貼簿。');
  } catch(e){
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); toast(okMessage || '已複製到剪貼簿。'); }
    catch(err){ toast('複製失敗，請手動選取。'); }
    ta.remove();
  }
}
function removeCustomFromDB(){
  Object.keys(DB).forEach(k => {
    if (!Array.isArray(DB[k])) return;
    DB[k] = DB[k].filter(x => x && x.custom !== true);
  });
}
function applyBackupData(data){
  if (!data || typeof data !== 'object') throw new Error('備份格式不正確。');
  state.theme = data.theme === 'dark' ? 'dark' : 'light';
  state.collected = data.collected || {};
  state.custom = Array.isArray(data.custom) ? data.custom : [];
  state.daily = data.daily || {};
  state.codes = data.codes || {};
  state.prep = Array.isArray(data.prep) ? data.prep : [];
  state.cart = Array.isArray(data.cart) ? data.cart : [];
  state.gacha = data.gacha || { pulls:0, sinceSSR:0, history:[] };
  state.photos = (data.photos && typeof data.photos === 'object') ? data.photos : {};
  removeCustomFromDB();
  appendCustomToDB();
  saveState();
  applyTheme(state.theme);
  renderStats();
  rebuildSearchIndex();
  renderTab(state.activeTab || 'guide');
  if (state.activeTab === 'progress') renderProgress();
}
function splitList(text){
  return String(text || '').split(/[,，、;；]+/).map(s => s.trim()).filter(Boolean);
}

function createCustomEntry(){
  const type = $('#addType').value;
  const name = $('#addName').value.trim();
  if (!name){ toast('請先填寫名稱。'); $('#addName').focus(); return; }
  const val = id => { const el = $('#add_' + id); return el ? el.value.trim() : ''; };
  const num = (id, fallback) => Number(val(id)) || fallback;
  const note = $('#addNote').value.trim() || '玩家自訂筆記。';
  const id = 'ct-' + type + '-' + Date.now() + '-' + (state.custom.length + 1);
  let item = { id, name, type, custom:true, note };
  if (type === 'recipe'){
    const tags = splitList(val('mats'));
    item = Object.assign(item, {
      tool: val('tool') || '煮鍋', cat: val('cat') || '簡單', lv: num('lv', 1),
      effect: val('effect') || '', stamina: num('stamina', 30), price: num('price', 10),
      rank: '普通', taste:'甜', tags: tags.length ? tags : ['水果類','糖'],
      mats: (tags.length ? tags : ['水果類','糖']).map(t => ({name:t, qty:1})),
      source: val('obtain') || '自由研發', obtain: val('obtain') || '自由研發',
      desc:'玩家自訂料理，實際數值請以遊戲內為準。'
    });
  } else if (type === 'creature'){
    item = Object.assign(item, {
      category: val('category') || '魚類', quality: val('quality') || '普通',
      location: val('location') || '河流', level: val('level') || '釣竿 Lv.1',
      season: val('season') || '全年', time: val('time') || '全天',
      weather: val('weather') || '不限', region: val('region') || '各地',
      price: num('price', 30), desc:'玩家自訂生物紀錄。', nameEn:'Custom Creature'
    });
  } else if (type === 'crop'){
    const basePrice = num('price', 100);
    item = Object.assign(item, {
      category: val('category') || '蔬菜作物', seedSource: val('seedSource') || '種子商店',
      level: num('level', 1), growTime: val('growTime') || '2 天', price: basePrice,
      forms: CROP_FORM_DEFS.map((f, k) => ({name:f[0], desc:f[1], price:[Math.round(basePrice/4), Math.round(basePrice/2), basePrice, basePrice, basePrice*3][k], emoji:['🌱','🌿','🌸','🍀','🌟'][k]})),
      rainbow: RAINBOW_COLORS.slice(0,4).map((n,k) => ({name:n, price:k%2?450:225})),
      hybrid: val('hybrid') || '一般種植即可。', desc:'玩家自訂作物。'
    });
  } else if (type === 'flower'){
    item = Object.assign(item, {
      color: val('color') || '紫', quality: val('quality') || '普通',
      season: val('season') || '全年', seedSource: val('seedSource') || '花房購買',
      level: num('level', 1), growTime: val('growTime') || '3 天', price: num('price', 200),
      hybrid: { mother: val('mother') || '紫玫瑰', father: val('father') || '白百合', rate: 8 },
      desc:'玩家自訂花卉。'
    });
  } else if (type === 'tree'){
    item = Object.assign(item, {
      seedSource: val('seedSource') || '樹苗商店', level: num('level', 1),
      growTime: val('growTime') || '5 天', price: num('price', 300),
      size: val('size') || '3×3', desc:'玩家自訂樹木。'
    });
  } else if (type === 'furniture'){
    const diyMats = splitList(val('diyMats')).map(s => {
      const m = s.match(/(.*?)(?:×|x|X)(\d+)/);
      return m ? {name:m[1].trim(), qty:Number(m[2])} : {name:s, qty:1};
    });
    item = Object.assign(item, {
      category: val('category') || '擺飾', quality: val('quality') || '普通',
      colors: splitList(val('colors')) || ['白色'], materials: splitList(val('materials')) || ['木製'],
      size: val('size') || '1×1', source: val('source') || '商店購買', level: num('level', 1),
      diy: !!(val('diyMats')), diyMats, price: num('price', 120), desc:'玩家自訂家具。'
    });
  } else if (type === 'outfit'){
    const mats = splitList(val('materials')).map(s => {
      const m = s.match(/(.*?)(?:×|x|X)(\d+)/);
      return m ? {name:m[1].trim(), qty:Number(m[2])} : {name:s, qty:1};
    });
    item = Object.assign(item, {
      part: val('part') || '上衣', quality: val('quality') || '普通', color: val('color') || '紫',
      source: val('source') || '服飾店', level: num('level', 1), materials: mats,
      set: val('set'), desc:'玩家自訂穿搭。'
    });
  } else if (type === 'npc'){
    item = Object.assign(item, {
      emoji:'🙂', birthday: val('birthday') || '未公布',
      loves: splitList(val('loves')), likes: splitList(val('likes')), hates: splitList(val('hates')),
      normal: val('normal') || '依喜好標籤贈送。', desc:'玩家自訂友鄰。'
    });
  } else if (type === 'code'){
    const rewards = splitList(val('rewards')).map(s => {
      const m = s.match(/(.*?)(?:×|x|X)(\d+)/);
      return m ? {icon:'🎁', name:m[1].trim(), qty:Number(m[2])} : {icon:'🎁', name:s, qty:1};
    });
    item = Object.assign(item, {
      code: val('code') || name, expiry: val('expiry') || '期限未公布',
      source: val('source') || '玩家自訂', rewards, available:true
    });
    item.name = item.code;
  } else {
    item = Object.assign(item, {
      category: val('category') || '蔬菜', source: val('source') || '商店購買',
      level: val('level') || 'Lv.1', price: num('price', 20),
      desc: val('used') ? '可用於：' + val('used') : '玩家自訂食材。'
    });
  }
  state.custom.push(item);
  const groups = { recipe:DB.recipes, creature:DB.creatures, crop:DB.crops, flower:DB.flowers, tree:DB.trees, furniture:DB.furniture, outfit:DB.outfits, npc:DB.npcs, code:DB.codes, ingredient:DB.ingredients };
  if (groups[type]) groups[type].push(item);
  saveState();
  renderStats();
  rebuildSearchIndex();
  $('#addModal').hidden = true;
  $('#addForm').reset();
  const tab = TYPE_META[type].tab;
  if (type === 'flower' || type === 'crop' || type === 'tree') VIEW.plants.sub = type === 'flower' ? 'flowers' : type === 'tree' ? 'trees' : 'crops';
  switchTab(tab, true);
  toast('已新增「' + name + '」，統計數字已更新。');
}

function deleteCustomEntry(id){
  const item = state.custom.find(x => x.id === id);
  if (!item) return;
  if (!confirm('確定刪除這筆自訂資料？此動作無法復原。')) return;
  state.custom = state.custom.filter(x => x.id !== id);
  Object.keys(DB).forEach(k => { if (Array.isArray(DB[k])) DB[k] = DB[k].filter(x => x.id !== id); });
  delete state.collected[id];
  saveState();
  renderStats();
  rebuildSearchIndex();
  renderTab(state.activeTab || 'guide');
  toast('已刪除自訂資料。');
}

function updateCollectCounters(){
  const cc = collectedCount(DB.creatures);
  if ($('#creatureCollected')) $('#creatureCollected').textContent = cc;
  const fc = collectedCount(DB.furniture);
  if ($('#furnitureCollected')) $('#furnitureCollected').textContent = fc;
  if ($('#furnitureBar')) $('#furnitureBar').style.width = (DB.furniture.length ? fc / DB.furniture.length * 100 : 0) + '%';
  const oc = collectedCount(DB.outfits);
  if ($('#outfitCollected')) $('#outfitCollected').textContent = oc;
  if (state.activeTab === 'progress') renderProgress();
}


// ---------- 雜貨鋪 / 成就 ----------
const ACHIEVE_DATA = [
  { name:"烹飪足跡", kind:"足跡分類", cond:"透過生活之路烹飪／染色／寄售等成就階段累積。", reward:"可於足跡手冊查看進度；用於絡米商店與足跡相關兌換。", cat:"足跡手冊", desc:"完成烹飪、探索食譜、髮型／家具染色與寄售等成就可推進此足跡。" },
  { name:"種植足跡", kind:"足跡分類", cond:"透過生活之路耕種、澆水、除草與收穫成就累積。", reward:"可於足跡手冊查看進度；用於絡米商店與足跡相關兌換。", cat:"足跡手冊", desc:"完成耕種、澆水、除草、鮮花與果王／奇異作物相關成就可推進此足跡。" },
  { name:"魚的足跡", kind:"足跡分類", cond:"透過拾光之路釣魚、捐贈魚類與稀有魚成就累積。", reward:"可於足跡手冊查看進度；用於絡米商店與足跡相關兌換。", cat:"足跡手冊", desc:"完成釣魚、捐贈魚種與釣到紅月雷龍等成就可推進此足跡。" },
  { name:"蟲的足跡", kind:"足跡分類", cond:"透過拾光之路捕蟲、捐贈昆蟲與稀有蟲成就累積。", reward:"可於足跡手冊查看進度；用於絡米商店與足跡相關兌換。", cat:"足跡手冊", desc:"完成捕蟲、捐贈昆蟲與捕捉曙鳳蝶等成就可推進此足跡。" },
  { name:"海的足跡", kind:"足跡分類", cond:"透過拾光之路趕海、捐贈趕海生物與稀有海岸生物成就累積。", reward:"可於足跡手冊查看進度；用於絡米商店與足跡相關兌換。", cat:"足跡手冊", desc:"完成趕海、捐贈趕海生物與捕捉深海珊瑚蟹等成就可推進此足跡。" },
  { name:"勞動足跡", kind:"足跡分類", cond:"透過伐木、採礦、挖掘、打撈與消耗力氣等成就累積。", reward:"可於足跡手冊查看進度；用於絡米商店與足跡相關兌換。", cat:"足跡手冊", desc:"完成伐木、敲礦、挖掘、打撈漂流星、捕飛流星與耗力成就可推進此足跡。" },
  { name:"社交足跡", kind:"足跡分類", cond:"透過友呼、拜訪、見面禮、拍照與動作表情等成就累積。", reward:"可於足跡手冊查看進度；用於絡米商店與足跡相關兌換。", cat:"足跡手冊", desc:"完成添加好友、互訪星球、見面禮、禮盒、拍照與表情成就可推進此足跡。" },
  { name:"旅行足跡", kind:"足跡分類", cond:"透過星錨出航、星嶼生物與樹膠等成就累積。", reward:"可於足跡手冊查看進度；用於絡米商店與足跡相關兌換。", cat:"足跡手冊", desc:"完成星海旅行、星嶼魚蟲趕海與樹膠採集等成就可推進此足跡。" },
  { name:"家裝足跡", kind:"足跡分類", cond:"透過打造家具與牆紙／地板裝飾成就累積。", reward:"可於足跡手冊查看進度；用於絡米商店與足跡相關兌換。", cat:"足跡手冊", desc:"完成家具打造與牆紙／地板裝飾成就可推進此足跡。" },
  { name:"房屋足跡", kind:"足跡分類", cond:"透過房屋升級、評分與室內家具數量成就累積。", reward:"可於足跡手冊查看進度；用於絡米商店與足跡相關兌換。", cat:"足跡手冊", desc:"完成喬遷、完美小別墅、房屋評分與家具數量成就可推進此足跡。" },
  { name:"星建足跡", kind:"足跡分類", cond:"透過橋樑斜坡、柵欄與流星雨許願等成就累積。", reward:"可於足跡手冊查看進度；用於絡米商店與足跡相關兌換。", cat:"足跡手冊", desc:"完成星球橋坡佈置、柵欄收集與流星雨許願成就可推進此足跡。" },
  { name:"萬象足跡", kind:"足跡分類", cond:"透過萬象館建造與萬禮館兌換紀念品成就累積。", reward:"可於足跡手冊查看進度；用於絡米商店與足跡相關兌換。", cat:"足跡手冊", desc:"完成萬象館建造與爪爪紀念品兌換成就可推進此足跡。" },
  { name:"購物足跡", kind:"足跡分類", cond:"透過格連商店、農市販售、絡米兌換與沙灘拾取物出售成就累積。", reward:"可於足跡手冊查看進度；用於絡米商店與足跡相關兌換。", cat:"足跡手冊", desc:"完成購物、消費碎錢、農市賣菜與絡米兌換等成就可推進此足跡。" },
  { name:"裝扮足跡", kind:"足跡分類", cond:"透過服裝收集與特等服飾成就累積。", reward:"可於足跡手冊查看進度；用於絡米商店與足跡相關兌換。", cat:"足跡手冊", desc:"完成服裝件數與首次金色特等服裝等成就可推進此足跡。" },
  { name:"星球足跡", kind:"足跡分類", cond:"透過露卡樹、露卡果實、萬象收藏與每日足跡成就累積。", reward:"可於足跡手冊查看進度；用於絡米商店與足跡相關兌換。", cat:"足跡手冊", desc:"完成露卡樹升級、露卡果實、萬象收藏與每日足跡成就可推進此足跡。" },
  { name:"友鄰足跡", kind:"足跡分類", cond:"透過友鄰閒聊、送禮、建房與親密度成就累積。", reward:"可於足跡手冊查看進度；亦可對應友鄰印象兌換用途。", cat:"足跡手冊", desc:"完成友鄰互動、送禮、入住與親密度階段成就可推進此足跡。" },
  { name:"綿朵莉的", kind:"前綴", cond:"友鄰親密度等級 8 級後獲得", reward:"解鎖前綴稱號，可與「蓬鬆鬆摯友」組合顯示", cat:"友鄰親密度", npc:"綿朵莉", desc:"友鄰親密度達 8 級後解鎖之前綴／後綴稱號，可組合成顯示稱號。" },
  { name:"蓬鬆鬆摯友", kind:"後綴", cond:"友鄰親密度等級 8 級後獲得", reward:"解鎖後綴稱號，可與「綿朵莉的」組合顯示", cat:"友鄰親密度", npc:"綿朵莉", desc:"友鄰親密度達 8 級後解鎖之前綴／後綴稱號，可組合成顯示稱號。" },
  { name:"多傑朗的", kind:"前綴", cond:"友鄰親密度等級 8 級後獲得", reward:"解鎖前綴稱號，可與「頭號好運」組合顯示", cat:"友鄰親密度", npc:"多傑朗", desc:"友鄰親密度達 8 級後解鎖之前綴／後綴稱號，可組合成顯示稱號。" },
  { name:"頭號好運", kind:"後綴", cond:"友鄰親密度等級 8 級後獲得", reward:"解鎖後綴稱號，可與「多傑朗的」組合顯示", cat:"友鄰親密度", npc:"多傑朗", desc:"友鄰親密度達 8 級後解鎖之前綴／後綴稱號，可組合成顯示稱號。" },
  { name:"伊佐奇的", kind:"前綴", cond:"友鄰親密度等級 8 級後獲得", reward:"解鎖前綴稱號，可與「心之友」組合顯示", cat:"友鄰親密度", npc:"伊佐奇", desc:"友鄰親密度達 8 級後解鎖之前綴／後綴稱號，可組合成顯示稱號。" },
  { name:"心之友", kind:"後綴", cond:"友鄰親密度等級 8 級後獲得", reward:"解鎖後綴稱號，可與「伊佐奇的」組合顯示", cat:"友鄰親密度", npc:"伊佐奇", desc:"友鄰親密度達 8 級後解鎖之前綴／後綴稱號，可組合成顯示稱號。" },
  { name:"雲果的", kind:"前綴", cond:"友鄰親密度等級 8 級後獲得", reward:"解鎖前綴稱號，可與「瓜朋果友」組合顯示", cat:"友鄰親密度", npc:"雲果", desc:"友鄰親密度達 8 級後解鎖之前綴／後綴稱號，可組合成顯示稱號。" },
  { name:"瓜朋果友", kind:"後綴", cond:"友鄰親密度等級 8 級後獲得", reward:"解鎖後綴稱號，可與「雲果的」組合顯示", cat:"友鄰親密度", npc:"雲果", desc:"友鄰親密度達 8 級後解鎖之前綴／後綴稱號，可組合成顯示稱號。" },
  { name:"幻雪的", kind:"前綴", cond:"友鄰親密度等級 8 級後獲得", reward:"解鎖前綴稱號，可與「預言之星」組合顯示", cat:"友鄰親密度", npc:"幻雪", desc:"友鄰親密度達 8 級後解鎖之前綴／後綴稱號，可組合成顯示稱號。" },
  { name:"預言之星", kind:"後綴", cond:"友鄰親密度等級 8 級後獲得", reward:"解鎖後綴稱號，可與「幻雪的」組合顯示", cat:"友鄰親密度", npc:"幻雪", desc:"友鄰親密度達 8 級後解鎖之前綴／後綴稱號，可組合成顯示稱號。" },
  { name:"薩飛里的", kind:"前綴", cond:"友鄰親密度等級 8 級後獲得", reward:"解鎖前綴稱號，可與「完美風滾草」組合顯示", cat:"友鄰親密度", npc:"薩飛里", desc:"友鄰親密度達 8 級後解鎖之前綴／後綴稱號，可組合成顯示稱號。" },
  { name:"完美風滾草", kind:"後綴", cond:"友鄰親密度等級 8 級後獲得", reward:"解鎖後綴稱號，可與「薩飛里的」組合顯示", cat:"友鄰親密度", npc:"薩飛里", desc:"友鄰親密度達 8 級後解鎖之前綴／後綴稱號，可組合成顯示稱號。" },
  { name:"熱貝爾的", kind:"前綴", cond:"友鄰親密度等級 8 級後獲得", reward:"解鎖前綴稱號，可與「閃亮寶石」組合顯示", cat:"友鄰親密度", npc:"熱貝爾", desc:"友鄰親密度達 8 級後解鎖之前綴／後綴稱號，可組合成顯示稱號。" },
  { name:"閃亮寶石", kind:"後綴", cond:"友鄰親密度等級 8 級後獲得", reward:"解鎖後綴稱號，可與「熱貝爾的」組合顯示", cat:"友鄰親密度", npc:"熱貝爾", desc:"友鄰親密度達 8 級後解鎖之前綴／後綴稱號，可組合成顯示稱號。" },
  { name:"納蕾娜的", kind:"前綴", cond:"友鄰親密度等級 8 級後獲得", reward:"解鎖前綴稱號，可與「幻彩珍珠」組合顯示", cat:"友鄰親密度", npc:"納蕾娜", desc:"友鄰親密度達 8 級後解鎖之前綴／後綴稱號，可組合成顯示稱號。" },
  { name:"幻彩珍珠", kind:"後綴", cond:"友鄰親密度等級 8 級後獲得", reward:"解鎖後綴稱號，可與「納蕾娜的」組合顯示", cat:"友鄰親密度", npc:"納蕾娜", desc:"友鄰親密度達 8 級後解鎖之前綴／後綴稱號，可組合成顯示稱號。" },
  { name:"蠻蠻的", kind:"前綴", cond:"友鄰親密度等級 8 級後獲得", reward:"解鎖前綴稱號，可與「功夫巨星」組合顯示", cat:"友鄰親密度", npc:"蠻蠻", desc:"友鄰親密度達 8 級後解鎖之前綴／後綴稱號，可組合成顯示稱號。" },
  { name:"功夫巨星", kind:"後綴", cond:"友鄰親密度等級 8 級後獲得", reward:"解鎖後綴稱號，可與「蠻蠻的」組合顯示", cat:"友鄰親密度", npc:"蠻蠻", desc:"友鄰親密度達 8 級後解鎖之前綴／後綴稱號，可組合成顯示稱號。" },
  { name:"哈佩諾的", kind:"前綴", cond:"友鄰親密度等級 8 級後獲得", reward:"解鎖前綴稱號，可與「航路夥伴」組合顯示", cat:"友鄰親密度", npc:"哈佩諾", desc:"友鄰親密度達 8 級後解鎖之前綴／後綴稱號，可組合成顯示稱號。" },
  { name:"航路夥伴", kind:"後綴", cond:"友鄰親密度等級 8 級後獲得", reward:"解鎖後綴稱號，可與「哈佩諾的」組合顯示", cat:"友鄰親密度", npc:"哈佩諾", desc:"友鄰親密度達 8 級後解鎖之前綴／後綴稱號，可組合成顯示稱號。" },
  { name:"緹卡的", kind:"前綴", cond:"友鄰親密度等級 8 級後獲得", reward:"解鎖前綴稱號，可與「田野學伴」組合顯示", cat:"友鄰親密度", npc:"緹卡", desc:"友鄰親密度達 8 級後解鎖之前綴／後綴稱號，可組合成顯示稱號。" },
  { name:"田野學伴", kind:"後綴", cond:"友鄰親密度等級 8 級後獲得", reward:"解鎖後綴稱號，可與「緹卡的」組合顯示", cat:"友鄰親密度", npc:"緹卡", desc:"友鄰親密度達 8 級後解鎖之前綴／後綴稱號，可組合成顯示稱號。" },
  { name:"鶴玉的", kind:"前綴", cond:"友鄰親密度等級 8 級後獲得", reward:"解鎖前綴稱號，可與「溫泉知己」組合顯示", cat:"友鄰親密度", npc:"鶴玉", desc:"友鄰親密度達 8 級後解鎖之前綴／後綴稱號，可組合成顯示稱號。" },
  { name:"溫泉知己", kind:"後綴", cond:"友鄰親密度等級 8 級後獲得", reward:"解鎖後綴稱號，可與「鶴玉的」組合顯示", cat:"友鄰親密度", npc:"鶴玉", desc:"友鄰親密度達 8 級後解鎖之前綴／後綴稱號，可組合成顯示稱號。" },
  { name:"食譜供應商", kind:"獨立稱號", cond:"探索更多食譜每（5、10、20、30、40）種獲得", reward:"烹飪足跡・足跡點數 ×100／×200／×300／×300／×300", cat:"生活之路", desc:"生活之路：農耕與烹飪相關階段成就，推進烹飪／種植足跡。" },
  { name:"除草的大師", kind:"獨立稱號", cond:"拾取雜草每（20、70、150、250、400）次獲得", reward:"種植足跡・足跡點數 ×200／×300／×400／×500／×500", cat:"生活之路", desc:"生活之路：農耕與烹飪相關階段成就，推進烹飪／種植足跡。" },
  { name:"髮型的色彩", kind:"獨立稱號", cond:"為頭髮染色每（10、20、50、100、300）次獲得", reward:"烹飪足跡・足跡點數 ×200／×200／×300／×300／×400", cat:"生活之路", desc:"生活之路：農耕與烹飪相關階段成就，推進烹飪／種植足跡。" },
  { name:"好吃到炫目", kind:"獨立稱號", cond:"烹飪出金色特等品質菜餚每（1）次獲得", reward:"烹飪足跡・足跡點數 ×500", cat:"生活之路", desc:"生活之路：農耕與烹飪相關階段成就，推進烹飪／種植足跡。" },
  { name:"花朵種植家", kind:"獨立稱號", cond:"種下更多鮮花種子每（10、50、100、300、500）次獲得", reward:"種植足跡・足跡點數 ×200／×300／×400／×500／×500", cat:"生活之路", desc:"生活之路：農耕與烹飪相關階段成就，推進烹飪／種植足跡。" },
  { name:"寄售櫃出售", kind:"獨立稱號", cond:"寄售櫃賣出道具每（3、10、20）次獲得", reward:"烹飪足跡・足跡點數 ×200／×200／×300", cat:"生活之路", desc:"生活之路：農耕與烹飪相關階段成就，推進烹飪／種植足跡。" },
  { name:"家具的色彩", kind:"獨立稱號", cond:"為家具染色每（10、20、50）次獲得", reward:"烹飪足跡・足跡點數 ×200／×200／×300", cat:"生活之路", desc:"生活之路：農耕與烹飪相關階段成就，推進烹飪／種植足跡。" },
  { name:"夢幻果實王", kind:"獨立稱號", cond:"收穫夢幻果王每（1）次獲得", reward:"種植足跡・足跡點數 ×1,000", cat:"生活之路", desc:"生活之路：農耕與烹飪相關階段成就，推進烹飪／種植足跡。" },
  { name:"奇異種植家", kind:"獨立稱號", cond:"收穫奇異的作物每（1、10、30）次獲得", reward:"種植足跡・足跡點數 ×200／×300／×400", cat:"生活之路", desc:"生活之路：農耕與烹飪相關階段成就，推進烹飪／種植足跡。" },
  { name:"燃燒的爐灶", kind:"獨立稱號", cond:"獲得菜餚每（15、40、80、150、250）道獲得", reward:"烹飪足跡・足跡點數 ×200／×300／×300／×300／×500", cat:"生活之路", desc:"生活之路：農耕與烹飪相關階段成就，推進烹飪／種植足跡。" },
  { name:"植物的渴望", kind:"獨立稱號", cond:"使用灑水桶澆水每（20、40、80、160、300）次獲得", reward:"種植足跡・足跡點數 ×200／×300／×300／×500／×500", cat:"生活之路", desc:"生活之路：農耕與烹飪相關階段成就，推進烹飪／種植足跡。" },
  { name:"作物耕種家", kind:"獨立稱號", cond:"耕種田地並種下作物每（20、60、150、300、450）次獲得", reward:"種植足跡・足跡點數 ×200／×200／×300／×300／×400", cat:"生活之路", desc:"生活之路：農耕與烹飪相關階段成就，推進烹飪／種植足跡。" },
  { name:"捕蟲的大師", kind:"獨立稱號", cond:"在星球上捕捉昆蟲每（25、50、100、200、350）次獲得", reward:"蟲的足跡・足跡點數 ×200／×300／×400／×500／×500", cat:"拾光之路", desc:"拾光之路：釣魚、捕蟲、趕海與採集勞動，推進魚／蟲／海／勞動足跡。" },
  { name:"捕獲紅月雷龍", kind:"獨立稱號", cond:"釣到「紅月雷龍」每（1）次獲得", reward:"魚的足跡・足跡點數 ×1,000", cat:"拾光之路", desc:"拾光之路：釣魚、捕蟲、趕海與採集勞動，推進魚／蟲／海／勞動足跡。" },
  { name:"捕獲曙鳳蝶", kind:"獨立稱號", cond:"在星球上捕捉「曙鳳蝶」每（1）次獲得", reward:"蟲的足跡・足跡點數 ×1,000", cat:"拾光之路", desc:"拾光之路：釣魚、捕蟲、趕海與採集勞動，推進魚／蟲／海／勞動足跡。" },
  { name:"捕捉深海珊瑚蟹", kind:"獨立稱號", cond:"趕海捕捉到「深海珊瑚蟹」每（1）次獲得", reward:"海的足跡・足跡點數 ×1,000", cat:"拾光之路", desc:"拾光之路：釣魚、捕蟲、趕海與採集勞動，推進魚／蟲／海／勞動足跡。" },
  { name:"採礦的大師", kind:"獨立稱號", cond:"用鎬斧敲礦獲得礦石每（15、30、80、160、300）次獲得", reward:"勞動足跡・足跡點數 ×100／×200／×300／×400／×500", cat:"拾光之路", desc:"拾光之路：釣魚、捕蟲、趕海與採集勞動，推進魚／蟲／海／勞動足跡。" },
  { name:"釣魚的大師", kind:"獨立稱號", cond:"在星球上釣魚每（25、50、100、200、350）次獲得", reward:"魚的足跡・足跡點數 ×200／×300／×300／×500／×500", cat:"拾光之路", desc:"拾光之路：釣魚、捕蟲、趕海與採集勞動，推進魚／蟲／海／勞動足跡。" },
  { name:"伐木的大師", kind:"獨立稱號", cond:"在星球上伐木每（25、50、100、200、300）次獲得", reward:"勞動足跡・足跡點數 ×100／×200／×300／×400／×500", cat:"拾光之路", desc:"拾光之路：釣魚、捕蟲、趕海與採集勞動，推進魚／蟲／海／勞動足跡。" },
  { name:"飛流星捕手", kind:"獨立稱號", cond:"用捕蟲網捕獲飛流星每（6、12、24）次獲得", reward:"勞動足跡・足跡點數 ×100／×200／×300", cat:"拾光之路", desc:"拾光之路：釣魚、捕蟲、趕海與採集勞動，推進魚／蟲／海／勞動足跡。" },
  { name:"趕海的大師", kind:"獨立稱號", cond:"趕海獲得趕海生物每（25、50、100、200、350）次獲得", reward:"海的足跡・足跡點數 ×200／×300／×400／×500／×500", cat:"拾光之路", desc:"拾光之路：釣魚、捕蟲、趕海與採集勞動，推進魚／蟲／海／勞動足跡。" },
  { name:"趕海生物收藏家", kind:"獨立稱號", cond:"捐贈趕海生物每（5、10、15、20、25）次獲得", reward:"海的足跡・足跡點數 ×200／×300／×400／×500／×500", cat:"拾光之路", desc:"拾光之路：釣魚、捕蟲、趕海與採集勞動，推進魚／蟲／海／勞動足跡。" },
  { name:"昆蟲收藏家", kind:"獨立稱號", cond:"捐贈昆蟲每（10、15、20、25、30）次獲得", reward:"蟲的足跡・足跡點數 ×200／×300／×300／×500／×500", cat:"拾光之路", desc:"拾光之路：釣魚、捕蟲、趕海與採集勞動，推進魚／蟲／海／勞動足跡。" },
  { name:"漂流打撈員", kind:"獨立稱號", cond:"打撈海邊的漂流星每（2、10、20）次獲得", reward:"勞動足跡・足跡點數 ×100／×200／×300", cat:"拾光之路", desc:"拾光之路：釣魚、捕蟲、趕海與採集勞動，推進魚／蟲／海／勞動足跡。" },
  { name:"挖掘的大師", kind:"獨立稱號", cond:"用鏟子挖掘獲得物品每（10、20、30、40、50）次獲得", reward:"勞動足跡・足跡點數 ×100／×200／×300／×400／×500", cat:"拾光之路", desc:"拾光之路：釣魚、捕蟲、趕海與採集勞動，推進魚／蟲／海／勞動足跡。" },
  { name:"辛勤的大師", kind:"獨立稱號", cond:"消耗力氣每（50、200、500、1000、1500）點獲得", reward:"勞動足跡・足跡點數 ×100／×200／×300／×300／×500", cat:"拾光之路", desc:"拾光之路：釣魚、捕蟲、趕海與採集勞動，推進魚／蟲／海／勞動足跡。" },
  { name:"魚的收藏家", kind:"獨立稱號", cond:"捐贈魚類每（15、30、45、60、75）次獲得", reward:"魚的足跡・足跡點數 ×200／×300／×400／×500／×500", cat:"拾光之路", desc:"拾光之路：釣魚、捕蟲、趕海與採集勞動，推進魚／蟲／海／勞動足跡。" },
  { name:"「野咖啡」訪客", kind:"獨立稱號", cond:"進入「野咖啡」咖啡館每（1）次獲得", reward:"社交足跡・足跡點數 ×200", cat:"外出之路", desc:"外出之路：星海旅行與社交，推進旅行／社交足跡。" },
  { name:"拜訪的心意", kind:"獨立稱號", cond:"為星空好友留下友情驚喜禮盒每（3、15、30）次獲得", reward:"社交足跡・足跡點數 ×200／×200／×300", cat:"外出之路", desc:"外出之路：星海旅行與社交，推進旅行／社交足跡。" },
  { name:"好奇反應客", kind:"獨立稱號", cond:"學會更多動作表情每（8、12、16）種獲得", reward:"社交足跡・足跡點數 ×200／×200／×300", cat:"外出之路", desc:"外出之路：星海旅行與社交，推進旅行／社交足跡。" },
  { name:"奇遇海生物", kind:"獨立稱號", cond:"捕獲星嶼的趕海生物每（15、30、50、100、200）次獲得", reward:"旅行足跡・足跡點數 ×100／×200／×200／×300／×300", cat:"外出之路", desc:"外出之路：星海旅行與社交，推進旅行／社交足跡。" },
  { name:"奇遇星嶼蟲", kind:"獨立稱號", cond:"捕捉星嶼的昆蟲每（15、30、50、100、200）次獲得", reward:"旅行足跡・足跡點數 ×100／×200／×200／×300／×300", cat:"外出之路", desc:"外出之路：星海旅行與社交，推進旅行／社交足跡。" },
  { name:"奇遇星嶼魚", kind:"獨立稱號", cond:"釣上星嶼的魚每（15、30、50、100、200）次獲得", reward:"旅行足跡・足跡點數 ×100／×200／×300／×300／×300", cat:"外出之路", desc:"外出之路：星海旅行與社交，推進旅行／社交足跡。" },
  { name:"群星的訪客", kind:"獨立稱號", cond:"友人到訪星球每（1）次獲得", reward:"社交足跡・足跡點數 ×200", cat:"外出之路", desc:"外出之路：星海旅行與社交，推進旅行／社交足跡。" },
  { name:"攝影的大師", kind:"獨立稱號", cond:"拍攝照片每（5、25、50）次獲得", reward:"社交足跡・足跡點數 ×200／×300／×300", cat:"外出之路", desc:"外出之路：星海旅行與社交，推進旅行／社交足跡。" },
  { name:"樹膠拾遺者", kind:"獨立稱號", cond:"獲得樹膠每（5、20、40、70、130）次獲得", reward:"旅行足跡・足跡點數 ×100／×200／×300／×300／×300", cat:"外出之路", desc:"外出之路：星海旅行與社交，推進旅行／社交足跡。" },
  { name:"穩定的星錨", kind:"獨立稱號", cond:"使用星錨星海旅行每（2、5、10、20、30）次獲得", reward:"旅行足跡・足跡點數 ×200／×300／×300／×400／×400", cat:"外出之路", desc:"外出之路：星海旅行與社交，推進旅行／社交足跡。" },
  { name:"西薇的手氣", kind:"獨立稱號", cond:"參與禮帽魔術大轉盤每（10、50、100）次獲得", reward:"社交足跡・足跡點數 ×100／×300／×300", cat:"外出之路", desc:"外出之路：星海旅行與社交，推進旅行／社交足跡。" },
  { name:"鮮花贈友人", kind:"獨立稱號", cond:"贈送花卉每（2、10、20）次獲得", reward:"社交足跡・足跡點數 ×200／×200／×300", cat:"外出之路", desc:"外出之路：星海旅行與社交，推進旅行／社交足跡。" },
  { name:"星空的友呼", kind:"獨立稱號", cond:"前往友人的星球每（1）次獲得", reward:"社交足跡・足跡點數 ×200", cat:"外出之路", desc:"外出之路：星海旅行與社交，推進旅行／社交足跡。" },
  { name:"友呼遠方來", kind:"獨立稱號", cond:"在友呼中添加好友每（1、3、5）位獲得", reward:"社交足跡・足跡點數 ×200／×300／×500", cat:"外出之路", desc:"外出之路：星海旅行與社交，推進旅行／社交足跡。" },
  { name:"遇見特等蟲", kind:"獨立稱號", cond:"捕捉星嶼金色特等品質的蟲每（1）次獲得", reward:"旅行足跡・足跡點數 ×800", cat:"外出之路", desc:"外出之路：星海旅行與社交，推進旅行／社交足跡。" },
  { name:"遇見特等海", kind:"獨立稱號", cond:"捕獲星嶼金色特等品質的趕海生物每（1）次獲得", reward:"旅行足跡・足跡點數 ×800", cat:"外出之路", desc:"外出之路：星海旅行與社交，推進旅行／社交足跡。" },
  { name:"遇見特等魚", kind:"獨立稱號", cond:"釣起星嶼金色特等品質的魚每（1）次獲得", reward:"旅行足跡・足跡點數 ×800", cat:"外出之路", desc:"外出之路：星海旅行與社交，推進旅行／社交足跡。" },
  { name:"招待的心意", kind:"獨立稱號", cond:"上架見面禮每（3、6、15）次獲得", reward:"社交足跡・足跡點數 ×200／×200／×300", cat:"外出之路", desc:"外出之路：星海旅行與社交，推進旅行／社交足跡。" },
  { name:"真摯的友誼", kind:"獨立稱號", cond:"與其他人結為摯友每（1、3、5）位獲得", reward:"社交足跡・足跡點數 ×200／×200／×200", cat:"外出之路", desc:"外出之路：星海旅行與社交，推進旅行／社交足跡。" },
  { name:"創想的大師", kind:"獨立稱號", cond:"打造家具每（5、10、20、30、40）件獲得", reward:"家裝足跡・足跡點數 ×200／×200／×300／×300／×400", cat:"星建之路", desc:"星建之路：房屋與星球佈置，推進家裝／房屋／星建／萬象足跡。" },
  { name:"地板的藝術", kind:"獨立稱號", cond:"裝飾地板類家具每（5）次獲得", reward:"家裝足跡・足跡點數 ×200", cat:"星建之路", desc:"星建之路：房屋與星球佈置，推進家裝／房屋／星建／萬象足跡。" },
  { name:"家具收藏家", kind:"獨立稱號", cond:"家中家具數量每（10、20、30）件獲得", reward:"房屋足跡・足跡點數 ×100／×200／×300", cat:"星建之路", desc:"星建之路：房屋與星球佈置，推進家裝／房屋／星建／萬象足跡。" },
  { name:"家裝之星", kind:"獨立稱號", cond:"房屋評分每達到（380、480、580）獲得", reward:"房屋足跡・足跡點數 ×100／×200／×300", cat:"星建之路", desc:"星建之路：房屋與星球佈置，推進家裝／房屋／星建／萬象足跡。" },
  { name:"祈願流星雨", kind:"獨立稱號", cond:"和友鄰觀賞第一次流星雨並許下願望每（1）次獲得", reward:"星建足跡・足跡點數 ×300", cat:"星建之路", desc:"星建之路：房屋與星球佈置，推進家裝／房屋／星建／萬象足跡。" },
  { name:"牆紙的藝術", kind:"獨立稱號", cond:"裝飾牆紙類家具每（5）次獲得", reward:"家裝足跡・足跡點數 ×200", cat:"星建之路", desc:"星建之路：房屋與星球佈置，推進家裝／房屋／星建／萬象足跡。" },
  { name:"喬遷新房屋", kind:"獨立稱號", cond:"第一次升級房屋每（1）次獲得", reward:"房屋足跡・足跡點數 ×300", cat:"星建之路", desc:"星建之路：房屋與星球佈置，推進家裝／房屋／星建／萬象足跡。" },
  { name:"橋塹規劃師", kind:"獨立稱號", cond:"在星球裝飾橋樑或斜坡每（3、7、12）次獲得", reward:"星建足跡・足跡點數 ×200／×300／×300", cat:"星建之路", desc:"星建之路：房屋與星球佈置，推進家裝／房屋／星建／萬象足跡。" },
  { name:"完美的家園", kind:"獨立稱號", cond:"將居住房屋建造為完美小別墅每（1）次獲得", reward:"房屋足跡・足跡點數 ×300", cat:"星建之路", desc:"星建之路：房屋與星球佈置，推進家裝／房屋／星建／萬象足跡。" },
  { name:"萬象建築師", kind:"獨立稱號", cond:"建造完成萬象館每（1）次獲得", reward:"萬象足跡・足跡點數 ×300", cat:"星建之路", desc:"星建之路：房屋與星球佈置，推進家裝／房屋／星建／萬象足跡。" },
  { name:"柵欄規劃師", kind:"獨立稱號", cond:"收集更多柵欄每（50）個獲得", reward:"星建足跡・足跡點數 ×200", cat:"星建之路", desc:"星建之路：房屋與星球佈置，推進家裝／房屋／星建／萬象足跡。" },
  { name:"爪爪的紀念", kind:"獨立稱號", cond:"在萬禮館兌換紀念品每（5、20、50）次獲得", reward:"萬象足跡・足跡點數 ×300／×300／×400", cat:"星建之路", desc:"星建之路：房屋與星球佈置，推進家裝／房屋／星建／萬象足跡。" },
  { name:"農市操盤手", kind:"獨立稱號", cond:"在其他星球出售作物每（200、500、1000）次獲得", reward:"購物足跡・足跡點數 ×200／×300／×400", cat:"星球之路", desc:"星球之路：商店、收藏與露卡樹，推進購物／星球／裝扮足跡。" },
  { name:"穿搭愛好者", kind:"獨立稱號", cond:"擁有服裝數量每達到（5、10、20、30、50）件獲得", reward:"裝扮足跡・足跡點數 ×200／×300／×300／×300／×400", cat:"星球之路", desc:"星球之路：商店、收藏與露卡樹，推進購物／星球／裝扮足跡。" },
  { name:"瘋狂絡米購", kind:"獨立稱號", cond:"兌換絡米商品每（3、20、50）次獲得", reward:"購物足跡・足跡點數 ×100／×200／×300", cat:"星球之路", desc:"星球之路：商店、收藏與露卡樹，推進購物／星球／裝扮足跡。" },
  { name:"格連的老主顧", kind:"獨立稱號", cond:"在格連的商店購物每（10、30、50、100、200）次獲得", reward:"購物足跡・足跡點數 ×100／×200／×300／×400／×500", cat:"星球之路", desc:"星球之路：商店、收藏與露卡樹，推進購物／星球／裝扮足跡。" },
  { name:"恐龍的重現", kind:"獨立稱號", cond:"穿上「棲夢恐龍睡衣」每（1）次獲得", reward:"裝扮足跡・足跡點數 ×300", cat:"星球之路", desc:"星球之路：商店、收藏與露卡樹，推進購物／星球／裝扮足跡。" },
  { name:"露卡改造家", kind:"獨立稱號", cond:"收集「露卡」果實每（2、4、6）個獲得", reward:"星球足跡・足跡點數 ×100／×200／×300", cat:"星球之路", desc:"星球之路：商店、收藏與露卡樹，推進購物／星球／裝扮足跡。" },
  { name:"冒煙的計算器", kind:"獨立稱號", cond:"在格連商店花費碎錢每（400、2000、4000、8000、18000）獲得", reward:"購物足跡・足跡點數 ×100／×200／×300／×500／×500", cat:"星球之路", desc:"星球之路：商店、收藏與露卡樹，推進購物／星球／裝扮足跡。" },
  { name:"每日熱心人", kind:"獨立稱號", cond:"完成當季每日足跡每（3、15、50）次獲得", reward:"星球足跡・足跡點數 ×200／×200／×400", cat:"星球之路", desc:"星球之路：商店、收藏與露卡樹，推進購物／星球／裝扮足跡。" },
  { name:"奇蹟搭配師", kind:"獨立稱號", cond:"第一次擁有金色特等品質服裝每（1）次獲得", reward:"裝扮足跡・足跡點數 ×500", cat:"星球之路", desc:"星球之路：商店、收藏與露卡樹，推進購物／星球／裝扮足跡。" },
  { name:"沙灘美化師", kind:"獨立稱號", cond:"出售沙灘拾取物每（10、40、80、160、250）次獲得", reward:"購物足跡・足跡點數 ×100／×200／×300／×400／×500", cat:"星球之路", desc:"星球之路：商店、收藏與露卡樹，推進購物／星球／裝扮足跡。" },
  { name:"萬象收藏家", kind:"獨立稱號", cond:"萬象收藏每達到（30、50、100）獲得", reward:"星球足跡・足跡點數 ×200／×300／×400", cat:"星球之路", desc:"星球之路：商店、收藏與露卡樹，推進購物／星球／裝扮足跡。" },
  { name:"養成露卡樹", kind:"獨立稱號", cond:"露卡樹升級至十五級每（1）次獲得", reward:"星球足跡・足跡點數 ×500", cat:"星球之路", desc:"星球之路：商店、收藏與露卡樹，推進購物／星球／裝扮足跡。" },
  { name:"創想的饋贈", kind:"獨立稱號", cond:"在友鄰交互事件中獲得創想卡每（10）次獲得", reward:"友鄰足跡・足跡點數 ×300", cat:"友鄰之路", desc:"友鄰之路：友鄰互動與親密度，推進友鄰足跡。" },
  { name:"廣廈千萬間", kind:"獨立稱號", cond:"為定居友鄰升級房屋每（2、3、4、5、6）次獲得", reward:"友鄰足跡・足跡點數 ×300／×300／×300／×300／×300", cat:"友鄰之路", desc:"友鄰之路：友鄰互動與親密度，推進友鄰足跡。" },
  { name:"親密的友鄰", kind:"獨立稱號", cond:"提升與友鄰的親密度每（1、2、3、4、6）次獲得", reward:"友鄰足跡・足跡點數 ×200／×300／×300／×300／×300", cat:"友鄰之路", desc:"友鄰之路：友鄰互動與親密度，推進友鄰足跡。" },
  { name:"熱鬧的星街", kind:"獨立稱號", cond:"迎接入住的友鄰每（3、4、6）位獲得", reward:"友鄰足跡・足跡點數 ×100／×300／×300", cat:"友鄰之路", desc:"友鄰之路：友鄰互動與親密度，推進友鄰足跡。" },
  { name:"星嶼的邂逅", kind:"獨立稱號", cond:"在星海中偶遇友鄰每（5、10、20）次獲得", reward:"友鄰足跡・足跡點數 ×200／×300／×400", cat:"友鄰之路", desc:"友鄰之路：友鄰互動與親密度，推進友鄰足跡。" },
  { name:"友鄰的安居", kind:"獨立稱號", cond:"為定居友鄰建造房屋每（2、3、4、5、6）次獲得", reward:"友鄰足跡・足跡點數 ×200／×200／×200／×200／×200", cat:"友鄰之路", desc:"友鄰之路：友鄰互動與親密度，推進友鄰足跡。" },
  { name:"友善的鄰居", kind:"獨立稱號", cond:"與友鄰閒聊每（20、50、100、150、200）次獲得", reward:"友鄰足跡・足跡點數 ×100／×200／×300／×300／×400", cat:"友鄰之路", desc:"友鄰之路：友鄰互動與親密度，推進友鄰足跡。" },
  { name:"贈禮的大師", kind:"獨立稱號", cond:"對友鄰贈送禮物每（2、5、10、20、30）次獲得", reward:"友鄰足跡・足跡點數 ×100／×200／×300／×300／×300", cat:"友鄰之路", desc:"友鄰之路：友鄰互動與親密度，推進友鄰足跡。" },
  { name:"同好的肯定", kind:"獨立稱號", cond:"在小街角主題活動中被他人點讚", reward:"其他成就・獎勵以遊戲內為準", cat:"其他成就", desc:"活動或特殊條件成就。" }
];
function renderShops(){
  if (!VIEW.shops) VIEW.shops = { sub: 'buy' };
  const sub = VIEW.shops.sub || 'buy';
  document.querySelectorAll('#shopSubtabs .subtab').forEach(function(b){
    const v = b.getAttribute('data-shop-sub') || '';
    b.classList.toggle('active', v === sub);
  });
  const buy = document.getElementById('shopBuyPanel');
  const sell = document.getElementById('shopSellPanel');
  if (buy) {
    if (sub === 'buy') {
      buy.hidden = false;
      buy.removeAttribute('hidden');
      buy.style.display = '';
    } else {
      buy.hidden = true;
      buy.setAttribute('hidden', '');
      buy.style.display = 'none';
    }
  }
  if (sell) {
    if (sub === 'sell') {
      sell.hidden = false;
      sell.removeAttribute('hidden');
      sell.style.display = '';
    } else {
      sell.hidden = true;
      sell.setAttribute('hidden', '');
      sell.style.display = 'none';
    }
  }
}
function jumpToShopSellProfit(){
  try {
    if (!VIEW.shops) VIEW.shops = { sub: 'sell' };
    VIEW.shops.sub = 'sell';
    if (typeof switchTab === 'function') switchTab('shops', true, true);
    else if (typeof renderTab === 'function') renderTab('shops');
    if (typeof renderShops === 'function') renderShops();
    setTimeout(function(){
      const el = document.getElementById('cooking-profit-guide');
      if (el) {
        const y = el.getBoundingClientRect().top + window.pageYOffset - 90;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }, 80);
  } catch (e) { console.error(e); }
}
function jumpToRecipesFromShop(){
  try {
    if (typeof switchTab === 'function') switchTab('recipes', true, true);
    else if (typeof renderTab === 'function') renderTab('recipes');
    setTimeout(function(){
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 60);
  } catch (e) { console.error(e); }
}

// ---------- 桃逛星嶼（星海小島出發對照） ----------

/* ISLET_DATA moved to external js */

DB.islets = (window.ISLET_DATA||[]).map(d => Object.assign({ type:'islet' }, d));
VIEW.islets = VIEW.islets || { q:'', galaxy:'taffa' };

function isletCardHTML(it){
  const collected = !!(state.collected && state.collected[it.id]);
  const isEncounter = /邂逅|NPC 偶遇|偶遇島/.test((it.reward||'') + (it.eco||'') + (it.note||'') + (it.name||''));
  const npcBtn = isEncounter ? '<button class="mini-btn" type="button" data-tab="gifts">💌 跳轉 NPC</button>' : '';
  const val = function(v, fallback){
    if (v == null || v === '' || String(v) === 'null' || String(v) === 'undefined') return fallback || '—';
    return v;
  };
  const isSnow = (it.galaxy === 'snow');
  const snowBanner = isSnow
    ? '<div style="margin:-4px 0 10px;padding:8px 12px;border-radius:12px;background:linear-gradient(90deg,#e0f2fe,#dbeafe,#ede9fe);border:1px solid #93c5fd;font-size:12px;font-weight:800;color:#1e3a8a;">❄️ 沐雪季 · 禾夏 H84 區' + (it.open ? '　｜　開放：' + esc(it.open) : '') + '</div>'
    : '';
  const openBadge = (isSnow && it.open)
    ? '<span class="tag blue" style="margin-left:6px">開放：' + esc(it.open) + '</span>'
    : '';
  return '<article class="card islet-card' + (collected ? ' collected' : '') + (isSnow ? ' snow-islet' : '') + '" data-id="' + esc(it.id) + '">' +
    snowBanner +
    '<h3>【星嶼｜' + esc(val(it.no, '??')) + ' ' + esc(val(it.name, '未命名星嶼')) + '】' + openBadge + '</h3>' +
    '<div class="kv"><span>類型與獎勵</span><b>' + esc(val(it.reward, '—')) + '</b></div>' +
    '<div class="kv"><span>是否有解謎機關</span><b>' + esc(val(it.puzzle, '無')) + '</b></div>' +
    '<div class="desc"><b>攻略（機關位置 / NPC 任務）：</b><br>' + esc(val(it.guide, '—')) + '</div>' +
    '<div class="kv"><span>生態分類</span><b>' + esc(val(it.eco, '—')) + '</b></div>' +
    '<div class="kv"><span>特產</span><b>' + esc(val(it.produce, '—')) + '</b></div>' +
    '<div class="kv"><span>備註</span><b>' + esc(val(it.note, '—')) + '</b></div>' +
    '<div class="card-actions">' +
      '<button class="mini-btn" type="button" data-collect="' + esc(it.id) + '">' + (collected ? '✓ 已探索' : '✓ 標記已探索') + '</button>' +
      npcBtn +
    '</div></article>';
}

function renderIslets(){
  try {
    // 確保外部 islands.js 資料已同步
    if (window.ISLET_DATA && window.ISLET_DATA.length) {
      DB.islets = window.ISLET_DATA.map(function(d){ return Object.assign({ type:'islet' }, d); });
    } else if (!DB.islets) {
      DB.islets = [];
    }
    const v = VIEW.islets || { q:'', galaxy:'taffa' };
    const galaxy = v.galaxy || 'taffa';
    $$('#isletGalaxyTabs .subtab').forEach(b => b.classList.toggle('active', b.dataset.isletGalaxy === galaxy));
    const panelT = $('#isletPanelTaffa');
    const panelH = $('#isletPanelHexia');
    const panelS = $('#isletPanelSnow');
    if (panelT) panelT.hidden = galaxy !== 'taffa';
    if (panelH) panelH.hidden = galaxy !== 'hexia';
    if (panelS) panelS.hidden = galaxy !== 'snow';

    const q = (v.q || (($('#isletSearch')||{}).value) || '').trim().toLowerCase();
    v.q = q;
    let list = (DB.islets || []).filter(it => it.galaxy === galaxy);
    if (q) {
      list = list.filter(it => ((it.name||'') + (it.reward||'') + (it.guide||'') + (it.eco||'') + (it.produce||'') + (it.note||'') + (it.no||'') + (it.puzzle||'')).toLowerCase().includes(q));
    }
    if ($('#isletCount')) $('#isletCount').textContent = list.length;

    const warnTaffa = '<div class="islet-warn">塔法必留稀有魚：在塔法河流與山地湖泊釣到的金色魚類「<a href="#" class="wiki-jump" data-wiki-name="巨骨舌魚">巨骨舌魚</a>」與「<a href="#" class="wiki-jump" data-wiki-name="鱷雀鱔">鱷雀鱔</a>」務必各保留至少 1 隻在倉庫，避免後續友鄰好感任務卡關。</div>';
    const warnHexia = '<div class="islet-warn">禾夏必留稀有魚：禾夏（如湖心嶼）時釣到的限定魚類「<a href="#" class="wiki-jump" data-wiki-name="三色錦鯉">三色錦鯉</a>」務必要留下來，因為「伊佐奇」的好感任務需要提交一隻才能完成。</div>';
    const warnSnow = '<div class="islet-warn">❄️ 沐雪季（禾夏 H84 區）限定星嶼：請攜帶趕海／釣魚／敲礦擅長友鄰，並優先採集三色冰凌花、迎客松種子與杉樹等季節特產。</div>';
    const grid = '<div class="grid">' + (list.map(isletCardHTML).join('') || emptyBox('沒有符合的星嶼。')) + '</div>';

    if (galaxy === 'taffa' && panelT) {
      panelT.innerHTML = warnTaffa + grid;
      staggerCards(panelT.querySelector('.grid'));
    }
    if (galaxy === 'hexia' && panelH) {
      panelH.innerHTML = warnHexia + grid;
      staggerCards(panelH.querySelector('.grid'));
    }
    if (galaxy === 'snow' && panelS) {
      panelS.innerHTML = warnSnow + grid;
      staggerCards(panelS.querySelector('.grid'));
    }
  } catch (e) { console.error(e); }
}


VIEW.achievements = VIEW.achievements || { kind: '全部', q: '' };
function renderAchievements(){
  const v = VIEW.achievements || { kind: '全部', cat: '全部', q: '' };
  VIEW.achievements = v;
  const q = ((($('#achieveSearch')||{}).value) || v.q || '').trim().toLowerCase();
  v.q = q;
  let list = (typeof ACHIEVE_DATA !== 'undefined' ? ACHIEVE_DATA : []).slice();
  if (v.kind && v.kind !== '全部') list = list.filter(function(a){ return (a.kind || '') === v.kind; });
  if (v.cat && v.cat !== '全部') list = list.filter(function(a){ return (a.cat || '') === v.cat || (a.kind || '') === v.cat; });
  if (q) {
    list = list.filter(function(a){
      return (a.name + (a.kind||'') + (a.cond||'') + (a.reward||'') + (a.cat||'') + (a.npc||'') + (a.desc||'')).toLowerCase().indexOf(q) >= 0;
    });
  }
  document.querySelectorAll('#achieveKindChips .chip').forEach(function(b){
    const k = b.getAttribute('data-achieve-kind') || '';
    b.classList.toggle('active', k === (v.kind || '全部') && (!v.cat || v.cat === '全部'));
  });
  document.querySelectorAll('#achieveCatChips .chip').forEach(function(b){
    const c = b.getAttribute('data-achieve-cat') || '';
    b.classList.toggle('active', c === (v.cat || '全部'));
  });
  if ($('#achieveCount')) $('#achieveCount').textContent = list.length;
  if ($('#achieveGrid')) {
    $('#achieveGrid').innerHTML = list.map(function(a){
      const tags = [];
      if (a.cat) tags.push('<button type="button" class="tag achieve-tag" data-achieve-filter-cat="' + esc(a.cat) + '">' + esc(a.cat) + '</button>');
      if (a.kind) tags.push('<button type="button" class="tag blue achieve-tag" data-achieve-filter-kind="' + esc(a.kind) + '">' + esc(a.kind) + '</button>');
      if (a.npc) tags.push('<button type="button" class="tag gold achieve-tag" data-achieve-npc="' + esc(a.npc) + '">' + esc(a.npc) + '</button>');
      if (a.reward && a.reward !== '待補充' && a.reward.indexOf('足跡') >= 0) {
        const rtag = a.reward.split('・')[0];
        if (rtag) tags.push('<button type="button" class="tag achieve-tag" data-achieve-filter-q="' + esc(rtag) + '">' + esc(rtag) + '</button>');
      }
      const cond = a.cond || '待補充';
      const reward = a.reward || '待補充';
      const desc = a.desc || '';
      return '<article class="card achieve-card">' +
        '<h3>🎫 ' + esc(a.name) + '</h3>' +
        '<div class="tags">' + tags.join('') + '</div>' +
        '<div class="kv achieve-kv"><span>' + ((typeof t==='function')?t('card.cond'):'取得條件') + '</span><b>' + esc(cond) + '</b></div>' +
        '<div class="kv achieve-kv"><span>' + ((typeof t==='function')?t('card.reward'):'獎勵') + '</span><b>' + esc(reward) + '</b></div>' +
        (desc ? '<div class="desc achieve-desc">' + esc(desc) + '</div>' : '') +
        '</article>';
    }).join('') || emptyBox('沒有符合的成就／稱號。');
  }
}



function bindEvents(){
  // Daily checklist: use change event so mobile touch sees the new checked state
  document.addEventListener('change', function(e){
    const t = e.target;
    if (t && t.matches && t.matches('input[type="checkbox"][data-daily]')){
      onDailyCheckboxChange(t);
      return;
    }
    // Catalog collect checkboxes — sync localStorage + progress page
    if (t && t.matches && t.matches('input.collect[data-collect], input[type="checkbox"][data-collect]')){
      const id = t.getAttribute('data-collect');
      if (!id) return;
      if (typeof toggleCollected === 'function') toggleCollected(id, !!t.checked);
      const card = t.closest('.card');
      if (card) card.classList.toggle('collected', !!t.checked);
      // Live refresh progress counters if progress view is open or exists
      if (typeof renderProgress === 'function') {
        try { renderProgress(); } catch (_) {}
      }
      // Refresh tab-local collected counters without full re-render
      try {
        if (state.activeTab === 'creatures' && typeof renderCreatureFilters === 'function') renderCreatureFilters();
        if (state.activeTab === 'furniture' && typeof renderFurnitureFilters === 'function') renderFurnitureFilters();
        if (state.activeTab === 'outfits' && typeof renderOutfits === 'function') {
          const oc = document.getElementById('outfitCollected');
          if (oc && DB.outfits) oc.textContent = (DB.outfits||[]).filter(function(o){ return state.collected && state.collected[o.id]; }).length;
        }
        if (state.activeTab === 'plants') {
          // crop/flower/tree counters update on next renderPlants if needed
        }
      } catch (_) {}
      return;
    }
  }, true);

  // Close daily complete modal
  document.addEventListener('click', function(e){
    const closeBtn = e.target.closest && e.target.closest('#dailyCompleteCloseBtn');
    if (closeBtn){
      e.preventDefault();
      hideDailyCompleteModal();
      return;
    }
    const modal = document.getElementById('dailyCompleteModal');
    if (modal && e.target === modal){
      hideDailyCompleteModal();
    }
    // Daily group one-click select / deselect all
    const selAll = e.target.closest && e.target.closest('[data-daily-select-all]');
    if (selAll){
      e.preventDefault();
      const gi = parseInt(selAll.getAttribute('data-daily-select-all'), 10);
      const g = DAILY_GROUPS[gi];
      if (!g) return;
      if (!state.daily) state.daily = {};
      const allOn = g.tasks.every(function(t){ return !!state.daily[t[0]]; });
      g.tasks.forEach(function(t){
        if (allOn) delete state.daily[t[0]];
        else state.daily[t[0]] = true;
      });
      try { saveState(); } catch (_) {}
      if (typeof renderDaily === 'function') renderDaily();
      if (!allOn && typeof checkDailyAllComplete === 'function') checkDailyAllComplete();
      return;
    }
  });

  document.addEventListener('click', (e) => {
    // 輕微觸覺回饋（主要互動元件）
    if (e.target.closest('.btn, .tab, .chip, .subtab, .mini-btn, .lang-btn, .collect, .privacy-btn, .font-size-bar button')){
      try { navigator.vibrate?.(10); } catch(_){}
    }

    // ===== 頂部導覽列操作（必須優先處理）=====
    const fsBtn = e.target.closest('[data-fontsize]');
    if (fsBtn){
      e.preventDefault();
      if (typeof setFontSize === 'function') setFontSize(fsBtn.getAttribute('data-fontsize'));
      return;
    }
    const themeBtn = e.target.closest('#themeBtn, [data-action="theme"]');
    if (themeBtn){
      e.preventDefault();
      const next = (document.documentElement.dataset.theme === 'dark') ? 'light' : 'dark';
      if (typeof applyTheme === 'function') applyTheme(next);
      return;
    }
    const langToggle = e.target.closest('#langBtn, [data-action="lang-toggle"]');
    if (langToggle){
      e.preventDefault();
      const menu = document.getElementById('langMenu');
      if (menu){
        const open = menu.hidden;
        menu.hidden = !open;
        langToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      }
      return;
    }
    const langOpt = e.target.closest('#langMenu [data-lang], [data-lang]');
    if (langOpt && langOpt.closest('#langMenu')){
      e.preventDefault();
      if (typeof setLang === 'function') setLang(langOpt.getAttribute('data-lang'));
      const menu = document.getElementById('langMenu');
      if (menu) menu.hidden = true;
      const lb = document.getElementById('langBtn');
      if (lb) lb.setAttribute('aria-expanded', 'false');
      document.querySelectorAll('#langMenu [data-lang]').forEach(function(b){
        b.classList.toggle('active', b.getAttribute('data-lang') === langOpt.getAttribute('data-lang'));
      });
      return;
    }
    // 點擊空白處關閉語言選單
    if (!e.target.closest('.lang-wrap')){
      const menu = document.getElementById('langMenu');
      if (menu && !menu.hidden){
        menu.hidden = true;
        const lb = document.getElementById('langBtn');
        if (lb) lb.setAttribute('aria-expanded', 'false');
      }
    }
    
    // NPC skill filter chips
    const skillChip = e.target.closest('[data-npc-skill]');
    if (skillChip){
      e.preventDefault();
      if (!VIEW.gifts) VIEW.gifts = { npc:'全部', skill:'', q:'' };
      VIEW.gifts.skill = skillChip.getAttribute('data-npc-skill') || '';
      if (typeof renderGifts === 'function') renderGifts();
      return;
    }
    // Clear all gift filters / tags
    const clearGift = e.target.closest('[data-action="clear-gift-filters"]');
    if (clearGift){
      e.preventDefault();
      if (!VIEW.gifts) VIEW.gifts = { npc:'全部', skill:'', q:'' };
      VIEW.gifts.npc = '全部';
      VIEW.gifts.skill = '';
      VIEW.gifts.q = '';
      const ginp = document.getElementById('giftSearch');
      if (ginp) ginp.value = '';
      if (typeof renderGifts === 'function') renderGifts();
      if (typeof toast === 'function') toast('已清空所有已選標籤');
      return;
    }
    // Achievement kind / cat / tag filters
    const ak = e.target.closest('[data-achieve-kind]');
    if (ak){
      e.preventDefault();
      if (!VIEW.achievements) VIEW.achievements = { kind:'全部', cat:'全部', q:'' };
      VIEW.achievements.kind = ak.getAttribute('data-achieve-kind') || '全部';
      VIEW.achievements.cat = '全部';
      if (typeof renderAchievements === 'function') renderAchievements();
      return;
    }
    const ac = e.target.closest('[data-achieve-cat], [data-achieve-filter-cat]');
    if (ac){
      e.preventDefault();
      if (!VIEW.achievements) VIEW.achievements = { kind:'全部', cat:'全部', q:'' };
      const cat = ac.getAttribute('data-achieve-cat') || ac.getAttribute('data-achieve-filter-cat') || '全部';
      VIEW.achievements.cat = cat;
      if (cat !== '全部') VIEW.achievements.kind = '全部';
      if (typeof renderAchievements === 'function') renderAchievements();
      return;
    }
    const akind = e.target.closest('[data-achieve-filter-kind]');
    if (akind){
      e.preventDefault();
      if (!VIEW.achievements) VIEW.achievements = { kind:'全部', cat:'全部', q:'' };
      VIEW.achievements.kind = akind.getAttribute('data-achieve-filter-kind') || '全部';
      VIEW.achievements.cat = '全部';
      if (typeof renderAchievements === 'function') renderAchievements();
      return;
    }
    const aq = e.target.closest('[data-achieve-filter-q]');
    if (aq){
      e.preventDefault();
      const qv = aq.getAttribute('data-achieve-filter-q') || '';
      const inp = document.getElementById('achieveSearch');
      if (inp){ inp.value = qv; }
      if (!VIEW.achievements) VIEW.achievements = { kind:'全部', cat:'全部', q:'' };
      VIEW.achievements.q = qv;
      if (typeof renderAchievements === 'function') renderAchievements();
      return;
    }
    const anpc = e.target.closest('[data-achieve-npc]');
    if (anpc){
      e.preventDefault();
      const name = anpc.getAttribute('data-achieve-npc') || '';
      if (typeof switchTab === 'function') switchTab('gifts', true, true);
      setTimeout(function(){
        const ginp = document.getElementById('giftSearch') || document.querySelector('#view-gifts input.search-input');
        if (ginp){
          ginp.value = name;
          ginp.dispatchEvent(new Event('input', { bubbles:true }));
        }
        if (VIEW.gifts) VIEW.gifts.npc = name;
        if (typeof renderGifts === 'function') renderGifts();
      }, 200);
      return;
    }

    
    // Gift codes: one-click copy
    const copyBtn = e.target.closest('[data-copy-code]');
    if (copyBtn){
      e.preventDefault();
      const id = copyBtn.getAttribute('data-copy-code');
      const row = (DB.codes || []).find(function(c){ return c.id === id; })
        || (DB.codesCN || []).find(function(c){ return c.id === id; });
      const code = row ? row.code : id;
      const prev = copyBtn.textContent;
      (async function(){
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(code);
          } else {
            const ta = document.createElement('textarea');
            ta.value = code; ta.style.position='fixed'; ta.style.opacity='0';
            document.body.appendChild(ta); ta.select();
            document.execCommand('copy'); ta.remove();
          }
          copyBtn.textContent = '✅ 已複製！';
          if (typeof toast === 'function') toast('已複製：' + code);
          setTimeout(function(){ copyBtn.textContent = prev || '📋 一鍵複製'; }, 2000);
        } catch (err) {
          if (typeof toast === 'function') toast('複製失敗，請手動選取。');
        }
      })();
      return;
    }
    // Catalog / islet collect toggle (button form)
    const collectBtn = e.target.closest('button[data-collect], [data-collect].mini-btn');
    if (collectBtn && !collectBtn.matches('input')){
      e.preventDefault();
      const id = collectBtn.getAttribute('data-collect');
      if (id){
        const next = !(state.collected && state.collected[id]);
        if (typeof toggleCollected === 'function') toggleCollected(id, next);
        const card = collectBtn.closest('.card');
        if (card) card.classList.toggle('collected', next);
        if (typeof renderProgress === 'function') { try { renderProgress(); } catch(_){} }
        // Re-render current tab lightly when possible
        if (state.activeTab === 'islets' && typeof renderIslets === 'function') renderIslets();
        else if (state.activeTab === 'creatures' && typeof renderCreatures === 'function') renderCreatures();
        else if (state.activeTab === 'plants' && typeof renderPlants === 'function') renderPlants();
        else if (state.activeTab === 'furniture' && typeof renderFurniture === 'function') renderFurniture();
        else if (state.activeTab === 'outfits' && typeof renderOutfits === 'function') renderOutfits();
        else if (state.activeTab === 'recipes' && typeof renderRecipes === 'function') renderRecipes();
      }
      return;
    }
    // Gift codes: mark claimed (localStorage)
    const claimBtn = e.target.closest('[data-claim-code]');
    if (claimBtn){
      e.preventDefault();
      const id = claimBtn.getAttribute('data-claim-code');
      if (!state.codes) state.codes = {};
      state.codes[id] = !state.codes[id];
      try { localStorage.setItem('pp_codes_claimed', JSON.stringify(state.codes)); } catch (err) {}
      if (typeof renderCodes === 'function') renderCodes();
      if (typeof toast === 'function') toast(state.codes[id] ? '已標記領取' : '已取消標記');
      return;
    }
    // Gift-code server toggle (intl / cn) — reorder modules + highlight
    const codeSrv = e.target.closest('[data-code-server]');
    if (codeSrv){
      e.preventDefault();
      if (!VIEW.codes) VIEW.codes = { server: 'intl' };
      VIEW.codes.server = codeSrv.getAttribute('data-code-server') || 'intl';
      if (typeof renderCodes === 'function') renderCodes();
      return;
    }
    // Shop buy / sell subtabs
    const isletGal = e.target.closest('[data-islet-galaxy]');
    if (isletGal){
      e.preventDefault();
      if (!VIEW.islets) VIEW.islets = { q:'', galaxy:'taffa' };
      VIEW.islets.galaxy = isletGal.getAttribute('data-islet-galaxy') || 'taffa';
      if (typeof renderIslets === 'function') renderIslets();
      return;
    }
    const shopSub = e.target.closest('[data-shop-sub]');
    if (shopSub){
      e.preventDefault();
      if (!VIEW.shops) VIEW.shops = { sub: 'buy' };
      VIEW.shops.sub = shopSub.getAttribute('data-shop-sub') || 'buy';
      if (typeof renderShops === 'function') renderShops();
      return;
    }
    const gotoShopProfit = e.target.closest('[data-action="goto-shop-sell-profit"]');
    if (gotoShopProfit){
      e.preventDefault();
      if (typeof jumpToShopSellProfit === 'function') jumpToShopSellProfit();
      return;
    }
    const gotoRecipesShop = e.target.closest('[data-action="goto-recipes-from-shop"]');
    if (gotoRecipesShop){
      e.preventDefault();
      if (typeof jumpToRecipesFromShop === 'function') jumpToRecipesFromShop();
      return;
    }
    // Event subtabs
    const evSub = e.target.closest('[data-event-sub]');
    if (evSub){
      e.preventDefault();
      if (!VIEW.events) VIEW.events = { sub: 'official' };
      VIEW.events.sub = evSub.getAttribute('data-event-sub') || 'official';
      document.querySelectorAll('#eventSubtabs .subtab').forEach(function(b){
        b.classList.toggle('active', b.getAttribute('data-event-sub') === VIEW.events.sub);
      });
      if (typeof renderEvents === 'function') renderEvents();
      return;
    }

    // Plants top capsules: highlight the clicked capsule and smooth-scroll to its section.
    const plantJump = e.target.closest('[data-plant-jump]');
    if (plantJump){
      e.preventDefault();
      const anchor = plantJump.getAttribute('data-plant-jump') || '';
      if (!VIEW.plants) VIEW.plants = {};
      VIEW.plants.anchor = anchor;
      document.querySelectorAll('#plantSubtabs .subtab').forEach(function(b){
        b.classList.toggle('active', b.getAttribute('data-plant-jump') === anchor);
      });
      const target = document.querySelector('[data-plant-target="' + anchor + '"]');
      if (target) {
        if (target.tagName === 'DETAILS') target.open = true;
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }

    const openAdd = e.target.closest('[data-action="open-add"]');
    if (openAdd){
      e.preventDefault();
      e.stopPropagation();
      try {
        if (typeof window.openAddModal === 'function') {
          window.openAddModal(openAdd.getAttribute('data-add-type') || '');
        } else {
          const modal = document.getElementById('addModal');
          if (modal){
            modal.hidden = false;
            modal.removeAttribute('hidden');
            modal.style.display = 'flex';
            const type = openAdd.getAttribute('data-add-type');
            const sel = document.getElementById('addType');
            if (sel && type){ sel.value = type; }
            if (typeof renderAddFields === 'function') renderAddFields();
          }
        }
      } catch (err) { console.error(err); }
      return;
    }
    const closeModal = e.target.closest('[data-action="close-modal"]');
    if (closeModal){
      e.preventDefault();
      const target = closeModal.getAttribute('data-target') || 'addModal';
      const modal = document.getElementById(target);
      if (modal){
        modal.hidden = true;
        modal.setAttribute('hidden','');
        modal.style.display = 'none';
      }
      return;
    }
    // 點擊 modal 遮罩關閉
    if (e.target.classList && e.target.classList.contains('modal') && !e.target.hidden){
      e.target.hidden = true;
      return;
    }

    // 文字智慧跳轉（食譜／食材／生物／百科）— 必須在 data-tab 之前
    const wikiJumpEl = e.target.closest('.wiki-jump, .wiki-tag, [data-entity-name], [data-wiki-name]');
    if (wikiJumpEl && !wikiJumpEl.closest('.tab-nav')){
      e.preventDefault();
      e.stopPropagation();
      const catTerm = wikiJumpEl.dataset && wikiJumpEl.dataset.catJump;
      if (catTerm && typeof jumpCategoryTerm === 'function'){ jumpCategoryTerm(catTerm); return; }
      const nm = (wikiJumpEl.dataset && (wikiJumpEl.dataset.entityName || wikiJumpEl.dataset.wikiName)) || (wikiJumpEl.textContent || '').trim();
      if (nm && typeof jumpCategoryTerm === 'function' && CATEGORY_JUMP[nm]){ jumpCategoryTerm(nm); return; }
      if (nm && typeof jumpToEntity === 'function') jumpToEntity(nm);
      return;
    }
    if (e.target.closest('.dew-link')){
      e.preventDefault();
      const el = document.getElementById('dewdropSection');
      if (el) el.scrollIntoView({ behavior:'smooth', block:'start' });
      return;
    }
    
    
    const reverseNpcBtn = e.target.closest('[data-action="reverse-npc"]');
    if (reverseNpcBtn){
      e.preventDefault();
      e.stopPropagation();
      jumpToReverseNpc(reverseNpcBtn.dataset.npcName || '');
      return;
    }

    
    const randTip = e.target.closest('#heroRandTip, .hero-rand-tip');
    if (randTip){
      e.preventDefault();
      if (typeof renderHeroRandTip === 'function') renderHeroRandTip(true);
      return;
    }

    const privacyOpen = e.target.closest('[data-action="open-privacy"]');
    if (privacyOpen){ e.preventDefault(); e.stopPropagation(); openPrivacyPage(); return; }
    const privacyClose = e.target.closest('[data-action="close-privacy"]');
    if (privacyClose){ e.preventDefault(); closePrivacyPage(); return; }

    const searchHit = e.target.closest('[data-search-jump]');
    if (searchHit){
      e.preventDefault();
      const id = searchHit.getAttribute('data-search-jump');
      if (typeof jumpToSearchRow === 'function') jumpToSearchRow(id);
      return;
    }
    const gotoBtn = e.target.closest('[data-goto]');
    if (gotoBtn){
      e.preventDefault();
      const tab = gotoBtn.getAttribute('data-goto');
      const sub = gotoBtn.getAttribute('data-sub') || '';
      if (sub && VIEW && VIEW.plants) VIEW.plants.sub = sub;
      if (typeof switchTab === 'function') switchTab(tab, true, true);
      return;
    }
    const dlBackup = e.target.closest('[data-action="download-backup"]');
    if (dlBackup){
      e.preventDefault();
      if (typeof downloadBackup === 'function') downloadBackup();
      return;
    }
    const copyBackup = e.target.closest('[data-action="copy-backup"]');
    if (copyBackup){
      e.preventDefault();
      try {
        const code = typeof encodeBackup === 'function' ? encodeBackup() : '';
        if (typeof copyText === 'function') copyText(code, '已複製備份代碼');
        else if (navigator.clipboard) navigator.clipboard.writeText(code).then(function(){ if(typeof toast==='function') toast('已複製備份代碼'); });
      } catch(err){ console.error(err); if(typeof toast==='function') toast('複製失敗'); }
      return;
    }
    const restoreBackup = e.target.closest('[data-action="restore-backup"]');
    if (restoreBackup){
      e.preventDefault();
      const modal = document.getElementById('backupModal');
      if (modal){ modal.hidden = false; const inp = document.getElementById('backupInput'); if(inp) inp.value=''; }
      return;
    }
    const doRestore = e.target.closest('[data-action="do-restore"]');
    if (doRestore){
      e.preventDefault();
      try {
        const raw = (document.getElementById('backupInput') || {}).value || '';
        const data = typeof decodeBackup === 'function' ? decodeBackup(raw) : JSON.parse(raw);
        if (typeof applyBackupData === 'function') applyBackupData(data);
        const modal = document.getElementById('backupModal');
        if (modal) modal.hidden = true;
        if (typeof toast === 'function') toast('備份已還原');
        if (typeof renderTab === 'function' && state) renderTab(state.activeTab || 'progress');
      } catch(err){
        console.error(err);
        if (typeof toast === 'function') toast('還原失敗：' + (err.message || err));
      }
      return;
    }
    
    // Prep calculator: add / remove / clear
    const prepAdd = e.target.closest('[data-prep-add]');
    if (prepAdd){
      e.preventDefault();
      const id = prepAdd.getAttribute('data-prep-add');
      if (!id) return;
      if (!Array.isArray(state.prep)) state.prep = [];
      const existing = state.prep.find(p => p.id === id);
      if (existing) existing.qty = (existing.qty || 1) + 1;
      else state.prep.push({ id: id, qty: 1 });
      try { if (typeof saveState === 'function') saveState(); } catch(_){}
      if (typeof renderPrep === 'function') renderPrep();
      if (typeof toast === 'function') toast('已加入備料');
      return;
    }
    const prepRm = e.target.closest('[data-prep-remove]');
    if (prepRm){
      e.preventDefault();
      const id = prepRm.getAttribute('data-prep-remove');
      if (!Array.isArray(state.prep)) state.prep = [];
      state.prep = state.prep.filter(p => p.id !== id);
      try { if (typeof saveState === 'function') saveState(); } catch(_){}
      if (typeof renderPrep === 'function') renderPrep();
      return;
    }
    const prepClear = e.target.closest('[data-action="prep-clear"]');
    if (prepClear){
      e.preventDefault();
      state.prep = [];
      try { if (typeof saveState === 'function') saveState(); } catch(_){}
      if (typeof renderPrep === 'function') renderPrep();
      if (typeof toast === 'function') toast('已清空備料');
      return;
    }

    const clearCol = e.target.closest('[data-action="clear-collected"]');
    if (clearCol){
      e.preventDefault();
      if (!confirm('確定要清除全部收集標記嗎？此操作無法復原（建議先下載備份）。')) return;
      try {
        state.collected = {};
        if (typeof saveState === 'function') saveState();
        if (typeof renderProgress === 'function') renderProgress();
        if (typeof renderTab === 'function' && state) renderTab(state.activeTab || 'progress');
        if (typeof toast === 'function') toast('已清除全部標記');
      } catch(err){ console.error(err); }
      return;
    }

    const clearViewBtn = e.target.closest('[data-clear-view]');
    if (clearViewBtn){
      e.preventDefault();
      if (typeof resetAllFiltersForView === 'function') resetAllFiltersForView(clearViewBtn.getAttribute('data-clear-view')||'');
      return;
    }
    const jumpTime = e.target.closest('[data-jump-time]');
    if (jumpTime){
      e.preventDefault();
      if (typeof openTimeGuidePanel === 'function') openTimeGuidePanel(jumpTime.dataset.jumpTime || 'tide');
      return;
    }
    const gotoSnow = e.target.closest('[data-action="goto-snow-guide"]');
    if (gotoSnow){
      e.preventDefault();
      if (!VIEW.events) VIEW.events = { sub: 'snow' };
      VIEW.events.sub = 'snow';
      if (typeof switchTab === 'function') switchTab('events', true, true);
      setTimeout(function(){
        if (typeof renderEvents === 'function') renderEvents();
        const el = document.getElementById('snowGuideTop') || document.getElementById('snowGuideRoot') || document.getElementById('snowEventGrid');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return;
    }
    const gotoSnowDaily = e.target.closest('[data-action="goto-snow-daily"]');
    if (gotoSnowDaily){
      e.preventDefault();
      if (typeof switchTab === 'function') switchTab('daily', true, true);
      setTimeout(function(){
        const el = document.getElementById('snowDailyGroup');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 160);
      return;
    }
    const gotoNpcBtn = e.target.closest('[data-action="goto-npc"]');
    if (gotoNpcBtn){
      e.preventDefault();
      const name = gotoNpcBtn.getAttribute('data-npc-name') || '';
      if (typeof switchTab === 'function') switchTab('gifts', true, true);
      setTimeout(function(){
        if (!VIEW.gifts) VIEW.gifts = { npc: '全部', skill: '', q: '' };
        VIEW.gifts.npc = '全部';
        VIEW.gifts.q = name;
        const inp = document.getElementById('giftSearch');
        if (inp){ inp.value = name; }
        if (typeof renderGifts === 'function') renderGifts();
        setTimeout(function(){
          const cards = document.querySelectorAll('#giftGrid .npc-card');
          let target = null;
          cards.forEach(function(c){
            const h = c.querySelector('h3');
            if (h && h.textContent.indexOf(name) >= 0) target = c;
          });
          if (target){
            target.classList.add('flash');
            target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(function(){ target.classList.remove('flash'); }, 1400);
          }
        }, 80);
      }, 160);
      return;
    }
    const gotoFlower = e.target.closest('[data-action="goto-flower-breed"]');
    if (gotoFlower){
      e.preventDefault();
      if (typeof switchTab === 'function') switchTab('plants', true, true);
      setTimeout(function(){
        const panel = document.getElementById('flowerBreedPanel') || document.getElementById('plantFlowerPanel') || document.querySelector('[data-plant-target="flowers"]');
        if (panel){
          if (panel.tagName === 'DETAILS') panel.open = true;
          panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 200);
      return;
    }
    const guideScrollBtn = e.target.closest('[data-guide-scroll]');
    if (guideScrollBtn){
      e.preventDefault();
      const id = guideScrollBtn.getAttribute('data-guide-scroll');
      let target = document.getElementById(id);
      if (!target && id === 'lukaGrowthPanel') target = document.getElementById('lukaGrowthPanelWrap') || document.getElementById('lukaGrowthPanel');
      if (target){
        const details = target.closest('details') || (target.tagName === 'DETAILS' ? target : null);
        if (details) details.open = true;
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    const guideBtn = e.target.closest('[data-guide-topic]');
    if (guideBtn){
      const topic = guideBtn.dataset.guideTopic;
      if (topic === 'crop'){
        switchTab('plants', false);
        setTimeout(function(){
          const panel = document.querySelector('#cropGuidePanel');
          if (panel){
            panel.open = true;
            const y = panel.getBoundingClientRect().top + window.pageYOffset - 128;
            window.scrollTo(0, Math.max(0, y));
          }
        }, 260);
      } else if (topic === 'flower-breed'){
        switchTab('plants', false);
        setTimeout(function(){
          const panel = document.getElementById('flowerBreedPanel') || document.getElementById('plantFlowerPanel') || document.querySelector('[data-plant-target="flowers"]');
          if (panel){
            if (panel.tagName === 'DETAILS') panel.open = true;
            panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 260);
      }
      return;
    }
    const tabBtn = e.target.closest('[data-tab]');
    if (tabBtn){
      e.preventDefault();
      if (tabBtn.dataset.sub && typeof VIEW !== 'undefined' && VIEW[tabBtn.dataset.tab]) VIEW[tabBtn.dataset.tab].sub = tabBtn.dataset.sub;
      switchTab(tabBtn.dataset.tab, true);
      return;
    }
    const moreIngBtn = e.target.closest('[data-action="toggle-more-ingredients"], [data-action="toggle-all-ingredients"]');
    if (moreIngBtn){
      e.preventDefault();
      if (!VIEW.recipes) VIEW.recipes = {};
      if (!VIEW.recipes.ingCatOpen) VIEW.recipes.ingCatOpen = { veg:false, fruit:false, sea:false, other:false };
      const keys = ['veg','fruit','sea','other'];
      const anyClosed = keys.some(function(k){ return !VIEW.recipes.ingCatOpen[k]; });
      keys.forEach(function(k){ VIEW.recipes.ingCatOpen[k] = anyClosed; });
      VIEW.recipes.moreIngredientsOpen = anyClosed;
      if (typeof renderRecipeFilters === 'function') renderRecipeFilters();
      return;
    }
    const catToggle = e.target.closest('[data-action="toggle-ing-cat"]');
    if (catToggle){
      e.preventDefault();
      if (!VIEW.recipes) VIEW.recipes = {};
      if (!VIEW.recipes.ingCatOpen) VIEW.recipes.ingCatOpen = { veg:false, fruit:false, sea:false, other:false };
      const ck = catToggle.getAttribute('data-ing-cat');
      if (ck) VIEW.recipes.ingCatOpen[ck] = !VIEW.recipes.ingCatOpen[ck];
      if (typeof renderRecipeFilters === 'function') renderRecipeFilters();
      return;
    }
    const chip = e.target.closest('[data-k]');
    if (chip){
      const k = chip.getAttribute('data-k');
      const v = chip.getAttribute('data-v');
      if (k && k.indexOf('.') >= 0 && typeof VIEW !== 'undefined'){
        const parts = k.split('.');
        const viewKey = parts[0];
        const field = parts[1];
        if (VIEW[viewKey]) {
          // Special: recipe tags are a Set
          if (viewKey === 'recipes' && field === 'tag') {
            if (!(VIEW.recipes.tags instanceof Set)) VIEW.recipes.tags = new Set();
            if (VIEW.recipes.tags.has(v)) VIEW.recipes.tags.delete(v); else VIEW.recipes.tags.add(v);
          } else if (viewKey === 'recipes' && field === 'rank') {
            VIEW.recipes.rank = (VIEW.recipes.rank === v) ? '' : v;
          } else {
            VIEW[viewKey][field] = v;
          }
          const renderMap = {
            creatures: 'renderCreatures', recipes: 'renderRecipes', outfits: 'renderOutfits',
            plants: 'renderPlants', furniture: 'renderFurniture', gifts: 'renderGifts',
            wiki: 'renderWiki', ingredients: 'renderIngredients', islets: 'renderIslets'
          };
          const fn = renderMap[viewKey];
          try {
            if (fn && typeof window[fn] === 'function') window[fn]();
            else if (fn && typeof eval(fn) === 'function') { /* no-op */ }
            else if (viewKey === 'plants' && typeof renderPlants === 'function') renderPlants();
            else if (typeof renderTab === 'function' && state) renderTab(state.activeTab || viewKey);
            else if (fn && typeof self[fn] === 'function') self[fn]();
          } catch (err) {
            if (viewKey === 'plants' && typeof renderPlants === 'function') renderPlants();
            else if (typeof renderTab === 'function' && state) renderTab(state.activeTab || viewKey);
          }
          if (viewKey === 'plants') {
            try {
              const cat = VIEW.plants.unifiedCat || '全部';
              let scrollTarget = null;
              if (cat === 'flowers') scrollTarget = document.getElementById('plantFlowerPanel') || document.getElementById('flowerBreedPanel');
              else if (cat === 'trees') scrollTarget = document.getElementById('plantTreePanel');
              else if (cat === 'materials') scrollTarget = document.getElementById('materialGridWrap') || document.getElementById('plantMaterialPanel');
              else if (cat === 'crops') scrollTarget = document.getElementById('cropGrid') || document.getElementById('cropGuidePanel');
              else scrollTarget = document.getElementById('plantCropPanel');
              if (scrollTarget) setTimeout(function(){ scrollTarget.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
            } catch (_){}
          }
        }
      }
      return;
    }
  });

  // 搜尋框即時過濾（input + keyup + change，防止事件未觸發）
  function __onSearchInput(inp){
    try {
      if (!inp) return;
      if (inp.id === 'creatureSearch' || inp.getAttribute('data-view') === 'creatures') {
        if (typeof renderCreatures === 'function') renderCreatures();
      } else if (inp.id === 'recipe-local-search-input' || inp.id === 'recipeSearch' || inp.getAttribute('data-view') === 'recipes') {
        if (typeof renderRecipes === 'function') renderRecipes();
      } else if (inp.id === 'giftSearch' || inp.getAttribute('data-view') === 'gifts') {
        if (!VIEW.gifts) VIEW.gifts = { npc:'全部', skill:'', q:'' };
        VIEW.gifts.q = inp.value || '';
        if (typeof renderGifts === 'function') renderGifts();
      } else if (typeof renderTab === 'function' && typeof state !== 'undefined' && state.activeTab) {
        renderTab(state.activeTab);
      }
    } catch (e) { console.error('search input', e); }
  }
  document.querySelectorAll('input.search-input, input[data-view]').forEach(function(inp){
    if (inp.__searchBound) return;
    inp.__searchBound = true;
    ['input','keyup','change','search'].forEach(function(ev){
      inp.addEventListener(ev, function(){ __onSearchInput(inp); });
    });
  });
  // 食譜搜尋框專用：再綁一次，確保一定觸發
  var rs = document.getElementById('recipe-local-search-input');
  if (rs && !rs.__recipeBound) {
    rs.__recipeBound = true;
    ['input','keyup','change','search','paste'].forEach(function(ev){
      rs.addEventListener(ev, function(){
        setTimeout(function(){ if (typeof renderRecipes === 'function') renderRecipes(); }, 0);
      });
    });
  }
}


window.__goTab = function(tab){
  try {
    // Clicking the tab itself always resets the creature filters to 全部 / 不限.
    if (tab === 'creatures' && !window.__creatureFilterGuard && typeof resetCreatureFilters === 'function') resetCreatureFilters();
    switchTab(tab, true, true);
  } catch (e) { console.error(e); }
};


function formatFileModifiedHKT(){
  try {
    var raw = document.lastModified;
    if (!raw) return '';
    var d = new Date(raw);
    if (isNaN(d.getTime())) return '';
    // Format in Asia/Hong_Kong
    var fmt;
    try {
      fmt = new Intl.DateTimeFormat('zh-HK', {
        timeZone: 'Asia/Hong_Kong',
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', hour12: false
      }).formatToParts(d);
      var get = function(t){ for (var i=0;i<fmt.length;i++) if (fmt[i].type===t) return fmt[i].value; return ''; };
      return get('year') + '-' + get('month') + '-' + get('day') + ' ' + get('hour') + ':' + get('minute');
    } catch (e1) {
      // Fallback pad
      var y = d.getFullYear(), m = d.getMonth()+1, day = d.getDate();
      var h = d.getHours(), mi = d.getMinutes();
      function p(n){ return n < 10 ? '0'+n : ''+n; }
      return y + '-' + p(m) + '-' + p(day) + ' ' + p(h) + ':' + p(mi);
    }
  } catch (e) { return ''; }
}
function updateHeroModifiedTime(){
  try {
    var el = document.getElementById('heroUpdatedTime');
    if (!el) return;
    var s = formatFileModifiedHKT();
    if (s) el.textContent = s;
  } catch (e) {}
}


/* ===== 外部資料最終對齊與強制重繪 ===== */
function __syncExternalDataIntoDB(){
  try {
    window.DB = DB;
    if (window.ISLET_DATA && window.ISLET_DATA.length) {
      DB.islets = window.ISLET_DATA.map(function(d){ return Object.assign({ type:'islet' }, d); });
    }
    // 植物資料：一定灌入（花朵／樹木／作物／素材／雜交）
    if (typeof window.initPlantData === 'function') {
      window.initPlantData(DB);
    }
    // 後備：若外部 init 後仍空，用本檔內建資料補一次
    try {
      if ((!DB.crops || !DB.crops.length) && typeof applyMuCrop === 'function') applyMuCrop();
      if ((!DB.flowers || !DB.flowers.length) && window.REAL_FLOWERS && window.REAL_FLOWERS.length && typeof window.initPlantData === 'function') {
        window.initPlantData(DB);
      }
    } catch(_c) {}
    try {
      if ((!DB.trees || !DB.trees.length) && window.REAL_TREES && window.REAL_TREES.length) {
        DB.trees = window.REAL_TREES.map(function(tr, i){
          return {
            id: tr.id || ('tr-' + (i + 1)),
            name: tr.name,
            type: '樹木·灌木',
            seedSource: tr.seedSource,
            level: tr.level != null ? tr.level : (1 + (i % 7)),
            growTime: tr.growTime || '成長 3 天',
            price: tr.price != null ? tr.price : (160 + i * 20),
            size: tr.size || '',
            desc: tr.desc || '',
            note: tr.note || ''
          };
        });
      }
    } catch(_t) {}
    try {
      if ((!DB.materials || !DB.materials.length) && window.GATHER_DEFS && window.GATHER_DEFS.length) {
        DB.materials = window.GATHER_DEFS.map(function(g, i){
          var name = Array.isArray(g) ? g[0] : (g.name || '');
          var en = Array.isArray(g) ? (g[1] || '') : (g.en || '');
          var type = Array.isArray(g) ? (g[2] || '素材') : (g.type || '素材');
          var source = Array.isArray(g) ? (g[3] || '') : (g.source || '');
          var use = Array.isArray(g) ? (g[4] || '') : (g.use || '');
          var desc = Array.isArray(g) ? (g[5] || '') : (g.desc || '');
          return { id: 'mt-' + (i + 1), name: name, en: en, type: type, source: source, use: use, desc: desc, note: '' };
        });
      }
    } catch(_m) {}
    if (typeof initGather === 'function') {
      try { initGather.done = false; initGather(); } catch(_g) {}
    }
  } catch (e) { console.warn('__syncExternalDataIntoDB', e); }
}
function __forceRenderAllCatalogs(){
  try {
    if (typeof rebuildSearchIndex === 'function') rebuildSearchIndex();
    // 種植分頁：明確逐一渲染，避免只跑 renderTab 時子面板仍為 0
    try {
      if (typeof renderCrops === 'function') renderCrops();
      if (typeof renderFlowers === 'function') renderFlowers();
      if (typeof renderTrees === 'function') renderTrees();
      if (typeof renderMaterials === 'function') renderMaterials();
      if (typeof renderHybrids === 'function') renderHybrids();
      if (typeof renderPlants === 'function') renderPlants();
    } catch(_p) { console.warn('plant renders', _p); }
    if (typeof renderIslets === 'function') renderIslets();
    if (typeof renderCreatureFilters === 'function') renderCreatureFilters();
    if (typeof renderProgress === 'function') renderProgress();
    const tabs = ['guide','recipes','creatures','plants','islets','furniture','outfits','gifts','ingredients','achievements','progress','wiki','codes','events','daily'];
    tabs.forEach(function(t){
      try {
        if (typeof renderTab === 'function') renderTab(t);
      } catch(_t) {}
    });
  } catch (e) { console.warn('__forceRenderAllCatalogs', e); }
}

document.addEventListener('DOMContentLoaded', function(){
    if (typeof updateHeroModifiedTime === 'function') updateHeroModifiedTime();
    if (typeof renderHeroRandTip === 'function') renderHeroRandTip(false);

  try {
    if (typeof sanitizeSite === 'function') sanitizeSite();
  /* rebind ingredients after sanitize — keep 68 cards */
  try {
    if ((!DB.ingredients || !DB.ingredients.length) && typeof INGREDIENT_DEFS !== 'undefined' && INGREDIENT_DEFS.length) {
      DB.ingredients = INGREDIENT_DEFS.map(function(d, i){
        return { id:'ing-'+(i+1), name:d[0], type:d[1], icon:d[2], source:d[3], level:'', price:null, desc:'', note:'' };
      });
    }
    if (window.ISLET_DATA && window.ISLET_DATA.length) {
      DB.islets = window.ISLET_DATA.map(function(d){ return Object.assign({ type:'islet' }, d); });
    }
  } catch (_re) {}
    if (typeof applyNpcRotation === 'function') applyNpcRotation();
    if (typeof bindEvents === 'function') bindEvents();
    try { if (typeof wireTopActions === 'function') wireTopActions(); } catch (_w) {}

    // Privacy first-visit consent modal
    try {
      const agreeBtn = document.getElementById('privacyAgreeBtn');
      if (agreeBtn && !agreeBtn.dataset.wired) {
        agreeBtn.dataset.wired = '1';
        agreeBtn.addEventListener('click', function(ev){
          ev.preventDefault();
          ev.stopPropagation();
          agreePrivacyConsent();
        });
      }
      // Do not close when clicking the dimmed backdrop
      const pcm = document.getElementById('privacyConsentModal');
      if (pcm && !pcm.dataset.wired) {
        pcm.dataset.wired = '1';
        pcm.addEventListener('click', function(ev){
          // only block backdrop clicks; ignore card clicks
          if (ev.target === pcm) {
            ev.preventDefault();
            ev.stopPropagation();
          }
        });
      }
      
      // Privacy modal language chips
      document.querySelectorAll('#privacyConsentLangs .privacy-lang-btn').forEach(function(b){
        if (b.dataset.wired) return;
        b.dataset.wired = '1';
        b.addEventListener('click', function(ev){
          ev.preventDefault();
          ev.stopPropagation();
          const lang = b.getAttribute('data-privacy-lang');
          if (!lang) return;
          if (typeof setLang === 'function') setLang(lang);
          else {
            if (typeof state !== 'undefined') state.lang = lang;
            if (typeof applyI18n === 'function') applyI18n();
          }
          if (typeof fillPrivacyConsentModal === 'function') fillPrivacyConsentModal();
        });
      });

      const pClose = document.getElementById('privacyConsentClose');
      if (pClose && !pClose.dataset.wired) {
        pClose.dataset.wired = '1';
        pClose.addEventListener('click', function(ev){
          ev.preventDefault();
          closePrivacyConsentModal();
        });
      }
      if (typeof maybeShowPrivacyConsent === 'function') maybeShowPrivacyConsent();
      // Sync privacy button label with forced default language
      try {
        const c = typeof getPrivacyCopy === 'function' ? getPrivacyCopy() : null;
        const topBtn = document.getElementById('privacyBtn');
        if (topBtn && c) topBtn.textContent = c.btn;
      } catch (e) {}
    } catch (e) { console.error('privacy consent init', e); }

    // Global search box
    try {
      const gs = document.getElementById('globalSearch');
      const gsc = document.getElementById('globalClear');
      const gsd = document.getElementById('searchDropdown');
      if (gs){
        gs.addEventListener('input', function(){
          if (gsc) gsc.classList.toggle('show', !!gs.value);
          if (typeof renderGlobalSearch === 'function'){ renderGlobalSearch(gs.value); return; }
        });
        gs.addEventListener('keydown', function(ev){
          if (ev.key === 'Escape'){ gs.value=''; if(gsc) gsc.classList.remove('show'); if(gsd){gsd.hidden=true;gsd.innerHTML='';} }
          if (ev.key === 'Enter'){
            ev.preventDefault();
            if (typeof renderGlobalSearch === 'function') renderGlobalSearch(gs.value);
            const first = gsd && gsd.querySelector('[data-search-jump]');
            if (first) first.click();
          }
        });
      }
      if (gsc){
        gsc.addEventListener('click', function(){
          if (gs){ gs.value=''; gs.focus(); }
          gsc.classList.remove('show');
          if (gsd) gsd.hidden = true;
        });
      }
    } catch (e) { console.error('global search init', e); }

    // Tab buttons
    document.querySelectorAll('.tab-nav .tab[data-tab]').forEach(function(btn){
      btn.addEventListener('click', function(ev){
        ev.preventDefault();
        switchTab(btn.dataset.tab, true, true);
      });
    });

    // Initial theme / font / lang
    try {
      if (typeof applyTheme === 'function') applyTheme(state.theme || 'light');
      try {
        var savedFs = null;
        try { savedFs = localStorage.getItem('pp_font_size'); } catch(_e) {}
        var fsVal = (savedFs != null && savedFs !== '') ? savedFs : (state.fontSize || 100);
        if (typeof setFontSize === 'function') setFontSize(fsVal);
      } catch(_fs) { if (typeof setFontSize === 'function') setFontSize(100); }
      if (typeof applyI18n === 'function') applyI18n();
      if (typeof rebuildSearchIndex === 'function') rebuildSearchIndex();
    } catch (e) {}

    try { __syncExternalDataIntoDB(); } catch(_s) {}

    const active = (typeof state !== 'undefined' && state.activeTab) ? state.activeTab : 'guide';
    if (typeof switchTab === 'function') switchTab(active, false, true);
    // Fill the creature counters (已收集 X / 304) even before the tab is opened.
    if (typeof renderCreatureFilters === 'function') renderCreatureFilters();
    if (typeof ensureClearFilterButtons === 'function') ensureClearFilterButtons();
    try { __forceRenderAllCatalogs(); if (typeof switchTab === 'function') switchTab(active, false, true); } catch(_f) {}
  } catch (e) {
    console.error('DOMContentLoaded error', e);
  }
});

window.addEventListener('load', function(){
  try {
    __syncExternalDataIntoDB();
    __forceRenderAllCatalogs();
    var active2 = (typeof state !== 'undefined' && state.activeTab) ? state.activeTab : 'guide';
    if (typeof switchTab === 'function') switchTab(active2, false, true);
  } catch (e) { console.warn('window.load resync', e); }
});


/* ===== 墨爾斯萬象館知識問答速查 ===== */
window.MORS_QUIZ = [
  {q:'螯龍蝦', a:'全年・全天・任意天氣', note:'全地區趕海常見高價目標；退潮礁石間較好找。'},
  {q:'虎紋對蝦', a:'全年・全天・任意天氣', note:'全地區潮間帶；適合當日常趕海保底。'},
  {q:'清潔蝦', a:'春、夏季・全天', note:'季節限定蝦類，春夏優先補圖鑑。'},
  {q:'高腰海膽', a:'全年・夜晚', note:'夜間潮間帶較易發現。'},
  {q:'蝦蛄', a:'春季・夜晚', note:'春季夜間專屬；別在白天空等。'},
  {q:'綠海膽', a:'春季・夜晚', note:'春季夜趕海重點之一。'},
  {q:'蜜蜂蝦', a:'春、夏季・白天', note:'白天出沒的季節蝦。'},
  {q:'海仙人掌', a:'全年・雨天', note:'需雨天條件；出門前看天氣。'},
  {q:'奶嘴海葵', a:'冬季・白天・下雪', note:'冬季下雪白天限定。'},
  {q:'草莓蟹', a:'冬季・夜晚', note:'冬季夜趕海目標。'},
  {q:'紫礁螯蝦', a:'冬季・全天', note:'冬季螯蝦類；可與日常趕海一起清。'},
  {q:'脊尾齒指蝦蛄', a:'冬季・夜晚・下雪', note:'條件較嚴（冬夜＋雪），遇到務必抓。'},
  {q:'藍龍蝦', a:'春、夏季・夜晚', note:'夜間季節龍蝦。'},
  {q:'竹蟶', a:'春、夏季・全天', note:'春夏潮間帶；沙灘翻挖。'},
  {q:'錦繡龍蝦', a:'全年・禾夏', note:'禾夏地區特產龍蝦。'},
  {q:'玫瑰龍蝦', a:'全年・塔法', note:'塔法地區特產龍蝦。'},
  {q:'糖果條紋蝦', a:'全年・禾夏 H83 星嶼', note:'H83 區星嶼特產，需星海探索。'},
  {q:'天使紅蝦', a:'全年・塔法 T31 星嶼', note:'T31 區星嶼特產。'},
  {q:'機械蝦', a:'全年・塔法 T31 星嶼', note:'T31 區星嶼特產。'},
  {q:'斑馬螳螂蝦', a:'全年・塔法 T31 星嶼', note:'亦稱斑馬蝦蛄；T31 特產。'},
  {q:'瀑布／高山魚', a:'保留原生高山與瀑布帶', note:'稀有淡水魚多綁定高山瀑布棲地，勿整島推平。'},
  {q:'溪流／湖泊魚', a:'保留河流與湖泊', note:'填平河流會導致對應魚種停止刷新。'},
  {q:'隕星礦石', a:'每日 06:00 刷新小土丘', note:'採集區地面保持空曠較容易發現。'},
  {q:'獨角仙', a:'樹木／夜間甲蟲', note:'伊佐奇 300% 喜愛指定；捕蟲時優先留著送禮。'},
  {q:'萬象館捐贈', a:'二、三星魚蟲優先捐墨爾斯', note:'賣出前先捐贈可解鎖圖鑑獎勵與票券。'},
  {q:'流金石', a:'礦脈敲取・熱貝爾喜愛', note:'挖礦直接產；可送熱貝爾拿 300% 好感。'},
  {q:'雜草', a:'綿朵莉 300% 喜愛', note:'路邊拔草即是指定禮物，零成本衝好感。'},
  {q:'酪梨', a:'緹卡 300% 喜愛', note:'搖果樹取得；塔法果樹來源。'},
  {q:'退潮趕海', a:'05:00–07:00、17:00–19:00', note:'晨曦早潮與夕陽晚潮為固定退潮窗口（詳見百科潮汐表）。'}
];
function renderMorsQuiz(){
  try {
    const body = document.getElementById('morsQuizBody');
    const cnt = document.getElementById('morsQuizCount');
    if (!body) return;
    const q = ((document.getElementById('morsQuizSearch') || {}).value || '').trim().toLowerCase();
    const list = (window.MORS_QUIZ || []).filter(function(row){
      if (!q) return true;
      const hay = (row.q + ' ' + row.a + ' ' + row.note).toLowerCase();
      return hay.indexOf(q) >= 0;
    });
    if (cnt) cnt.textContent = String(list.length);
    body.innerHTML = list.map(function(row){
      return '<tr><td><b>' + esc(row.q) + '</b></td><td>' + esc(row.a) + '</td><td>' + esc(row.note) + '</td></tr>';
    }).join('') || '<tr><td colspan="3" style="text-align:center;padding:18px;color:var(--muted)">沒有符合的題目，換個關鍵字試試。</td></tr>';
  } catch (e) { console.warn('renderMorsQuiz', e); }
}

/* ===== 全站右下角懸浮快速跳頁 FAB（動態讀取導覽列 15 分頁） ===== */
function getFabTabsFromNav(){
  var list = [];
  try {
    document.querySelectorAll('.tab-nav .tab[data-tab]').forEach(function(btn){
      var tab = btn.getAttribute('data-tab');
      if (!tab) return;
      var icoEl = btn.querySelector('.ticon');
      var icon = icoEl ? (icoEl.textContent || '').trim() : '📄';
      var nameEl = btn.querySelector('[data-i18n]') || btn;
      var name = (nameEl.textContent || '').replace(/\s+/g, ' ').trim();
      if (name.length > 8) {
        var shortMap = {
          guide:'新手攻略', events:'限時活動', codes:'禮包碼', gifts:'友鄰 NPC',
          shops:'雜貨鋪', creatures:'生物圖鑑', plants:'種植', recipes:'食譜',
          ingredients:'食材', wiki:'百科', islets:'星嶼', furniture:'家具',
          outfits:'穿搭', achievements:'成就', daily:'每日', progress:'桃逃圖鑑'
        };
        name = shortMap[tab] || name.slice(0, 8);
      }
      list.push({ tab: tab, icon: icon || '📄', name: name || tab });
    });
  } catch (e) {}
  if (!list.length) {
    list = [
      {tab:'guide', icon:'🍑', name:'新手攻略'},
      {tab:'events', icon:'🎊', name:'限時活動'},
      {tab:'codes', icon:'🎟️', name:'禮包碼'},
      {tab:'gifts', icon:'💌', name:'友鄰 NPC'},
      {tab:'shops', icon:'🏪', name:'雜貨鋪'},
      {tab:'creatures', icon:'🦋', name:'生物圖鑑'},
      {tab:'plants', icon:'🌱', name:'種植'},
      {tab:'recipes', icon:'👨‍🍳', name:'食譜'},
      {tab:'ingredients', icon:'🍑', name:'食材'},
      {tab:'wiki', icon:'📖', name:'百科'},
      {tab:'islets', icon:'🪐', name:'星嶼'},
      {tab:'furniture', icon:'🪑', name:'家具'},
      {tab:'outfits', icon:'👗', name:'穿搭'},
      {tab:'achievements', icon:'🎫', name:'成就'},
      {tab:'daily', icon:'📝', name:'每日'},
      {tab:'progress', icon:'🏆', name:'桃逃圖鑑'}
    ];
  }
  return list;
}
function openFabSheet(){
  var mask = document.getElementById('fabSheetMask');
  var sheet = document.getElementById('fabSheet');
  var grid = document.getElementById('fabTabGrid');
  if (!sheet || !grid) return;
  var active = (typeof state !== 'undefined' && state.activeTab) ? state.activeTab : '';
  var tabs = getFabTabsFromNav();
  grid.innerHTML = tabs.map(function(t){
    return '<button type="button" class="fab-tab-cell' + (t.tab === active ? ' active' : '') + '" data-fab-tab="' + t.tab + '">' +
      '<span class="ft-ico">' + t.icon + '</span>' + t.name + '</button>';
  }).join('');
  if (mask){
    mask.hidden = false;
    mask.removeAttribute('hidden');
    mask.classList.add('open');
  }
  sheet.hidden = false;
  sheet.removeAttribute('hidden');
  requestAnimationFrame(function(){ sheet.classList.add('open'); });
}
function closeFabSheet(){
  var mask = document.getElementById('fabSheetMask');
  var sheet = document.getElementById('fabSheet');
  if (sheet) sheet.classList.remove('open');
  if (mask) mask.classList.remove('open');
  setTimeout(function(){
    if (sheet){ sheet.hidden = true; sheet.setAttribute('hidden',''); }
    if (mask){ mask.hidden = true; mask.setAttribute('hidden',''); }
  }, 280);
}
function initFabNav(){
  var stack = document.getElementById('fabStack');
  if (stack){
    stack.style.display = 'flex';
    stack.style.visibility = 'visible';
    stack.style.opacity = '1';
  }
  var topBtn = document.getElementById('fabTopBtn');
  var jumpBtn = document.getElementById('fabJumpBtn');
  var mask = document.getElementById('fabSheetMask');
  var closeBtn = document.getElementById('fabSheetClose');
  var grid = document.getElementById('fabTabGrid');
  if (topBtn && !topBtn.dataset.wired){
    topBtn.dataset.wired = '1';
    topBtn.addEventListener('click', function(ev){
      ev.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  if (jumpBtn && !jumpBtn.dataset.wired){
    jumpBtn.dataset.wired = '1';
    jumpBtn.addEventListener('click', function(ev){
      ev.preventDefault();
      openFabSheet();
    });
  }
  if (closeBtn && !closeBtn.dataset.wired){
    closeBtn.dataset.wired = '1';
    closeBtn.addEventListener('click', function(ev){
      ev.preventDefault();
      closeFabSheet();
    });
  }
  if (mask && !mask.dataset.wired){
    mask.dataset.wired = '1';
    mask.addEventListener('click', function(){ closeFabSheet(); });
  }
  if (grid && !grid.dataset.wired){
    grid.dataset.wired = '1';
    grid.addEventListener('click', function(ev){
      var cell = ev.target.closest('[data-fab-tab]');
      if (!cell) return;
      var tab = cell.getAttribute('data-fab-tab');
      closeFabSheet();
      try {
        if (typeof switchTab === 'function') switchTab(tab, true, true);
        else if (window.__goTab) window.__goTab(tab);
      } catch (e) {}
      setTimeout(function(){ window.scrollTo({ top: 0, behavior: 'smooth' }); }, 60);
    });
  }
  // mors search（已搬到本該桃過的坑）
  var ms = document.getElementById('morsQuizSearch');
  if (ms && !ms.dataset.wired){
    ms.dataset.wired = '1';
    ms.addEventListener('input', function(){ renderMorsQuiz(); });
  }
  try { renderMorsQuiz(); } catch (e) {}
}
document.addEventListener('DOMContentLoaded', function(){
  try { initFabNav(); } catch (e) { console.warn('initFabNav', e); }
});
window.addEventListener('load', function(){
  try { initFabNav(); } catch (e) {}
});

/* ===== 食譜本地搜尋框強制接管（獨立 ID + IME 防呆） ===== */
(function initRecipeLocalSearch(){
  function getInput(){ return document.getElementById('recipe-local-search-input'); }
  function doFilter(){
    try {
      if (typeof renderRecipes === 'function') renderRecipes();
    } catch(e){ console.error('recipe local filter', e); }
  }
  function bind(){
    var inp = getInput();
    if (!inp) return;
    if (inp.__localBound) return;
    inp.__localBound = true;
    var handler = function(){ doFilter(); };
    ['input','keyup','change','search','paste'].forEach(function(ev){
      inp.addEventListener(ev, handler);
    });
    // 中文輸入法：選字結束後再篩一次
    inp.addEventListener('compositionend', function(){ setTimeout(doFilter, 0); });
    // 清除按鈕
    var clr = document.getElementById('recipe-local-search-clear');
    if (clr && !clr.__bound){
      clr.__bound = true;
      clr.addEventListener('click', function(ev){
        ev.preventDefault();
        inp.value = '';
        doFilter();
        try { inp.focus(); } catch(_e){}
      });
    }
  }
  // document 委派備援（抓動態情況）
  document.addEventListener('input', function(ev){
    var t = ev.target;
    if (t && (t.id === 'recipe-local-search-input')) doFilter();
  }, true);
  document.addEventListener('compositionend', function(ev){
    var t = ev.target;
    if (t && (t.id === 'recipe-local-search-input')) setTimeout(doFilter, 0);
  }, true);
  if (document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }
  window.addEventListener('load', bind);
  // 暴露給跳轉使用
  window.__setRecipeLocalSearch = function(text){
    var inp = getInput();
    if (inp){
      inp.value = text || '';
      try { inp.dispatchEvent(new Event('input', { bubbles: true })); } catch(_e){}
      doFilter();
    }
  };
})();


;


/* --- I18N_DICT bridge: prefer external dictionaries without touching DB data --- */
(function(){
  try {
    var _origT = (typeof t === 'function') ? t : null;
    window.t = function(key, fallback){
      try {
        if (window.I18N_DICT && typeof window.i18nT === 'function') {
          var v = window.i18nT(key);
          if (v && v !== key) return v;
        }
      } catch(e){}
      if (_origT) {
        var o = _origT(key, fallback);
        if (o && o !== key) return o;
      }
      return (fallback != null) ? fallback : key;
    };
  } catch(e) { console.warn('i18n bridge', e); }
})();


;
/* Safe UI i18n overlay — does NOT touch DB / recipes / npcs */
(function(){
  try {
    window.__CURRENT_LANG = localStorage.getItem('pp_lang') || 'zh-TW';
    if (['zh-TW','zh-CN','en','ja'].indexOf(window.__CURRENT_LANG) < 0) window.__CURRENT_LANG = 'zh-TW';
    function uiPack(lang){
      try {
        if (window.SITE_DATA && window.SITE_DATA[lang] && window.SITE_DATA[lang].ui) return window.SITE_DATA[lang].ui;
        if (window.I18N && window.I18N[lang]) return window.I18N[lang];
      } catch(e){}
      return {};
    }
    window.applyDataI18n = function(lang){
      lang = lang || window.__CURRENT_LANG || 'zh-TW';
      window.__CURRENT_LANG = lang;
      try { localStorage.setItem('pp_lang', lang); } catch(e){}
      var ui = uiPack(lang);
      if (!ui || !Object.keys(ui).length) return;
      document.querySelectorAll('[data-i18n]').forEach(function(el){
        var k = el.getAttribute('data-i18n');
        if (k && ui[k] != null) el.textContent = ui[k];
      });
      document.querySelectorAll('[data-i18n-placeholder]').forEach(function(el){
        var k = el.getAttribute('data-i18n-placeholder');
        if (k && ui[k] != null) el.setAttribute('placeholder', ui[k]);
      });
      var lab = document.getElementById('langLabel');
      if (lab) lab.textContent = ({'zh-TW':'繁體中文','zh-CN':'简体中文','en':'English','ja':'日本語'})[lang] || lang;
    };
    document.addEventListener('click', function(ev){
      var btn = ev.target && ev.target.closest && ev.target.closest('[data-lang]');
      if (!btn) return;
      setTimeout(function(){ window.applyDataI18n(btn.getAttribute('data-lang')); }, 40);
    }, true);
    document.addEventListener('DOMContentLoaded', function(){
      setTimeout(function(){ window.applyDataI18n(window.__CURRENT_LANG); }, 0);
    });
    // Export key runtime objects for diagnostics
    document.addEventListener('DOMContentLoaded', function(){
      try {
        if (typeof DB !== 'undefined') window.DB = DB;
        if (typeof WIKI_RECIPES !== 'undefined') window.WIKI_RECIPES = WIKI_RECIPES;
        if (typeof NPC_DATA !== 'undefined') window.NPC_DATA = NPC_DATA;
        if (typeof ensureAllRecipes === 'function') window.ensureAllRecipes = ensureAllRecipes;
        if (typeof renderRecipes === 'function') window.renderRecipes = renderRecipes;
        if (typeof renderGifts === 'function') window.renderGifts = renderGifts;
      } catch(e){}
    });
  } catch(e) { console.warn('safe i18n', e); }
})();
