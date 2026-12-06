(function () {
  const $ = (selector, element = document) => element.querySelector(selector);
  const make = (tag, className, html) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (html != null) element.innerHTML = html;
    return element;
  };
  const shuffle = values => [...values].sort(() => Math.random() - .5);

  function quiz(box, questions, finish) {
    let index = 0, firstTry = 0;
    const show = () => {
      box.innerHTML = '';
      if (index >= questions.length) {
        box.append(make('div', 'card', `<h4>Bilgi çalışması tamamlandı: ${firstTry} / ${questions.length}</h4><p class="mut">İlk denemede doğru yaptığın soru sayısı.</p>`));
        finish();
        return;
      }
      const [question, options, answer, explanation] = questions[index];
      const card = make('div', 'card', `<p class="mut">Soru ${index + 1} / ${questions.length}</p><h4>${question}</h4>`);
      let tried = false;
      shuffle(options).forEach(option => {
        const button = make('button', 'opt', option);
        button.type = 'button';
        button.onclick = () => {
          if (option === answer) {
            button.classList.add('ok');
            if (!tried) firstTry++;
            card.querySelectorAll('.opt').forEach(item => { item.disabled = true; });
            card.append(make('p', 'l-msg', `Doğru. ${explanation}`));
            const next = make('button', 'l-btn', index < questions.length - 1 ? 'Sonraki soru' : 'Çalışmayı bitir');
            next.type = 'button';
            next.onclick = () => { index++; show(); };
            card.append(next);
          } else {
            tried = true;
            button.classList.add('no');
            button.disabled = true;
          }
        };
        card.append(button);
      });
      box.append(card);
    };
    show();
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
      questions: [
        ['Mobil uygulama ne için kullanılır?', ['Telefon veya tablette belirli bir işi yapmak için', 'Yalnızca bilgisayar dosyalarını saklamak için', 'İnternet bağlantısını kapatmak için'], 'Telefon veya tablette belirli bir işi yapmak için', 'Mobil uygulama telefon veya tablette çalışan yazılımdır.'],
        ['Flutter uygulamalarında yaygın olarak hangi programlama dili kullanılır?', ['Dart', 'HTML', 'SQL'], 'Dart', 'Flutter geliştirmede Dart dili kullanılır.']
      ],
      activity: 'Uygulama: Bir mobil uygulama fikri oluştur',
      tasks: [
        'Her gün kullandığım üç mobil uygulamayı ve ne işe yaradıklarını yazdım.',
        'Kendi uygulama fikrimin hangi sorunu çözeceğini bir cümleyle açıkladım.'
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
      questions: [
        ['VS Code’da Flutter projesini açarken ne seçmelisin?', ['Projenin ana klasörünü', 'Yalnızca main.dart dosyasını', 'Bir ekran görüntüsünü'], 'Projenin ana klasörünü', 'Proje klasörü kaynak kodu ve ayar dosyalarını birlikte içerir.'],
        ['Uygulamanın başlangıç kodu çoğunlukla hangi dosyadadır?', ['lib/main.dart', 'README.png', 'pubspec.jpg'], 'lib/main.dart', 'main.dart uygulamanın başlangıç kodunu içerir.']
      ],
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
      questions: [
        ['Bir öğrencinin adını saklamak için hangi tür uygundur?', ['String', 'bool', 'double'], 'String', 'Ad metin olduğu için String türü kullanılır.'],
        ['true veya false değerlerini hangi tür saklar?', ['bool', 'int', 'String'], 'bool', 'bool doğru/yanlış değerlerini tutar.'],
        ['Bir değişkenin değerini konsola yazdırmak için hangi komut kullanılır?', ['print()', 'Row()', 'Scaffold()'], 'print()', 'print() değeri konsola yazdırır.']
      ],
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
      questions: [
        ['Çocuk widget’larını dikey sıralamak için hangisi kullanılır?', ['Column', 'Row', 'Icon'], 'Column', 'Column dikey, Row yatay yerleşim sağlar.'],
        ['Uygulama ekranının standart gövde ve AppBar alanını hangi widget sağlar?', ['Scaffold', 'String', 'print()'], 'Scaffold', 'Scaffold standart Material ekran iskeletidir.']
      ],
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
      questions: [
        ['Butona basılınca çalışacak kod hangi özelliğe yazılır?', ['onPressed', 'mainAxisSize', 'fontSize'], 'onPressed', 'onPressed kullanıcı tıklamasına yanıt verir.'],
        ['Değişen bir değerden sonra ekranın yenilenmesini hangi çağrı sağlar?', ['setState()', 'print()', 'Padding()'], 'setState()', 'setState() durum değişikliğini arayüze yansıtır.']
      ],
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
      questions: [
        ['Uygulama farklı ekran boyutlarında taşarsa ne yapmalısın?', ['Arayüzü emülatör veya cihazda kontrol edip düzenlemelisin', 'Hata mesajlarını görmezden gelmelisin', 'Uygulamayı kaydetmeden kapatmalısın'], 'Arayüzü emülatör veya cihazda kontrol edip düzenlemelisin', 'Farklı ekranlarda test etmek taşma ve okunabilirlik sorunlarını gösterir.'],
        ['Bir hata mesajı aldığında en uygun ilk adım hangisidir?', ['Mesajdaki dosya ve satırı incelemek', 'Bütün proje dosyalarını silmek', 'Dosya uzantılarını rastgele değiştirmek'], 'Mesajdaki dosya ve satırı incelemek', 'Hata mesajı sorunun bulunduğu yeri anlamaya yardımcı olur.']
      ],
      activity: 'Uygulama: Ders takip mini projesini tamamla',
      tasks: [
        'Uygulama ekranına anlaşılır bir başlık ekledim.',
        'Ders adı girmek için bir metin alanı oluşturdum.',
        'Ekle düğmesine basınca dersin listede görünmesini sağladım.',
        'Uygulamayı emülatörde test ettim ve çalışmalarımı kaydettim.'
      ]
    }
  ];

  const doneTopics = new Set();
  const doneQuizzes = new Set();
  const completedTasks = new Map(topics.map((_, index) => [index, new Set()]));
  let current = 0;

  function updateProgress() {
    $('#badge-topic').textContent = `${doneTopics.size} / ${topics.length} konu tamamlandı`;
    const nav = $('#nav');
    const previous = nav.querySelector('[data-prev]');
    const next = nav.querySelector('[data-next]');
    const status = nav.querySelector('[data-status]');
    if (previous) previous.disabled = current === 0;
    if (next) next.disabled = !doneTopics.has(current) || current === topics.length - 1;
    if (status) status.textContent = doneTopics.has(current) ? 'Çalışma ve uygulama tamam ✓' : `Tamamlanan konular: ${doneTopics.size} / ${topics.length}`;
    renderTopics();
  }

  function finishTopicPart(topicIndex) {
    if (doneQuizzes.has(topicIndex) && completedTasks.get(topicIndex).size === topics[topicIndex].tasks.length) {
      doneTopics.add(topicIndex);
    }
    updateProgress();
  }

  function renderTopics() {
    const steps = $('#steps');
    steps.innerHTML = '';
    topics.forEach((topic, index) => {
      const button = make('button', 'pill' + (index === current ? ' cur' : '') + (doneTopics.has(index) ? ' ok' : ''), topic.t);
      button.type = 'button';
      button.setAttribute('aria-current', index === current ? 'step' : 'false');
      button.onclick = () => { current = index; render(); };
      steps.append(button);
    });
  }

  function navigation() {
    const nav = $('#nav');
    nav.innerHTML = '';
    const previous = make('button', 'l-btn sec', '◀ Önceki konu');
    const status = make('span', 'mut', doneTopics.has(current) ? 'Çalışma ve uygulama tamam ✓' : `Tamamlanan konular: ${doneTopics.size} / ${topics.length}`);
    const next = make('button', 'l-btn', current === topics.length - 1 ? 'Son konu' : 'Sonraki konu ▶');
    previous.type = next.type = 'button';
    previous.dataset.prev = '';
    next.dataset.next = '';
    status.dataset.status = '';
    previous.disabled = current === 0;
    next.disabled = !doneTopics.has(current) || current === topics.length - 1;
    previous.onclick = () => { current--; render(); };
    next.onclick = () => { current++; render(); };
    nav.append(previous, status, next);
  }

  function render() {
    const topicIndex = current;
    const topic = topics[topicIndex];
    $('#head').innerHTML = `<h2>${topic.h}</h2><p class="mut" style="margin:0">${topic.p}</p>`;
    const box = $('#box');
    box.innerHTML = '';
    box.append(make('div', 'card section-card', topic.content));
    box.append(make('h3', 'exercise-heading', topic.quizTitle));
    const quizBox = make('div');
    box.append(quizBox);
    const startQuiz = () => {
      quizBox.innerHTML = '';
      quiz(quizBox, topic.questions, () => {
        doneQuizzes.add(topicIndex);
        finishTopicPart(topicIndex);
      });
    };
    if (doneQuizzes.has(topicIndex)) {
      const completed = make('div', 'card', '<h4>Bilgi çalışması tamamlandı ✓</h4>');
      const retry = make('button', 'l-btn sec', 'Soruları tekrar çöz');
      retry.type = 'button';
      retry.onclick = startQuiz;
      completed.append(retry);
      quizBox.append(completed);
    } else {
      startQuiz();
    }

    box.append(make('h3', 'exercise-heading', topic.activity));
    const card = make('div', 'card', '<p>Görevleri bilgisayarında veya çalışma defterinde uygula. Tamamladıkça kutucukları işaretle.</p>');
    const list = make('div', 'checklist');
    const tasks = completedTasks.get(topicIndex);
    const message = make('p', 'l-msg', `${tasks.size} / ${topic.tasks.length} görev tamamlandı.`);
    topic.tasks.forEach((task, index) => {
      const label = make('label');
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = tasks.has(index);
      input.disabled = doneTopics.has(topicIndex);
      input.onchange = () => {
        if (input.checked) tasks.add(index);
        else tasks.delete(index);
        message.textContent = tasks.size === topic.tasks.length ? 'Uygulama görevleri tamamlandı.' : `${tasks.size} / ${topic.tasks.length} görev tamamlandı.`;
        finishTopicPart(topicIndex);
      };
      label.append(input, document.createTextNode(task));
      list.append(label);
    });
    card.append(list, message);
    box.append(card);
    if (doneTopics.has(topicIndex)) message.textContent = 'Uygulama görevleri tamamlandı.';

    navigation();
    updateProgress();
    $('.pill.cur').scrollIntoView({ inline: 'center', block: 'nearest' });
    scrollTo(0, 0);
  }

  render();
})();
