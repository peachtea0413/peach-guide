/* plants.js - 種花草相關設定與完整採集物／花卉／農作物／樹木圖鑑資料 */
/* 自 index old.html 完整提取 REAL_FLOWERS / MU_CROP / REAL_TREES / GATHER_DEFS，並保留 TREE_GUIDE */

window.CROPS = { sub:'crops',   input:'#plantSearch',  grid:'#cropGrid' };
window.FLOWERS = { sub:'flowers', input:'#flowerSearch', grid:'#flowerGrid' };
window.TREES = { sub:'trees',   input:'#treeSearch',   grid:'#treeGrid' };

window.TREE_GUIDE = [
  {id:'tree-mango', name:'芒果樹', region:'塔法', produce:'芒果', note:'常見果樹，多座塔法星嶼可挖回'},
  {id:'tree-avocado', name:'酪梨樹', region:'塔法', produce:'酪梨', note:'港岸／藍洞等島常見'},
  {id:'tree-coconut', name:'椰子樹', region:'塔法', produce:'椰子', note:'椰風海濱之嶼主要來源'},
  {id:'tree-cactus', name:'仙人掌', region:'塔法', produce:'仙人掌果', note:'掌刺嶼專屬，需鏟子挖取'},
  {id:'tree-apple', name:'蘋果樹', region:'禾夏', produce:'蘋果', note:'水車嶼、梯田等常見'},
  {id:'tree-ginkgo', name:'銀杏樹', region:'禾夏', produce:'銀杏／原木', note:'秋風嶼唯一產出'},
  {id:'tree-bamboo', name:'竹子', region:'禾夏', produce:'竹子、竹筍', note:'竹夜之嶼唯一產出'},
  {id:'tree-maple', name:'楓樹', region:'禾夏', produce:'原木', note:'溪谷楓林之嶼'},
  {id:'tree-tea', name:'茶樹叢', region:'禾夏', produce:'茶葉相關', note:'晴嵐茶坡之嶼'},
  {id:'tree-pine', name:'迎客松', region:'沐雪季 H84', produce:'迎客松種子', note:'松泉嶼／雪泉嶼解謎與寶箱'},
  {id:'tree-cedar', name:'杉樹', region:'沐雪季 H84', produce:'原木', note:'雪礦嶼全星海唯一'},
  {id:'tree-plum', name:'李樹', region:'沐雪季 H84', produce:'李子', note:'雪濤／小湖／路之嶼等'},
  {id:'tree-nandin', name:'南天竹叢', region:'沐雪季 H84', produce:'觀賞／素材', note:'多座沐雪季島共通'}
];

