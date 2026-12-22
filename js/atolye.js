/* BİLGİSAYAR TEKNİK SERVİS ELEMAN YARDIMCISI - atölye oyunları */
(function () {
  const PORTAL_URL = 'index.html';
  const app = document.getElementById('a-app');
  const $ = (s, e = document) => e.querySelector(s);
  const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
  const sh = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const Store = window.BilisimStore;
  let voiceOn = false, last = '', cur = {}, stars = Store ? Store.getAtolyeStars() : {};

  function goPortal() { window.speechSynthesis && speechSynthesis.cancel(); location.href = PORTAL_URL; }
  function say(t) {
    last = t;
    if (!voiceOn || !window.speechSynthesis) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(t);
      u.lang = 'tr-TR'; u.rate = .9;
      const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.startsWith('tr'));
      if (v) u.voice = v;
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  function tell(t) { const m = $('#msg'); if (m) m.textContent = t; say(t); }
  function beep(ok) { return; }
  function bad(n) { beep(0); if (n) { n.classList.remove('shake'); void n.offsetWidth; n.classList.add('shake'); } }
  function confetti() {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    for (let i = 0; i < 34; i++) {
      const s = el('span', 'cf', ['🎉', '⭐', '🎈', '✨'][i % 4]);
      s.style.left = Math.random() * 95 + 'vw';
      s.style.animationDelay = Math.random() * .6 + 's';
      document.body.append(s);
      setTimeout(() => s.remove(), 3300);
    }
  }
  function drag(node, onEnd) {
    node.addEventListener('pointerdown', e => {
      e.preventDefault();
      const r = node.getBoundingClientRect(), ox = e.clientX - r.left, oy = e.clientY - r.top, g = node.cloneNode(true);
      g.classList.add('ghost'); g.style.width = r.width + 'px'; document.body.append(g); node.style.opacity = .35;
      const mv = ev => { g.style.left = ev.clientX - ox + 'px'; g.style.top = ev.clientY - oy + 'px'; }; mv(e);
      const up = ev => {
        removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
        g.remove(); node.style.opacity = 1;
        onEnd(document.elementFromPoint(ev.clientX, ev.clientY), ev);
      };
      addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    });
  }
  function win(txt = 'Harika! Aferin!') {
    beep(1);
    const starKey = G[cur.i].id + cur.l;
    stars[starKey] = 1;
    if (Store) Store.saveAtolyeStar(starKey);
    confetti();
    const o = el('div', 'over'), b = el('div', 'paper pop', `<div class="big">🎉</div><h2>${txt}</h2>${board()}`), row = el('div', 'row');
    if (cur.l < G[cur.i].lv) { const n = el('button', 'btn', 'Sonraki seviye ▶'); n.onclick = () => open(cur.i, cur.l + 1); row.append(n); }
    const r = el('button', 'btn alt', '🔁 Tekrar'); r.onclick = () => open(cur.i, cur.l);
    const h = el('button', 'btn alt', '🏠 Menü'); h.onclick = home;
    row.append(r, h); b.append(row); o.append(b); app.append(o); say(txt);
  }

  let players = [], SC = [], turn = 0, comp = false;
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function renderTurn(f) { const t = $('#turn'); if (!t) return; if (!comp) { t.style.display = 'none'; return; } t.innerHTML = `<div class="now${f ? ' pop2' : ''}">🎯 Sıra: <b>${players[turn]}</b></div>`; }
  function pass(n) { if (!comp) return; SC[turn] += n; turn = (turn + 1) % players.length; renderTurn(1); }
  function board() { return ''; }

  function setup() {
    app.innerHTML = '';
    const topBar = el('div', 'hh');
    const backBtn = el('button', 'btn small alt', '◀ Ana Ekran');
    backBtn.onclick = goPortal;
    topBar.append(backBtn);

    const c = el('div', 'paper pop', '<h1>🔄 Sırayla mı oynayalım?</h1><p>Adı yazılan kişi sırayla oynar.</p>'),
      row = el('div', 'row'),
      a = el('button', 'btn alt', '🤝 Hayır, serbest oynayalım'),
      b = el('button', 'btn', '🔄 Evet, sırayla');
    c.style.cssText = 'margin:auto;width:min(92vw,560px)';
    a.onclick = () => { comp = false; players = ['Herkes']; SC = [0]; turn = 0; home(); };
    b.onclick = () => { comp = true; setupP(); };
    row.append(a, b); c.append(row); app.append(topBar, c);
  }

  function setupP() {
    app.innerHTML = '';
    const c = el('div', 'paper pop', '<h1>👋 Kaç oyuncu?</h1>'), row = el('div', 'row'), nm = el('div', 'names');
    c.style.cssText = 'margin:auto;width:min(92vw,560px)'; let n = players.length || 2;
    const draw = () => {
      const old = [...nm.children].map(x => x.value); nm.innerHTML = '';
      for (let i = 0; i < n; i++) {
        const x = el('input', 'nm'); x.placeholder = 'Oyuncu ' + (i + 1); x.maxLength = 14;
        x.value = old[i] !== undefined ? old[i] : (players[i] || ''); nm.append(x);
      }
      [...row.children].forEach((b, k) => b.classList.toggle('on', k + 1 == n));
    };
    for (let k = 1; k <= 6; k++) { const b = el('button', 'btn alt', k); b.onclick = () => { n = k; draw(); }; row.append(b); }
    const go = el('button', 'btn', 'Başla ▶');
    go.onclick = () => { players = [...nm.children].map((x, i) => esc(x.value.trim() || 'Oyuncu ' + (i + 1))); SC = players.map(() => 0); turn = 0; home(); };
    c.append(row, nm, go); app.append(c); draw();
  }

  function home() {
    if (!players.length) return setup();
    app.innerHTML = ''; window.speechSynthesis && speechSynthesis.cancel();
    const h = el('div', 'hh'),
      leftGroup = el('div', 'row'),
      backBtn = el('button', 'btn small alt', '◀ Ana Ekran');
    backBtn.onclick = goPortal;
    leftGroup.append(backBtn, el('h1', '', 'Bilgisayar Teknik Servis Elm. Yrd.'));

    const rightGroup = el('div', 'row'),
      pb = el('button', 'btn small alt', (comp ? '👥 ' + players.join(', ') : '👥 Serbest oynuyoruz'));
    pb.onclick = setup;
    const vb = el('button', 'btn small alt', voiceOn ? '🔊 Sesli' : '🔇 Sessiz');
    vb.onclick = () => { voiceOn = !voiceOn; vb.textContent = voiceOn ? '🔊 Sesli' : '🔇 Sessiz'; if (voiceOn) say('Ses açıldı. Bir oyun seç!'); else window.speechSynthesis && speechSynthesis.cancel(); };
    rightGroup.append(vb, pb);
    h.append(leftGroup, rightGroup);

    const g = el('div', 'tiles');
    G.forEach((x, i) => {
      const t = el('button', 'tile', `<span class="em">${x.e}</span><b>${x.n}</b><small>${x.d}</small><span>${Array.from({ length: x.lv }, (_, k) => k + 1).map(n => stars[x.id + n] ? '⭐' : '☆').join(' ')}</span>`);
      t.style.background = x.c; t.onclick = () => open(i, 1); g.append(t);
    });
    app.append(h, g); say('Bir oyun seç!');
  }

  function open(i, l) {
    cur = { i, l }; const g = G[i]; app.innerHTML = '';
    const top = el('div', 'top'), b = el('button', 'btn small', '🏠 Menü'); b.onclick = home;
    const lv = el('div', 'lv');
    Array.from({ length: g.lv }, (_, k) => k + 1).forEach(n => {
      const c = el('button', 'btn small chip' + (n == l ? ' on' : ''), n + (stars[g.id + n] ? ' ⭐' : ''));
      c.onclick = () => open(i, n); lv.append(c);
    });
    top.append(b, el('div', 'ttl', g.e + ' ' + g.n), lv);
    const msg = el('div'); msg.id = 'msg'; const st = el('div', 'stage'); const tn = el('div', 'turn'); tn.id = 'turn';
    app.append(top, tn, msg, st); renderTurn(); g.run(l, st);
  }

  /* 1 PİKSEL */
  const PX = [{ n: 'Elma', g: ['..g..', '.rgr.', 'rrrrr', 'rrrrr', '.rrr.'], x: [] }, { n: 'Güneş', g: ['y.y.y', '.yyy.', 'yyyyy', '.yyy.', 'y.y.y'], x: ['o'] }, { n: 'Kedi', g: ['k...k', 'kkkkk', 'kykyk', 'kkkkk', '.kkk.'], x: ['p'] }, { n: 'Kelebek', g: ['pp...pp', 'pppkppp', '.ppkpp.', 'pppkppp', 'pp.k.pp'], x: ['y'] }, { n: 'Hamburger', g: ['.ooooo.', 'ooooooo', 'rrrrrrr', 'ggggggg', '.ooooo.'], x: ['y', 'n'] }, { n: 'Fare', g: ['.eeee.', 'eekkee', 'eekkee', 'eeeeee', 'eeeeee', 'eeeeee', 'eeeeee', '.eeee.'], x: ['b'] }, { n: 'Telefon', g: ['.kkk.', 'kbbbk', 'kbbbk', 'kbbbk', 'kbbbk', 'kbbbk', 'kkgkk', '.kkk.'], x: ['y'] }, { n: 'Dizüstü bilgisayar', g: ['kkkkkkkk', 'kbbbbbbk', 'kbbbbbbk', 'kbbbbbbk', 'kkkkkkkk', 'eeeeeeee'], x: ['g'] }, { n: 'Yazıcı', g: ['..eeeee..', '..eeeee..', 'eeeeeeeee', 'ekkkkkkke', 'eeeeeeeee', '..eyyye..'], x: ['g'] }, { n: 'Penguen', g: ['..kkkk..', '.kkkkkk.', '.kekkek.', '.kkookk.', 'kkeeeekk', 'kkeeeekk', 'kkeeeekk', '.keeeek.', '.oo..oo.'], x: ['b'] }];
  function pixel(l, st) {
    const D = PX[l - 1], C = { r: '#ff3b5c', o: '#ff8a3d', y: '#ffd23f', g: '#3ddc84', b: '#2ec4ff', k: '#3a3a4a', p: '#c77dff', n: '#8d5a3b', e: '#9aa0b4' },
      n = D.g[0].length, tg = D.g.join('').split(''), cu = tg.map(() => '.'), pal = [...new Set(tg.filter(c => c != '.')), ...D.x.filter(c => !tg.includes(c))];
    let sel = pal[0], down = 0, k = 0;
    const pv = el('div', 'paper pv', '<b>Bu resmi boya: ' + D.n + '</b>'), pg = el('div', 'pgrid mini'); pg.style.setProperty('--n', n);
    tg.forEach(c => { const d = el('i'); d.style.background = C[c] || ''; pg.append(d); }); pv.append(pg);
    const bd = el('div', 'pgrid board paper'); bd.style.setProperty('--n', n);
    tg.forEach((c, i) => { const d = el('i', C[c] ? 'tc' : ''); d.dataset.i = i; d.style.setProperty('--h', C[c] || 'transparent'); bd.append(d); });
    const pl = el('div', 'pal');
    [...pal, 'x'].forEach(c => {
      const b = el('button', 'sw' + (c == sel ? ' on' : ''), c == 'x' ? '🧽' : '');
      b.style.background = c == 'x' ? '#fff' : C[c];
      b.onclick = () => { sel = c; [...pl.children].forEach(x => x.classList.remove('on')); b.classList.add('on'); };
      pl.append(b);
    });
    const paint = e => {
      const t = document.elementFromPoint(e.clientX, e.clientY); if (!t || t.parentNode !== bd) return;
      const i = +t.dataset.i, v = sel == 'x' ? '.' : sel; if (cu[i] == v) return;
      cu[i] = v; if (v == tg[i]) k++; t.style.background = v == '.' ? '' : C[v]; t.classList.toggle('pt', v != '.');
      if (cu.every((c, j) => c == tg[j])) setTimeout(() => { win('Resmi tamamladın!'); pass(0); }, 300);
    };
    bd.onpointerdown = e => { down = 1; paint(e); }; bd.onpointermove = e => { if (down) paint(e); }; bd.onpointerup = bd.onpointercancel = () => down = 0;
    const mid = el('div', '', ''); mid.style.cssText = 'display:flex;flex-direction:column;gap:16px;align-items:center'; mid.append(bd, pl); st.append(pv, mid);
    tell('Soldaki resme bak. Aynısını sağdaki tahtaya boya. Rengi seç, sürükleyerek boya.');
  }

  /* 2 GİZLİ RESİM */
  const N = { '🖱️': 'fare', '⌨️': 'klavye', '🖥️': 'ekran', '💻': 'dizüstü bilgisayar', '🖨️': 'yazıcı', '🎧': 'kulaklık', '🔌': 'elektrik fişi', '💾': 'disket', '📱': 'telefon', '🎮': 'oyun kolu', '📷': 'kamera', '🔋': 'pil', '💡': 'ampul', '⏰': 'saat', '📺': 'televizyon', '🕹️': 'joystick', '🔦': 'el feneri', '📻': 'radyo' }, K = Object.keys(N);
  function hidden(l, st) {
    const nT = [1, 2, 3, 3, 4][l - 1], tot = [8, 14, 24, 32, 40][l - 1], T = sh(K.slice(0, 8)).slice(0, nT), pool = K.filter(k => !T.includes(k));
    let list = []; while (list.length < tot - nT) list.push(...sh(pool)); list = sh([...T, ...list.slice(0, tot - nT)]); let left = nT;
    const bar = el('div', 'bar', 'Bul: '); const chips = {}; T.forEach(k => { const c = el('span', 'chp', k); chips[k] = c; bar.append(c); });
    const sc = el('div', 'scene paper');
    list.forEach(k => {
      const d = el('span', 'it', k); d.style.fontSize = [5.5, 4.2, 3.4, 2.8, 2.4][l - 1] + 'rem'; d.style.transform = `rotate(${(Math.random() * 30 - 15) | 0}deg)`;
      d.onclick = () => {
        if (d.classList.contains('found')) return;
        if (T.includes(k)) { pass(1); d.classList.add('found'); chips[k].classList.add('ok'); chips[k].textContent = '✅'; if (--left == 0) setTimeout(() => win('Hepsini buldun!'), 500); else say('Doğru! Biraz kaldı.'); }
        else { bad(d); pass(0); }
      };
      sc.append(d);
    });
    st.append(bar, sc); tell(`Şunları bul: ${T.map(k => N[k]).join(', ')}`);
  }

  /* 3 KABLO */
  function cable(l, st) {
    const P = [{ k: 'Ekran', e: '🖥️', t: 'HDMI', c: '#D64F7B' }, { k: 'Fare', e: '🖱️', t: 'USB', c: '#126477' }, { k: 'Kulaklık', e: '🎧', t: 'Ses', c: '#478B70' }, { k: 'İnternet', e: '🌐', t: 'Ağ', c: '#E6A23C' }, { k: 'Elektrik', e: '🔌', t: 'Güç', c: '#C78A1E' }, { k: 'Mikrofon', e: '🎤', t: 'Mic', c: '#8066AD' }],
      n = [2, 3, 4, 5, 6][l - 1], ps = sh(P).slice(0, n); let ports = sh(ps.map(p => ({ ...p }))), left = n, picked = null;
    const bd = el('div', 'cb paper'), svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), L = el('div', 'col'), R = el('div', 'col'); bd.append(svg, L, R);
    const P2 = (a, b) => `M${a[0]} ${a[1]}C${a[0] + 55} ${a[1]},${b[0] - 55} ${b[1]},${b[0]} ${b[1]}`, pt = (e, side) => { const r = e.getBoundingClientRect(), b = bd.getBoundingClientRect(); return [(side ? r.left : r.right) - b.left, r.top + r.height / 2 - b.top]; };
    function connect(d, p, po, existingPath) {
      if (po && po.dataset.k == p.k && !po.dataset.used) {
        po.dataset.used = 1; pass(1);
        const path = existingPath || document.createElementNS(svg.namespaceURI, 'path');
        if (!existingPath) {
          path.setAttribute('fill', 'none'); path.setAttribute('stroke', p.c); path.setAttribute('stroke-width', 8); path.setAttribute('stroke-linecap', 'round'); svg.append(path);
        }
        path.setAttribute('d', P2(pt(d), pt(po, 1)));
        d.classList.remove('sel'); d.classList.add('done'); po.style.background = p.c; po.style.color = '#fff';
        picked = null;
        if (--left == 0) setTimeout(() => win('Tüm kabloları taktın!'), 500); else say('Doğru!');
        return true;
      }
      if (existingPath) existingPath.remove();
      bad(d); pass(0);
      return false;
    }
    ports.forEach(p => {
      const d = el('div', 'port', p.t); d.dataset.k = p.k; if (l == 1) d.style.borderColor = p.c, d.style.background = p.c + '26';
      d.onclick = () => { if (picked) connect(picked.d, picked.p, d, null); };
      R.append(d);
    });
    ps.forEach(p => {
      const d = el('div', 'dev', `<span class="e">${p.e}</span>${p.k}`); if (l == 1) d.style.borderColor = p.c, d.style.background = p.c + '26'; L.append(d);
      d.addEventListener('pointerdown', e => {
        if (d.classList.contains('done')) return; e.preventDefault();
        const startX = e.clientX, startY = e.clientY;
        let moved = false;
        const path = document.createElementNS(svg.namespaceURI, 'path'); path.setAttribute('fill', 'none'); path.setAttribute('stroke', p.c); path.setAttribute('stroke-width', 8); path.setAttribute('stroke-linecap', 'round'); svg.append(path);
        const a = pt(d), mv = ev => {
          if (Math.hypot(ev.clientX - startX, ev.clientY - startY) > 8) moved = true;
          const b = bd.getBoundingClientRect(); path.setAttribute('d', P2(a, [ev.clientX - b.left, ev.clientY - b.top]));
        };
        const up = ev => {
          removeEventListener('pointermove', mv); removeEventListener('pointerup', up);
          if (!moved) {
            path.remove();
            L.querySelectorAll('.dev').forEach(x => x.classList.remove('sel'));
            d.classList.add('sel');
            picked = { d, p };
            return;
          }
          const t = document.elementFromPoint(ev.clientX, ev.clientY), po = t && t.closest('.port');
          connect(d, p, po, path);
        };
        addEventListener('pointermove', mv); addEventListener('pointerup', up);
      });
    });
    st.append(bd); tell('Aygıttan başla. Kabloyu sürükle veya aygıta dokunup doğru girişi seç.');
  }

  /* 4 HAFIZA */
  function mem(l, st) {
    const n = [3, 6, 8, 10, 12][l - 1], it = sh(K).slice(0, n); let cs = [];
    it.forEach(k => { cs.push({ k, t: k }); cs.push({ k, t: l >= 3 ? N[k] : k, w: l >= 3 }); }); cs = sh(cs); let open = [], lock = 0, left = n;
    const isNarrow = window.innerWidth < 520;
    const cols = isNarrow ? [3, 4, 4, 4, 4][l - 1] : [3, 4, 4, 5, 6][l - 1];
    const g = el('div', 'mg');
    g.style.gridTemplateColumns = `repeat(${cols}, auto)`;
    g.style.setProperty('--cw', isNarrow ? `min(${cols === 3 ? 26 : 20}vw, 96px)` : `min(${[16, 15, 15, 13, 11][l - 1]}vw, ${[140, 136, 124, 108, 96][l - 1]}px)`);
    cs.forEach(c => {
      const d = el('div', 'card-m', `<div class="fr">❓</div><div class="bk${c.w ? ' w' : ''}">${c.t}</div>`);
      d.onclick = () => {
        if (lock || d.classList.contains('flip')) return; d.classList.add('flip'); say(N[c.k]); open.push([d, c]);
        if (open.length == 2) {
          const [[a, x], [b, y]] = open; open = [];
          if (x.k == y.k) { pass(1); a.classList.add('ok'); b.classList.add('ok'); if (--left == 0) setTimeout(() => win('Bütün çiftleri buldun!'), 700); }
          else { pass(0); lock = 1; setTimeout(() => { a.classList.remove('flip'); b.classList.remove('flip'); lock = 0; }, 1100); }
        }
      };
      g.append(d);
    });
    st.append(g); tell(l >= 3 ? 'Resmi ve yazısını eşleştir.' : 'Kartlara dokun. Aynı olan iki kartı bul.');
  }

  /* 5 TAMİRCİ */
  function fix(l, st) {
    const Q = [{ e: '💻', p: 'Bilgisayar hiç açılmıyor! Elektrik gelmiyor.', a: '🔌', an: 'Elektrik kablosu' }, { e: '🌐', p: 'İnternet yok! Sayfalar açılmıyor.', a: '📶', an: 'Wi-Fi' }, { e: '🖥️', p: 'Ekran çok kirli, hiçbir şey görünmüyor.', a: '🧽', an: 'Temizlik bezi' }, { e: '🖨️', p: 'Yazıcı kağıt vermiyor.', a: '📄', an: 'Kağıt' }, { e: '💻', p: 'Bilgisayar donup kaldı.', a: '🔄', an: 'Yeniden başlat' }, { e: '🔇', p: 'Sesi duyamıyorum.', a: '🔊', an: 'Sesi aç' }, { e: '🖱️', p: 'Kablosuz fare çalışmıyor. Pili bitmiş.', a: '🔋', an: 'Pil' }, { e: '⌨️', p: 'Klavye çok kirli, tuşlar sıkışıyor.', a: '🧹', an: 'Fırça' }, { e: '💻', p: 'Bilgisayar çok ısınıyor!', a: '🌀', an: 'Fan' }, { e: '💾', p: 'Önemli ödev kaybolmasın, yedek lazım.', a: '☁️', an: 'Yedekle' }],
      rs = sh(Q).slice(0, [3, 3, 4, 4, 5][l - 1]); let r = 0, done = 0;
    function round() {
      st.innerHTML = ''; done = 0;
      const q = rs[r], pc = el('div', 'pc paper', `<div class="scr">${q.e}</div><div class="face">😵</div><div class="bub">${q.p}</div><div class="dots">${rs.map((_, i) => i < r ? '⭐' : '☆').join(' ')}</div>`), tl = el('div', 'tools paper');
      sh([q, ...sh(Q.filter(x => x !== q)).slice(0, [2, 3, 4, 5, 5][l - 1])]).forEach(o => {
        const t = el('div', 'tool', `<span class="e">${o.a}</span>${o.an}`); tl.append(t);
        drag(t, tg => {
          if (done) return;
          if (tg && tg.closest('.pc')) {
            if (o === q) { pass(1); done = 1; pc.classList.add('ok'); $('.face', pc).textContent = '😀'; tell('Tamir oldu! Aferin!'); r++; setTimeout(() => r == rs.length ? win('Süper tamirci!') : round(), 1500); }
            else { bad(pc); pass(0); say('Olmadı. Başka parça dene.'); }
          }
        });
      });
      st.append(pc, tl); tell('Bozuk bilgisayarı düzelt! Doğru parçayı bilgisayarın üstüne sürükle.');
    }
    round();
  }

  /* 6 KAÇIŞ */
  function escape(l, st) {
    const door = (h) => el('div', 'paper door', h);
    if (l == 1 || l == 4) {
      const sp = [['🖥️', 'Ekran'], ['⌨️', 'Klavye'], ['📦', 'Kutu'], ['🗄️', 'Dolap']], ka = Math.random() * (l == 1 ? 4 : 6) | 0, room = el('div', 'room paper'), dr = door('🚪🔒'), inv = el('div', 'paper pv', 'Cebin: boş');
      if (l != 1) sp.push(['🧰', 'Çanta'], ['🪴', 'Saksı']);
      sp.forEach((s, i) => {
        const d = el('div', 'spot', `<span class="e">${s[0]}</span>${s[1]}`);
        d.onclick = () => {
          if (d.dataset.o) return; d.dataset.o = 1;
          if (i == ka) {
            pass(1); const k = el('div', 'tool', '<span class="e">🔑</span>Anahtar'); inv.innerHTML = 'Cebin: '; inv.append(k); say('Anahtarı buldun! Kapıya sürükle.');
            drag(k, t => { if (t && t.closest('.door')) { dr.textContent = '🚪✅'; setTimeout(() => win('Odadan kaçtın!'), 500); } else bad(k); });
          } else { d.append(' · Boş'); bad(); pass(0); }
        };
        room.append(d);
      });
      st.append(room, dr, inv); tell('Anahtarı bul! Eşyalara dokun. Sonra anahtarı kapıya sürükle.');
    } else if (l == 2 || l == 5) {
      const C = [['#ff3b5c', 'Kırmızı'], ['#2ec4ff', 'Mavi'], ['#3ddc84', 'Yeşil'], ['#ffd23f', 'Sarı']], sq = sh(C).slice(0, l == 2 ? 3 : 4); let pos = 0;
      const po = el('div', 'paper pv'), dt = el('div', 'dots', sq.map(() => '☆').join(' ')), bt = el('div', 'pal');
      po.innerHTML = '<b>Poster: kabloların sırası</b><br>';
      sq.forEach(c => { const s = el('span', 'sw'); s.style.cssText = `background:${c[0]};display:inline-block;width:56px;margin:8px;cursor:default`; po.append(s); });
      sh(C).forEach(c => {
        const b = el('button', 'cbtn'); b.style.background = c[0];
        b.onclick = () => {
          if (c === sq[pos]) { pass(1); pos++; dt.textContent = sq.map((_, i) => i < pos ? '⭐' : '☆').join(' '); if (pos == sq.length) setTimeout(() => win('Şifreyi çözdün!'), 500); }
          else { pass(0); pos = 0; dt.textContent = sq.map(() => '☆').join(' '); bad(bt); say('Yanlış. Baştan dene.'); }
        };
        bt.append(b);
      });
      st.append(po, el('div', 'paper door', '🚪🔒'), dt, bt); tell('Posterdeki renklerin sırasıyla düğmelere bas.');
    } else {
      const cnt = [1, 2, 3].map(() => 1 + Math.random() * 4 | 0), ic = ['🖱️', '⌨️', '🖥️'], room = el('div', 'scene paper'), keys = el('div', 'keys paper'), dg = [0, 0, 0];
      sh([...cnt.flatMap((c, i) => Array(c).fill(ic[i])), '📦', '📦', '🪑']).forEach(x => { const s = el('span', 'it', x); s.style.fontSize = '3.4rem'; s.style.transform = `rotate(${(Math.random() * 30 - 15) | 0}deg)`; room.append(s); });
      ic.forEach((e, i) => {
        const c = el('div', 'kc', `<span class="e">${e}</span>`), v = el('div', 'dg', '0'), u = el('button', 'btn', '▲'), d = el('button', 'btn alt', '▼');
        u.onclick = () => { dg[i] = (dg[i] + 1) % 10; v.textContent = dg[i]; }; d.onclick = () => { dg[i] = (dg[i] + 9) % 10; v.textContent = dg[i]; };
        c.append(u, v, d); keys.append(c);
      });
      const ok = el('button', 'btn', '🔓 Kapıyı aç');
      ok.onclick = () => { if (dg.every((x, i) => x == cnt[i])) { pass(1); win('Sayıları doğru buldun, kaçtın!'); } else { bad(keys); pass(0); say('Olmadı. Tekrar say.'); } };
      st.append(room, keys, ok); tell('Odada kaç fare, klavye ve ekran var? Say ve şifreyi gir.');
    }
  }

  /* 7 GÜVENLİ Mİ / TEHLİKELİ Mİ */
  const SF = [
    { lv: 1, e: '⚡', t: 'Fişe ıslak elle dokundun', s: 0, w: 'Islak elle elektriğe dokunmak tehlikelidir.' },
    { lv: 1, e: '🎧', t: 'Kulaklığı kulağına taktın', s: 1, w: 'Kulaklık takmak güvenlidir.' },
    { lv: 1, e: '🖥️', t: 'Bilgisayarı Başlat menüsünden kapattın', s: 1, w: 'Bilgisayar doğru şekilde kapatıldı.' },
    { lv: 1, e: '🔌', t: 'Prize parmağını soktun', s: 0, w: 'Prize asla dokunulmaz!' },
    { lv: 1, e: '🧽', t: 'Ekranı yumuşak bezle sildin', s: 1, w: 'Yumuşak bez ekran için güvenlidir.' },
    { lv: 1, e: '💧', t: 'Bilgisayarın üstüne su döktün', s: 0, w: 'Su bilgisayarı bozar ve elektrik çarpabilir.' },
    { lv: 2, e: '📚', t: 'Öğretmenin verdiği siteye girdin', s: 1, w: 'Öğretmenin verdiği site güvenlidir.' },
    { lv: 2, e: '🏠', t: 'Tanımadığın biri oyunda ev adresini sordu, söyledin', s: 0, w: 'Ev adresi tanımadığın kişilere söylenmez.' },
    { lv: 2, e: '🎨', t: 'En sevdiğin rengi arkadaşınla paylaştın', s: 1, w: 'Sevdiğin rengi söylemek zararsızdır.' },
    { lv: 2, e: '🎁', t: '“Hediye kazandın” yazan dosyayı açtın', s: 0, w: 'Bilmediğin dosyalar virüs olabilir.' },
    { lv: 2, e: '👩‍🏫', t: 'Bir sorun olunca öğretmenine söyledin', s: 1, w: 'Büyüklerden yardım istemek her zaman doğrudur.' },
    { lv: 2, e: '🙋', t: 'Tanımadığın kişinin arkadaşlık isteğini kabul ettin', s: 0, w: 'Tanımadığın kişileri ekleme.' },
    { lv: 3, e: '🔢', t: 'Şifreni 1234 yaptın', s: 0, w: '1234 çok kolay tahmin edilir.' },
    { lv: 3, e: '🗣️', t: 'Şifreni arkadaşına verdin', s: 0, w: 'Şifre kimseyle paylaşılmaz.' },
    { lv: 3, e: '🤐', t: 'Şifreni kimseyle paylaşmadın', s: 1, w: 'Şifreni saklamak doğrudur.' },
    { lv: 3, e: '📸', t: 'Fotoğrafını tanımadığın birine gönderdin', s: 0, w: 'Fotoğrafını tanımadığın kişilere gönderme.' },
    { lv: 3, e: '🚪', t: 'Ortak bilgisayarda hesabından çıkış yaptın', s: 1, w: 'Çıkış yapmak hesabını korur.' },
    { lv: 3, e: '🚫', t: 'Rahatsız eden kişiyi engelleyip ailene söyledin', s: 1, w: 'Engellemek ve haber vermek doğrudur.' },
    { lv: 3, e: '📞', t: 'Telefon numaranı herkese açık paylaştın', s: 0, w: 'Telefon numaranı herkese verme.' },
    { lv: 3, e: '💪', t: 'Uzun ve karışık bir şifre seçtin', s: 1, w: 'Güçlü şifre seçmek doğrudur.' }
  ];
  function safe(l, st) {
    const lvs = l <= 2 ? [1] : l == 3 ? [1, 2] : l == 4 ? [2, 3] : [3], n = [4, 5, 6, 6, 7][l - 1];
    const rs = sh(SF.filter(x => lvs.includes(x.lv))).slice(0, n); let r = 0, busy = 0;
    function round() {
      st.innerHTML = ''; busy = 0;
      const q = rs[r], card = el('div', 'paper scard', `<span class="e">${q.e}</span>${q.t}<div class="dots">${rs.map((_, i) => i < r ? '⭐' : '☆').join(' ')}</div>`), zs = el('div', 'zones');
      const ans = v => {
        if (busy) return;
        if (v == q.s) { busy = 1; pass(1); card.classList.add('ok'); r++; tell('Doğru! ' + q.w); setTimeout(() => r == rs.length ? win('Dijital kalkan hazır!') : round(), 1800); }
        else { bad(card); pass(0); say('Olmadı. ' + q.w); const m = $('#msg'); if (m) m.textContent = 'Tekrar dene. İpucu: ' + q.w; }
      };
      [[1, '🛡️', 'Güvenli', 'zg'], [0, '🗑️', 'Tehlikeli', 'zr']].forEach(([v, e, t, c]) => { const z = el('div', 'zone ' + c, `<span class="e">${e}</span>${t}`); z.dataset.v = v; z.onclick = () => ans(v); zs.append(z); });
      drag(card, tg => { const z = tg && tg.closest('.zone'); if (z) ans(+z.dataset.v); });
      st.append(card, zs); tell('Kartı oku. Güvenliyse kalkana, tehlikeliyse çöp kutusuna sürükle. Kutuya dokunabilirsin de.');
    }
    round();
  }

  /* 8 ROBOTU BATARYAYA ULAŞTIR */
  const RM = [
    ['R..G', '....', '....', '....'],
    ['R...', '....', '....', '...G'],
    ['R.#.', '..#.', '....', '...G'],
    ['R..#.', '.#...', '.#.#.', '.....', '.#..G'],
    ['R.#..', '.....', '.##.#', '.#...', '...#G']
  ];
  function robot(l, st) {
    const M = RM[l - 1], n = M.length, DL = [[-1, 0], [0, 1], [1, 0], [0, -1]], AR = ['⬆️', '➡️', '⬇️', '⬅️'], obs = new Set(); let start, goal;
    M.forEach((row, r) => [...row].forEach((ch, c) => { if (ch == 'R') start = [r, c]; if (ch == 'G') goal = [r, c]; if (ch == '#') obs.add(r + ',' + c); }));
    let pos = [...start], d = 1, prog = [], running = 0; const maxLen = [6, 12, 14, 16, 20][l - 1];
    const grid = el('div', 'rgrid paper'); grid.style.setProperty('--n', n);
    const draw = () => {
      grid.innerHTML = '';
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
        const k = r + ',' + c, x = el('div', 'rc');
        if (pos[0] == r && pos[1] == c) x.innerHTML = `🤖<small>${AR[d]}</small>`;
        else if (obs.has(k)) x.textContent = '💧';
        else if (goal[0] == r && goal[1] == c) x.textContent = '🔋';
        grid.append(x);
      }
    };
    const pr = el('div', 'prog paper'), chips = [];
    const NM = { f: '⬆️ İleri', l: '⬅️ Sola Dön', r: '➡️ Sağa Dön' };
    const rp = () => { pr.innerHTML = ''; chips.length = 0; if (!prog.length) pr.textContent = 'Komutların burada görünecek'; prog.forEach((c, i) => { const x = el('span', 'pchip', (i + 1) + '. ' + NM[c]); chips.push(x); pr.append(x); }); };
    const reset = () => { pos = [...start]; d = 1; running = 0; draw(); chips.forEach(c => c.classList.remove('now2')); };
    const add = c => { if (running) return; if (prog.length >= maxLen) { say('En fazla ' + maxLen + ' komut.'); return; } prog.push(c); rp(); };
    function step(i) {
      if (!st.isConnected) return;
      chips.forEach((c, k) => c.classList.toggle('now2', k == i));
      if (i >= prog.length) {
        if (pos[0] == goal[0] && pos[1] == goal[1]) { pass(1); win('Robot bataryaya ulaştı!'); }
        else { bad(grid); pass(0); tell('Robot bataryaya varamadı. Komutları değiştirip tekrar dene.'); setTimeout(reset, 900); }
        return;
      }
      const c = prog[i];
      if (c == 'f') {
        const nr = pos[0] + DL[d][0], nc = pos[1] + DL[d][1];
        if (nr < 0 || nc < 0 || nr >= n || nc >= n || obs.has(nr + ',' + nc)) { bad(grid); pass(0); tell('Robot çarptı! Komutlara bakıp tekrar dene.'); setTimeout(reset, 1000); return; }
        pos = [nr, nc];
      } else if (c == 'l') d = (d + 3) % 4; else d = (d + 1) % 4;
      draw(); setTimeout(() => step(i + 1), 650);
    }
    const run = () => { if (running || !prog.length) return; running = 1; pos = [...start]; d = 1; draw(); tell('Robot çalışıyor...'); setTimeout(() => step(0), 500); };
    const bt = el('div', 'rbtn');
    [['f', '⬆️ İleri'], ['l', '⬅️ Sola Dön'], ['r', '➡️ Sağa Dön']].forEach(([c, t]) => { const b = el('button', 'btn', t); b.onclick = () => add(c); bt.append(b); });
    const un = el('button', 'btn alt', '↩️ Sil'), cl = el('button', 'btn alt', '🗑️ Temizle'), go = el('button', 'btn', '▶️ Çalıştır');
    un.onclick = () => { if (!running) { prog.pop(); rp(); } }; cl.onclick = () => { if (!running) { prog = []; rp(); } }; go.onclick = run;
    bt.append(un, cl, go);
    const side = el('div', 'rside'); side.append(pr, bt);
    draw(); rp(); st.append(grid, side); tell('Robot sağa bakıyor. Komutları sırayla ekle, sonra Çalıştır. 🔋 bataryaya git, 💧 sudan kaç.');
  }

  /* 9 DOSYALARI DÜZENLE */
  const FT = {
    m: [{ e: '🎵', n: 'şarkı.mp3' }, { e: '🎶', n: 'türkü.wav' }, { e: '🎤', n: 'ses.mp3' }],
    r: [{ e: '🖼️', n: 'kedi.jpg' }, { e: '📷', n: 'okul.png' }, { e: '🌄', n: 'manzara.jpg' }],
    b: [{ e: '📄', n: 'ödev.docx' }, { e: '📝', n: 'not.txt' }, { e: '📕', n: 'kitap.pdf' }],
    c: [{ e: '🦠', n: 'virüs.exe' }, { e: '🕷️', n: 'reklam.exe' }, { e: '🗑️', n: 'eski.tmp' }]
  };
  const FD = [{ t: 'm', e: '🎵', n: 'Müziklerim' }, { t: 'r', e: '🖼️', n: 'Resimlerim' }, { t: 'b', e: '📄', n: 'Belgelerim' }, { t: 'c', e: '♻️', n: 'Geri Dönüşüm' }];
  function files(l, st) {
    const types = [['m', 'r'], ['m', 'r', 'b'], ['m', 'r', 'b', 'c'], ['m', 'r', 'b', 'c'], ['m', 'r', 'b', 'c']][l - 1], n = [3, 5, 7, 9, 12][l - 1], byName = l >= 4;
    let list = types.map(t => ({ t, ...sh(FT[t])[0] })); while (list.length < n) { const t = types[Math.random() * types.length | 0]; list.push({ t, ...sh(FT[t])[0] }); }
    list = sh(list); let left = n, sel = null;
    const sc = el('div', 'scene paper'), fr = el('div', 'folders'), cnt = {};
    const place = (node, it, fo) => {
      if (!node || !node.isConnected) return;
      if (fo.dataset.t == it.t) { pass(1); node.remove(); cnt[it.t].textContent = +cnt[it.t].textContent + 1; sel = null; if (--left == 0) setTimeout(() => win('Bilgisayar tertemiz!'), 500); else say('Doğru!'); }
      else { bad(fo); pass(0); say('Bu dosya başka klasöre ait.'); const m = $('#msg'); if (m) m.textContent = 'Bu dosya başka klasöre ait. Tekrar dene.'; }
    };
    FD.filter(f => types.includes(f.t)).forEach(f => {
      const d = el('div', 'folder paper', `<span class="e">${f.e}</span>${f.n}<b class="cn">0</b>`); d.dataset.t = f.t; cnt[f.t] = d.querySelector('.cn');
      d.onclick = () => { if (sel) place(sel.node, sel.it, d); }; fr.append(d);
    });
    list.forEach(it => {
      const x = el('div', 'fileit', byName ? `<span class="e">📎</span>${it.n}` : `<span class="e">${it.e}</span>`);
      x.onclick = () => { if (sel && sel.node) sel.node.classList.remove('sel'); sel = { node: x, it }; x.classList.add('sel'); };
      drag(x, tg => { const fo = tg && tg.closest('.folder'); if (fo) place(x, it, fo); });
      sc.append(x);
    });
    st.append(sc, fr); tell(byName ? 'Dosya adının sonuna bak: .mp3 müzik, .jpg resim, .docx belge, .exe virüs. Klasöre sürükle.' : 'Dosyayı doğru klasöre sürükle. Önce dosyaya, sonra klasöre dokunabilirsin de.');
  }

  /* 10 BİLGİSAYAR DONANIMLARINI TANIMA */
  const HW = [
    { id: 'mouse', e: '🖱️', n: 'Fare', role: 'input', fn: 'İmleci hareket ettirir ve seçim yapmayı sağlar.' },
    { id: 'keyboard', e: '⌨️', n: 'Klavye', role: 'input', fn: 'Yazı ve komutları bilgisayara girmeyi sağlar.' },
    { id: 'microphone', e: '🎤', n: 'Mikrofon', role: 'input', fn: 'Sesi bilgisayara aktarır.' },
    { id: 'webcam', e: '📷', n: 'Web kamerası', role: 'input', fn: 'Görüntüyü bilgisayara aktarır.' },
    { id: 'monitor', e: '🖥️', n: 'Monitör', role: 'output', fn: 'Görüntüyü ekranda gösterir.' },
    { id: 'printer', e: '🖨️', n: 'Yazıcı', role: 'output', fn: 'Dijital belge ve resimleri kâğıda basar.' },
    { id: 'speaker', e: '🔊', n: 'Hoparlör', role: 'output', fn: 'Bilgisayarın sesini dışarı verir.' },
    { id: 'usb', e: '💾', n: 'USB bellek', role: 'storage', fn: 'Dosyaları taşınabilir biçimde saklar.' },
    { id: 'ram', e: '🧩', n: 'RAM', role: 'storage', fn: 'Çalışan programların verilerini geçici olarak tutar.' },
    { id: 'disk', e: '💽', n: 'Sabit disk', role: 'storage', fn: 'Dosya ve programları uzun süre saklar.' },
    { id: 'cpu', e: '🧠', n: 'İşlemci', role: 'process', fn: 'Komutları işler ve hesaplama yapar.' },
    { id: 'case', e: '🗄️', n: 'Kasa', role: 'case', fn: 'Bilgisayarın içindeki parçaları bir arada tutar ve korur.' }
  ];
  const HW_ROLES = [
    { id: 'input', n: 'GİRİŞ', d: 'Bilgisayara bilgi verir', c: 'input' },
    { id: 'process', n: 'İŞLEM', d: 'Bilgiyi işler, hesaplar', c: 'process' },
    { id: 'storage', n: 'DEPOLAMA', d: 'Bilgiyi saklar', c: 'storage' },
    { id: 'output', n: 'ÇIKIŞ', d: 'Sonucu bize gösterir', c: 'output' },
    { id: 'case', n: 'KASA', d: 'İç parçaları korur', c: 'case' }
  ];
  const HW_LEVELS = [
    ['mouse', 'keyboard', 'monitor', 'printer'],
    ['microphone', 'webcam', 'speaker', 'usb'],
    ['cpu', 'ram', 'disk', 'case'],
    HW.map(x => x.id),
    HW.map(x => x.id)
  ];
  function hardware(l, st) {
    const items = sh(HW.filter(x => HW_LEVELS[l - 1].includes(x.id))), placed = new Set();
    let selected = null, phase = 'sort';
    const wrap = el('div', 'hw-activity');
    const purpose = el('div', 'paper hw-purpose', '<b>Etkinliğin amacı:</b> Bilgisayar donanımlarını görevlerine göre sınıflandırmak ve her parçanın ne işe yaradığını öğrenmek.');
    const title = el('div', 'hw-title', 'Bilgisayarın parçalarını tanı');
    const help = el('div', 'mut hw-help');
    const zones = el('div', 'hw-zones');
    const cards = el('div', 'hw-cards');
    const roleBins = {};

    HW_ROLES.forEach(role => {
      const box = el('section', `hw-role ${role.c}`, `<div class="hw-role-head"><b>${role.n}</b><span>${role.d}</span></div>`);
      box.dataset.role = role.id;
      const bin = el('div', 'hw-bin', '<span class="hw-placeholder">Kartı buraya bırak</span>');
      bin.dataset.role = role.id;
      bin.tabIndex = 0;
      bin.setAttribute('aria-label', `${role.n} bölümü: ${role.d}`);
      bin.addEventListener('keydown', e => {
        if (phase === 'sort' && selected && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          place(selected, role.id);
        }
      });
      roleBins[role.id] = bin;
      box.append(bin);
      box.addEventListener('click', () => {
        if (phase === 'sort' && selected) place(selected, role.id);
      });
      zones.append(box);
    });

    function place(node, role) {
      if (phase !== 'sort' || !node || node.dataset.done) return;
      const item = HW.find(x => x.id === node.dataset.id);
      if (item.role !== role) {
        bad(node);
        tell(`Tekrar düşün: ${item.n} bilgisayara bilgi mi verir, bilgiyi mi işler ya da saklar, yoksa sonucu mu gösterir?`);
        return;
      }
      node.dataset.done = 'true';
      node.classList.remove('selected');
      placed.add(item.id);
      if (selected === node) selected = null;
      const bin = roleBins[role];
      bin.querySelector('.hw-placeholder')?.remove();
      bin.append(node);
      node.classList.add('placed');
      if (placed.size === items.length) {
        phase = 'quiz';
        help.textContent = 'Şimdi her parçanın görevini seç.';
        tell('Hepsini doğru sınıflandırdın! Şimdi parçaların ne işe yaradığını bul.');
        setTimeout(() => askFunction(0), 650);
      } else {
        tell(`Doğru! ${item.n} için uygun bölümü buldun. Sıradaki kartı seç.`);
      }
    }

    items.forEach(item => {
      const card = el('button', 'hw-card', `<span class="hw-icon">${item.e}</span><b>${item.n}</b>`);
      card.type = 'button';
      card.dataset.id = item.id;
      card.onclick = () => {
        if (phase !== 'sort' || card.dataset.done) return;
        if (selected) selected.classList.remove('selected');
        selected = card;
        card.classList.add('selected');
        tell(`${item.n} kartını uygun bölüme sürükle veya önce karta, sonra bölüme dokun.`);
      };
      drag(card, target => {
        const zone = target && target.closest('.hw-bin');
        if (zone) place(card, zone.dataset.role);
      });
      cards.append(card);
    });

    function askFunction(index) {
      if (!st.isConnected) return;
      if (index >= items.length) {
        win('Donanımları çok iyi tanıyorsun!');
        return;
      }
      const item = items[index];
      const choices = sh([item, ...sh(HW.filter(x => x.id !== item.id)).slice(0, 2)]);
      const quiz = el('div', 'paper hw-quiz');
      const progress = el('div', 'hw-progress', `İşlev eşleştirme · ${index + 1} / ${items.length}`);
      const question = el('div', 'hw-question', `<span>${item.e}</span><div><b>${item.n}</b><small>Ne işe yarar?</small></div>`);
      const answers = el('div', 'hw-answers');
      choices.forEach(choice => {
        const button = el('button', 'btn alt hw-answer', choice.fn);
        button.type = 'button';
        button.onclick = () => {
          if (button.disabled) return;
          if (choice.id === item.id) {
            [...answers.children].forEach(x => { x.disabled = true; });
            button.classList.add('hw-correct');
            pass(1);
            tell(`Doğru! ${item.fn}`);
            setTimeout(() => askFunction(index + 1), 900);
          } else {
            bad(button);
            tell(`Bir daha dene. İpucu: ${item.n}, ${HW_ROLES.find(x => x.id === item.role).d.toLowerCase()}.`);
          }
        };
        answers.append(button);
      });
      quiz.append(progress, question, answers);
      st.replaceChildren(wrap);
      wrap.replaceChildren(purpose, title, help, quiz);
    }

    help.textContent = 'Kartları sürükleyip doğru bölüme bırak. Dokunmatik ekranda karta ve ardından bölüme dokunabilirsin.';
    wrap.append(purpose, title, help, zones, el('div', 'hw-cut-title', '✂ Kartlar · uygun bölüme yerleştir'), cards);
    st.append(wrap);
    tell('Bilgisayar parçalarını görevlerine göre sınıflandır. Kartı sürükle veya karta ve bölüme sırayla dokun.');
  }

  const G = [
    { id: 'px', n: 'Piksel Boyama', e: '🎨', c: '#FFFFFF', d: 'Resmi renklerle tamamla', run: pixel },
    { id: 'gz', n: 'Gizli Resmi Bul', e: '🔍', c: '#E5F2F4', d: 'Karışıklıkta doğru aygıtı yakala', run: hidden },
    { id: 'kb', n: 'Kablo Eşleştirme', e: '🔌', c: '#FDF5E6', d: 'Kabloyu doğru girişe sürükle', run: cable },
    { id: 'hf', n: 'Hafıza Kartları', e: '🃏', c: '#E8F4EE', d: 'Aynı kartları bul', run: mem },
    { id: 'tm', n: 'Bilgisayar Tamircisi', e: '🔧', c: '#FCEFE6', d: 'Bozuk bilgisayarı onar', run: fix },
    { id: 'kc', n: 'Mini Kaçış Odası', e: '🗝️', c: '#F1EDF8', d: 'Bulmacaları çöz, odadan kaç', run: escape },
    { id: 'gv', n: 'Güvenli mi, Tehlikeli mi?', e: '🛡️', c: '#E8F4EE', d: 'Kartı kalkana veya çöpe at', run: safe },
    { id: 'rb', n: 'Robotu Bataryaya Ulaştır', e: '🤖', c: '#E5F2F4', d: 'Yön komutlarını sırala', run: robot },
    { id: 'dy', n: 'Dosyaları Düzenle', e: '🗂️', c: '#FDF5E6', d: 'Dosyayı doğru klasöre at', run: files },
    { id: 'hd', n: 'Bilgisayarın Parçalarını Tanı', e: '🧠', c: '#F1EDF8', d: 'Donanımları sınıflandır, işlevlerini öğren', run: hardware }
  ];
  G.forEach(g => g.lv = g.id == 'px' ? 10 : 5);
  home();
})();