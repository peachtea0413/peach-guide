/* islands.js - 全 36 座星嶼資料 */
window.ISLET_DATA = [
  {id:'is-taffa-01',galaxy:'taffa',no:'01',name:'港岸之嶼（Harborside / 立柱之嶼）',reward:'海魚｜漂流星×1',puzzle:'無',guide:'第一次旅行起開放；沿碼頭木柱與海岸垂釣大型海魚。',eco:'海魚10種（花尾燕魟、大黃魚、小丑魚等）',produce:'酪梨樹、酪梨、百子蓮、樹膠',note:'塔法區基礎海釣島，無全星海唯一特產。'},
  {id:'is-taffa-02',galaxy:'taffa',no:'02',name:'礦谷之嶼（Orevale / 灘野灰礦之嶼）',reward:'礦石｜漂流星×1',puzzle:'無',guide:'第一次旅行起開放；建議帶敲礦擅長友鄰（蠻蠻、熱貝爾）刷取高階礦脈。',eco:'礦石與基礎昆蟲',produce:'石英、鐵礦石、流金石、芒果樹、芒果、松葉牡丹',note:'全星海僅3座礦石專屬島之一，缺鐵礦與流金石必刷。'},
  {id:'is-taffa-03',galaxy:'taffa',no:'03',name:'藍洞之嶼（Blue Cave / 灰岸藍洞之嶼）',reward:'拾潮｜漂流星×1',puzzle:'有（潮汐與洞穴探索）',guide:'需先拜訪8座不同星嶼後解鎖；退潮時沿藍洞淺灘與礁石區趕海拾潮。',eco:'海岸生物14種',produce:'酪梨樹、酪梨、百子蓮、樹膠',note:'塔法區主要趕海拾潮聖地。'},
  {id:'is-taffa-04',galaxy:'taffa',no:'04',name:'果園嶼（Orchard / 熱果之嶼）',reward:'作物特產｜漂流星×1',puzzle:'有（水果擺放謎題＋豐饒寶箱×5）',guide:'打開背包將一顆「火龍果」直接放置（Place）在其他水果中間空地即可出現漂流星；另有5個豐饒寶箱。',eco:'河魚10種、昆蟲10種',produce:'火龍果、沙漠玫瑰叢、觀賞用植物、酪梨、芒果',note:'全星海唯一產出「火龍果」與「沙漠玫瑰叢」的島嶼！'},
  {id:'is-taffa-05',galaxy:'taffa',no:'05',name:'夜蟲嶼（Evenbuzz / 向陽田地之嶼）',reward:'昆蟲｜漂流星×1',puzzle:'無',guide:'需先拜訪8座不同星嶼後解鎖；建議黃昏或夜間登島，慢速靠近花叢捕捉稀有甲蟲與蝴蝶。',eco:'昆蟲15種',produce:'芒果樹、酪梨樹、百子蓮、芒果、酪梨',note:'塔法區稀有昆蟲專屬聚集地。'},
  {id:'is-taffa-06',galaxy:'taffa',no:'06',name:'夜市嶼（Night Market / 熱椒之嶼）',reward:'拾潮｜漂流星×1',puzzle:'無',guide:'需先拜訪8座不同星嶼後解鎖；沿熱鬧海岸線與淺灘區域搜尋海岸生物陰影。',eco:'海岸生物13種',produce:'酪梨樹、酪梨、美人蕉、樹膠',note:'海岸生物多樣性極高。'},
  {id:'is-taffa-07',galaxy:'taffa',no:'07',name:'陶罐花池之嶼（Claypot / 陶罐之嶼）',reward:'潮汐星｜漂流星×3',puzzle:'有（花池陶罐謎題）',guide:'需先拜訪8座不同星嶼後解鎖；依花池周圍陶罐排列提示完成互動可收集3顆漂流星，兩把遮陽傘之間台階上有稀有寶箱。',eco:'昆蟲與河魚',produce:'觀賞花卉、樹膠',note:'全星海僅3座「3星解謎島」之一，單次可拿3顆漂流星。'},
  {id:'is-taffa-08',galaxy:'taffa',no:'08',name:'掌刺嶼（Cactus / 仙人忘星之嶼）',reward:'特產種子｜漂流星×1',puzzle:'無',guide:'第一次旅行起開放；採收仙人掌果後，記得用鏟子把整株仙人掌挖回自家星球種植。',eco:'沙地昆蟲',produce:'仙人掌、仙人掌果、樹膠',note:'全星海唯一產出「仙人掌果」的島嶼。'},
  {id:'is-taffa-09',galaxy:'taffa',no:'09',name:'柵欄嶼（Fence / 圍欄之嶼）',reward:'昆蟲與探索｜漂流星×1',puzzle:'有（捕捉跳躍螳螂）',guide:'擊碎圍欄內礦石後躲在圍欄中，用捕蟲網捕捉在圍欄間來回跳躍的螳螂即可獲得漂流星；穿過兩個圓木圈可找到寶箱。',eco:'陸地昆蟲與基礎魚類',produce:'芒果樹、百子蓮、原木、樹膠',note:'解謎趣味性高，寶箱每日換日重置。'},
  {id:'is-taffa-10',galaxy:'taffa',no:'10',name:'夜岸嶼（Nightshore / 椰風海濱之嶼）',reward:'特產種子｜漂流星×1',puzzle:'無',guide:'搖晃海灘邊的椰子樹可掉落椰子，並可帶回特殊海濱植物與種子。',eco:'海魚與海岸生物',produce:'椰子樹、椰子、美人蕉、樹膠',note:'塔法區特殊植被與椰子主要來源島。'},
  {id:'is-taffa-11',galaxy:'taffa',no:'11',name:'飛瀑嶼（Cascade / 雙瀑溪流之嶼）',reward:'河魚｜漂流星×1',puzzle:'無',guide:'沿瀑布上下游水域與深水潭垂釣稀有淡水魚群。',eco:'淡水魚類',produce:'酪梨樹、百子蓮、原木、樹膠',note:'塔法區專屬淡水釣魚星嶼。'},
  {id:'is-taffa-12',galaxy:'taffa',no:'12',name:'小罐嶼（Little Jar / 罐影溪嶼）',reward:'河海魚｜漂流星×1',puzzle:'無',guide:'同時擁有淡水溪流與入海口水域，適合一次補齊多種水生圖鑑。',eco:'淡水魚與海魚',produce:'芒果樹、松葉牡丹、原木、樹膠',note:'塔法區雙棲水生生物島嶼。'},
  {id:'is-hexia-01',galaxy:'hexia',no:'01',name:'水車嶼（Waterwheel / 風車河道之嶼）',reward:'河海魚｜漂流星×1',puzzle:'無',guide:'需先拜訪8座不同星嶼後解鎖；水車河道與入海口皆可垂釣，魚種極為豐富。',eco:'淡水魚與海魚共22種',produce:'蘋果樹、蘋果、風鈴草、樹膠',note:'常駐雙棲釣魚聖地，建議帶釣魚高手登島。'},
  {id:'is-hexia-02',galaxy:'hexia',no:'02',name:'秋風嶼（Autumnbreeze / 聽麥之嶼）',reward:'特產種子｜漂流星×1',puzzle:'無',guide:'第一次旅行起開放；滿地金黃銀杏林，記得帶鏟子挖取銀杏樹帶回家。',eco:'昆蟲與基礎魚類14種',produce:'銀杏樹、梔子花叢、原木、向日葵、樹膠',note:'全星海唯一穩定產出「銀杏樹」的島嶼！'},
  {id:'is-hexia-03',galaxy:'hexia',no:'03',name:'竹夜之嶼（Night Bamboo）',reward:'特產種子｜漂流星×1',puzzle:'無',guide:'第一次旅行起開放；過橋上到最高層圍棋盤旁的竹子處可拿漂流星，下層小池塘邊有寶箱；地上可採竹筍。',eco:'昆蟲與竹林生物',produce:'竹子、竹筍、杜鵑花叢、樹膠',note:'全星海唯一產出「竹子」與「竹筍」的島嶼！'},
  {id:'is-hexia-04',galaxy:'hexia',no:'04',name:'蒜園嶼（Garlic Garden / 識蒜之嶼）',reward:'作物特產｜漂流星×1',puzzle:'有（推箱子／棋子謎題）',guide:'將田地周邊的石塊／棋子推至指定機關位置即可解鎖漂流星；田地上可採收大量大蒜。',eco:'田園昆蟲',produce:'大蒜、基礎農作物、樹膠',note:'全星海唯一產出「大蒜」的專屬星嶼！'},
  {id:'is-hexia-05',galaxy:'hexia',no:'05',name:'灰礦之嶼（Ashen Ore）',reward:'礦石｜漂流星×1',puzzle:'無',guide:'第一次旅行起開放；專注敲擊島上所有礦脈，收集鐵礦石與流金石。',eco:'礦石與昆蟲',produce:'碎石、石英、鐵礦石、流金石',note:'全星海僅3座礦石專屬島之一。'},
  {id:'is-hexia-06',galaxy:'hexia',no:'06',name:'花園嶼（Garden / 陶罐花池謎題嶼）',reward:'潮汐星｜漂流星×3',puzzle:'有（花盆擺放謎題）',guide:'需先拜訪8座不同星嶼後解鎖；依花壇提示調整發光盆栽位置，一次可解鎖3顆漂流星與稀有寶箱。',eco:'田園昆蟲與河魚',produce:'觀賞花卉、蘋果樹、樹膠',note:'禾夏區唯一的「3星解謎島」，高收益必訪。'},
  {id:'is-hexia-07',galaxy:'hexia',no:'07',name:'湖心嶼（Lakeheart / 轉角湖心露嶼）',reward:'河魚｜漂流星×1',puzzle:'有（花卉補種謎題）',guide:'將周圍的花朵挖起並重新種植到湖心花壇的正確空位上即可獲得漂流星；沿湖垂釣淡水魚。',eco:'淡水魚與林間昆蟲',produce:'風鈴草、蘋果樹、原木、樹膠',note:'禾夏區主要淡水湖釣點。'},
  {id:'is-hexia-08',galaxy:'hexia',no:'08',name:'雙子海灘之嶼（Twin Beach）',reward:'拾潮｜漂流星×1',puzzle:'有（貝殼軌跡挖掘謎題）',guide:'跟隨沙灘上排成一列的貝殼軌跡，在終點處用鏟子挖掘即可挖出隱藏漂流星與寶藏。',eco:'海岸生物15種',produce:'海貝、風鈴草、蘋果、樹膠',note:'雙海灣趕海聖地，解謎非常直觀。'},
  {id:'is-hexia-09',galaxy:'hexia',no:'09',name:'礁石嶼（Reef / 珊瑚礁之嶼）',reward:'拾潮｜漂流星×1',puzzle:'無',guide:'沿退潮後的珊瑚礁與淺水灘尋找高稀有度趕海生物。',eco:'海岸生物與淺海生物',produce:'海貝、梔子花叢、樹膠',note:'禾夏區另一座核心拾潮島。'},
  {id:'is-hexia-10',galaxy:'hexia',no:'10',name:'翠谷幽蘭之嶼（Seaside / 海濱田野之嶼）',reward:'昆蟲｜漂流星×1',puzzle:'無',guide:'攜帶捕蟲網慢速靠近海濱草地與花叢捕捉稀有蝴蝶與甲蟲。',eco:'稀有蝴蝶與甲蟲16種',produce:'蘭花叢、杜鵑花叢、樹膠',note:'禾夏區高稀有度昆蟲刷新點。'},
  {id:'is-hexia-11',galaxy:'hexia',no:'11',name:'夜營嶼（Nightcamp / 篝話之嶼）',reward:'河魚｜漂流星×1',puzzle:'無',guide:'沿露營地周邊溪流垂釣夜間活動的淡水魚類。',eco:'河魚與夜間昆蟲',produce:'風鈴草、原木、樹膠',note:'露營主題星嶼。'},
  {id:'is-hexia-12',galaxy:'hexia',no:'12',name:'木屋嶼（Cabin / 晴嵐林屋之嶼）',reward:'昆蟲與特產｜漂流星×1',puzzle:'無',guide:'探索森林木屋周邊，採集林木與捕捉樹棲昆蟲。',eco:'山林昆蟲',produce:'梔子花叢、杜鵑花叢、原木、樹膠',note:'森林木屋主題星嶼。'},
  {id:'is-snow-01',galaxy:'snow',no:'01',name:'海灘嶼（Beach / 夜梔之嶼）',reward:'拾潮｜漂流星×1',puzzle:'無',guide:'第一次旅行起開放；無機關，建議攜帶趕海高手（多杰朗、緹卡）提升稀有冬季趕海生物機率。',eco:'海岸生物21種（螯龍蝦、藍禮服海膽、皇金鮑等）',produce:'白／紅／橙冰凌花、南天竹叢、蘋果、樹膠',note:'沐雪季基礎拾潮島，必採三色冰凌花。',open:'第一次旅行起開放',season:'沐雪季'},
  {id:'is-snow-02',galaxy:'snow',no:'02',name:'松泉嶼（Pinespring / 竹音流水之嶼）',reward:'特產島｜漂流星×1',puzzle:'有（音符石磚謎題）',guide:'觀察石磚音符順序，依「哆、來、咪」順序在對應缺口種下 1 階段迎客松樹苗即可解開寶箱。',eco:'河魚與昆蟲38種',produce:'迎客松、白／紅／橙冰凌花、樹膠',note:'寶箱含迎客松種子×10、樹膠×2。',open:'有解謎機關',season:'沐雪季'},
  {id:'is-snow-03',galaxy:'snow',no:'03',name:'雪原嶼（Snowfield / 夜影艇風之嶼）',reward:'昆蟲｜漂流星×1',puzzle:'有（雪怪花束謎題）',guide:'需先拜訪8座星嶼解鎖；觀察柵欄旁異色花的顏色，撿起地上雪球投向相同顏色的雪之怪物。',eco:'昆蟲18種（暴風雪豹紋守宮、大紫蛺蝶、白金龜等）',produce:'白／紅／橙冰凌花、南天竹叢、蘋果',note:'冬季稀有昆蟲專屬刷新島嶼。',open:'需先拜訪8座星嶼後解鎖',season:'沐雪季'},
  {id:'is-snow-04',galaxy:'snow',no:'04',name:'雪濤嶼（Snowtide / 夜泊之嶼）',reward:'河海魚｜漂流星×1',puzzle:'無',guide:'需先拜訪8座星嶼後解鎖；無機關，直接沿河岸與海岸線垂釣即可。',eco:'河魚與海魚共38種（藍鰭金槍魚、帝王鮭、銀龍魚等）',produce:'白／紅／橙冰凌花、南天竹叢、李子',note:'雙棲釣魚聖地，寶箱含樹膠×1、碎錢×50。',open:'需先拜訪8座星嶼後解鎖',season:'沐雪季'},
  {id:'is-snow-05',galaxy:'snow',no:'05',name:'雪礦嶼（Snowmine / 礦山之嶼）',reward:'礦石｜漂流星×1',puzzle:'無',guide:'第一次旅行起開放；無機關，建議攜帶熱貝爾或蠻蠻一起敲礦提高產量。',eco:'昆蟲18種',produce:'杉樹、石英、鐵礦石、流金石、原木、南天竹叢、紫羅蘭',note:'全星海唯一產出「杉樹」的島嶼，缺礦必刷。',open:'第一次旅行起開放',season:'沐雪季'},
  {id:'is-snow-06',galaxy:'snow',no:'06',name:'雪棧之嶼（Snowy Boardwalk / 橋棧迷蹤露嶼）',reward:'潮汐星｜漂流星×3',puzzle:'有（雙重雪球謎題）',guide:'需先拜訪8座星嶼解鎖；①帽子戲法：用雪球擊中3隻雪怪；②雪球方程式：沿粉色道路滾大雪球至終點；第3顆星星在溝槽底部。',eco:'河魚與昆蟲36種',produce:'黃小麗花、南天竹叢、蘋果',note:'單次最高可拿3顆漂流星；精緻寶箱含紅／白側金盞花種子各×5、碎錢×200。',open:'需拜訪8座星嶼後解鎖',season:'沐雪季'},
  {id:'is-snow-07',galaxy:'snow',no:'07',name:'小湖嶼（Little Pond / 流水湖心之嶼）',reward:'河魚｜漂流星×1',puzzle:'無',guide:'第一次旅行起開放；無機關，圍繞湖心水域專攻淡水魚群。',eco:'淡水魚16種（銀龍魚、紅鮭、雪麗旗鳉等）',produce:'黃／橙／青小麗花、李樹、蘋果',note:'寶箱含樹膠×1、碎錢×50。',open:'第一次旅行起開放',season:'沐雪季'},
  {id:'is-snow-08',galaxy:'snow',no:'08',name:'路之嶼（Islet of Paths / 風車小港之嶼）',reward:'海魚｜漂流星×1',puzzle:'無',guide:'第一次旅行起開放；無機關，建議攜帶釣魚高手（薩飛里、多杰朗）釣取大型海魚。',eco:'海魚17種（黑鮪、小丑魚、花尾燕魟等）',produce:'白／紅／橙冰凌花、李子、蘋果',note:'沐雪季專屬海釣點。',open:'第一次旅行起開放',season:'沐雪季'},
  {id:'is-snow-09',galaxy:'snow',no:'09',name:'雪泉嶼（Snowspring / 鏡泊之嶼）',reward:'特產島｜漂流星×1',puzzle:'有（撓痒痒逗雪怪）',guide:'站在池塘邊長按投擲鍵調整拋物線，將雪球拋向池塘對面的藍色雪怪即可解開寶箱。',eco:'河魚與昆蟲38種',produce:'迎客松、白／青／黃風鈴草、原木',note:'寶箱含迎客松種子×10、樹膠×2。',open:'有解謎機關',season:'沐雪季'},
  {id:'is-snow-10',galaxy:'snow',no:'10',name:'雪莓嶼（Berry / 莓果之嶼）',reward:'作物特產｜漂流星×1',puzzle:'有（藍莓的獨自旅行）',guide:'採收八角形磚內唯一的藍莓，將獲得的幼苗種入被粉色磚路隔開的花壇空格中即可完成解謎。',eco:'河魚與昆蟲41種',produce:'藍莓（含奇異／豐碩藍莓）、白／紅／橙冰凌花、南天竹叢、李子',note:'全星海唯一產出「藍莓」的島嶼！寶箱含藍莓種子×10、樹膠×2。',open:'有解謎機關',season:'沐雪季'},
  {id:'is-snow-11',galaxy:'snow',no:'11',name:'田園嶼（Countryside / 遊園之嶼）',reward:'昆蟲｜漂流星×1',puzzle:'無',guide:'第一次旅行起開放；無機關，適合在花叢與樹林間捕捉甲蟲與蝴蝶。',eco:'昆蟲18種（獨角仙、藍額疏脈蜻、白玉蝸牛等）',produce:'白／青／黃風鈴草、南天竹叢、李子',note:'寶箱含樹膠×1、碎錢×50。',open:'第一次旅行起開放',season:'沐雪季'},
  {id:'is-snow-12',galaxy:'snow',no:'12',name:'龍蝦嶼（Lobster / 峽灣之嶼）',reward:'拾潮｜漂流星×1',puzzle:'無',guide:'需先拜訪8座星嶼後解鎖；無機關，沿峽灣淺灘尋找大型趕海生物陰影。',eco:'海岸生物16種（螯龍蝦、大王具足蟲、皇金鮑、水晶蟹等）',produce:'紫羅蘭、粉紫羅蘭、青紫羅蘭、蘋果',note:'高機率刷出螯龍蝦等高價稀有趕海生物。',open:'需拜訪8座星嶼後解鎖',season:'沐雪季'}
];

if (typeof window.DB === 'undefined') window.DB = {};
window.DB.islets = (window.ISLET_DATA || []).map(function(d){
  return Object.assign({
    type: 'islet',
    id: d.id,
    galaxy: d.galaxy,
    no: d.no,
    name: d.name,
    reward: d.reward || '',
    puzzle: d.puzzle || '無',
    guide: d.guide || '',
    eco: d.eco || '',
    produce: d.produce || '',
    note: d.note || ''
  }, d);
});
