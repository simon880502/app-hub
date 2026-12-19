// 刻意用 ES5 寫法（var / function / appendChild），讓墨水屏閱讀器等舊版瀏覽器也能顯示。
(function () {
  var apps = window.APPS || [];
  var ALL = '全部';
  var KEY = 'hub.recent';
  var cat = ALL;

  function $(s) { return document.querySelector(s); }
  function clear(el) { while (el.firstChild) el.removeChild(el.firstChild); }

  function recent() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
  }

  function track(a) {
    try {
      var r = [a.id];
      var old = recent();
      for (var i = 0; i < old.length && r.length < 6; i++) if (old[i] !== a.id) r.push(old[i]);
      localStorage.setItem(KEY, JSON.stringify(r));
    } catch (e) {}
  }

  var h = new Date().getHours();
  $('#greet').textContent = (h < 5 ? '夜深了' : h < 12 ? '早安' : h < 18 ? '午安' : '晚安') + '，共 ' + apps.length + ' 個 App';

  function icon(a) {
    var d = document.createElement('div');
    d.className = 'ico';
    d.style.background = a.color || 'transparent';
    var fallback = a.emoji || a.name.charAt(0);
    if (a.icon) {
      var img = document.createElement('img');
      img.alt = '';
      img.onerror = function () { if (img.parentNode) img.parentNode.removeChild(img); d.textContent = fallback; };
      img.src = a.icon;
      d.appendChild(img);
    } else {
      d.textContent = fallback;
    }
    return d;
  }

  function link(a, cls) {
    var el = document.createElement('a');
    el.href = a.url;
    if (cls) el.className = cls;
    el.rel = 'noopener';
    el.onclick = function () { track(a); };
    return el;
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  // 分類按鈕
  var cats = [ALL];
  for (var i = 0; i < apps.length; i++) if (cats.indexOf(apps[i].cat) < 0) cats.push(apps[i].cat);
  var catBox = $('#cats');
  for (var j = 0; j < cats.length; j++) {
    (function (c) {
      var b = el('button', '', c);
      b.onclick = function () { cat = c; render(); };
      catBox.appendChild(b);
    })(cats[j]);
  }

  function render() {
    var q = ($('#q').value || '').replace(/^\s+|\s+$/g, '').toLowerCase();
    var btns = catBox.children;
    for (var i = 0; i < btns.length; i++) btns[i].setAttribute('aria-pressed', btns[i].textContent === cat ? 'true' : 'false');

    var grid = $('#grid');
    clear(grid);
    var shown = 0;
    for (var k = 0; k < apps.length; k++) {
      var a = apps[k];
      if (cat !== ALL && a.cat !== cat) continue;
      if (q && (a.name + a.desc + a.cat).toLowerCase().indexOf(q) < 0) continue;
      var card = link(a, 'card');
      var t = el('div', 'txt');
      t.appendChild(el('b', '', a.name));
      t.appendChild(el('small', '', a.desc));
      t.appendChild(el('span', 'tag', a.cat));
      card.appendChild(icon(a));
      card.appendChild(t);
      grid.appendChild(card);
      shown++;
    }
    $('#empty').hidden = shown > 0;
    $('#all-title').textContent = cat;

    var ids = recent();
    var dock = $('#recent');
    clear(dock);
    var n = 0;
    for (var r = 0; r < ids.length; r++) {
      for (var m = 0; m < apps.length; m++) {
        if (apps[m].id !== ids[r]) continue;
        var d = link(apps[m]);
        d.appendChild(icon(apps[m]));
        d.appendChild(el('span', '', apps[m].name));
        dock.appendChild(d);
        n++;
      }
    }
    $('#recent-wrap').hidden = !n || !!q;
  }

  $('#q').oninput = render;
  window.addEventListener('pageshow', render);
  render();

  var prompt = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    prompt = e;
    $('#install').hidden = false;
  });
  $('#install').onclick = function () {
    if (!prompt) return;
    prompt.prompt();
    prompt = null;
    $('#install').hidden = true;
  };

  if ('serviceWorker' in navigator) {
    try { navigator.serviceWorker.register('sw.js'); } catch (e) {}
  }
})();
