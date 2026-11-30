/* ============================================================
   专题精读 · 2020 英语（一）完形 + Text 1 —— 渲染层
   数据来自 data.js（window.__TOPIC__），无网络依赖，file:// 可直开。
   ============================================================ */
(function () {
  'use strict';

  var T = window.__TOPIC__;
  if (!T) return;

  var LS_THEME = 'hub.theme.v1';
  var LS_ZH = 'topic.zh.v1';
  var LS_FS = 'topic.fs.v1';

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function read(key, dflt) {
    try {
      var v = window.StudyStorage ? window.StudyStorage.getItem(key) : localStorage.getItem(key);
      return v == null ? dflt : JSON.parse(v);
    } catch (e) { return dflt; }
  }
  function write(key, val) {
    try {
      var s = JSON.stringify(val);
      if (window.StudyStorage) window.StudyStorage.setItem(key, s);
      else localStorage.setItem(key, s);
    } catch (e) {}
  }

  var blankByNo = {};
  T.cloze.blanks.forEach(function (b) { blankByNo[b.no] = b; });

  function blankBtn(n) {
    var b = blankByNo[n];
    var cls = 'blank' + (b && b.mine ? ' mine' : '');
    var title = b ? ('第 ' + n + ' 空 · 你的错题，点开看解析') : ('第 ' + n + ' 空');
    return '<button type="button" class="' + cls + '" data-no="' + n + '" title="' + esc(title) + '">' + n + '</button>';
  }

  function sentHTML(en, zh) {
    var body = esc(en).replace(/\[\[(\d+)\]\]/g, function (m, n) { return blankBtn(+n); });
    return '<p class="sent"><span class="sent-en">' + body + '</span>' +
      (zh ? '<span class="sent-zh">' + esc(zh) + '</span>' : '') + '</p>';
  }

  function filledSentence(en) {
    return esc(en).replace(/\[\[(\d+)\]\]/g, function (m, n) {
      var b = blankByNo[+n];
      return b ? '<b style="color:var(--ok)">' + esc(b.opts[b.answer]) + '</b>' : m;
    });
  }

  /* ---------------- 顶栏 / 主题 ---------------- */
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    write(LS_THEME, t);
    var ico = $('#btn-theme');
    if (ico) ico.innerHTML = t === 'light'
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.6 6.6 0 0 0 9.8 9.8z"/></svg>';
  }

  function applyZh(on) {
    document.body.setAttribute('data-zh', on ? 'on' : 'off');
    var b = $('#btn-zh');
    if (b) b.classList.toggle('on', on);
    write(LS_ZH, on);
  }

  function applyFs(v) {
    document.documentElement.style.setProperty('--fs', String(v));
    write(LS_FS, v);
  }

  /* ---------------- 渲染：hero ---------------- */
  function renderHero() {
    var m = T.meta;
    var tags = [
      '<span class="tag">' + esc(m.paper) + ' · ' + m.year + '</span>',
      '<span class="tag">完形 20 空</span>',
      '<span class="tag">阅读 Text 1 · 21–25</span>',
      '<span class="tag bad">错题 4 / 6 / 8 / 16 / 19</span>',
      '<span class="tag warn">疑问 10 / 11 / 12 / 15 / 17</span>'
    ].join('');
    $('#hero').innerHTML = '<h1>' + esc(m.title) + '</h1>' +
      '<div class="sub">' + esc(m.subtitle) + '</div>' +
      '<div class="tagrow">' + tags + '</div>';
  }

  /* ---------------- 渲染：导航 ---------------- */
  function renderNav() {
    var nb = T.cloze.blanks.map(function (b) {
      return '<a href="#b' + b.no + '" data-no="' + b.no + '" class="' + (b.mine ? 'mine' : '') + '">' + b.no + '</a>';
    }).join('');
    var nq = T.reading.questions.map(function (q) {
      return '<a href="#q' + q.no + '">' + q.no + '题</a>';
    }).join('');
    $('#nav').innerHTML =
      '<div class="nav-h">完形填空</div>' +
      '<div class="nav-blanks">' + nb + '</div>' +
      '<a href="#sec-cloze" style="margin-top:6px">语篇地图</a>' +
      '<div class="nav-h">阅读 Text 1</div>' +
      '<a href="#sec-reading">全文逐句</a>' +
      nq +
      '<a href="#sec-long">长难句 ' + T.reading.difficult.length + ' 句</a>' +
      '<a href="#sec-words">高频词 ' + T.reading.words.length + ' 个</a>' +
      '<div class="nav-h">复盘</div>' +
      '<a href="#sec-diag">错因诊断</a>' +
      '<a href="#sec-quiz">自测 3 题</a>';
  }

  /* ---------------- 渲染：完形 ---------------- */
  function renderCloze() {
    var c = T.cloze;
    var map = '<div class="note">' +
      '<b>主题：</b>' + esc(c.topic) + '<br>' +
      '<b>脉络：</b>' + esc(c.thread) + '<br>' +
      '<b>态度链：</b>' + c.attitude.map(function (x) { return '<code>' + esc(x) + '</code>'; }).join(' → ') +
      '<br><span style="color:var(--fg-faint)">凡逻辑空、色彩空，都回这条链上对表。</span></div>';

    var body = c.paragraphs.map(function (p) {
      return '<div class="para"><div class="para-h">PARAGRAPH ' + p.n + '</div>' +
        p.sents.map(function (s) { return sentHTML(s.en, s.zh); }).join('') + '</div>';
    }).join('');

    var cards = c.blanks.map(function (b) {
      var opts = Object.keys(b.opts).map(function (k) {
        var ok = k === b.answer;
        return '<div class="opt ' + (ok ? 'ok' : 'no') + '"><span class="k">' + k + ')</span>' +
          '<span class="v"><b style="font-family:var(--serif);font-weight:600">' + esc(b.opts[k]) + '</b>　' + esc(b.on[k]) + '</span></div>';
      }).join('');
      return '<details class="bcard' + (b.mine ? ' mine' : '') + '" id="b' + b.no + '">' +
        '<summary><span class="bno">' + b.no + '</span>' +
        '<span class="bans">' + b.answer + ' · ' + esc(b.opts[b.answer]) + '</span>' +
        '<span class="bkey">' + esc(b.key) + '</span>' +
        '<span class="btype">' + esc(b.type) + (b.mine ? ' · 错题' : '') + '</span></summary>' +
        '<div class="bbody">' +
        '<p class="sentq">' + filledSentence(b.sent) + '</p>' +
        '<p><span class="lab">锁定</span>' + esc(b.why) + '</p>' +
        (b.deep ? '<div class="deep"><span class="lab">讲透</span>' + esc(b.deep) + '</div>' : '') +
        '<div style="margin-top:11px">' + opts + '</div>' +
        '</div></details>';
    }).join('');

    $('#sec-cloze').innerHTML = '<h2 class="sec-h"><b>完形填空</b> 20 空逐空 · 点编号展开</h2>' +
      map + body +
      '<h2 class="sec-h"><b>逐空解析</b> 红标 = 你的错题</h2>' + cards;
  }

  /* ---------------- 渲染：阅读 ---------------- */
  function renderReading() {
    var r = T.reading;
    var head = '<div class="note"><b>主旨：</b>' + esc(r.gist) + '<br>' +
      '<b>作者立场：</b>' + esc(r.stance) + '</div>';

    var body = r.paras.map(function (p) {
      return '<div class="para"><div class="para-h">PARAGRAPH ' + p.n + '</div>' +
        p.sents.map(function (s) { return sentHTML(s.en, s.zh); }).join('') + '</div>';
    }).join('');

    var qs = r.questions.map(function (q) {
      var opts = Object.keys(q.opts).map(function (k) {
        var ok = k === q.answer;
        return '<div class="opt ' + (ok ? 'ok' : 'no') + '"><span class="k">' + k + ')</span>' +
          '<span class="v"><b style="font-family:var(--serif);font-weight:600">' + esc(q.opts[k]) + '</b></span></div>';
      }).join('');
      var notes = Object.keys(q.opts).map(function (k) {
        var ok = k === q.answer;
        return '<div class="opt ' + (ok ? 'ok' : 'no') + '"><span class="k">' + k + ')</span>' +
          '<span class="v">' + esc(q.on[k]) + '</span></div>';
      }).join('');
      return '<details class="qcard' + (q.mine ? ' mine' : '') + '" id="q' + q.no + '">' +
        '<summary><span class="qno">' + q.no + '</span><span class="qstem">' + esc(q.stem) + '</span>' +
        '<span class="qans">' + q.answer + '</span></summary>' +
        '<div class="bbody">' +
        '<p><span class="lab">题型</span>' + esc(q.type) + (q.mine ? '　<span style="color:var(--warn)">· 你的疑问</span>' : '') + '</p>' +
        '<p><span class="lab">定位</span><span style="font-family:var(--serif)">' + esc(q.locate) + '</span></p>' +
        '<p><span class="lab">为什么</span>' + esc(q.why) + '</p>' +
        (q.deep ? '<div class="deep"><span class="lab">讲透</span>' + esc(q.deep) + '</div>' : '') +
        '<div style="margin-top:11px">' + opts + '</div>' +
        '<div style="margin-top:9px;border-top:1px dashed var(--line-soft);padding-top:9px">' + notes + '</div>' +
        '</div></details>';
    }).join('');

    $('#sec-reading').innerHTML = '<h2 class="sec-h"><b>阅读 Text 1</b> 全文逐句 + 5 题</h2>' +
      head + '<div class="para-h" style="color:var(--purple)">' + esc(r.title) + '</div>' + body +
      '<h2 class="sec-h"><b>题目</b> 21–25（22 / 25 为你的疑问）</h2>' + qs;

    var ds = r.difficult.map(function (d) {
      var layers = d.layers.map(function (l) {
        return '<div class="layer"><div class="ll">' + esc(l.label) + '</div>' +
          '<div class="lt"><i>' + esc(l.text) + '</i><em>' + esc(l.note) + '</em></div></div>';
      }).join('');
      return '<div class="dcard"><div class="dtag">' + esc(d.tag) + '</div>' +
        '<div class="den">' + esc(d.en) + '</div>' +
        '<div class="dzh">' + esc(d.zh) + '</div>' + layers +
        '<div class="dpoint"><span class="lab">考点</span>' + esc(d.point) + '</div></div>';
    }).join('');

    $('#sec-long').innerHTML = '<h2 class="sec-h"><b>长难句</b> ' + r.difficult.length + ' 句逐层拆</h2>' + ds;

    var ws = r.words.map(function (w) {
      return '<div class="word"><span class="w">' + esc(w.w) + '</span><span class="pos">' + esc(w.pos) + '</span>' +
        '<div class="z">' + esc(w.zh) + '</div><div class="n">' + esc(w.note) + '</div></div>';
    }).join('');
    $('#sec-words').innerHTML = '<h2 class="sec-h"><b>高频词</b> ' + r.words.length + ' 个</h2><div class="words">' + ws + '</div>';
  }

  /* ---------------- 渲染：诊断 ---------------- */
  function renderDiag() {
    var d = T.cloze.diag;
    var rows = d.errors.map(function (e) {
      return '<tr><td class="n">' + e.no + '</td><td>' + esc(e.sym) + '</td><td>' + esc(e.fix) + '</td></tr>';
    }).join('');
    var acts = d.actions.map(function (a, i) {
      return '<div class="opt"><span class="k">' + (i + 1) + '</span><span class="v">' + esc(a) + '</span></div>';
    }).join('');
    $('#sec-diag').innerHTML = '<h2 class="sec-h"><b>错因诊断</b> 5 个错不是同一类病</h2>' +
      '<table class="diag"><thead><tr><th>空</th><th>病灶</th><th>标准动作</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<div class="note" style="margin-top:14px"><b>五条可复用动作</b>' + acts + '</div>';
  }

  /* ---------------- 渲染：自测 ---------------- */
  function renderQuiz() {
    var html = T.quiz.map(function (q, qi) {
      var opts = q.opts.map(function (o, oi) {
        return '<button type="button" class="qopt" data-q="' + qi + '" data-o="' + oi + '">' +
          String.fromCharCode(65 + oi) + ') ' + esc(o) + '</button>';
      }).join('');
      return '<div class="quiz" data-q="' + qi + '"><div class="qq">' + (qi + 1) + '. ' + esc(q.q) + '</div>' +
        opts + '<div class="qexpl" hidden>' + esc(q.expl) + '</div></div>';
    }).join('');
    $('#sec-quiz').innerHTML = '<h2 class="sec-h"><b>自测</b> 先做，再看解析</h2>' + html;
  }

  /* ---------------- 交互 ---------------- */
  function bind() {
    document.addEventListener('click', function (e) {
      var b = e.target.closest('.blank');
      if (b) {
        var card = document.getElementById('b' + b.dataset.no);
        if (card) {
          card.open = true;
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          card.style.outline = '2px solid var(--accent)';
          setTimeout(function () { card.style.outline = ''; }, 1200);
        }
        return;
      }
      var opt = e.target.closest('.qopt');
      if (opt) {
        var box = opt.closest('.quiz');
        var qi = +box.dataset.q;
        var oi = +opt.dataset.o;
        var ok = oi === T.quiz[qi].answer;
        $$('.qopt', box).forEach(function (el, i) {
          el.classList.remove('right', 'wrong');
          if (i === T.quiz[qi].answer) el.classList.add('right');
        });
        if (!ok) opt.classList.add('wrong');
        $('.qexpl', box).hidden = false;
      }
    });

    $('#btn-theme').addEventListener('click', function () {
      applyTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
    });
    $('#btn-zh').addEventListener('click', function () {
      applyZh(document.body.getAttribute('data-zh') !== 'on');
    });
    $('#fs-up').addEventListener('click', function () {
      var v = parseFloat(document.documentElement.style.getPropertyValue('--fs') || '1');
      applyFs(Math.min(1.5, +(v + 0.08).toFixed(2)));
    });
    $('#fs-down').addEventListener('click', function () {
      var v = parseFloat(document.documentElement.style.getPropertyValue('--fs') || '1');
      applyFs(Math.max(0.82, +(v - 0.08).toFixed(2)));
    });
    $('#btn-all').addEventListener('click', function () {
      var anyClosed = $$('.bcard,.qcard').some(function (d) { return !d.open; });
      $$('.bcard,.qcard').forEach(function (d) { d.open = anyClosed; });
      this.classList.toggle('on', anyClosed);
    });

    var links = $$('#nav a');
    links.forEach(function (a) {
      a.addEventListener('click', function () {
        links.forEach(function (x) { x.classList.remove('cur'); });
        a.classList.add('cur');
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'z' && !/input|textarea/i.test(e.target.tagName)) applyZh(document.body.getAttribute('data-zh') !== 'on');
      if (e.key === 'Escape') $$('.bcard[open],.qcard[open]').forEach(function (d) { d.open = false; });
    });
  }

  /* ---------------- 启动 ---------------- */
  function boot() {
    var t = read(LS_THEME, 'dark');
    if (t !== 'light') t = 'dark';
    applyTheme(t);
    applyZh(read(LS_ZH, true) !== false);
    applyFs(read(LS_FS, 1) || 1);

    renderHero();
    renderNav();
    renderCloze();
    renderReading();
    renderDiag();
    renderQuiz();
    bind();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
