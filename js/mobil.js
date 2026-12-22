(function () {
  const $ = (selector, element = document) => element.querySelector(selector);
  const Store = window.BilisimStore;
  const UI = window.BilisimUI;
  const SETS = window.BILISIM_QUESTIONS.SETS;
  const make = UI.make;
  const shuffle = UI.shuffle;

  function matchingGame(box, rounds, finish) {
    let roundIndex = 0;
    let score = 0;
    let matchedCount = 0;
    let selectedTerm = null;
    let selectedDef = null;

    const showRound = () => {
      box.innerHTML = '';
      matchedCount = 0;
      selectedTerm = null;
      selectedDef = null;

      const round = rounds[roundIndex];
      const game = make('div', 'match-game');
      game.innerHTML = `
        <div class="match-stats">
          <span class="match-badge">Tur: ${roundIndex + 1} / ${rounds.length}</span>
          <span class="match-badge" data-score>Puan: ${score}</span>
        </div>
        <div class="match-board">
          <div><div class="match-title">Kod / Bileşen</div><div class="match-list" data-terms></div></div>
          <div><div class="match-title">Görevi / Açıklaması</div><div class="match-list" data-defs></div></div>
        </div>
        <div class="match-feedback" role="status" aria-live="polite">Bir kavram ve karşılığı olan açıklamayı seç.</div>
      `;

      const terms = game.querySelector('[data-terms]');
      const defs = game.querySelector('[data-defs]');
      shuffle(round).forEach(pair => {
        const button = make('button', 'match-item match-term', pair.term);
        button.type = 'button';
        button.dataset.id = pair.id;
        button.onclick = () => selectTerm(button);
        terms.append(button);
      });
      shuffle(round).forEach(pair => {
        const button = make('button', 'match-item', pair.def);
        button.type = 'button';
        button.dataset.id = pair.id;
        button.onclick = () => selectDef(button);
        defs.append(button);
      });

      box.append(game);
      const feedback = game.querySelector('.match-feedback');

      function selectTerm(button) {
        if (button.disabled) return;
        game.querySelectorAll('[data-terms] .match-item').forEach(item => item.classList.remove('selected'));
        button.classList.add('selected');
        selectedTerm = button;
        checkMatch();
      }

      function selectDef(button) {
        if (button.disabled) return;
        game.querySelectorAll('[data-defs] .match-item').forEach(item => item.classList.remove('selected'));
        button.classList.add('selected');
        selectedDef = button;
        checkMatch();
      }

      function checkMatch() {
        if (!selectedTerm || !selectedDef) return;
        if (selectedTerm.dataset.id === selectedDef.dataset.id) {
          selectedTerm.classList.remove('selected');
          selectedDef.classList.remove('selected');
          selectedTerm.classList.add('matched');
          selectedDef.classList.add('matched');
          selectedTerm.disabled = true;
          selectedDef.disabled = true;
          score += 10;
          matchedCount++;
          game.querySelector('[data-score]').textContent = `Puan: ${score}`;
          feedback.textContent = 'Doğru eşleştirme! (+10 puan)';
          feedback.className = 'match-feedback match-success';
          selectedTerm = null;
          selectedDef = null;

          if (matchedCount === round.length) {
            const next = make('button', 'l-btn full', roundIndex < rounds.length - 1 ? 'Sonraki tur →' : 'Çalışmayı tamamla');
            next.type = 'button';
            next.onclick = () => {
              if (roundIndex < rounds.length - 1) {
                roundIndex++;
                showRound();
              } else {
                box.innerHTML = '';
                const doneCard = make('div', 'card card-try', `<span class="sec-tag try">Tamamlandı</span><h4>Tebrikler! Tüm kavramları eşleştirdin.</h4><p class="mut">Toplam puan: ${score} / 150</p>`);
                const retry = make('button', 'l-btn sec', 'Tekrar Oyna');
                retry.type = 'button';
                retry.onclick = () => { roundIndex = 0; score = 0; showRound(); };
                doneCard.append(retry);
                box.append(doneCard);
                finish();
              }
            };
            game.append(next);
          }
        } else {
          const termButton = selectedTerm;
          const defButton = selectedDef;
          termButton.classList.add('wrong');
          defButton.classList.add('wrong');
          score = Math.max(0, score - 2);
          game.querySelector('[data-score]').textContent = `Puan: ${score}`;
          feedback.textContent = 'Yanlış eşleştirme, tekrar dene! (-2 puan)';
          feedback.className = 'match-feedback match-error';
          selectedTerm = null;
          selectedDef = null;
          setTimeout(() => {
            termButton.classList.remove('wrong', 'selected');
            defButton.classList.remove('wrong', 'selected');
          }, 450);
        }
      }
    };

    showRound();
  }

  const topics = [
    {
      t: 'Mobil Uygulamalar',
      h: 'Mobil uygulama nedir?',
      p: 'Mobil uygulamaların kullanım alanlarını, platformları ve Flutter’ın rolünü tanı.',
      content: `<h3>Mobil uygulama ve platform</h3>
        <p>Mobil uygulama; telefon veya tablette belirli bir işi yapan yazılımdır. Mesajlaşma, harita, eğitim ve oyun uygulamaları günlük örneklerdir.</p>
        <p><b>Native uygulamalar</b> belirli bir işletim sistemi için geliştirilir. <b>Çapraz platform</b> araçları, ortak bir kod tabanıyla birden fazla platform için uygulama hazırlamaya yardımcı olur.</p>
        <h3>Flutter, Dart ve arayüz</h3>
        <p><b>Flutter</b>, arayüz ve uygulama geliştirme için kullanılan bir araç takımıdır. Flutter uygulamalarında çoğunlukla <b>Dart</b> programlama dili kullanılır.</p>
        <p>Ekranda gördüğün yazı, düğme ve düzenler birer <b>widget</b> ile oluşturulur. Widget'ları bir araya getirerek uygulamanın arayüzünü kurarsın.</p>`,
      quizTitle: 'Çalışma: Temel kavramları eşleştir',
      setKey: 'mobil_0',
      activity: 'Uygulama: Bir mobil uygulama fikri oluştur',
      tasks: [
        'Her gün kullandığım üç mobil uygulamayı ve ne işe yaradıklarını yazdım.',
        'Kendi uygulama fikrimin hangi sorunu çözeceğini bir cümleyle açıkladım.'
      ]
    },
    {
      t: 'Temel Kavramlar',
      h: 'Flutter temel kavramlarını eşleştir',
      p: 'Kod ve bileşen adlarını doğru açıklamalarıyla eşleştir.',
      content: `<h3>Flutter uygulamasının temel parçaları</h3>
        <p>Bu çalışmada Flutter ekranlarının iskeleti, yerleşim araçları ve sayfa geçişleriyle ilgili kavramları tekrar edeceksin.</p>
        <p>Her turda soldaki kavramı seçip sağdaki açıklamasıyla eşleştir. Her doğru eşleştirme 10 puan kazandırır; yanlış denemeler 2 puan düşürür.</p>`,
      quizTitle: 'Çalışma: Temel kavram eşleştirme',
      matchingPairs: [
        [
          { id: 1, term: 'import material', def: 'Kodda kullanacağımız hazır bileşenlerin deposudur.' },
          { id: 2, term: 'void main / runApp()', def: 'Uygulamayı başlatır ve ekranda çalıştırır.' },
          { id: 3, term: 'MaterialApp', def: 'Uygulamanın dış çerçevesini, temasını ve sayfa yapısını taşır.' },
          { id: 4, term: 'Scaffold', def: 'Tek ekranın temel iskeletidir (AppBar ve body içerir).' },
          { id: 5, term: 'AppBar', def: 'Ekranın en üstündeki renkli başlık çubuğudur.' }
        ],
        [
          { id: 6, term: 'backgroundColor', def: 'Bileşenin arka plan rengini belirler (Colors.purple vb.).' },
          { id: 7, term: 'Center', def: 'İçine konulan nesneyi ekranın ortasına hizalar.' },
          { id: 8, term: 'Container', def: 'İçindeki elemanlara boyut, renk ve özellik veren kutudur.' },
          { id: 9, term: 'Column', def: 'İçine yazılan elemanları alt alta sıralar.' },
          { id: 10, term: 'Icon', def: 'Ekrana hazır simge / ikon ekler.' }
        ],
        [
          { id: 11, term: 'Text / TextStyle', def: 'Ekrana yazı yazar; yazı boyutunu ve kalınlığını değiştirir.' },
          { id: 12, term: 'ElevatedButton', def: 'Tıklanabilir buton oluşturur (onPressed özelliğini alır).' },
          { id: 13, term: 'Card', def: 'İkon, başlık ve alt açıklamayı şık bir kutuda birleştirir.' },
          { id: 14, term: 'Navigator.push', def: 'Butona basıldığında ileri (yeni) sayfaya gider.' },
          { id: 15, term: 'Navigator.pop', def: 'Butona basıldığında önceki sayfaya geri döner.' }
        ]
      ],
      activity: 'Uygulama: Temel kavramları kodda bul',
      tasks: [
        'Flutter projesindeki MaterialApp ve Scaffold kullanımını buldum.',
        'Bir sayfada Column veya Row ile en az iki bileşeni sıraladım.',
        'Uygulamada ElevatedButton ve onPressed kullanımını inceleyip açıkladım.'
      ]
    },
    {
      t: 'Flutter Projesi',
      h: 'VS Code’da Flutter projesi oluştur',
      p: 'Proje klasörünü aç, başlangıç dosyalarını tanı ve uygulamayı çalıştır.',
      content: `<h3>Proje oluşturma</h3>
        <ol>
        <li>VS Code’u aç ve <kbd>Ctrl + Shift + P</kbd> tuşlarına bas.</li>
        <li><b>Flutter: New Project</b> komutunu seç, ardından <b>Application</b> seçeneğine tıkla.</li>
        <li>Proje için ana klasörü ve <code>ilk_uygulama</code> gibi küçük harfli bir ad belirle.</li>
        </ol>
        <h3>Proje dosyaları ve çalıştırma</h3>
        <p>VS Code’da tek bir dosya yerine projenin <b>ana klasörünü</b> aç. Uygulamanın başlangıç kodu çoğunlukla <code>lib/main.dart</code> dosyasındadır. <code>pubspec.yaml</code> proje ayarları ve paketlerle ilgili bilgiler içerir.</p>
        <p>Uygulamayı görmek için bir Android emülatörü veya bağlı cihaz seçip Run/Debug komutunu kullan. <b>Hot reload</b>, uygulamayı tamamen başlatmadan kod değişikliklerini hızlıca ekranda görmeyi sağlar.</p>`,
      quizTitle: 'Çalışma: Proje ve dosyaları tanı',
      setKey: 'mobil_2',
      activity: 'Uygulama: İlk Flutter projesini hazırla',
      tasks: [
        'VS Code’da ilk_uygulama adında bir Flutter Application projesi oluşturdum.',
        'lib/main.dart dosyasını açıp içindeki başlangıç kodunu buldum.',
        'Bir emülatör veya cihaz seçip başlangıç uygulamasını çalıştırdım.'
      ]
    },
    {
      t: 'Dart Temelleri',
      h: 'Dart ile temel programlama',
      p: 'Değişkenleri, veri türlerini ve ekrana yazı yazdırmayı öğren.',
      content: `<h3>Değişken ve veri türü</h3>
        <p>Değişken, program çalışırken kullanacağın bir değeri isimle saklar. Dart’ta bazı temel türler:</p>
        <ul><li><code>String</code>: metin, ör. <code>'Merhaba'</code></li>
        <li><code>int</code>: tam sayı, ör. <code>16</code></li>
        <li><code>double</code>: ondalıklı sayı, ör. <code>3.14</code></li>
        <li><code>bool</code>: doğru/yanlış, yani <code>true</code> veya <code>false</code></li></ul>
        <pre><code>String ad = 'Sena';
int puan = 0;
bool tamamlandi = false;</code></pre>
        <h3>Değerleri kullanma</h3>
        <p>Değişkeni tanımlarken değerini verebilirsin. Değişmeyecek bir değerde <code>final</code> kullanmak uygundur. Metinleri birleştirerek veya ekrana yazarak sonuçları kontrol edebilirsin.</p>
        <pre><code>final ders = 'Mobil Uygulamalar';
print('Ders: $ders');</code></pre>`,
      quizTitle: 'Çalışma: Veri türünü seç',
      setKey: 'mobil_3',
      activity: 'Uygulama: Kendi değişkenlerini yaz',
      tasks: [
        'main.dart içine adım için String türünde bir değişken yazdım.',
        'Bir tam sayı değişkeni ve bir bool değişkeni oluşturdum.',
        'Değişkenlerden en az birini print() ile ekrana yazdırıp çalıştırdım.'
      ]
    },
    {
      t: 'Arayüz ve Widget’lar',
      h: 'Widget’larla ekran tasarla',
      p: 'Yazı, düğme ve yerleşim widget’larını kullanarak bir mobil ekran kur.',
      content: `<h3>Widget ağacı</h3>
        <p>Flutter’da arayüz parçaları widget olarak tanımlanır. Widget'lar iç içe yerleşebilir; dıştaki widget içindekilerin konumunu veya görünümünü düzenler.</p>
        <div class="info-grid">
        <div><b>Text</b><br>Metin gösterir.</div>
        <div><b>Icon</b><br>Bir simge gösterir.</div>
        <div><b>Image</b><br>Görsel gösterir.</div>
        <div><b>Padding</b><br>İçeriğin çevresine boşluk ekler.</div>
        <div><b>Row</b><br>Çocuklarını yatay dizer.</div>
        <div><b>Column</b><br>Çocuklarını dikey dizer.</div></div>
        <h3>MaterialApp ve Scaffold</h3>
        <p><code>MaterialApp</code> uygulamanın temel ayarlarını sağlar. <code>Scaffold</code> ise AppBar ve gövde gibi standart ekran alanlarını oluşturur. Gövdeye bir <code>Column</code> ekleyip içerikleri sırayla gösterebilirsin.</p>
        <pre><code>Scaffold(
  appBar: AppBar(title: Text('Merhaba')),
  body: Center(child: Text('Uygulamam')),
)</code></pre>`,
      quizTitle: 'Çalışma: Widget görevlerini bul',
      setKey: 'mobil_4',
      activity: 'Uygulama: Karşılama ekranı oluştur',
      tasks: [
        'Ekranı Scaffold ve AppBar ile oluşturdum.',
        'Gövdeye bir Column ekleyip içine başlık metni ve simge yerleştirdim.',
        'Ekran görüntüsünü emülatörde kontrol edip içerikleri düzenledim.'
      ]
    },
    {
      t: 'Etkileşim ve Durum',
      h: 'Düğmeler ve değişen ekranlar',
      p: 'Kullanıcı etkileşimini yakala ve ekrandaki değeri güncelle.',
      content: `<h3>Buton etkileşimi</h3>
        <p>Butonlar kullanıcı tıklamasına yanıt verir. Örneğin <code>ElevatedButton</code> widget’ının <code>onPressed</code> özelliği, butona basıldığında çalışacak kodu belirtir.</p>
        <h3>Stateless ve Stateful</h3>
        <p><b>StatelessWidget</b>, ekranda gösterdiği değer değişmediğinde kullanılır. <b>StatefulWidget</b>, sayaç gibi zamanla değişen bir durumu yönetir.</p>
        <p>StatefulWidget içindeki değer değiştiğinde <code>setState()</code> çağrısı Flutter’a ekranı yeniden oluşturarak güncellemesini söyler.</p>
        <pre><code>onPressed: () {
  setState(() {
    sayac++;
  });
}</code></pre>
        <p>Burada butona her basıldığında sayaç bir artar ve yeni değer ekranda gösterilir.</p>`,
      quizTitle: 'Çalışma: Etkileşim ve durumu anla',
      setKey: 'mobil_5',
      activity: 'Uygulama: Basit sayaç ekle',
      tasks: [
        'Başlangıç değeri 0 olan bir sayaç değişkeni oluşturdum.',
        'Bir StatefulWidget ekranına sayaç değerini gösteren Text ekledim.',
        'Butonun onPressed bölümünde setState kullanıp sayacı artırdım.',
        'Uygulamayı çalıştırıp butona basınca sayının arttığını doğruladım.'
      ]
    },
    {
      t: 'Test ve Mini Proje',
      h: 'Uygulamanı test et ve tamamla',
      p: 'Öğrendiğin parçaları bir araya getir, uygulamanı farklı durumlarda dene.',
      content: `<h3>Test etme ve hata ayıklama</h3>
        <p>Uygulamayı emülatörde veya gerçek cihazda çalıştır. Bir hata olursa hata mesajını oku, ilgili dosya ve satırı kontrol et. Küçük değişiklikler yapıp yeniden çalıştır.</p>
        <p>Arayüzün farklı ekran boyutlarında taşmadığını ve yazıların okunabildiğini kontrol et. Çalışmanı sık sık kaydet.</p>
        <h3>Mini proje: Ders takip uygulaması</h3>
        <p>Bir başlık, ders adı için metin alanı, ekleme düğmesi ve eklenen dersleri gösterecek bir liste tasarla. Düğmeye basılınca ders listeye eklensin. Basit ve anlaşılır bir ekran düzeni kullan.</p>
        <p>Proje dosyalarını tek bir klasörde tut ve son halini öğretmeninin istediği şekilde teslim et.</p>`,
      quizTitle: 'Çalışma: Test ve proje kararları',
      setKey: 'mobil_6',
      isTestTopic: true,
      activity: 'Uygulama: Ders takip mini projesini tamamla',
      tasks: [
        'Uygulama ekranına anlaşılır bir başlık ekledim.',
        'Ders adı girmek için bir metin alanı oluşturdum.',
        'Ekle düğmesine basınca dersin listede görünmesini sağladım.',
        'Uygulamayı emülatörde test ettim ve çalışmalarımı kaydettim.'
      ]
    }
  ];

  const doneTopics = Store.getCompletedTopics('mobil');
  const doneQuizzes = Store.getMobilQuizzes();
  const completedTasks = new Map(topics.map((_, index) => [index, Store.getMobilTasks(index)]));

  const urlParams = new URLSearchParams(window.location.search);
  let current = parseInt(urlParams.get('topic'), 10);
  if (Number.isNaN(current) || current < 0 || current >= topics.length) current = 0;

  function updateProgress() {
    const pct = Math.round((doneTopics.size / topics.length) * 100);
    $('#badge-topic').textContent = `${doneTopics.size} / ${topics.length} konu tamamlandı`;
    const fill = $('#course-progress-fill');
    if (fill) fill.style.width = `${pct}%`;

    const nav = $('#nav');
    const previous = nav.querySelector('[data-prev]');
    const next = nav.querySelector('[data-next]');
    const status = nav.querySelector('[data-status]');
    if (previous) previous.disabled = current === 0;
    if (next) next.disabled = current === topics.length - 1;
    if (status) {
      status.textContent = doneTopics.has(current)
        ? 'Bu konu tamamlandı ✓'
        : `Konu ${current + 1} / ${topics.length} · Tamamlanan: ${doneTopics.size}`;
      status.classList.toggle('done', doneTopics.has(current));
    }
    const statusPill = $('#head .topic-status-pill');
    if (statusPill) {
      statusPill.textContent = doneTopics.has(current) ? 'Tamamlandı ✓' : 'Devam ediyor';
      statusPill.classList.toggle('done', doneTopics.has(current));
    }
    renderTopics();
  }

  function finishTopicPart(topicIndex) {
    if (doneQuizzes.has(topicIndex) && completedTasks.get(topicIndex).size === topics[topicIndex].tasks.length) {
      doneTopics.add(topicIndex);
      Store.markTopicDone('mobil', topicIndex);
    }
    updateProgress();
  }

  function renderTopics() {
    const steps = $('#steps');
    steps.innerHTML = '';
    topics.forEach((topic, index) => {
      const button = make('button', 'pill' + (index === current ? ' cur' : '') + (doneTopics.has(index) ? ' ok' : ''), `${index + 1}. ${topic.t}`);
      button.type = 'button';
      button.setAttribute('aria-current', index === current ? 'step' : 'false');
      button.onclick = () => { current = index; render(); };
      steps.append(button);
    });
  }

  function navigation() {
    const nav = $('#nav');
    nav.innerHTML = '';
    const previous = make('button', 'l-btn sec', '◀ Önceki');
    const status = make('span', 'nav-status' + (doneTopics.has(current) ? ' done' : ''), doneTopics.has(current) ? 'Bu konu tamamlandı ✓' : `Konu ${current + 1} / ${topics.length} · Tamamlanan: ${doneTopics.size}`);
    const next = make('button', 'l-btn' + (doneTopics.has(current) ? '' : ' sec'), current === topics.length - 1 ? 'Son konu' : 'Sonraki ▶');
    previous.type = next.type = 'button';
    previous.dataset.prev = '';
    next.dataset.next = '';
    status.dataset.status = '';
    previous.disabled = current === 0;
    next.disabled = current === topics.length - 1;
    previous.onclick = () => { current--; render(); };
    next.onclick = () => { current++; render(); };
    nav.append(previous, status, next);
  }

  function render() {
    const topicIndex = current;
    const topic = topics[topicIndex];
    const isDone = doneTopics.has(topicIndex);

    $('#head').innerHTML = `
      <div class="topic-head-meta">
        <span>Konu ${topicIndex + 1} / ${topics.length} · ${topic.t}</span>
        <span class="topic-status-pill ${isDone ? 'done' : ''}">${isDone ? 'Tamamlandı ✓' : 'Devam ediyor'}</span>
      </div>
      <h2>${topic.h}</h2>
      <p class="mut" style="margin:0">${topic.p}</p>
    `;

    const box = $('#box');
    box.innerHTML = '';

    // Konu içi hızlı geçiş sekmeleri
    const quickTabs = make('div', 'in-topic-tabs');
    quickTabs.innerHTML = `
      <a class="in-topic-tab" href="#sec-anlatim">📘 Konu Anlatımı</a>
      <a class="in-topic-tab ex" href="#sec-alistirma">✏️ ${topic.matchingPairs ? 'Eşleştirme' : 'Alıştırma'}</a>
      <a class="in-topic-tab" href="#sec-uygulama">✅ Birlikte Deneyelim</a>
    `;
    box.append(quickTabs);

    // 1. Konu Anlatımı ve Örnekler
    const lessonCard = make('div', 'card card-note section-card', `<span class="sec-tag note">1. Konu Anlatımı &amp; Örnekler</span>${topic.content}`);
    lessonCard.id = 'sec-anlatim';
    UI.wrapTables(lessonCard);
    box.append(lessonCard);

    // 2. Alıştırmalar (Quiz veya Eşleştirme)
    const quizHeading = make('h3', 'exercise-heading', topic.quizTitle);
    quizHeading.id = 'sec-alistirma';
    box.append(quizHeading);

    const quizBox = make('div');
    box.append(quizBox);

    const startQuiz = () => {
      quizBox.innerHTML = '';
      if (topic.matchingPairs) {
        matchingGame(quizBox, topic.matchingPairs, () => {
          doneQuizzes.add(topicIndex);
          Store.markMobilQuizDone(topicIndex);
          finishTopicPart(topicIndex);
        });
      } else {
        const set = SETS[topic.setKey];
        UI.createQuiz(quizBox, {
          quizId: set.id,
          questions: set.questions,
          mode: topic.isTestTopic ? 'test' : 'exercise',
          topicHint: set.topicHint,
          finishLabel: 'Çalışmayı Bitir',
          onFinish: () => {
            doneQuizzes.add(topicIndex);
            Store.markMobilQuizDone(topicIndex);
            finishTopicPart(topicIndex);
          }
        });
      }
    };

    if (doneQuizzes.has(topicIndex)) {
      const completed = make('div', 'card card-try', '<span class="sec-tag try">Tamamlandı</span><h4>Bilgi çalışması tamamlandı ✓</h4><p class="mut">İstersen soruları yeniden çözüp tekrar edebilirsin.</p>');
      const retry = make('button', 'l-btn sec', 'Soruları Tekrar Çöz');
      retry.type = 'button';
      retry.onclick = startQuiz;
      completed.append(retry);
      quizBox.append(completed);
    } else {
      startQuiz();
    }

    // 3. Uygulama / Birlikte Deneyelim
    const actHeading = make('h3', 'exercise-heading', topic.activity);
    actHeading.id = 'sec-uygulama';
    box.append(actHeading);

    const card = make('div', 'card card-try', '<span class="sec-tag try">Birlikte Deneyelim · Uygulama</span><p>Görevleri bilgisayarında veya çalışma defterinde uygula. Tamamladıkça kutucukları işaretle.</p>');
    const list = make('div', 'checklist');
    const tasks = completedTasks.get(topicIndex);
    const message = make('p', 'l-msg', `${tasks.size} / ${topic.tasks.length} görev tamamlandı.`);

    topic.tasks.forEach((task, index) => {
      const label = make('label', tasks.has(index) ? 'is-checked' : '');
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = tasks.has(index);
      input.onchange = () => {
        if (input.checked) tasks.add(index);
        else tasks.delete(index);
        label.classList.toggle('is-checked', input.checked);
        Store.setMobilTasks(topicIndex, tasks);
        message.textContent = tasks.size === topic.tasks.length
          ? '✓ Uygulama görevleri tamamlandı.'
          : `${tasks.size} / ${topic.tasks.length} görev tamamlandı.`;
        finishTopicPart(topicIndex);
      };
      label.append(input, document.createTextNode(task));
      list.append(label);
    });
    card.append(list, message);
    box.append(card);
    if (tasks.size === topic.tasks.length) message.textContent = '✓ Uygulama görevleri tamamlandı.';

    navigation();
    updateProgress();
    const curPill = $('.pill.cur');
    if (curPill) curPill.scrollIntoView({ inline: 'center', block: 'nearest' });
    window.scrollTo(0, 0);
  }

  render();
})();