/* ---------- 花卉原始定義（國際服繁中真實花系＋雜交） ---------- */
window.REAL_FLOWERS = [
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

/* ---------- 農作物詳細定義（含型態／果王／煥彩） ---------- */
window.MU_CROP = {"大蒜":{"grow":"1 天成熟","harvest":"可以收 1 次","seed":"星嶼探索","cat":"蔬菜作物","forms":[{"q":"瘦小","n":"瘦小大蒜","p":"6","m":null,"d":"從地裡拔起的大蒜， 有些瘦小，不影響食用。"},{"q":"一般","n":"大蒜","p":"12","m":null,"d":"從地裡拔起的大蒜， 蒜瓣飽滿，辛香濃郁。"},{"q":"奇異","n":"奇異大蒜","p":"25","m":null,"d":"從地裡拔起的大蒜， 形色奇異，紫色似乎更有風味。"},{"q":"豐碩","n":"豐碩大蒜","p":"25","m":null,"d":"從地裡拔起的大蒜， 個頭很大，看起來能做很多道菜。"},{"q":"夢幻果王","n":"夢幻果王大蒜","p":"150","m":null,"d":"人人夢寐以求的果王！ 盈盈紫光，賜予一場辛辣綺夢。"}],"rain":[{"n":"春翠果王大蒜","p":"225"},{"n":"湖青果王大蒜","p":"225"},{"n":"蓮紫果王大蒜","p":"225"},{"n":"黃霧果王大蒜","p":"270"}]},"小麥":{"grow":"1 天成熟","harvest":"可以收 1 次","seed":"格連商店購買","cat":"穀類作物","forms":[{"q":"瘦小","n":"瘦小小麥","p":"6","m":"3～12","d":"從小麥株上採摘下來的小麥， 有一點瘦小，不影響食用。"},{"q":"一般","n":"小麥","p":"12","m":"6～24","d":"從小麥株上採摘下來的小麥， 很常見，烹飪時常作為主食。"},{"q":"奇異","n":"奇異小麥","p":"25","m":"12～48","d":"從小麥株採摘下來的小麥， 形色奇異，塗上了豐收的「腮紅」。"},{"q":"豐碩","n":"豐碩小麥","p":"25","m":"12～48","d":"從小麥株採摘下來的小麥， 非常豐碩，粒粒皆……能煮一碗粥！"},{"q":"夢幻果王","n":"夢幻果王小麥","p":"150","m":"75～300","d":"人人夢寐以求的果王！ 誰，在豐收的夢裡，探出了頭？"}],"rain":[{"n":"湖青果王小麥","p":"225"},{"n":"夢粉果王小麥","p":"225"},{"n":"春翠果王小麥","p":"225"},{"n":"青雲果王小麥","p":"270"}]},"水稻":{"grow":"1 天成熟","harvest":"可以收 1 次","seed":"格連商店購買","cat":"穀類作物","forms":[{"q":"瘦小","n":"瘦小水稻","p":"6","m":"3～12","d":"從水稻株上採摘下來的水稻， 有一點瘦小，不影響食用。"},{"q":"一般","n":"水稻","p":"12","m":"6～24","d":"從水稻株上採摘下來的水稻， 很常見，是禾夏人鍾愛的主食。"},{"q":"奇異","n":"奇異水稻","p":"25","m":"12～48","d":"從水稻株採摘下來的水稻， 形色奇異，是吸飽了陽光的緣故嗎？"},{"q":"豐碩","n":"豐碩水稻","p":"25","m":"12～48","d":"從水稻株採摘下來的水稻， 非常豐碩，見證了一代代農人追求豐收的夢想。"},{"q":"夢幻果王","n":"夢幻果王水稻","p":"150","m":"75～300","d":"人人夢寐以求的果王！ 稻穗抬起頭，喚醒了豐收的夢。"}],"rain":[{"n":"蓮紫果王水稻","p":"225"},{"n":"夢粉果王水稻","p":"225"},{"n":"春翠果王水稻","p":"225"},{"n":"青雲果王水稻","p":"270"}]},"火龍果":{"grow":"1 天成熟","harvest":"可以收 1 次","seed":"星嶼探索","cat":"水果作物","forms":[{"q":"瘦小","n":"瘦小火龍果","p":"6","m":null,"d":"從火龍果株上採摘下來的火龍果， 有一點瘦小，不影響食用。"},{"q":"一般","n":"火龍果","p":"12","m":null,"d":"從火龍果株上採摘下來的火龍果， 剝開火紅的外皮，果肉清甜爽口。"},{"q":"奇異","n":"奇異火龍果","p":"25","m":null,"d":"從火龍果株採摘下來的火龍果， 金黃閃閃的，像被陽光鍍過一層。"},{"q":"豐碩","n":"豐碩火龍果","p":"25","m":null,"d":"從火龍果株上採摘下來的火龍果， 苞片如鱗層層撐開，裡頭藏著飽滿的果肉。"},{"q":"夢幻果王","n":"夢幻果王火龍果","p":"150","m":null,"d":"人人夢寐以求的果王！ 像大地燃起的一團金色火焰。"}],"rain":[{"n":"蓮紫果王火龍果","p":"225"},{"n":"晴藍果王火龍果","p":"225"},{"n":"春翠果王火龍果","p":"225"},{"n":"紫霓果王火龍果","p":"270"}]},"辣椒":{"grow":"1 天成熟","harvest":"可以收 1 次","seed":"格連商店購買","cat":"蔬菜作物","forms":[{"q":"瘦小","n":"瘦小辣椒","p":"6","m":"3～12","d":"從辣椒株上採摘下來的辣椒， 有一點瘦小，不影響食用。"},{"q":"一般","n":"辣椒","p":"12","m":"6～24","d":"從辣椒株上採摘下來的辣椒， 很常見，烹飪時能帶來特殊滋味。"},{"q":"奇異","n":"奇異辣椒","p":"25","m":"12～48","d":"從辣椒株上採摘下來的辣椒， 形色奇異，像點亮田地的小燈籠。"},{"q":"豐碩","n":"豐碩辣椒","p":"25","m":"12～48","d":"從辣椒株上採摘下來的豐碩辣椒， 遠看像一大團火在燃燒。"},{"q":"夢幻果王","n":"夢幻果王辣椒","p":"150","m":"75～300","d":"人人夢寐以求的果王！ 像戴著個小帽子。"}],"rain":[{"n":"蓮紫果王辣椒","p":"225"},{"n":"春翠果王辣椒","p":"225"},{"n":"夢粉果王辣椒","p":"225"},{"n":"藍霜果王辣椒","p":"270"}]},"小黃瓜":{"grow":"2 天成熟","harvest":"可以收 3 次","seed":"格連商店購買","cat":"蔬菜作物","forms":[{"q":"瘦小","n":"瘦小小黃瓜","p":"12","m":"6～24","d":"從小黃瓜藤採摘下來的小黃瓜， 有一點瘦小，不影響食用。"},{"q":"一般","n":"小黃瓜","p":"24","m":"12～48","d":"從小黃瓜藤上採摘下來的小黃瓜， 清新爽口，烹飪後別有一番滋味。"},{"q":"奇異","n":"奇異小黃瓜","p":"50","m":"25～100","d":"從小黃瓜藤上採摘下來的小黃瓜， 形色奇異，亮亮的，感覺像在發光。"},{"q":"豐碩","n":"豐碩小黃瓜","p":"50","m":"25～100","d":"從小黃瓜藤上採摘下來的豐碩小黃瓜， 從很遠就能聞到清新的氣息。"},{"q":"夢幻果王","n":"夢幻果王小黃瓜","p":"300","m":"150～600","d":"人人夢寐以求的果王！ 在田地裡，散發耀眼的黃色光芒。"}],"rain":[{"n":"晴藍果王小黃瓜","p":"450"},{"n":"夢粉果王小黃瓜","p":"450"},{"n":"瑰黃果王小黃瓜","p":"450"},{"n":"熾陽果王小黃瓜","p":"540"}]},"玉米":{"grow":"2 天成熟","harvest":"可以收 3 次","seed":"格連商店購買","cat":"穀類作物","forms":[{"q":"瘦小","n":"瘦小玉米","p":"12","m":"6～24","d":"從玉米株上採摘下來的玉米， 有一點瘦小，不影響食用。"},{"q":"一般","n":"玉米","p":"24","m":"12～48","d":"從玉米株上採摘下來的玉米， 很常見，是主食，是配菜，是一切可能。"},{"q":"奇異","n":"奇異玉米","p":"50","m":"25～100","d":"從玉米株上採摘下來的玉米， 它看起來很熱，但這應該是錯覺。"},{"q":"豐碩","n":"豐碩玉米","p":"50","m":"25～100","d":"從玉米株上採摘下來的豐碩玉米， 玉米粒飽滿到快要蹦出來了。"},{"q":"夢幻果王","n":"夢幻果王玉米","p":"300","m":"150～600","d":"人人夢寐以求的果王！ 有股帝王般的氣勢，不能低頭，王冠會掉。"}],"rain":[{"n":"蓮紫果王玉米","p":"450"},{"n":"晴藍果王玉米","p":"450"},{"n":"春翠果王玉米","p":"450"},{"n":"青雲果王玉米","p":"540"}]},"甜瓜":{"grow":"2 天成熟","harvest":"可以收 3 次","seed":"格連商店購買","cat":"水果作物","forms":[{"q":"瘦小","n":"瘦小甜瓜","p":"12","m":"6～24","d":"從藤蔓處採摘下來的甜瓜， 有一點瘦小，不影響食用。"},{"q":"一般","n":"甜瓜","p":"24","m":"12～48","d":"從藤蔓處採摘下來的甜瓜， 很常見，適合做成飲品或配菜。"},{"q":"奇異","n":"奇異甜瓜","p":"50","m":"25～100","d":"從藤蔓處採摘下來的甜瓜， 形色奇異，吃之前，最好先摘下它的「小帽子」。"},{"q":"豐碩","n":"豐碩甜瓜","p":"50","m":"25～100","d":"從藤蔓處採摘下來的豐碩甜瓜， 非常豐碩，一隻手抱不住……不過一根藤可以！"},{"q":"夢幻果王","n":"夢幻果王甜瓜","p":"300","m":"150～600","d":"人人夢寐以求的果王！ 連它自己都為甜美的成長感到驚喜。"}],"rain":[{"n":"夢粉果王甜瓜","p":"450"},{"n":"湖青果王甜瓜","p":"450"},{"n":"蓮紫果王甜瓜","p":"450"},{"n":"藍霜果王甜瓜","p":"540"}]},"番茄":{"grow":"2 天成熟","harvest":"可以收 3 次","seed":"格連商店購買","cat":"蔬菜作物","forms":[{"q":"瘦小","n":"瘦小番茄","p":"12","m":"6～24","d":"從番茄株上採摘下來的果實， 有一點瘦小，不影響食用。"},{"q":"一般","n":"番茄","p":"24","m":"12～48","d":"從番茄株上採摘下來的果實， 很常見，看起來生了「一堆」氣。"},{"q":"奇異","n":"奇異番茄","p":"50","m":"25～100","d":"從番茄株上採摘下來的果實， 形色奇異，粉紅圓潤，獨特的外表下是更具營養的內在！"},{"q":"豐碩","n":"豐碩番茄","p":"50","m":"25～100","d":"從番茄株上採摘下來的果實， 非常豐碩，在發自己的「光」。"},{"q":"夢幻果王","n":"夢幻果王番茄","p":"300","m":"150～600","d":"人人夢寐以求的果王！ 被自然雕刻出「生氣勃勃」的模樣。"}],"rain":[{"n":"夢粉果王番茄","p":"450"},{"n":"瑰黃果王番茄","p":"450"},{"n":"春翠果王番茄","p":"450"},{"n":"紫霓果王番茄","p":"540"}]},"百香果":{"grow":"2 天成熟","harvest":"可以收 3 次","seed":"完成友鄰事件","cat":"水果作物","forms":[{"q":"瘦小","n":"瘦小百香果","p":"12","m":null,"d":"從百香果株上採摘下來的百香果， 有一點瘦小，不影響食用。"},{"q":"一般","n":"百香果","p":"24","m":null,"d":"從百香果株上採摘下來的百香果， 很常見，自帶百般香氣。"},{"q":"奇異","n":"奇異百香果","p":"50","m":null,"d":"從百香果株上採摘下來的百香果， 形色奇異，無需靠近就能嗅到誘人的果香。"},{"q":"豐碩","n":"豐碩百香果","p":"50","m":null,"d":"從百香果株上採摘下來的百香果， 非常豐碩，這顆「星球」裡，也住著香氣撲鼻的居民嗎？"},{"q":"夢幻果王","n":"夢幻果王百香果","p":"300","m":null,"d":"人人夢寐以求的果王！ 金燦燦的果實，比黃金更香甜！"}],"rain":[{"n":"夢粉果王百香果","p":"450"},{"n":"春翠果王百香果","p":"450"},{"n":"晴藍果王百香果","p":"450"},{"n":"翠雨果王百香果","p":"540"}]},"胡蘿蔔":{"grow":"2 天成熟","harvest":"可以收 3 次","seed":"格連商店購買","cat":"蔬菜作物","forms":[{"q":"瘦小","n":"瘦小胡蘿蔔","p":"12","m":"6～24","d":"從地裡拔起的胡蘿蔔， 有一點瘦小，不影響食用。"},{"q":"一般","n":"胡蘿蔔","p":"24","m":"12～48","d":"從地裡拔起的胡蘿蔔， 長得很健康，食用起來也是。"},{"q":"奇異","n":"奇異胡蘿蔔","p":"50","m":"25～100","d":"從地裡拔起的胡蘿蔔， 好像被大地憋紅了臉。"},{"q":"豐碩","n":"豐碩胡蘿蔔","p":"50","m":"25～100","d":"從地裡拔起的胡蘿蔔， 很豐碩，在星空街市應該很受歡迎。"},{"q":"夢幻果王","n":"夢幻果王胡蘿蔔","p":"300","m":"150～600","d":"人人夢寐以求的果王！ 巨大又夢幻，像一座從動畫中走出來的小房子。"}],"rain":[{"n":"湖青果王胡蘿蔔","p":"450"},{"n":"春翠果王胡蘿蔔","p":"450"},{"n":"蓮紫果王胡蘿蔔","p":"450"},{"n":"黃霧果王胡蘿蔔","p":"540"}]},"茄子":{"grow":"2 天成熟","harvest":"可以收 3 次","seed":"格連商店購買","cat":"蔬菜作物","forms":[{"q":"瘦小","n":"瘦小茄子","p":"12","m":"6～24","d":"從茄子株上採摘下來的茄子， 有一點瘦小，不影響食用。"},{"q":"一般","n":"茄子","p":"24","m":"12～48","d":"從茄子株上採摘下來的茄子， 紫意盈盈頭，掛滿枝。"},{"q":"奇異","n":"奇異茄子","p":"50","m":"25～100","d":"從茄子株採摘下來的茄子， 形色奇異，彷彿坐在雪裡。"},{"q":"豐碩","n":"豐碩茄子","p":"50","m":"25～100","d":"從茄子株上採摘下來的茄子， 很豐碩，快掉到地上了。"},{"q":"夢幻果王","n":"夢幻果王茄子","p":"300","m":"150～600","d":"人人夢寐以求的果王！ 有著夢幻如油畫般的色彩。"}],"rain":[{"n":"瑰黃果王茄子","p":"450"},{"n":"湖青果王茄子","p":"450"},{"n":"春翠果王茄子","p":"450"},{"n":"熾陽果王茄子","p":"540"}]},"草莓":{"grow":"2 天成熟","harvest":"可以收 3 次","seed":"格連商店購買","cat":"水果作物","forms":[{"q":"瘦小","n":"瘦小草莓","p":"12","m":"6～24","d":"從草莓株上採摘下來的草莓， 有一點瘦小，不影響食用。"},{"q":"一般","n":"草莓","p":"24","m":"12～48","d":"從草莓株上採摘下來的草莓， 甜甜的，很適合用來烹飪甜蜜的食物。"},{"q":"奇異","n":"奇異草莓","p":"50","m":"25～100","d":"從草莓株採摘下來的草莓， 形色奇異，擁有白巧克力一般的色彩。"},{"q":"豐碩","n":"豐碩草莓","p":"50","m":"25～100","d":"從草莓株上採摘下來的豐碩草莓， 飽滿多汁，彷彿一觸即破。"},{"q":"夢幻果王","n":"夢幻果王草莓","p":"300","m":"150～600","d":"人人夢寐以求的果王！ 白寶石一般珠圓玉潤，畫出甜甜愛心。"}],"rain":[{"n":"瑰黃果王草莓","p":"450"},{"n":"晴藍果王草莓","p":"450"},{"n":"蓮紫果王草莓","p":"450"},{"n":"藍霜果王草莓","p":"540"}]},"藍莓":{"grow":"2 天成熟","harvest":"可以收 3 次","seed":"星嶼探索","cat":"水果作物","forms":[{"q":"瘦小","n":"瘦小藍莓","p":"12","m":null,"d":"從藍莓株上採摘下來的藍莓， 有些瘦小，不影響食用。"},{"q":"一般","n":"藍莓","p":"24","m":null,"d":"從藍莓株上採摘下來的藍莓， 很常見，酸甜可口。"},{"q":"奇異","n":"奇異藍莓","p":"50","m":null,"d":"從藍莓株採摘下來的藍莓， 形色奇異，粉嫩清甜，如一縷清新的春風。"},{"q":"豐碩","n":"豐碩藍莓","p":"50","m":null,"d":"從藍莓株上採摘下來的藍莓， 圓滾飽滿，馬上就要從枝頭滾下來了。"},{"q":"夢幻果王","n":"夢幻果王藍莓","p":"300","m":null,"d":"人人夢寐以求的果王！ 酸酸甜甜，把整個春天都抱進了懷裡。"}],"rain":[{"n":"湖青果王藍莓","p":"450"},{"n":"瑰黃果王藍莓","p":"450"},{"n":"蓮紫果王藍莓","p":"450"},{"n":"翠雨果王藍莓","p":"540"}]},"馬鈴薯":{"grow":"2 天成熟","harvest":"可以收 3 次","seed":"格連商店購買","cat":"蔬菜作物","forms":[{"q":"瘦小","n":"瘦小馬鈴薯","p":"12","m":"6～24","d":"從根莖處採摘下來的馬鈴薯， 有一點瘦小，不影響食用。"},{"q":"一般","n":"馬鈴薯","p":"24","m":"12～48","d":"從根莖處採摘下來的馬鈴薯， 很常見，烤或煮都很合適。"},{"q":"奇異","n":"奇異馬鈴薯","p":"50","m":"25～100","d":"從根莖處採摘下來的馬鈴薯， 形色奇異，圓滾滾的，彷彿泥土中長出的小太陽。"},{"q":"豐碩","n":"豐碩馬鈴薯","p":"50","m":"25～100","d":"從根莖處採摘下來的豐碩馬鈴薯， 大得像等不及要從土裡冒出來。"},{"q":"夢幻果王","n":"夢幻果王馬鈴薯","p":"300","m":"150～600","d":"人人夢寐以求的果王！ 看起來像在做鬼臉。"}],"rain":[{"n":"夢粉果王馬鈴薯","p":"450"},{"n":"瑰黃果王馬鈴薯","p":"450"},{"n":"春翠果王馬鈴薯","p":"450"},{"n":"紫霓果王馬鈴薯","p":"540"}]},"高麗菜":{"grow":"2 天成熟","harvest":"可以收 3 次","seed":"格連商店購買","cat":"蔬菜作物","forms":[{"q":"瘦小","n":"瘦小高麗菜","p":"12","m":"6～24","d":"從菜叢裡採摘下來的高麗菜， 有一點瘦小，不影響食用。"},{"q":"一般","n":"高麗菜","p":"24","m":"12～48","d":"從菜叢中採摘下來的高麗菜， 很常見，榨汁或烹煮都合適。"},{"q":"奇異","n":"奇異高麗菜","p":"50","m":"25～100","d":"從菜叢中採摘下來的高麗菜， 形色奇異，葉片彷彿在畫心。"},{"q":"豐碩","n":"豐碩高麗菜","p":"50","m":"25～100","d":"從菜叢中採摘下來的高麗菜， 大得像一盆綻開的盆栽。"},{"q":"夢幻果王","n":"夢幻果王高麗菜","p":"300","m":"150～600","d":"人人夢寐以求的果王！ 高麗菜沉睡其中。"}],"rain":[{"n":"夢粉果王高麗菜","p":"450"},{"n":"瑰黃果王高麗菜","p":"450"},{"n":"晴藍果王高麗菜","p":"450"},{"n":"黃霧果王高麗菜","p":"540"}]},"鳳梨":{"grow":"2 天成熟","harvest":"可以收 3 次","seed":"格連商店購買","cat":"水果作物","forms":[{"q":"瘦小","n":"瘦小鳳梨","p":"12","m":"6～24","d":"從鳳梨株上採摘下來的鳳梨， 有一點瘦小，不影響食用。"},{"q":"一般","n":"鳳梨","p":"24","m":"12～48","d":"從鳳梨株上採摘下來的鳳梨， 很常見，烹煮烤榨都好吃。"},{"q":"奇異","n":"奇異鳳梨","p":"50","m":"25～100","d":"從鳳梨株上採摘下來的鳳梨， 鮮豔的果實可能有毒，鳳梨除外。"},{"q":"豐碩","n":"豐碩鳳梨","p":"50","m":"25～100","d":"從鳳梨株上採摘下來的豐碩鳳梨， 請小心，被鳳梨砸暈的機率不為零。"},{"q":"夢幻果王","n":"夢幻果王鳳梨","p":"300","m":"150～600","d":"人人夢寐以求的果王！ 看起來很和藹…… 嗯？和藹？"}],"rain":[{"n":"夢粉果王鳳梨","p":"450"},{"n":"晴藍果王鳳梨","p":"450"},{"n":"春翠果王鳳梨","p":"450"},{"n":"翠雨果王鳳梨","p":"540"}]}};

/* ---------- 樹木／灌木原始定義 ---------- */
window.REAL_TREES = [
  {name:'李樹', size:'果樹 · 2×2', seedSource:'禾夏星系', growTime:'成長 3 天', price:200, desc:'果樹。掉落李子、原木、樹膠，機率掉家具創想卡。', note:'禾夏星系常見果樹。'},
  {name:'芒果樹', size:'果樹 · 2×2', seedSource:'塔法星系', growTime:'成長 3 天', price:220, desc:'果樹。掉落芒果、熱木、樹膠，機率掉家具創想卡。', note:'塔法星系常見果樹。'},
  {name:'蘋果樹', size:'果樹 · 2×2', seedSource:'禾夏星系／沐雪季星嶼', growTime:'成長 3 天', price:200, desc:'果樹。掉落蘋果、原木、樹膠，機率掉家具創想卡。', note:'禾夏與沐雪季星嶼常見。'},
  {name:'酪梨樹', size:'果樹 · 2×2', seedSource:'塔法星系星嶼', growTime:'成長 3 天', price:220, desc:'果樹。掉落酪梨、熱木、樹膠，機率掉家具創想卡。', note:'塔法星嶼果樹。'},
  {name:'椰子樹', size:'果樹 · 2×2', seedSource:'塔法星系（夜岸嶼）', growTime:'成長 3 天', price:240, desc:'果樹。掉落椰子、原木、樹膠。', note:'夜岸嶼（椰風海濱之嶼）主要來源。'},
  {name:'銀杏樹', size:'景觀樹 · 3×3', seedSource:'禾夏星系（秋風嶼／高山區／無人販賣車）', growTime:'成長 3 天', price:260, desc:'觀賞與木材樹。掉落銀杏木、樹膠。', note:'建議用鏟子挖取；秋風嶼唯一穩定產出。'},
  {name:'杉樹', size:'景觀樹 · 3×3', seedSource:'沐雪季（雪礦嶼）／高山區', growTime:'成長 3 天', price:280, desc:'觀賞與木材樹。掉落杉木、樹膠。', note:'雪礦嶼專屬特產；全星海唯一產出杉樹。'},
  {name:'迎客松', size:'景觀樹 · 3×3', seedSource:'沐雪季（松泉嶼、雪泉嶼）', growTime:'成長 3 天', price:300, desc:'季節限定樹。掉落木材、樹膠。', note:'寶箱可得迎客松種子×10。'},
  {name:'竹子', size:'竹叢 · 2×2', seedSource:'禾夏星系（竹夜之嶼）／無人販賣車', growTime:'成長 3 天', price:180, desc:'特殊植被。掉落竹木；周邊地面可採集竹筍。', note:'竹夜之嶼唯一產出竹子與竹筍。'},
  {name:'猴麵包樹', size:'巨木 · 3×3', seedSource:'塔法山區／星嶼探索／第四天解鎖', growTime:'成長 3 天', price:320, desc:'特殊巨木。掉落猴麵包木、樹膠。', note:'亦稱猢猻木；第四天後解鎖相關取得。'},
  {name:'龍血樹', size:'景觀樹 · 3×3', seedSource:'塔法星系星嶼／無人販賣車', growTime:'成長 3 天', price:340, desc:'特殊樹木。掉落龍血木、樹膠。', note:'塔法原生；切口可滲樹脂。'},
  {name:'仙人掌', size:'多肉 · 1×1', seedSource:'塔法星系（掌刺嶼）', growTime:'成長 3 天', price:160, desc:'沙漠特產。採收掉落仙人掌果；可用鏟子挖回種植。', note:'掌刺嶼專屬；全星海唯一產出仙人掌果。'},
  {name:'禾夏花樹＆塔法花樹', size:'景觀花樹 · 3×3', seedSource:'禾夏／塔法第四天解鎖及格連商店', growTime:'成長 3 天', price:240, desc:'星系原生花樹。掉落木材（塔法花樹掉熱木）與樹膠。', note:'禾夏花樹與塔法花樹；第四天解鎖或格連商店取得。'}
];

/* ---------- 採集素材（木材／礦石／黏著劑／海灘／特殊等） ---------- */
window.GATHER_DEFS = [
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

/* ---------- 簡易作物清單（名稱／類別／天數，相容舊邏輯） ---------- */
window.CROP_DEFS = [
  ['小麥','穀類作物',6],['番茄','蔬菜作物',12],['百香果','水果作物',12],
  ['馬鈴薯','蔬菜作物',10],['胡蘿蔔','蔬菜作物',9],['南瓜','蔬菜作物',18],
  ['辣椒','蔬菜作物',8],['竹筍','蔬菜作物',11],['蘑菇','蔬菜作物',14],
  ['洋蔥','蔬菜作物',9],['草莓','水果作物',16],['藍莓','水果作物',18],
  ['奇異果','水果作物',20],['櫻桃','水果作物',24],['火龍果','水果作物',22],
  ['玉米','穀類作物',10],['稻米','穀類作物',12]
];

/**
 * 將本檔資料灌入 DB（若頁面已有 DB 物件）。
 * 可重複呼叫；會覆寫 DB.flowers / DB.crops / DB.trees / DB.materials 相關內容。
 */
window.initPlantData = function initPlantData(DB) {
  if (!DB) DB = (typeof window.DB !== 'undefined' ? window.DB : null);
  if (!DB) return null;

  // 花卉 + 雜交
  DB.flowers = [];
  DB.hybrids = DB.hybrids || [];
  // 清掉先前由本函式產生的雜交（避免重複）
  DB.hybrids = (DB.hybrids || []).filter(function(h) { return !(h && h.id && String(h.id).indexOf('hy-') === 0); });
  var fid = 1;
  (window.REAL_FLOWERS || []).forEach(function(f) {
    var name = (f.color === '紫' && f.species === '紫羅蘭') ? '紫紫羅蘭' : (f.color + f.species);
    var hybrid = f.hybrid ? { mother: f.hybrid.mother, father: f.hybrid.father, rate: null } : { mother:'', father:'', rate:null };
    var item = {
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

  // 樹木
  DB.trees = [];
  (window.REAL_TREES || []).forEach(function(tr, i) {
    DB.trees.push({
      id: 'tr-' + (i + 1),
      name: tr.name,
      type: '樹木·灌木',
      seedSource: tr.seedSource,
      level: 1 + (i % 7),
      growTime: tr.growTime,
      price: 160 + i * 20,
      size: tr.size,
      desc: tr.desc,
      note: tr.note || ''
    });
  });

  // 作物
  DB.crops = [];
  var MU = window.MU_CROP || {};
  Object.keys(MU).forEach(function(name, i) {
    var m = MU[name];
    var forms = (m.forms || []).map(function(f, k) {
      return {
        name: f.q, full: f.n, price: (f.p == null ? null : Number(f.p)), market: f.m || null,
        desc: f.d || '', emoji: ['🌱','🌿','🌸','🍀','🌟'][k]
      };
    });
    var rainbow = (m.rain || []).map(function(r) {
      return { name: r.n, price: (r.p == null ? null : Number(r.p)) };
    });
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
  DB.crops.forEach(function(c) { window.__KIND[c.id] = '農作物'; });

  // 採集素材
  DB.materials = DB.materials || [];
  // 移除先前由 GATHER 產生的 mt- 項目再重建
  DB.materials = DB.materials.filter(function(x) { return !(x && x.id && String(x.id).indexOf('mt-') === 0); });
  (window.GATHER_DEFS || []).forEach(function(g, i) {
    var name = g[0], en = g[1], type = g[2], desc = g[3], source = g[4], use = g[5];
    if (type === '兌換券' || type === '活動代幣') {
      // 兌換券／活動代幣通常進百科，此處仍可選擇略過
      return;
    }
    DB.materials.push({ id: 'mt-' + (i + 1), name: name, en: en, type: type, source: source, use: use, desc: desc, note: '' });
  });

  // 方便一次取用的彙總
  window.PLANT_DATA = {
    crops: DB.crops,
    flowers: DB.flowers,
    trees: DB.trees,
    materials: DB.materials,
    hybrids: DB.hybrids,
    treeGuide: window.TREE_GUIDE,
    realFlowers: window.REAL_FLOWERS,
    realTrees: window.REAL_TREES,
    muCrop: window.MU_CROP,
    gatherDefs: window.GATHER_DEFS
  };

  return window.PLANT_DATA;
};

// 若 DB 已存在則自動初始化
if (typeof window.DB !== 'undefined' && window.DB) {
  try { window.initPlantData(window.DB); } catch (e) { console.warn('initPlantData', e); }
}


document.addEventListener('DOMContentLoaded', function(){
  try {
    if (typeof window.DB === 'undefined') window.DB = {};
    if (typeof window.initPlantData === 'function') window.initPlantData(window.DB);
  } catch (e) { console.warn('plants DOM init', e); }
});
