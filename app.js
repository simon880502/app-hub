(() => {
  const apps = window.APPS;
  const $ = (s) => document.querySelector(s);
  const KEY = 'hub.recent';
  let cat = '全部';
  const recent = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };

  const h = new Date().getHours();
  $('#greet').textContent = (h < 5 ? '夜深了' : h < 12 ? '早安' : h < 18 ? '午安' : '晚安') + `，共 ${apps.length} 個 App`;

  const icon = (a) => {
    const d = document.createElement('div');
    d.className = 'ico';
    d.style.background = a.color || 'transparent';
    if (a.icon) { const i = new Image(); i.src = a.icon; i.alt = ''; i.loading = "lazy"; i.onerror = () => { i.remove(); d.textContent = a.emoji || a.name[0]; }; d.append(i); }
    else d.textContent = a.emoji || a.name[0];
    return d;
  };

  const track = (a) => {
    const r = [a.id, ...recent().filter((x) => x !== a.id)].slice(0, 6);
    localStorage.setItem(KEY, JSON.stringify(r));
  };

  const link = (a, cls) => {
    const el = document.createElement('a');
    el.href = a.url; el.className = cls || '';
    el.rel = 'noopener';
    el.addEventListener('click', () => track(a));
    return el;
  };

  const cats = ['全部', ...new Set(apps.map((a) => a.cat))];
  cats.forEach((c) => {
    const b = document.createElement('button');
    b.textContent = c;
    b.onclick = () => { cat = c; render(); };
    $('#cats').append(b);
  });

  function render() {
    const q = $('#q').value.trim().toLowerCase();
    [...$('#cats').children].forEach((b) => b.setAttribute('aria-pressed', b.textContent === cat));
    const list = apps.filter((a) => (cat === '全部' || a.cat === cat) &&
      (!q || (a.name + a.desc + a.cat).toLowerCase().includes(q)));
    const grid = $('#grid'); grid.replaceChildren();
    list.forEach((a) => {
      const el = link(a, 'card');
      const t = document.createElement('div');
      t.innerHTML = '<b></b><small></small><span class="tag"></span>';
      t.querySelector('b').textContent = a.name;
      t.querySelector('small').textContent = a.desc;
      t.querySelector('.tag').textContent = a.cat;
      el.append(icon(a), t); grid.append(el);
    });
    $('#empty').hidden = list.length > 0;
    $('#all-title').textContent = cat;

    const r = recent().map((id) => apps.find((a) => a.id === id)).filter(Boolean);
    $('#recent-wrap').hidden = !r.length || !!q;
    const dock = $('#recent'); dock.replaceChildren();
    r.forEach((a) => { const el = link(a); const s = document.createElement('span'); s.textContent = a.name; el.append(icon(a), s); dock.append(el); });
  }

  $('#q').addEventListener('input', render);
  addEventListener('pageshow', render);
  render();

  let prompt;
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); prompt = e; $('#install').hidden = false; });
  $('#install').onclick = async () => { if (!prompt) return; prompt.prompt(); await prompt.userChoice; prompt = null; $('#install').hidden = true; };

  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
})();
