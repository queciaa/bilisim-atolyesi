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
        box.append(make('div', 'card', `<h3>Çalışma tamamlandı: ${firstTry} / ${questions.length}</h3><p class="mut">İlk denemede doğru yaptığın soru sayısı. İstersen çalışmayı yeniden çözebilirsin.</p>`));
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
      t: 'Bilgisayarın Temelleri',
      h: 'Bilgisayar neden çalışır?',
      p: 'Donanım, yazılım ve kaydetme alışkanlığını öğren.',
      content: `<h3>Donanım parçaları</h3>
        <p><b>Donanım</b>, dokunabildiğin bilgisayar parçalarıdır.</p>
        <table><tr><th>Parça</th><th>Görevi</th></tr>
        <tr><td>İşlemci (CPU)</td><td>Komutları işler, hesaplamaları yapar.</td></tr>
        <tr><td>Bellek (RAM)</td><td>Açık programların geçici çalışma alanıdır; bilgisayar kapanınca içeriği silinir.</td></tr>
        <tr><td>Depolama (disk)</td><td>Dosyaları kalıcı olarak saklar.</td></tr>
        <tr><td>Ekran kartı (GPU)</td><td>Görüntü ve animasyon işlemlerine yardımcı olur.</td></tr>
        <tr><td>Anakart / güç kaynağı</td><td>Parçaları birbirine bağlar / onlara elektrik sağlar.</td></tr></table>
        <h3>Yazılım ve kaydetme</h3>
        <p><b>Yazılım</b>, bilgisayara ne yapacağını söyleyen programlardır. İşletim sistemi bilgisayarı yönetir (ör. Windows); Photoshop ve VS Code gibi uygulamalar belirli işler yapar.</p>
        <p><b>Kaydetme kuralı:</b> Çalışmanı diske yazmak için sık sık <kbd>Ctrl + S</kbd> kullan. Kaydedilmeyen değişiklikler bilgisayar kapanınca kaybolabilir.</p>`,
      work: 'Çalışma: Donanım ve yazılımı ayırt et',
      questions: [
        ['Bilgisayar kapanınca geçici çalışma alanındaki bilgiler hangi parçada silinir?', ['RAM', 'USB bellek', 'Bulut depolama'], 'RAM', 'RAM geçici bellektir.'],
        ['Aşağıdakilerden hangisi bir uygulama yazılımıdır?', ['Photoshop', 'Güç kaynağı', 'Anakart'], 'Photoshop', 'Photoshop belirli bir iş için kullanılan yazılımdır.'],
        ['Çalışmanı kaydetmek için hangi kısayolu kullanırsın?', ['Ctrl + S', 'Ctrl + P', 'Ctrl + A'], 'Ctrl + S', 'Düzenli kaydetmek çalışmanı korur.']
      ]
    },
    {
      t: 'Diskler ve Dosya Gezgini',
      h: 'Diskler, klasörler ve dosya yolları',
      p: 'Dosyaların nerede saklandığını ve konumlarının nasıl okunduğunu öğren.',
      content: `<h3>Depolama yerleri</h3>
        <div class="info-grid">
        <div><b>C: Yerel Disk</b><br>Genellikle Windows ve programlar buradadır. Bilmediğin sistem dosyalarını silme.</div>
        <div><b>D: Yerel Disk</b><br>Varsa kişisel dosyalar için kullanılabilir.</div>
        <div><b>USB / harici disk</b><br>Taşınabilir depolamadır; çıkarmadan önce güvenle kaldır.</div>
        <div><b>Bulut depolama</b><br>Dosyalar internet üzerinden saklanır (Google Drive, OneDrive).</div></div>
        <p>Okul bilgisayarında yalnızca masaüstüne güvenme; dosyalarını USB'ye veya buluta yedekle. Disklerin doluluğunu Dosya Gezgini → Bu Bilgisayar bölümünde görebilirsin.</p>
        <h3>Dosya Gezgini ve yol (path)</h3>
        <p>Dosya Gezgini'ni <kbd>Windows + E</kbd> ile aç. İndirilenler klasöründe internetten gelen dosyalar, Belgeler klasöründe ise proje ve ödevler bulunabilir.</p>
        <p>Adres çubuğundaki dosya yolu, dosyanın tam konumunu gösterir:</p>
        <code class="path">C:\\Users\\sena\\Belgeler\\grafik_projeler\\calismalar\\afis_v1.psd</code>
        <p>Soldan sağa: <b>C:</b> diski → <b>Users</b> → <b>sena</b> → <b>Belgeler</b> → <b>grafik_projeler</b> → <b>calismalar</b> klasörü → <b>afis_v1.psd</b> dosyası.</p>`,
      work: 'Çalışma: Dosya yolunu oku',
      prompt: '<p>Aşağıdaki yolu incele:</p><code class="path">C:\\Users\\sena\\Belgeler\\grafik_projeler\\calismalar\\afis_v1.psd</code>',
      questions: [
        ['Dosya hangi diskte bulunuyor?', ['C:', 'D:', 'USB'], 'C:', 'Yol C: sürücüsüyle başlıyor.'],
        ['Dosyanın adı ve uzantısı hangisidir?', ['afis_v1.psd', 'calismalar', 'grafik_projeler'], 'afis_v1.psd', 'Dosya yolu dosya adı ve uzantısıyla biter.'],
        ['Dosyanın içinde bulunduğu klasör hangisidir?', ['calismalar', 'Belgeler', 'Users'], 'calismalar', 'Dosya adından hemen önceki klasör calismalar.']
      ]
    },
    {
      t: 'Dosya ve Klasörler',
      h: 'Dosyalar, klasörler ve uzantılar',
      p: 'Dosya türlerini tanı ve projelerin için düzenli adlar kullan.',
      content: `<h3>Dosya uzantıları</h3>
        <p>Uzantı, dosya adının sonundaki noktalı bölümdür ve dosya türünü belirtir. Dosya Gezgini'nde <b>Görünüm → Göster → Dosya adı uzantıları</b> seçeneğiyle uzantıları görünür yapabilirsin.</p>
        <table><tr><th>Uzantı</th><th>Türü / açıldığı program</th></tr>
        <tr><td>.jpg / .jpeg</td><td>Fotoğraf; saydam arka plan desteklemez.</td></tr>
        <tr><td>.png</td><td>Saydam arka plan destekleyebilen görsel.</td></tr>
        <tr><td>.psd / .aep</td><td>Photoshop / After Effects çalışma projesi.</td></tr>
        <tr><td>.mp4 / .mp3 / .wav</td><td>Video / ses dosyaları.</td></tr>
        <tr><td>.pdf / .docx / .pptx / .xlsx</td><td>PDF belge / Word / PowerPoint / Excel dosyası.</td></tr>
        <tr><td>.zip / .rar / .dart</td><td>Sıkıştırılmış paket / Dart kodu.</td></tr></table>
        <h3>Dosya ve klasör adları</h3>
        <p>Klasör dosyaları bir arada tutar. Dosyanın adını .jpg'den .psd'ye çevirmek türünü değiştirmez; doğru tür için programda <b>Farklı Kaydet</b> kullan.</p>
        <p>İyi dosya adı için Türkçe karakter ve boşluk kullanma; küçük harf, alt çizgi ve anlamlı sürüm adı seç: <code>afis_v1.psd</code>, <code>afis_v2.psd</code>. Yeni klasör için <kbd>Ctrl + Shift + N</kbd> kullanabilirsin.</p>`,
      work: 'Çalışma: Uzantı ve dosya adını kontrol et',
      questions: [
        ['Saydam arka planı destekleyebilen görsel uzantısı hangisidir?', ['.png', '.jpg', '.mp4'], '.png', 'PNG saydamlığı destekleyebilir.'],
        ['“Yeni Afiş Çalışması.psd” için uygun bir ad hangisidir?', ['yeni_afis_calismasi.psd', 'Yeni Afiş Çalışması.psd', 'yeni afis son.psd'], 'yeni_afis_calismasi.psd', 'Küçük harf, alt çizgi ve Türkçe karakter içermeyen ad tercih edilir.'],
        ['Bir JPG dosyasını gerçekten Photoshop çalışma dosyası yapmak için ne yapmalısın?', ['Photoshop ile açıp Farklı Kaydet kullanmak', 'Dosya adının sonuna .psd yazmak', 'Dosyayı başka klasöre taşımak'], 'Photoshop ile açıp Farklı Kaydet kullanmak', 'Uzantıyı değiştirmek dosyanın biçimini dönüştürmez.']
      ]
    },
    {
      t: 'İndirme ve Güvenlik',
      h: 'Dosyaları indir ve güvenle kullan',
      p: 'Görsel kaynağını kontrol et, indirdiğin dosyayı bul ve ZIP arşivlerini ayıkla.',
      content: `<h3>Dosya indirip bulma</h3>
        <ol>
        <li>İndireceğin görseli seçerken kullanım iznini kontrol et. Ücretsiz görsel kaynaklarına Unsplash, Pexels ve Pixabay örnek verilebilir.</li>
        <li>İndirdikten sonra tarayıcının indirme listesinden <b>Klasörde göster</b> seçeneğini kullan; dosyalar genellikle İndirilenler'e kaydedilir.</li>
        <li>Dosyayı proje klasöründeki uygun yere taşı ve görsel kaynağını not et.</li>
        </ol>
        <h3>Telif ve güvenlik</h3>
        <p>İnternette bulunan her görsel serbestçe kullanılamaz. Çalışmalarında görselin kaynağını belirt. Tanımadığın sitelerden program veya crack indirme.</p>
        <p>ZIP dosyasında önce <b>Tümünü ayıkla</b> işlemini yap; arşivin içinden doğrudan çalışmak yerine ayıklanan klasörü kullan.</p>`,
      work: 'Çalışma: Güvenli indirme ve ZIP dosyası',
      questions: [
        ['İndirdiğin bir görselin kullanım iznini ve kaynağını nasıl ele almalısın?', ['İzin koşullarını kontrol edip kaynağını yazmalısın', 'Kaynağı gizlemelisin', 'İnternetteki tüm görselleri serbest saymalısın'], 'İzin koşullarını kontrol edip kaynağını yazmalısın', 'Görsellerin kullanım koşullarını kontrol et ve kaynağını belirt.'],
        ['ZIP arşiviyle çalışmaya başlamadan önce ne yapmalısın?', ['Tümünü ayıkla', 'Uzantıyı .psd yap', 'Arşivi sil'], 'Tümünü ayıkla', 'Önce arşivden çıkar, sonra ayıklanan dosyalarla çalış.'],
        ['İndirdiğin dosyayı tarayıcıdan hızlıca bulmanın yolu nedir?', ['İndirme listesinden Klasörde göster seçmek', 'Görev Yöneticisi’ni açmak', 'Dosya adını .png yapmak'], 'İndirme listesinden Klasörde göster seçmek', 'Tarayıcıdaki indirme listesi dosyanın konumunu açabilir.']
      ]
    },
    {
      t: 'Programlar ve Projeler',
      h: 'Uygulamalar, kısayollar ve proje düzeni',
      p: 'Doğru programı seç, kısayolları öğren ve grafik projen için klasör ağacı oluştur.',
      content: `<h3>Hangi program ne işe yarar?</h3>
        <div class="info-grid">
        <div><b>Photoshop</b><br>Fotoğraf düzenleme, afiş ve görsel tasarımı.</div>
        <div><b>After Effects</b><br>Animasyon, görsel efekt ve hareketli grafik.</div>
        <div><b>Media Encoder</b><br>Videoyu dışa aktarma (render).</div>
        <div><b>VS Code</b><br>Kod yazma; projeyi tek dosya yerine ana klasörüyle aç.</div>
        <div><b>Dosya Gezgini</b><br>Dosya, klasör ve sürücüleri yönetme.</div>
        <div><b>Görev Yöneticisi</b><br>Kaynak kullanımını görme, yanıt vermeyen programı kapatma.</div></div>
        <h3>Yararlı kısayollar</h3>
        <p><kbd>Ctrl + S</kbd> kaydet, <kbd>Ctrl + Z</kbd> geri al, <kbd>Ctrl + C/V/X</kbd> kopyala/yapıştır/kes, <kbd>F2</kbd> yeniden adlandır, <kbd>Windows + Shift + S</kbd> ekran görüntüsü, <kbd>Ctrl + Shift + Esc</kbd> Görev Yöneticisi.</p>
        <h3>Proje klasörü düzeni</h3>
        <p><code>Belgeler/grafik_projeler/</code> altında <code>ham_gorseller</code>, <code>calismalar</code> ve <code>teslim</code> klasörleri oluştur. Kaynak görselleri, çalışma dosyalarını ve son çıktıları ayrı tut. VS Code'da tek dosya yerine projenin ana klasörünü aç.</p>`,
      work: 'Uygulama: Grafik proje klasörünü hazırla',
      checklist: [
        'Belgeler içinde grafik_projeler ana klasörünü oluşturdum.',
        'Ana klasörün içine ham_gorseller, calismalar ve teslim klasörlerini ekledim.',
        'Bir görseli izin verilen bir kaynaktan indirip ham_gorseller içine taşıdım.',
        'Bir dosyayı kopyaladım, ardından kopyayı geri dönüşüm kutusundan geri yükledim.',
        'Dosya adlarını küçük harf ve alt çizgiyle düzenledim; çalışmamı Ctrl + S ile kaydettim.',
        'Proje klasörümün yedeğini USB belleğe veya buluta aldım.'
      ]
    },
    {
      t: 'Sorun Çözme ve Tekrar',
      h: 'Sık karşılaşılan sorunlar ve tekrar',
      p: 'Dosya ve program sorunlarında ilk kontrol adımlarını uygula.',
      content: `<h3>İlk kontrol adımları</h3>
        <table><tr><th>Sorun</th><th>İlk kontrol</th></tr>
        <tr><td>İndirdiğim dosyayı bulamıyorum</td><td>İndirilenler klasörüne veya tarayıcıdaki indirme listesine bak.</td></tr>
        <tr><td>Dosyayı bulamıyorum</td><td>Dosya Gezgini'nde adını ara; kaydederken konumu kontrol et.</td></tr>
        <tr><td>Program yanıt vermiyor</td><td>Kısa süre bekle. Düzelmezse Görev Yöneticisi'ni açıp yalnızca yanıt vermeyen programı sonlandır.</td></tr>
        <tr><td>Dosyayı yanlışlıkla sildim</td><td>Geri Dönüşüm Kutusu'ndan geri yüklemeyi dene. USB'den silinen dosyalar kutuya gitmeyebilir.</td></tr>
        <tr><td>Dosya açılmıyor</td><td>Uzantısını ve dosya türüne uygun programı kontrol et.</td></tr>
        <tr><td>Disk dolu</td><td>Gereksiz dosyaları gözden geçir; önemli çalışmalarını yedeklemeden silme.</td></tr></table>
        <h3>Kendini değerlendir</h3>
        <p>Dosya Gezgini'ni açabiliyor, dosyaları düzenleyebiliyor, uzantıları tanıyabiliyor, klasör oluşturabiliyor, çalışmalarını kaydedip yedekleyebiliyor musun? Eksik kalan uygulamaları yeniden dene.</p>`,
      work: 'Çalışma: Soruna uygun çözümü seç',
      questions: [
        ['Yanıt vermeyen bir programı kapatmak için hangi aracı kullanabilirsin?', ['Görev Yöneticisi', 'Paint', 'PowerPoint'], 'Görev Yöneticisi', 'Ctrl + Shift + Esc ile açabilirsin.'],
        ['Yanlışlıkla sildiğin bir dosyayı ilk olarak nerede ararsın?', ['Geri Dönüşüm Kutusu', 'Ayarlar', 'Görev çubuğu'], 'Geri Dönüşüm Kutusu', 'Kutuda dosyaya sağ tıklayıp geri yükleyebilirsin.'],
        ['Bir dosya açılmıyorsa ilk olarak neyi kontrol etmelisin?', ['Uzantısını ve uygun programı', 'Ekran parlaklığını', 'Masaüstü duvar kâğıdını'], 'Uzantısını ve uygun programı', 'Dosya türüne uygun bir uygulama gerekir.'],
        ['Okul bilgisayarında çalışmanı korumak için ne yapmalısın?', ['USB belleğe veya buluta yedeklemelisin', 'Yalnızca masaüstüne kaydetmelisin', 'Dosyanın uzantısını silmelisin'], 'USB belleğe veya buluta yedeklemelisin', 'Okul bilgisayarındaki yerel dosyalar silinebilir.']
      ]
    }
  ];

  const doneTopics = new Set();
  const completedTasks = new Set();
  let current = 0;

  function updateProgress() {
    $('#badge-topic').textContent = `${doneTopics.size} / ${topics.length} konu tamamlandı`;
    const nav = $('#nav');
    const previous = nav.querySelector('[data-prev]');
    const next = nav.querySelector('[data-next]');
    const status = nav.querySelector('[data-status]');
    if (previous) previous.disabled = current === 0;
    if (next) next.disabled = !doneTopics.has(current) || current === topics.length - 1;
    if (status) status.textContent = doneTopics.has(current) ? 'Bu konunun çalışması tamam ✓' : `Tamamlanan konular: ${doneTopics.size} / ${topics.length}`;
    renderTopics();
  }

  function finishTopic() {
    doneTopics.add(current);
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
    const status = make('span', 'mut', doneTopics.has(current) ? 'Bu konunun çalışması tamam ✓' : `Tamamlanan konular: ${doneTopics.size} / ${topics.length}`);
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
    const topic = topics[current];
    $('#head').innerHTML = `<h2>${topic.h}</h2><p class="mut" style="margin:0">${topic.p}</p>`;
    const box = $('#box');
    box.innerHTML = '';
    const lesson = make('div', 'card section-card', topic.content);
    box.append(lesson, make('h3', 'exercise-heading', topic.work));
    if (topic.checklist) {
      const card = make('div', 'card', '<p>Windows Dosya Gezgini ile görevleri bilgisayarında uygula. Kutucuklar yalnızca ilerlemeni takip eder.</p>');
      const list = make('div', 'checklist');
      const message = make('p', 'l-msg', `${completedTasks.size} / ${topic.checklist.length} görev tamamlandı.`);
      topic.checklist.forEach((task, index) => {
        const label = make('label');
        const input = document.createElement('input');
        input.type = 'checkbox';
        input.checked = completedTasks.has(index);
        input.disabled = doneTopics.has(current);
        input.onchange = () => {
          if (input.checked) completedTasks.add(index);
          else completedTasks.delete(index);
          const complete = completedTasks.size === topic.checklist.length;
          message.textContent = complete ? 'Bütün uygulama görevlerini tamamladın.' : `${completedTasks.size} / ${topic.checklist.length} görev tamamlandı.`;
          if (complete) finishTopic();
        };
        label.append(input, document.createTextNode(task));
        list.append(label);
      });
      card.append(list, message);
      box.append(card);
      if (doneTopics.has(current)) message.textContent = 'Bütün uygulama görevlerini tamamladın.';
    } else {
      if (topic.prompt) box.append(make('div', 'card', topic.prompt));
      const work = make('div');
      box.append(work);
      quiz(work, topic.questions, finishTopic);
    }
    navigation();
    updateProgress();
    $('.pill.cur').scrollIntoView({ inline: 'center', block: 'nearest' });
    scrollTo(0, 0);
  }

  render();
})();
