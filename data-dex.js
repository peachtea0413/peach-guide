/* data-dex.js — 生物圖鑑：魚類／昆蟲生成 + dexNo 指派
 * 趕海 SEA_CORE 以 guide_data.js 為準，不在此重複定義
 */
(function(global){
"use strict";
if (!global.DB) global.DB = {};
var DB = global.DB;
if (!DB.creatures) DB.creatures = [];
if (typeof global.cid !== "number") global.cid = 1;

const CREATURE_QUALITY_POOL = ['普通','普通','普通','珍稀','特等'];
const CREATURE_SEASON_POOL = ['全年','春','夏','秋','冬','春、夏','秋、冬'];
const CREATURE_TIME_POOL = ['全天','白天','夜晚'];
const CREATURE_WEATHER_POOL = ['不限','雨天限定','下雪限定'];

function pushCreature(name, type, i, locPool){
  try {
    const loc = (locPool && locPool.length) ? locPool[i % locPool.length] : '待補充';
    if (typeof global.cid !== "number") global.cid = 1;
    const id = 'cr-' + (global.cid++);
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
try { (window.SEA_CORE || SEA_CORE || []).forEach(function(row, i){
  const id = 'cr-' + (global.cid++);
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



/* 若 guide_data 的 SEA_CORE 已存在且 creatures 尚無趕海，補一次 */
try {
  var sea = global.SEA_CORE || (typeof SEA_CORE !== "undefined" ? SEA_CORE : null);
  if (sea && Array.isArray(sea)) {
    var hasSea = (DB.creatures || []).some(function(c){ return c.category === "趕海生物"; });
    if (!hasSea) {
      sea.forEach(function(row, i){
        var wea = row.wea || "任意天氣";
        if (/任意/.test(wea)) wea = "不限";
        else if (/雨/.test(wea)) wea = "雨天限定";
        else if (/雪/.test(wea)) wea = "下雪限定";
        DB.creatures.push({
          id: "cr-sea-" + (i + 1),
          name: row.name,
          category: "趕海生物",
          quality: "普通",
          season: row.sea || "全年",
          time: row.time || "全天",
          weather: wea,
          location: "潮間帶",
          region: row.reg || "全地區",
          level: null, size: "", price: null,
          desc: "潮間帶趕海生物，使用長柄夾拾潮取得。",
          note: "", nameEn: ""
        });
      });
    }
  }
} catch (e) { console.warn("sea fill", e); }

/* dexNo 指派 */
(function assignCreatureDexNumbers(){
  try {
    if (!DB.creatures || !DB.creatures.length) return;
    ["魚類","昆蟲","趕海生物"].forEach(function(cat){
      DB.creatures.filter(function(c){ return c.category === cat; }).forEach(function(c, i){
        c.dexNo = String(i + 1).padStart(3, "0");
      });
    });
    DB.creatures.forEach(function(c){
      var n = (c.name || "").replace(/\s/g, "");
      if (n === "翻車魨" || n === "翻車魚" || n.indexOf("翻車") >= 0) c.dexNo = "095";
    });
    var extra = 1;
    DB.creatures.forEach(function(c){
      if (!c.dexNo) c.dexNo = String(extra++).padStart(3, "0");
    });
  } catch (e) { console.warn("assignCreatureDexNumbers", e); }
})();

})(window);
