/* tips.js - 冷溫熱知識題庫與首頁隨機（繁中原文；外語由 L() 對照語言包） */
window.KNOWLEDGE_TIPS = [
  { kind: '冷', text: '友鄰回贈物品或家具創想卡時，若選擇「已經擁有」或「拒絕收下」，有機會改為回收該卡片並改送碎錢或其他資源。' },
  { kind: '冷', text: '抓到 3 星昆蟲或魚類想炫耀又怕佔背包？按 E 打開背包直接「丟在地上」，只要不開放訪客採集權限，好友拿不走也不會刷新消失。' },
  { kind: '溫', text: '重複獲得的家具創想卡可找綿朵莉（羊羊 NPC）兌換手工玩偶獎勵。' },
  { kind: '溫', text: '連續兩天贈送同一位友鄰完全相同的禮物會降低好感加成，建議輪替不同喜好物品。' },
  { kind: '溫', text: '打開友鄰檔案把每個角色的「背景故事（Backstory）」完整滑到底讀完，系統會直接獎勵碎錢。' },
  { kind: '溫', text: '在友鄰旁邊使用「躺下」動作或揮舞「捕蟲網」，每個 NPC 都會觸發不同的驚訝或吐槽台詞；深夜還有限定台詞。' },
  { kind: '溫', text: '堆雪人隱藏互動（冬天限定）：地上滾出的小雪球按 R 可以輕輕放下，把 2 個大雪球推在一起就能組合成雪人。' },
  { kind: '溫', text: '地圖同一區塊植物有負載上限；種樹時要保留周圍空地，否則樹下無法自然生成蘑菇。' },
  { kind: '溫', text: '伐木／挖礦時可以長按左鍵或伐木按鈕，比點按省力；長按也可以收集地上附近的資源。' },
  { kind: '溫', text: '種果王記得要把合成作物澆水喔，否則果王不會出現。' },
  { kind: '溫', text: '高階顏色的花如要雜交不要採摘，否則品質會下降，甚至退化成普通顏色。' },
  { kind: '熱', text: '培育異變花或果王必須相鄰擺放且每日持續澆水；培育成功後千萬不能採摘，因為一旦採摘就會降低稀有度。' },
  { kind: '熱', text: '釣 2 條魚（約 4 點體力）煮成「時魚湯」，喝下可恢復 40 點體力，淨賺約 36 點體力。' },
  { kind: '熱', text: '拔下的雜草與花朵別丟，能製作肥料；可用灌木叢圍樹限制蘑菇方向，並用星球編輯批量撿起收穫。' }
];

function formatKnowledgeTip(item){
  if (!item) {
    var fallback = '你知道嗎? …';
    return (typeof L === 'function') ? L(fallback) : fallback;
  }
  var kind = item.kind || '';
  var text = item.text || '';
  // Translate kind label and body via language pack when available
  if (typeof L === 'function') {
    var kindMap = { '冷': L('冷'), '溫': L('溫'), '熱': L('熱') };
    var kindLabel = kindMap[kind] || L(kind) || kind;
    var body = L(text);
    var prefix = L('你知道嗎？');
    if (!prefix || prefix === '你知道嗎？') prefix = L('你知道嗎?') || '你知道嗎？';
    // Patterns: "Did you know? (Warm) Tip: ..." or zh style
    var mid = L('知識');
    if (mid === '知識' && (typeof state !== 'undefined') && state.lang && state.lang !== 'zh-TW' && state.lang !== 'zh-Hant') {
      // English-friendly template
      if ((state.lang || '') === 'en') {
        var enKind = { '冷': 'Cold', '溫': 'Warm', '熱': 'Hot' }[kind] || kindLabel;
        return 'Did you know? (' + enKind + ' tip) ' + body;
      }
      if ((state.lang || '') === 'ja') {
        var jaKind = { '冷': '冷', '溫': '温', '熱': '熱' }[kind] || kindLabel;
        return '知ってる？(' + jaKind + ')知識：' + body;
      }
      if ((state.lang || '') === 'ko') {
        var koKind = { '冷': '냉', '溫': '온', '熱': '열' }[kind] || kindLabel;
        return '알고 있었나요? (' + koKind + ')지식: ' + body;
      }
      if ((state.lang || '') === 'zh-CN') {
        var cnKind = { '冷': '冷', '溫': '温', '熱': '热' }[kind] || kindLabel;
        return '你知道吗？(' + cnKind + ')知识：' + body;
      }
    }
    return prefix + '(' + kindLabel + ')' + mid + '：' + body;
  }
  return '你知道嗎? (' + kind + ')知識:' + text;
}

function pickRandomKnowledgeTip(excludeText){
  var pool = KNOWLEDGE_TIPS.slice();
  if (excludeText && pool.length > 1) {
    var filtered = pool.filter(function(t){ return formatKnowledgeTip(t) !== excludeText; });
    if (filtered.length) return filtered[Math.floor(Math.random() * filtered.length)];
  }
  return pool[Math.floor(Math.random() * pool.length)];
}

function renderHeroRandTip(forceNew){
  var el = document.getElementById('heroRandTip');
  if (!el) return;
  var next = pickRandomKnowledgeTip(forceNew ? el.textContent : null);
  el.textContent = formatKnowledgeTip(next);
  el.setAttribute('data-kind', next.kind);
}
