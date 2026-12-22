/* ==========================================================================
   SORU ÇÖZ MERKEZİ
   Mevcut soru bankasını Konu Bazlı, Alıştırmalar, Testler ve Karışık
   kategorilerinde tek merkezden sunar.
   ========================================================================== */
(function () {
  const $ = (s, e = document) => e.querySelector(s);
  const { make, shuffle, createQuiz } = window.BilisimUI;
  const Store = window.BilisimStore;
  const Bank = window.BILISIM_QUESTIONS;

  const params = new URLSearchParams(window.location.search);
  let activeTab = params.get('tab') || 'konu';
  if (!['konu', 'alistirma', 'test', 'karisik'].includes(activeTab)) activeTab = 'konu';
  let activeCourse = params.get('course') || 'all';
  if (!['all', 'mikro', 'mobil', 'grafik', 'web'].includes(activeCourse)) activeCourse = 'all';

  const catalogSec = $('#quiz-catalog-section');
  const activeSec = $('#active-quiz-section');
  const mount = $('#active-quiz-mount');
  const catalogContent = $('#catalog-content');
  const courseBar = $('#course-filter-bar');

  const INTERACTIVE_EXERCISES = [
    {
      courseId: 'mikro',
      courseName: 'Mikrodenetleyici',
      title: '2’lik / 10’luk / 16’lık Dönüşüm Atölyesi',
      desc: '0–15 sayı tablosu ve 8 bitlik etkileşimli basamak paneliyle pratik yap.',
      badge: 'Etkileşimli',
      href: '11a-mikrodenetleyici.html?mod=num&step=2'
    },
    {
      courseId: 'mikro',
      courseName: 'Mikrodenetleyici',
      title: 'Lojik Kapılar Simülatörü ve Doğruluk Tablosu',
      desc: 'VE, VEYA, DEĞİL ve XOR kapılarını canlı anahtarlarla dene, tabloları doldur.',
      badge: 'Simülasyon',
      href: '11a-mikrodenetleyici.html?mod=logic&step=1'
    },
    {
      courseId: 'mikro',
      courseName: 'Mikrodenetleyici',
      title: '4 Entegrenin Bacaklarını Bul (7408, 7432, 7404, 7486)',
      desc: 'Entegre çentiğini, +5V, GND, giriş ve çıkış bacaklarını bularak pekiştir.',
      badge: 'Uygulama',
      href: '11a-mikrodenetleyici.html?mod=logic&step=7'
    },
    {
      courseId: 'mobil',
      courseName: 'Mobil Uygulamalar',
      title: 'Flutter Temel Kavram Eşleştirme Oyunu',
      desc: '15 Flutter ve Dart bileşenini 3 turda açıklamalarıyla eşleştir.',
      badge: 'Eşleştirme',
      href: '11a-mobil.html?topic=1'
    },
    {
      courseId: 'grafik',
      courseName: 'Grafik ve Canlandırma',
      title: 'Grafik Proje Klasörü Uygulama Görevi',
      desc: 'Adım adım proje klasörü düzeni ve yedekleme kontrol listesini tamamla.',
      badge: 'Uygulama',
      href: '11a-grafik.html?topic=4'
    },
    {
      courseId: 'web',
      courseName: 'Web Programlama',
      title: 'Etkinlik 1: HTML Kodundaki 5 Hatayı Bul',
      desc: 'Kapanış, liste, görsel, link ve tablo hatalarını incele, açılır cevap anahtarıyla kontrol et.',
      badge: 'Hata Avı',
      href: '11a-web.html?topic=5'
    },
    {
      courseId: 'web',
      courseName: 'Web Programlama',
      title: 'Etkinlik 2: Taş Fırın Pide & Lahmacun Sipariş Sayfası',
      desc: 'rowspan/colspan tablo ve sade form elemanlarıyla siparis.html uygulamasını hazırla.',
      badge: 'Uygulama',
      href: '11a-web.html?topic=6'
    }
  ];

  function getCompiledTests() {
    const mobilAll = Bank.getAllQuestions('mobil');
    const grafikAll = Bank.getAllQuestions('grafik');
    const webAll = Bank.getAllQuestions('web');
    const mikroNum = Bank.SETS.mikro_num_test;
    const mikroLogic = Bank.SETS.mikro_logic_test;

    return [
      {
        id: 'mikro_num_test',
        courseId: 'mikro',
        courseName: 'Mikrodenetleyici',
        title: mikroNum.title,
        desc: '2’lik, 10’luk ve 16’lık sayı sistemleri final testi.',
        href: mikroNum.href,
        topicHint: mikroNum.topicHint,
        questions: mikroNum.questions.map((q, i) => ({
          uid: `mikro_num_test:${i}`,
          topicHint: mikroNum.topicHint,
          data: q
        }))
      },
      {
        id: 'mikro_logic_test',
        courseId: 'mikro',
        courseName: 'Mikrodenetleyici',
        title: mikroLogic.title,
        desc: 'VE, VEYA, DEĞİL, XOR kapıları ve 74 serisi entegreler final testi.',
        href: mikroLogic.href,
        topicHint: mikroLogic.topicHint,
        questions: mikroLogic.questions.map((q, i) => ({
          uid: `mikro_logic_test:${i}`,
          topicHint: mikroLogic.topicHint,
          data: q
        }))
      },
      {
        id: 'mobil_genel_test',
        courseId: 'mobil',
        courseName: 'Mobil Uygulamalar',
        title: 'Mobil Uygulamalar Konu Testi',
        desc: 'Flutter, Dart, widget’lar, etkileşim ve test konularının tüm soruları.',
        href: '11a-mobil.html',
        topicHint: 'Flutter ve Dart temel kavramlarını hatırla.',
        questions: mobilAll
      },
      {
        id: 'grafik_genel_test',
        courseId: 'grafik',
        courseName: 'Grafik ve Canlandırma',
        title: 'Grafik ve Canlandırma Konu Testi',
        desc: 'Donanım, dosya yolları, uzantılar, güvenli indirme ve sorun çözme soruları.',
        href: '11a-grafik.html',
        topicHint: 'Dosya uzantıları, kısayollar ve güvenli çalışma kurallarını düşün.',
        questions: grafikAll
      },
      {
        id: 'web_genel_test',
        courseId: 'web',
        courseName: 'Web Programlama',
        title: 'Web Programlama Konu Testi',
        desc: 'Dosya uzantıları, HTML5 metin/medya, listeler, linkler, tablolar, iframe, sade formlar ve temel CSS.',
        href: '11a-web.html',
        topicHint: 'Etiket niteliklerini (src/href/target/name), rowspan/colspan farkını ve temel CSS özelliklerini hatırla.',
        questions: webAll
      }
    ];
  }

  function openQuiz(opts) {
    catalogSec.hidden = true;
    activeSec.hidden = false;
    $('#active-quiz-title').textContent = opts.title;
    $('#active-quiz-sub').textContent = opts.subtitle || '';
    const noteLink = $('#active-quiz-note-link');
    if (opts.href) {
      noteLink.href = opts.href;
      noteLink.hidden = false;
    } else {
      noteLink.hidden = true;
    }

    createQuiz(mount, {
      quizId: opts.quizId,
      questions: opts.questions,
      mode: opts.mode || 'exercise',
      topicHint: opts.topicHint || '',
      onFinish: () => {
        updateWrongBanner();
      }
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeQuiz() {
    activeSec.hidden = true;
    catalogSec.hidden = false;
    mount.innerHTML = '';
    updateWrongBanner();
    renderCatalog();
  }

  $('#close-quiz-btn').onclick = closeQuiz;

  function updateWrongBanner() {
    const uids = Store.getWrongQuestionUids();
    const allMap = new Map(Bank.getAllQuestions('all').map(q => [q.uid, q]));
    const items = uids.map(id => allMap.get(id)).filter(Boolean);

    const banner = $('#wrong-bank-banner');
    if (items.length > 0) {
      banner.hidden = false;
      $('#wrong-bank-count').textContent = String(items.length);
      $('#start-wrong-bank-btn').onclick = () => {
        openQuiz({
          quizId: '',
          title: 'Yanlış Yaptığın Sorular Tekrarı',
          subtitle: `${items.length} soru · Doğru bildiklerin listeden düşer`,
          questions: items,
          mode: 'test'
        });
      };
    } else {
      banner.hidden = true;
    }
  }

  function resultTag(quizId, totalCount) {
    const res = Store.getQuizResult(quizId);
    if (!res) return `<span class="tag pri">${totalCount} soru</span>`;
    return `<span class="tag">En iyi: ${res.bestCorrect} / ${res.total} ✓</span>`;
  }

  function renderTabsAndFilters() {
    document.querySelectorAll('.filter-tab').forEach(btn => {
      const isAct = btn.dataset.tab === activeTab;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });

    courseBar.hidden = activeTab === 'karisik';
    document.querySelectorAll('[data-course]').forEach(btn => {
      const isAct = btn.dataset.course === activeCourse;
      btn.style.background = isAct ? 'var(--pri)' : '';
      btn.style.color = isAct ? '#fff' : '';
      btn.style.borderColor = isAct ? 'var(--pri)' : '';
    });
  }

  function renderCatalog() {
    renderTabsAndFilters();
    catalogContent.innerHTML = '';

    if (activeTab === 'konu') {
      const sets = Bank.LIST.filter(s => activeCourse === 'all' || s.courseId === activeCourse);
      const grid = make('div', 'quiz-list-grid');
      sets.forEach(set => {
        const card = make('article', 'quiz-set-card');
        card.innerHTML = `
          <div class="quiz-set-meta">
            <span class="course-meta-line">${set.courseName} · ${set.moduleName}</span>
            ${resultTag(set.id, set.questions.length)}
          </div>
          <h3>${set.title}</h3>
          <p>${set.type === 'test' ? 'Konu sonu değerlendirme testi.' : 'Konu pekiştirme soruları ve açıklamalı çözümler.'}</p>
        `;
        const actions = make('div', 'course-card-actions');
        const solveBtn = make('button', `btn sm ${set.type === 'test' ? 'test' : ''}`, 'Soruları Çöz');
        solveBtn.type = 'button';
        solveBtn.onclick = () => openQuiz({
          quizId: set.id,
          title: set.title,
          subtitle: `${set.courseName} · ${set.moduleName}`,
          href: set.href,
          topicHint: set.topicHint,
          mode: set.type,
          questions: set.questions.map((q, i) => ({
            uid: `${set.id}:${i}`,
            prompt: set.prompt || '',
            topicHint: set.topicHint,
            data: q
          }))
        });
        const noteLink = make('a', 'btn sec sm', 'Ders Notu');
        noteLink.href = set.href;
        actions.append(solveBtn, noteLink);
        card.append(actions);
        grid.append(card);
      });
      catalogContent.append(grid);
      return;
    }

    if (activeTab === 'alistirma') {
      const exTitle = make('div', 'section-header', '<div><h2>Etkileşimli Alıştırmalar</h2><p>Simülasyonlar, eşleştirme oyunları ve uygulamalı görevler.</p></div>');
      exTitle.style.marginTop = '4px';
      catalogContent.append(exTitle);

      const exGrid = make('div', 'quiz-list-grid');
      INTERACTIVE_EXERCISES
        .filter(item => activeCourse === 'all' || item.courseId === activeCourse || item.courseId === 'all')
        .forEach(item => {
          const card = make('article', 'quiz-set-card');
          card.innerHTML = `
            <div class="quiz-set-meta">
              <span class="course-meta-line">${item.courseName}</span>
              <span class="tag ex">${item.badge}</span>
            </div>
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
            <div class="course-card-actions single">
              <a class="btn ex sm" href="${item.href}">Alıştırmayı Aç →</a>
            </div>
          `;
          exGrid.append(card);
        });
      catalogContent.append(exGrid);

      const qSets = Bank.LIST.filter(s => s.type === 'exercise' && (activeCourse === 'all' || s.courseId === activeCourse));
      if (qSets.length) {
        const qTitle = make('div', 'section-header', '<div><h2>Soru Alıştırmaları</h2><p>İpucu ve anında açıklamayla kısa soru setleri.</p></div>');
        catalogContent.append(qTitle);
        const qGrid = make('div', 'quiz-list-grid');
        qSets.forEach(set => {
          const card = make('article', 'quiz-set-card');
          card.innerHTML = `
            <div class="quiz-set-meta">
              <span class="course-meta-line">${set.courseName}</span>
              ${resultTag(set.id, set.questions.length)}
            </div>
            <h3>${set.title}</h3>
          `;
          const btn = make('button', 'btn sm full', 'Alıştırmaya Başla');
          btn.type = 'button';
          btn.onclick = () => openQuiz({
            quizId: set.id,
            title: set.title,
            subtitle: `${set.courseName} · Alıştırma`,
            href: set.href,
            topicHint: set.topicHint,
            mode: 'exercise',
            questions: set.questions.map((q, i) => ({
              uid: `${set.id}:${i}`,
              prompt: set.prompt || '',
              topicHint: set.topicHint,
              data: q
            }))
          });
          card.append(btn);
          qGrid.append(card);
        });
        catalogContent.append(qGrid);
      }
      return;
    }

    if (activeTab === 'test') {
      const tests = getCompiledTests().filter(t => activeCourse === 'all' || t.courseId === activeCourse);
      const grid = make('div', 'quiz-list-grid');
      tests.forEach(test => {
        const card = make('article', 'quiz-set-card');
        card.style.borderTop = '4px solid var(--test)';
        card.innerHTML = `
          <div class="quiz-set-meta">
            <span class="course-meta-line">${test.courseName}</span>
            ${resultTag(test.id, test.questions.length)}
          </div>
          <h3>${test.title}</h3>
          <p>${test.desc}</p>
        `;
        const actions = make('div', 'course-card-actions');
        const startBtn = make('button', 'btn test sm', 'Testi Başlat');
        startBtn.type = 'button';
        startBtn.onclick = () => openQuiz({
          quizId: test.id,
          title: test.title,
          subtitle: `${test.courseName} · ${test.questions.length} Soru`,
          href: test.href,
          topicHint: test.topicHint,
          mode: 'test',
          questions: test.questions
        });
        const noteBtn = make('a', 'btn sec sm', 'Konuya Git');
        noteBtn.href = test.href;
        actions.append(startBtn, noteBtn);
        card.append(actions);
        grid.append(card);
      });
      catalogContent.append(grid);
      return;
    }

    if (activeTab === 'karisik') {
      let chosenCount = 10;
      let chosenCourse = activeCourse;

      const card = make('div', 'card card-test');
      card.innerHTML = `
        <span class="sec-tag test">Karışık Sorular</span>
        <h2 style="margin:0 0 6px">Kendi karma testini oluştur</h2>
        <p class="mut" style="margin:0 0 16px">Mevcut tüm ders sorularından seçtiğin sayıda karışık soru getirir.</p>
      `;

      const lbl1 = make('p', '', '<b>1. Ders kapsamı seç:</b>');
      const scopeRow = make('div', 'in-topic-tabs');
      const scopes = [
        ['all', 'Tüm Dersler'],
        ['mikro', 'Mikrodenetleyici'],
        ['mobil', 'Mobil Uygulamalar'],
        ['grafik', 'Grafik ve Canlandırma'],
        ['web', 'Web Programlama']
      ];
      const scopeButtons = [];

      const lbl2 = make('p', '', '<b>2. Soru sayısını seç:</b>');
      const numGrid = make('div', 'num-grid-4');
      numGrid.style.marginBottom = '16px';
      const counts = [5, 10, 15, 20];
      const countButtons = [];

      const info = make('p', 'mut');
      const startBtn = make('button', 'btn test full', 'Karışık Soruları Başlat');
      startBtn.type = 'button';

      function syncMixedUI() {
        const pool = Bank.getAllQuestions(chosenCourse);
        scopeButtons.forEach(b => {
          const on = b.dataset.scope === chosenCourse;
          b.style.background = on ? 'var(--pri)' : '';
          b.style.color = on ? '#fff' : '';
          b.style.borderColor = on ? 'var(--pri)' : '';
        });
        countButtons.forEach(b => {
          const val = Number(b.dataset.count);
          const on = val === chosenCount;
          b.className = 'btn ' + (on ? 'test' : 'sec');
          b.style.padding = '10px 6px';
        });
        const actual = Math.min(chosenCount, pool.length);
        info.textContent = `Seçilen kapsamda toplam ${pool.length} mevcut soru var. ${actual} soru rastgele seçilecek.`;
        startBtn.textContent = `${actual} Karışık Soruyu Başlat`;
      }

      scopes.forEach(([id, label]) => {
        const b = make('button', 'in-topic-tab', label);
        b.type = 'button';
        b.dataset.scope = id;
        b.onclick = () => { chosenCourse = id; syncMixedUI(); };
        scopeButtons.push(b);
        scopeRow.append(b);
      });

      counts.forEach(c => {
        const b = make('button', 'btn sec', String(c));
        b.type = 'button';
        b.dataset.count = String(c);
        b.onclick = () => { chosenCount = c; syncMixedUI(); };
        countButtons.push(b);
        numGrid.append(b);
      });

      startBtn.onclick = () => {
        const pool = Bank.getAllQuestions(chosenCourse);
        const picked = shuffle(pool).slice(0, Math.min(chosenCount, pool.length));
        const scopeLabel = scopes.find(s => s[0] === chosenCourse)[1];
        openQuiz({
          quizId: `karisik_${chosenCourse}_${picked.length}`,
          title: `Karışık Sorular (${scopeLabel})`,
          subtitle: `${picked.length} rastgele soru`,
          mode: 'test',
          questions: picked
        });
      };

      card.append(lbl1, scopeRow, lbl2, numGrid, info, startBtn);
      catalogContent.append(card);
      syncMixedUI();
    }
  }

  document.querySelectorAll('.filter-tab').forEach(btn => {
    btn.onclick = () => {
      activeTab = btn.dataset.tab;
      renderCatalog();
    };
  });

  document.querySelectorAll('[data-course]').forEach(btn => {
    btn.onclick = () => {
      activeCourse = btn.dataset.course;
      renderCatalog();
    };
  });

  updateWrongBanner();
  renderCatalog();
})();
