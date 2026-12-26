/* 将英语素材转换为统一题目模型：科目「大学英语（上）」，按章节（题型）划分 */
(function () {
  'use strict';
  var T = window.TIKU || {};
  if (!T.MATCH_DATA) return;
  var SUBJECT = '大学英语（上）';
  var LETTERS = 'ABCDEFGHIJKLMNO'.split('');
  var out = [];

  function stableOpts(correct, pool, count) {
    var seen = {}, list = [correct];
    seen[correct] = 1;
    for (var i = 0; i < pool.length && list.length < count; i++) {
      var v = String(pool[i] == null ? '' : pool[i]).trim();
      if (v && !seen[v]) { seen[v] = 1; list.push(v); }
    }
    // 稳定轮转排序，保证每次加载选项与答案一致
    var shift = (correct.length * 3 + pool.length) % count;
    var arr = [];
    for (var j = 0; j < count; j++) arr.push(list[(j + shift) % list.length]);
    var opts = {}, ans = '';
    arr.forEach(function (v, k) {
      opts[LETTERS[k]] = v;
      if (v === correct) ans = LETTERS[k];
    });
    return { opts: opts, ans: ans };
  }
  function push(chapter, stem, correct, pool, count, explain) {
    var r = stableOpts(correct, pool, count || 4);
    if (!r.ans) return;
    out.push({
      id: SUBJECT + '-' + chapter + '-' + (out.length + 1),
      subject: SUBJECT,
      bank: '单选',
      chapter: chapter,
      no: out.length + 1,
      stem: stem,
      opts: r.opts,
      ans: r.ans,
      explain: explain || ''
    });
  }

  // 1. 单词匹配 70
  var matchEn = (T.MATCH_DATA || []).map(function (x) { return x.en; });
  (T.MATCH_DATA || []).forEach(function (x) {
    push('单词匹配', '「' + x.cn + '」对应的英文表达是？', x.en, matchEn, 4,
      x.cn + ' → ' + x.en);
  });

  // 2. 常用短语 20
  var phraseAns = (T.PHRASE_DATA || []).map(function (x) { return x.answer; });
  (T.PHRASE_DATA || []).forEach(function (x) {
    push('常用短语', x.stem, x.answer, phraseAns, 4,
      '正确答案：「' + x.answer + '」填入后语义与搭配完整。');
  });

  // 3. 汉译英（中译英）20
  var c2eEn = (T.C2E_DATA || []).map(function (x) { return x.en; });
  (T.C2E_DATA || []).forEach(function (x) {
    push('汉译英', '将下列中文翻译成英文：\n' + x.cn, x.en, c2eEn, 4,
      '参考译文：' + x.en);
  });

  // 4. 英译汉（英译中）5
  var e2cCn = (T.E2C_DATA || []).map(function (x) { return x.cn; });
  (T.E2C_DATA || []).forEach(function (x) {
    push('英译汉', '将下列英文翻译成中文：\n' + x.en, x.cn, e2cCn, 4,
      '参考译文：' + x.cn);
  });

  // 5. 完型填空 4 篇 × 10 空 = 40
  (T.CLOZE_DATA || []).forEach(function (c) {
    var bankMap = {};
    (c.bank || []).forEach(function (b) { bankMap[b.k] = b.w; });
    var words = (c.bank || []).map(function (b) { return b.w; });
    (c.answers || []).forEach(function (letter, j) {
      var no = j + 1;
      var re = new RegExp(no + '\\.\\s*_{2,}');
      var m = re.exec(c.text || '');
      var ctx = '第 ' + no + ' 空';
      if (m) {
        var before = c.text.slice(Math.max(0, m.index - 45), m.index).trim();
        var after = c.text.slice(m.index + m[0].length, m.index + m[0].length + 60).trim();
        ctx = (before ? '…' + before + ' ' : '') + '____ ' + after + (after ? '…' : '');
      }
      push('完型填空', '【' + c.title + '】' + ctx, bankMap[letter] || letter, words, 4,
        '第 ' + no + ' 空应填「' + (bankMap[letter] || letter) + '」。');
    });
  });

  // 6. 选词填空 4 组 × 10 句 = 40
  (T.WORD_DATA || []).forEach(function (g) {
    var words = (g.words || []).slice();
    (g.items || []).forEach(function (it) {
      push('选词填空', '词库：' + (g.words || []).join(' / ') + '\n' + it.stem,
        it.answer, words, 4, '应填「' + it.answer + '」（原形：' + (it.base || it.answer) + '）。');
    });
  });

  window.ENG_BANK = out;
  window.ENG_CHAPTERS = ['单词匹配', '常用短语', '汉译英', '英译汉', '完型填空', '选词填空'];
})();
