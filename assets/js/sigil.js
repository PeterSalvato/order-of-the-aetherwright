// The sigil of a work, drawn in the page (the same rule as tools/sigil.py and Part IV): only the
// glyphs of the domains involved, and the shortest stretch of the star's line through their points.
(function () {
  var INK = '#0b0b0b';
  var V = { T1: [430, 122], T2: [490, 122], B1: [424, 698], B2: [488, 698], UL: [192, 252], UR: [728, 256], LL: [192, 562], LR: [728, 560] };
  var LOOP = ['T1', 'B1', 'UL', 'LR', 'T2', 'B2', 'UR', 'LL'];
  var AT = { '◀': 'T1', '▼': 'B1', '■': 'UL', '⬢': 'LR', '▶': 'T2', '▲': 'B2', '◆': 'UR', '⬟': 'LL' };
  var NAME = { '◀': 'Intuition', '▼': 'Narrative', '■': 'Design', '⬢': 'Code', '▶': 'Illustration', '▲': 'Systems', '◆': 'Craft', '⬟': 'Photography' };
  var SLOT = { T1: [429, 28], T2: [491, 28], B1: [432, 794], B2: [488, 794], UL: [118, 198], UR: [803, 199], LL: [116, 601], LR: [803, 600] };
  var SHAPE = { '▲': [[0, -14], [15, 12], [-15, 12]], '▼': [[0, 14], [15, -12], [-15, -12]], '◀': [[-14, 0], [12, 15], [12, -15]], '▶': [[14, 0], [-12, 15], [-12, -15]],
    '◆': [[0, -19], [19, 0], [0, 19], [-19, 0]], '■': [[-14, -14], [14, -14], [14, 14], [-14, 14]],
    '⬟': [[0, -16], [16, -4], [10, 15], [-10, 15], [-16, -4]], '⬢': [[0, -17], [15, -8], [15, 8], [0, 17], [-15, 8], [-15, -8]] };

  function stretch(points) {
    var n = LOOP.length, idx = points.map(function (p) { return LOOP.indexOf(p); }).sort(function (a, b) { return a - b; });
    // One point alone (used only to point at a glyph): the two strokes of the line that meet there
    if (idx.length === 1) return [LOOP[(idx[0] + n - 1) % n], LOOP[idx[0]], LOOP[(idx[0] + 1) % n]];
    if (idx.length < 2) return [];
    if (idx.length === n) return LOOP.concat([LOOP[0]]);
    var best = -1, k = 0;
    idx.forEach(function (v, i) { var g = (idx[(i + 1) % idx.length] - v + n) % n; if (g > best) { best = g; k = i; } });
    var start = idx[(k + 1) % idx.length], out = [];
    for (var i = 0; i <= n - best; i++) out.push(LOOP[(start + i) % n]);
    return out;
  }

  function draw(glyphs) {
    var ds = Array.from(new Set(Array.from(glyphs || ''))).filter(function (g) { return AT[g]; });
    var path = stretch(ds.map(function (g) { return AT[g]; })), o = [];
    o.push('<title>' + (ds.length ? ds.map(function (g) { return NAME[g]; }).join(', ') : 'The sigil') + '</title>');
    o.push('<circle cx="460" cy="410" r="346" fill="none" stroke="' + INK + '" stroke-width="20"/>');
    for (var i = 0; i < path.length - 1; i++) {
      var a = V[path[i]], b = V[path[i + 1]];
      o.push('<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + INK + '" stroke-width="30" stroke-linecap="round"/>');
    }
    o.push('<g fill="' + INK + '"><rect x="140" y="382" width="9" height="46"/><rect x="156" y="378" width="9" height="54"/><rect x="172" y="382" width="9" height="46"/></g>');
    o.push('<text x="770" y="432" font-family="aptly, Arial Narrow, sans-serif" font-weight="700" font-size="74" text-anchor="middle" fill="' + INK + '">æ</text>');
    ds.forEach(function (g) {
      var s = SLOT[AT[g]];
      o.push('<polygon points="' + SHAPE[g].map(function (p) { return (s[0] + p[0]) + ',' + (s[1] + p[1]); }).join(' ') + '" fill="none" stroke="' + INK + '" stroke-width="7" stroke-linejoin="round"/>');
    });
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -10 940 840" role="img">' + o.join('') + '</svg>';
  }

  var box = document.querySelector('.margin-sigil');
  if (!box) return;
  var own = box.getAttribute('data-sigil'), cap = box.parentNode.querySelector('.margin-cap'), ownCap = cap ? cap.textContent : '';
  function show(g, label) { box.innerHTML = draw(g); if (cap) cap.textContent = label || ownCap; }
  show(own);

  // The margin follows the text: a Codex example as it comes into view shows its own sigil
  var codes = Array.prototype.filter.call(document.querySelectorAll('.doctrine-content pre code'), function (c) { return /^\/Æ\//.test(c.textContent.trim()); });
  if (codes.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var s = e.target.textContent.trim(), name = (s.match(/\[([^\]]+)\]/) || [])[1] || '';
        show(s.replace(/\[[^\]]*\]/, ''), name ? 'Sigil of ' + name : '');
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    codes.forEach(function (c) { io.observe(c.parentNode); });
  }
  // On the Glyphs page, a row pointed at sets its glyph beside the ring
  document.querySelectorAll('.doctrine-content table tr').forEach(function (tr) {
    var g = tr.cells[0] && tr.cells[0].textContent.trim();
    if (!AT[g]) return;
    tr.addEventListener('mouseenter', function () { show(g, NAME[g]); });
    tr.addEventListener('mouseleave', function () { show(own); });
  });
})();
