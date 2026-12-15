/* MİKRODENETLEYİCİ DERSİ: Sayı Sistemleri + Lojik Kapılar (VE, VEYA, DEĞİL, XOR + 4 Entegre) */
(function () {
  const $ = (s, e = document) => e.querySelector(s);
  const h = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.innerHTML = x; return e; };
  const shuf = a => [...a].sort(() => Math.random() - .5);
  const bad = n => { n.classList.remove('shake'); void n.offsetWidth; n.classList.add('shake'); };

  function quiz(b, qs, fin, score) {
    let i = 0, ft = 0;
    const show = () => {
      b.innerHTML = '';
      if (i >= qs.length) {
        b.append(h('div', 'card', `<h2>${score ? `Test bitti: ${ft} / ${qs.length} soruyu ilk denemede bildin` : 'Hepsini çözdün'}</h2><p class="mut">${score ? 'Bu adımı istediğin kadar tekrar çözebilirsin.' : 'Sonraki adıma geçebilirsin.'}</p>`));
        fin(); return;
      }
      const [q, o, a, x] = qs[i], c = h('div', 'card', `<p class="mut">Soru ${i + 1} / ${qs.length}</p><h2>${q}</h2>`);
      let tried = 0;
      shuf(o).forEach(t => {
        const bt = h('button', 'opt', t);
        bt.onclick = () => {
          if (t == a) {
            bt.classList.add('ok'); if (!tried) ft++;
            c.querySelectorAll('.opt').forEach(z => z.disabled = true);
            c.append(h('p', 'l-msg', 'Doğru. ' + (x || '')));
            const n = h('button', 'l-btn', i < qs.length - 1 ? 'Sonraki soru' : 'Bitir');
            n.onclick = () => { i++; show(); };
            c.append(n);
          } else { tried = 1; bt.classList.add('no'); bt.disabled = true; bad(c); }
        };
        c.append(bt);
      });
      b.append(c);
    };
    show();
  }

  /* SAYI SİSTEMLERİ */
  const out = (a, b) => `<div>${a}<br><b>${b}</b></div>`;
  function numIntro(b, fin) {
    const seen = new Set();
    b.append(h('div', 'card', '<div class="cols"><div><b>Onluk</b><br>10 rakam: 0–9</div><div><b>İkilik</b><br>2 rakam: 0 ve 1</div><div><b>Onaltılık</b><br>16 sembol: 0–9 ve A–F</div></div>'));
    const c = h('div', 'card', '<p>0’dan 15’e kadar bir sayıya dokun. Üç sistemde nasıl yazıldığını gör.</p>'), g = h('div', 'grid'), o = h('div', 'cols');
    for (let i = 0; i < 16; i++) {
      const x = h('button', 'tg', i);
      x.onclick = () => { seen.add(i); o.innerHTML = out('Onluk', i) + out('İkilik', i.toString(2).padStart(4, '0')) + out('Onaltılık', i.toString(16).toUpperCase()); if (seen.size >= 6) fin(); };
      g.append(x);
    }
    c.append(g, o); b.append(c);
  }

  function numPanel(hex, onch) {
    const bits = Array(8).fill(0), W = [128, 64, 32, 16, 8, 4, 2, 1], c = h('div', 'card'), row = h('div', 'bits'), res = h('div', 'cols'), ex = h('p', 'l-msg');
    const btns = W.map((w, i) => {
      const d = h('div', 'bit', `<small>${w}</small>`), t = h('button', 'tg', '0');
      t.onclick = () => { bits[i] ^= 1; draw(); }; d.append(t); row.append(d); return t;
    });
    const val = () => bits.reduce((s, v, i) => s + v * W[i], 0);
    const draw = () => {
      btns.forEach((t, i) => { t.textContent = bits[i]; t.className = 'tg' + (bits[i] ? ' on' : ''); });
      const n = val();
      ex.textContent = (n ? W.filter((w, i) => bits[i]).join(' + ') : '0') + ' = ' + n;
      res.innerHTML = out('Onluk', n) + out('İkilik', bits.slice(0, 4).join('') + ' ' + bits.slice(4).join('')) + (hex ? out('Onaltılık', n.toString(16).toUpperCase().padStart(2, '0')) : '');
      onch && onch(n);
    };
    c.append(h('p', 'mut', 'Her kutu bir basamak. Dokununca 0 ile 1 arasında değişir.'), row, ex, res);
    draw(); return { c, reset: () => { bits.fill(0); draw(); } };
  }

  const numMk = (info, hex, qs) => (b, fin) => { b.append(h('div', 'card', info)); b.append(numPanel(hex).c); const q = h('div'); b.append(q); quiz(q, qs, fin); };

  function numChal(b, fin) {
    const T = shuf([13, 25, 42, 77, 100, 150, 200]); let k = 0, ok = 0, sv = 0;
    const g = h('div', 'card'), msg = h('p', 'l-msg'), nx = h('button', 'l-btn', 'Sonraki hedef'); nx.hidden = true;
    const set = () => { g.innerHTML = `<p class="mut">Hedef ${ok + 1} / 3</p><h2>Şu sayıyı yap: ${T[k]}</h2><p class="mut">Soldan başla. Büyük basamak sayıya sığıyorsa aç, sığmıyorsa kapalı bırak.</p>`; g.append(msg, nx); };
    const P = numPanel(0, n => { if (!sv && n == T[k]) { sv = 1; ok++; msg.textContent = 'Doğru.'; if (ok == 3) { msg.textContent = 'Üç hedefi de yaptın.'; fin(); } else nx.hidden = false; } });
    nx.onclick = () => { k++; sv = 0; nx.hidden = true; msg.textContent = ''; set(); P.reset(); };
    set(); b.append(g, P.c);
  }

  const hexInfo = '<p><b>16’lık sistemde 16 sembol var:</b> 0–9, sonra harfler.</p><table><tr><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr><tr><td>10</td><td>11</td><td>12</td><td>13</td><td>14</td><td>15</td></tr></table><p>4 bit, tam bir 16’lık rakama eşittir. Örnek: 1111 1111 = FF.</p>';

  const NUM_STEPS = [
    { t: 'Sistemler', h: 'Sayı sistemleri nedir?', p: 'Aynı sayıyı farklı sistemlerde yazabiliriz.', run: numIntro },
    { t: '2’lik → 10’luk', h: 'İkiliği onluğa çevir', p: 'Basamakların değerlerini topla.', run: numMk('<p><b>Kural:</b> Sadece 1 olan basamakların değerlerini topla.</p>', 0, [['İkilik 0101 sayısı onluk kaçtır?', ['3', '5', '7'], '5', '4 + 1 = 5'], ['İkilik 1010 sayısı onluk kaçtır?', ['10', '12', '5'], '10', '8 + 2 = 10'], ['İkilik 1111 sayısı onluk kaçtır?', ['8', '14', '15'], '15', '8 + 4 + 2 + 1 = 15'], ['İkilik 00010000 sayısı onluk kaçtır?', ['8', '16', '32'], '16', 'Sadece 16’lık basamak açık.']]) },
    { t: '10’luk → 2’lik', h: 'Onluğu ikiliğe çevir', p: 'Hedef sayıyı kutuları açarak yap.', run: numChal },
    { t: '16’lık', h: 'Onaltılık sistem', p: 'Harfli sayılar. A = 10, F = 15.', run: numMk(hexInfo, 1, [['Onaltılık A onluk kaçtır?', ['9', '10', '11'], '10', 'A = 10'], ['Onaltılık F onluk kaçtır?', ['15', '16', '14'], '15', 'F = 15'], ['Onaltılık 1F onluk kaçtır?', ['15', '31', '32'], '31', '16 + 15 = 31'], ['İkilik 1111 onaltılık olarak hangisi?', ['A', 'F', '10'], 'F', '1111 = 15 = F']]) },
    { t: 'Alıştırma', h: 'Karışık alıştırma', p: 'Üç sistemi birlikte kullan.', run: (b, f) => quiz(b, [['Onluk 13 sayısının ikilik karşılığı hangisi?', ['1011', '1101', '1110'], '1101', '8 + 4 + 1 = 13'], ['Onaltılık B onluk kaç eder?', ['10', '11', '12'], '11', 'A = 10, B = 11'], ['Onluk 15 sayısı onaltılık olarak nasıl yazılır?', ['E', 'F', '10'], 'F', '15 tek rakamla yazılır: F'], ['Onaltılık A sayısı ikilik olarak yazılırsa?', ['1010', '1100', '0101'], '1010', 'A = 10 = 8 + 2'], ['Onluk 16 sayısı onaltılık olarak nasıl yazılır?', ['F', '10', '16'], '10', '16 = bir tane 16 ve sıfır tane 1'], ['Onluk 255 sayısı onaltılık olarak nasıl yazılır?', ['FF', 'F0', 'EE'], 'FF', '255 = 15 × 16 + 15']], f) },
    { t: 'Test', h: 'Final testi', p: 'Yanlış cevapta tekrar dene.', run: (b, f) => quiz(b, [['İkilik sistemde hangi rakamlar kullanılır?', ['0 ve 1', '0–7', '0–9'], '0 ve 1', ''], ['Onaltılık sistemde kaç farklı sembol vardır?', ['10', '16', '8'], '16', '0–9 ve A–F'], ['İkilik 1100 sayısı onluk kaçtır?', ['10', '12', '14'], '12', '8 + 4'], ['Onluk 9 sayısının ikilik karşılığı hangisi?', ['1001', '1010', '0110'], '1001', '8 + 1'], ['Onaltılık 1F onluk kaçtır?', ['15', '31', '16'], '31', '16 + 15'], ['Onaltılık FF onluk kaçtır?', ['255', '256', '150'], '255', '15 × 16 + 15'], ['İkilik 11111111 onaltılık olarak hangisi?', ['FF', 'F0', '8F'], 'FF', '1111 = F, iki tane'], ['Bir baytta kaç bit vardır?', ['4', '8', '16'], '8', '']], f, 1) }
  ];

  /* LOJİK KAPILAR */
  const V = 'VE (AND)', VY = 'VEYA (OR)', D = 'DEĞİL (NOT)', X = 'ÖZEL VEYA (XOR)', K = [V, VY, D, X];
  function logicBits(b, fin) {
    let on = 0; const seen = new Set();
    b.append(h('div', 'card', '<div class="cols"><div><b>1</b> = Elektrik VAR<br>Açık, basılı, doğru</div><div><b>0</b> = Elektrik YOK<br>Kapalı, basılı değil, yanlış</div></div>'));
    const c = h('div', 'card'); c.append(h('p', 'mut', 'Anahtara dokun. Hem 0 hem 1 durumunu gör.'));
    const sim = h('div', 'sim two'), sw = h('button', 'l-sw'), o = h('div', 'out'); sim.append(sw, o); c.append(sim); b.append(c);
    const d = () => {
      sw.className = 'l-sw' + (on ? ' on' : ''); sw.innerHTML = `<span>${on ? 'Elektrik VAR' : 'Elektrik YOK'}</span><b>${on}</b>`;
      o.innerHTML = `<div class="lamp${on ? ' on' : ''}"></div><div class="qv">${on ? 'Lamba yanıyor' : 'Lamba sönük'}</div>`;
      seen.add(on); if (seen.size == 2) fin();
    };
    sw.onclick = () => { on ^= 1; d(); }; d();
  }

  const G = {
    and: { n: 'VE', t: 'VE kapısı', p: 'İkisi birden olmalı.', rule: 'İki şartın İKİSİ BİRDEN sağlanmalı. Biri bile eksikse sonuç 0 olur.', ex: 'Örnek: Arabanın çalışması için anahtar takılı VE debriyaja basılı olmalı.', a: 'Anahtar takılı', b: 'Debriyaja basılı', on: 'Araba çalışıyor', off: 'Araba çalışmıyor', T: [[0, 0, 0], [0, 1, 0], [1, 0, 0], [1, 1, 1]], f: (a, b) => a & b },
    or: { n: 'VEYA', t: 'VEYA kapısı', p: 'Biri olsa yeter.', rule: 'Şartlardan EN AZ BİRİ sağlansa yeter. Sadece ikisi de 0 ise sonuç 0 olur.', ex: 'Örnek: Zil, apartman girişindeki VEYA daire kapısındaki butona basılınca çalar.', a: 'Apartman zili butonu', b: 'Daire zili butonu', on: 'Zil çalıyor', off: 'Zil çalmıyor', T: [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 1]], f: (a, b) => a | b },
    not: { n: 'DEĞİL', t: 'DEĞİL kapısı', p: 'Tersini verir.', rule: 'Tek girişi vardır. Ne verirsen TAM TERSİNİ çıkarır.', ex: 'Örnek: Sokak lambası. Hava aydınlıkken (1) söner (0), kararınca (0) yanar (1).', a: 'Hava aydınlık', on: 'Lamba yanıyor', off: 'Lamba sönük', T: [[0, 1], [1, 0]], f: a => a ? 0 : 1 },
    xor: { n: 'XOR', t: 'ÖZEL VEYA kapısı', p: 'Farklıysa 1, aynıysa 0.', rule: 'Girişler BİRBİRİNDEN FARKLI ise sonuç 1 olur. İkisi de aynı (0-0 veya 1-1) ise sonuç 0 olur.', ex: 'Örnek: Merdiven otomatiği (vaviyen anahtar). Alt kat veya üst kattan tek biri basınca yanar, ikisi aynı yöne basarsa söner.', a: 'Alt kat anahtarı', b: 'Üst kat anahtarı', on: 'Merdiven lambası yanıyor', off: 'Merdiven lambası sönük', T: [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]], f: (a, b) => a ^ b }
  };

  function sym(k, A, B, Q) {
    const c = v => v ? 'var(--on)' : 'var(--off)';
    const w = (d, v) => `<path d="${d}" stroke="${c(v)}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    const s = 'stroke="var(--ink)" stroke-width="3" fill="var(--card)"';
    if (k == 'not') return `<svg class="sym" viewBox="0 0 200 80">${w('M4 40H55', A)}<path d="M55 10L120 40L55 70Z" ${s}/><circle cx="127" cy="40" r="7" ${s}/>${w('M134 40H196', Q)}</svg>`;
    if (k == 'xor') {
      return `<svg class="sym" viewBox="0 0 200 80">${w('M4 25H54', A)}${w('M4 55H54', B)}<path d="M47 10Q72 40 47 70" stroke="var(--ink)" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M58 10Q103 10 138 40Q103 70 58 70Q83 40 58 10Z" ${s}/>${w('M138 40H196', Q)}<text x="79" y="46" font-size="16" font-weight="700" fill="var(--ink)">XOR</text></svg>`;
    }
    const body = k == 'and' ? 'M60 10H100A30 30 0 0 1 100 70H60Z' : 'M55 10Q100 10 135 40Q100 70 55 70Q80 40 55 10Z';
    return `<svg class="sym" viewBox="0 0 200 80">${w('M4 25H64', A)}${w('M4 55H64', B)}<path d="${body}" ${s}/>${w((k == 'and' ? 'M130' : 'M135') + ' 40H196', Q)}<text x="${k == 'and' ? 70 : 80}" y="46" font-size="18" font-weight="700" fill="var(--ink)">${G[k].n}</text></svg>`;
  }

  const hdr = two => (two ? '<th>A</th><th>B</th>' : '<th>A</th>') + '<th>Q</th>';
  const gate = k => (b, fin) => {
    const g = G[k], two = k != 'not'; let A = 0, B = 0;
    b.append(h('div', 'card', `<p><b>Kural:</b> ${g.rule}</p><p class="mut">${g.ex}</p>`));
    const c = h('div', 'card'); c.append(h('p', 'mut', 'Anahtarlara dokun. Q’nun ne zaman 1 olduğuna bak.'));
    const sim = h('div', 'sim'), inp = h('div'), mid = h('div'), out = h('div', 'out'), sa = h('button', 'l-sw'), sb = h('button', 'l-sw'), tb = h('div');
    inp.append(sa); if (two) inp.append(sb); sim.append(inp, mid, out); c.append(sim, tb); b.append(c);
    const d = () => {
      const q = g.f(A, B);
      sa.className = 'l-sw' + (A ? ' on' : ''); sa.innerHTML = `<span>${g.a}</span><b>${A}</b>`;
      if (two) { sb.className = 'l-sw' + (B ? ' on' : ''); sb.innerHTML = `<span>${g.b}</span><b>${B}</b>`; }
      mid.innerHTML = sym(k, A, B, q);
      out.innerHTML = `<div class="lamp${q ? ' on' : ''}"></div><div class="qv">${q ? g.on : g.off}</div><div>Q = ${q}</div>`;
      tb.innerHTML = `<table><tr>${hdr(two)}</tr>${g.T.map(r => `<tr class="${r[0] == A && (!two || r[1] == B) ? 'hl' : ''}">${r.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
    };
    sa.onclick = () => { A ^= 1; d(); }; sb.onclick = () => { B ^= 1; d(); }; d();

    const f = h('div', 'card', '<h2>Sıra sende</h2><p>Q sütunundaki ? işaretine dokun, 0 veya 1 yap. Sonra “Kontrol et” düğmesine bas.</p>'), t = h('table'), cells = [], m = h('p', 'l-msg'), ck = h('button', 'l-btn', 'Kontrol et');
    t.innerHTML = `<tr>${hdr(two)}</tr>`;
    g.T.forEach(r => {
      const tr = h('tr'), q = r[r.length - 1]; r.slice(0, -1).forEach(x => tr.append(h('td', '', x)));
      const td = h('td'), bt = h('button', '', '?');
      bt.onclick = () => { bt.textContent = bt.textContent == '0' ? '1' : '0'; td.className = ''; };
      td.append(bt); tr.append(td); cells.push([td, bt, q]); t.append(tr);
    });
    ck.onclick = () => {
      if (cells.some(x => x[1].textContent == '?')) { m.textContent = 'Önce bütün ? işaretlerini doldur.'; return; }
      let ok = 1; cells.forEach(([td, bt, q]) => { const y = bt.textContent == String(q); td.className = y ? 'good' : 'bad'; if (!y) ok = 0; });
      if (ok) { m.textContent = 'Doğru. Tablo tamam.'; fin(); } else { m.textContent = 'Kırmızı olanlar yanlış. Yukarıdaki canlı tabloya bakıp düzelt.'; bad(t); }
    };
    f.append(t, ck, m); b.append(f);
  };

  function chipStep(b, fin) {
    const E = [
      ['İki şart birden sağlansın', 'VE (AND)', '7408', '4 adet'],
      ['Şartlardan biri sağlansın', 'VEYA (OR)', '7432', '4 adet'],
      ['Sinyali tersine çevirsin', 'DEĞİL (NOT)', '7404', '6 adet'],
      ['Girişler farklıysa 1 versin', 'ÖZEL VEYA (XOR)', '7486', '4 adet']
    ];
    const r = h('div', 'card', '<h2>Önce tabloya bak</h2><table><tr><th>İstenen işlem</th><th>Kapı</th><th>Entegre</th><th>İçindeki kapı</th></tr>' + E.map(e => `<tr>${e.map(v => `<td>${v}</td>`).join('')}</tr>`).join('') + '</table>'), q = h('div');
    b.append(r, q);
    quiz(q, [
      ['İki şart birden sağlansın istiyoruz. Hangi entegreyi seçeriz?', ['7408', '7432', '7404', '7486'], '7408', 'VE kapısı 7408’dedir.'],
      ['Şartlardan biri sağlansa yeter. Hangi entegre?', ['7408', '7432', '7404', '7486'], '7432', 'VEYA kapısı 7432’dedir.'],
      ['Sinyali tersine çevirmek istiyoruz. Hangi entegre?', ['7408', '7432', '7404', '7486'], '7404', 'DEĞİL kapısı 7404’tedir.'],
      ['İki giriş farklı olduğunda çıkış 1 olsun istiyoruz. Hangi entegre?', ['7408', '7432', '7404', '7486'], '7486', 'ÖZEL VEYA (XOR) kapısı 7486’dadır.'],
      ['Hangi entegrenin içinde 6 kapı var?', ['7408', '7432', '7404', '7486'], '7404', '7404’te 6 adet DEĞİL kapısı vardır.']
    ], fin);
  }

  /* 4 ENTEGRE İÇİN ÇENTİKLİ BACAK BULMA */
  function pins(b, fin) {
    const CHIPS = {
      '7408': {
        name: '7408 (VE / AND)',
        summary: '7408 (VE): 1 = A, 2 = B, 3 = Q, 7 = GND, 14 = +5V.',
        tasks: [
          ['[7408 - VE] Çentiği bul. Entegrenin sol yanındaki yarım daireye dokun.', 'n'],
          ['[7408 - VE] 1 numaralı bacağa dokun. Çentik soldayken saymaya sol alttan başlarız.', 1],
          ['[7408 - VE] +5V (artı) bacağı kaç numaradır? Ona dokun.', 14],
          ['[7408 - VE] GND (toprak, eksi) bacağına dokun.', 7],
          ['[7408 - VE] 1. kapının Giriş A bacağına dokun.', 1],
          ['[7408 - VE] 1. kapının Giriş B bacağına dokun.', 2],
          ['[7408 - VE] 1. kapının Çıkış Q bacağına dokun.', 3]
        ],
        L: { 14: ['+5V', '#d6453d'], 7: ['GND', '#3b4a50'], 1: ['A', '#1f7fb0'], 2: ['B', '#9a6a0d'], 3: ['Q', '#14803f'] }
      },
      '7432': {
        name: '7432 (VEYA / OR)',
        summary: '7432 (VEYA): 1 = A, 2 = B, 3 = Q, 7 = GND, 14 = +5V.',
        tasks: [
          ['[7432 - VEYA] Çentiği bul. Sol kenardaki yarım daireye dokun.', 'n'],
          ['[7432 - VEYA] 1 numaralı bacağa dokun (çentiğin sol alt köşesi).', 1],
          ['[7432 - VEYA] +5V (artı) besleme bacağına dokun.', 14],
          ['[7432 - VEYA] GND (eksi) besleme bacağına dokun.', 7],
          ['[7432 - VEYA] Giriş A bacağına dokun.', 1],
          ['[7432 - VEYA] Giriş B bacağına dokun.', 2],
          ['[7432 - VEYA] Çıkış Q bacağına dokun.', 3]
        ],
        L: { 14: ['+5V', '#d6453d'], 7: ['GND', '#3b4a50'], 1: ['A', '#1f7fb0'], 2: ['B', '#9a6a0d'], 3: ['Q', '#14803f'] }
      },
      '7404': {
        name: '7404 (DEĞİL / NOT)',
        summary: '7404 (DEĞİL): Tek girişli olduğu için 1 = A (Giriş), 2 = Q (Çıkış), 7 = GND, 14 = +5V.',
        tasks: [
          ['[7404 - DEĞİL] Çentiği bul. Sol kenardaki yarım daireye dokun.', 'n'],
          ['[7404 - DEĞİL] 1 numaralı bacağa dokun (çentiğin sol alt köşesi).', 1],
          ['[7404 - DEĞİL] +5V (artı) besleme bacağına dokun.', 14],
          ['[7404 - DEĞİL] GND (eksi) besleme bacağına dokun.', 7],
          ['[7404 - DEĞİL] Tek girişli kapının Giriş A bacağına dokun.', 1],
          ['[7404 - DEĞİL] Hemen yanındaki Çıkış Q bacağına dokun (2 numara).', 2]
        ],
        L: { 14: ['+5V', '#d6453d'], 7: ['GND', '#3b4a50'], 1: ['A', '#1f7fb0'], 2: ['Q', '#14803f'] }
      },
      '7486': {
        name: '7486 (ÖZEL VEYA / XOR)',
        summary: '7486 (XOR): 1 = A, 2 = B, 3 = Q, 7 = GND, 14 = +5V (7408 ve 7432 ile aynı).',
        tasks: [
          ['[7486 - XOR] Çentiği bul. Sol kenardaki yarım daireye dokun.', 'n'],
          ['[7486 - XOR] 1 numaralı bacağa dokun (çentiğin sol alt köşesi).', 1],
          ['[7486 - XOR] +5V (artı) besleme bacağına dokun.', 14],
          ['[7486 - XOR] GND (eksi) besleme bacağına dokun.', 7],
          ['[7486 - XOR] Giriş A bacağına dokun.', 1],
          ['[7486 - XOR] Giriş B bacağına dokun.', 2],
          ['[7486 - XOR] Çıkış Q bacağına dokun.', 3]
        ],
        L: { 14: ['+5V', '#d6453d'], 7: ['GND', '#3b4a50'], 1: ['A', '#1f7fb0'], 2: ['B', '#9a6a0d'], 3: ['Q', '#14803f'] }
      }
    };

    const doneChips = new Set();
    let curCode = '7408';

    const selectorCard = h('div', 'card');
    selectorCard.append(h('p', 'mut', 'Entegre seç. Dördünü de tamamladığında adım biter:'));
    const btnRow = h('div', 'cols');
    selectorCard.append(btnRow);

    const taskCard = h('div', 'card');
    const board = h('div');
    b.append(selectorCard, taskCard, board);

    function renderSelector() {
      btnRow.innerHTML = '';
      Object.keys(CHIPS).forEach(code => {
        const isDone = doneChips.has(code);
        const isCur = curCode === code;
        const bt = h('button', 'l-btn' + (isCur ? '' : ' sec'), `${CHIPS[code].name}${isDone ? ' ✓' : ''}`);
        bt.style.width = '100%';
        bt.onclick = () => { curCode = code; startChip(code); };
        btnRow.append(bt);
      });
    }

    function startChip(code) {
      renderSelector();
      board.innerHTML = '';
      const cfg = CHIPS[code];
      const T = cfg.tasks;
      const L = cfg.L;
      let k = 0;

      const ch = h('div', 'chip-box');
      const nt = h('button', 'notch');
      const top = h('div', 'pins');
      const bot = h('div', 'pins');

      const say = () => {
        taskCard.innerHTML = `<p class="mut"><b>${cfg.name}</b> • Görev ${k + 1} / ${T.length} (Tamamlanan entegre: ${doneChips.size} / 4)</p><p class="l-msg" style="margin:0">${T[k][0]}</p>`;
      };

      const hit = (v, n) => {
        if (v == T[k][1]) {
          if (v == 'n') n.classList.add('lit');
          else if (k > 1 && L[v]) {
            n.style.background = L[v][1];
            n.classList.add('lit');
            n.innerHTML = v + '<small>' + L[v][0] + '</small>';
          }
          k++;
          if (k == T.length) {
            doneChips.add(code);
            renderSelector();
            const nextCode = Object.keys(CHIPS).find(c => !doneChips.has(c));
            if (doneChips.size === 4) {
              taskCard.innerHTML = `<h2>4 entegreyi de tamamladın!</h2><p>${cfg.summary}</p>`;
              fin();
            } else {
              taskCard.innerHTML = `<h2>${cfg.name} tamam ✓</h2><p>${cfg.summary}</p>`;
              const nextBtn = h('button', 'l-btn', `Sıradaki: ${CHIPS[nextCode].name} ▶`);
              nextBtn.onclick = () => { curCode = nextCode; startChip(nextCode); };
              taskCard.append(nextBtn);
            }
          } else {
            say();
          }
        } else {
          bad(n);
        }
      };

      nt.onclick = () => hit('n', nt);
      for (let i = 14; i >= 8; i--) {
        const x = h('button', 'pin', i);
        x.onclick = () => hit(i, x);
        top.append(x);
      }
      for (let i = 1; i <= 7; i++) {
        const x = h('button', 'pin', i);
        x.onclick = () => hit(i, x);
        bot.append(x);
      }
      ch.append(nt, top, h('div', 'lbl', cfg.name), bot);
      board.append(ch);
      say();
    }

    startChip(curCode);
  }

  const LOGIC_STEPS = [
    { t: '0 ve 1', h: 'Elektronik iki durumdan anlar', p: 'Bütün lojik kapılar 0 ve 1 ile çalışır.', run: logicBits },
    { t: 'VE', h: 'VE kapısı (AND)', p: 'İkisi birden olmalı.', run: gate('and') },
    { t: 'VEYA', h: 'VEYA kapısı (OR)', p: 'Biri olsa yeter.', run: gate('or') },
    { t: 'DEĞİL', h: 'DEĞİL kapısı (NOT)', p: 'Ne gelirse tersini verir.', run: gate('not') },
    { t: 'ÖZEL VEYA', h: 'ÖZEL VEYA kapısı (XOR)', p: 'Farklıysa 1, aynıysa 0 verir.', run: gate('xor') },
    { t: 'Hangi kapı?', h: 'Doğru kapıyı seç', p: 'Her durum için uygun kapıyı seç.', run: (b, f) => quiz(b, [
      ['Pres makinesi: işçi iki elini birden butonlara basmadan çalışmasın.', K, V, 'İkisi birden gerekiyor.'],
      ['İki odada yangın sensörü var. Hangi odada duman çıkarsa çıksın alarm çalsın.', K, VY, 'Biri yeterli.'],
      ['Buzdolabı kapısı kapalıyken lamba sönsün, açılınca yansın.', K, D, 'Giriş ne ise çıkış tersi.'],
      ['Merdiven otomatiği: alt veya üst kattan tek biri basınca yansın, ikisi aynı yöne basarsa sönsün.', K, X, 'Girişler farklıysa 1, aynıysa 0.'],
      ['Bilgisayar açılsın: fiş takılı olmalı ve düğmeye basılmalı.', K, V, 'İkisi de lazım.'],
      ['Ev zili, iki kapıdan birine basılınca çalıyor.', K, VY, 'Biri yeterli.'],
      ['Hava kararınca sokak lambası yansın.', K, D, 'Karanlık (0) olunca lamba (1) olur.']
    ], f) },
    { t: 'Entegre', h: 'Hangi işlem için hangi entegre?', p: 'Kapılar tek tek satılmaz. Siyah gövdeli entegrelerin içindedir.', run: chipStep },
    { t: 'Bacaklar', h: '4 Entegrenin Bacaklarını Tanı', p: 'Her entegre için önce çentiği, sonra bacakları bul.', run: pins },
    { t: 'Test', h: 'Final testi', p: 'Yanlış cevapta tekrar dene. Doğrusu bulununca devam edilir.', run: (b, f) => quiz(b, [
      ['İki girişi de 1 olduğunda çıkış 1 veren kapı hangisi?', K, V, ''],
      ['Girişine 1 verince çıkışı 0 olan kapı hangisi?', K, D, ''],
      ['Girişleri birbirinden farklı olduğunda çıkış 1 veren kapı hangisi?', K, X, ''],
      ['VE işlemi için hangi entegreyi seçeriz?', ['7408', '7432', '7404', '7486'], '7408', ''],
      ['VEYA işlemi için hangi entegreyi seçeriz?', ['7408', '7432', '7404', '7486'], '7432', ''],
      ['ÖZEL VEYA (XOR) işlemi için hangi entegreyi seçeriz?', ['7408', '7432', '7404', '7486'], '7486', ''],
      ['7404 (DEĞİL) entegresinde 1 numaralı bacak giriş ise çıkış kaç numaradır?', ['2', '3', '7'], '2', 'Tek girişli olduğu için 1 giriş, 2 çıkıştır.'],
      ['7408, 7432, 7404 ve 7486’da +5V kaç numaralı bacağa bağlanır?', ['7', '14', '1'], '14', '']
    ], f, 1) }
  ];

  const MODS = {
    num: { title: 'Sayı Sistemleri', sub: '2’lik, 10’luk ve 16’lık. Dokun, dene, öğren.', steps: NUM_STEPS, cur: 0, done: new Set() },
    logic: { title: 'Lojik Kapılar', sub: 'Dokun, dene, öğren. Adımları sırayla yap.', steps: LOGIC_STEPS, cur: 0, done: new Set() }
  };
  let activeMod = 'num';

  function updateBadges() {
    $('#badge-num').textContent = `${MODS.num.done.size} / ${MODS.num.steps.length}`;
    $('#badge-logic').textContent = `${MODS.logic.done.size} / ${MODS.logic.steps.length}`;
    $('#tab-num').classList.toggle('active', activeMod === 'num');
    $('#tab-logic').classList.toggle('active', activeMod === 'logic');
  }

  function switchMod(m) {
    activeMod = m; const M = MODS[m];
    $('#main-title').textContent = M.title; $('#main-sub').textContent = M.sub;
    updateBadges(); render();
  }

  $('#tab-num').onclick = () => switchMod('num');
  $('#tab-logic').onclick = () => switchMod('logic');

  function pills() {
    const M = MODS[activeMod], S = M.steps, s = $('#steps'); s.innerHTML = '';
    S.forEach((x, i) => {
      const p = h('button', 'pill' + (i == M.cur ? ' cur' : '') + (M.done.has(i) ? ' ok' : ''), `${i + 1}. ${x.t}`);
      p.onclick = () => { M.cur = i; render(); }; s.append(p);
    });
    $('.cur').scrollIntoView({ inline: 'center', block: 'nearest' });
  }

  function nav() {
    const M = MODS[activeMod], S = M.steps, n = $('#nav'); n.innerHTML = '';
    const p = h('button', 'l-btn sec', '◀ Önceki'),
      x = h('button', 'l-btn' + (M.done.has(M.cur) ? '' : ' sec'), M.cur == S.length - 1 && activeMod === 'num' ? '2. Konuya Geç ▶' : 'Sonraki ▶'),
      m = h('span', 'mut', M.done.has(M.cur) ? 'Bu adım tamam ✓' : `Tamamlanan: ${M.done.size} / ${S.length}`);
    p.disabled = M.cur == 0; x.disabled = (M.cur == S.length - 1 && activeMod === 'logic');
    p.onclick = () => { M.cur--; render(); };
    x.onclick = () => { if (M.cur == S.length - 1 && activeMod === 'num') switchMod('logic'); else { M.cur++; render(); } };
    n.append(p, m, x);
  }

  function fin() { const M = MODS[activeMod]; M.done.add(M.cur); updateBadges(); pills(); nav(); }

  function render() {
    const M = MODS[activeMod], s = M.steps[M.cur];
    $('#head').innerHTML = `<h2>${s.h}</h2><p class="mut" style="margin:0">${s.p}</p>`;
    const b = $('#box'); b.innerHTML = ''; s.run(b, fin); pills(); nav(); scrollTo(0, 0);
  }

  render();
})();