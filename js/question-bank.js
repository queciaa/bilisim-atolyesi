/* ==========================================================================
   MEVCUT SORU BANKASI (TEK KAYNAK)
   Tüm sorular, şıklar, cevap anahtarları ve soru sıralamaları mevcut
   ders içeriklerinden birebir korunmuştur.
   ========================================================================== */
(function (global) {
  const V = 'VE (AND)';
  const VY = 'VEYA (OR)';
  const D = 'DEĞİL (NOT)';
  const X = 'ÖZEL VEYA (XOR)';
  const K = [V, VY, D, X];

  const SETS = {
    mikro_num_bin2dec: {
      id: 'mikro_num_bin2dec',
      courseId: 'mikro',
      courseName: 'Mikrodenetleyici',
      moduleName: 'Sayı Sistemleri',
      title: '2’lik → 10’luk Çevirme',
      type: 'exercise',
      href: '11a-mikrodenetleyici.html?mod=num&step=1',
      topicHint: 'Sadece 1 olan basamakların değerlerini (128, 64, 32, 16, 8, 4, 2, 1) topla.',
      questions: [
        ['İkilik 0101 sayısı onluk kaçtır?', ['3', '5', '7'], '5', '4 + 1 = 5'],
        ['İkilik 1010 sayısı onluk kaçtır?', ['10', '12', '5'], '10', '8 + 2 = 10'],
        ['İkilik 1111 sayısı onluk kaçtır?', ['8', '14', '15'], '15', '8 + 4 + 2 + 1 = 15'],
        ['İkilik 00010000 sayısı onluk kaçtır?', ['8', '16', '32'], '16', 'Sadece 16’lık basamak açık.']
      ]
    },
    mikro_num_hex: {
      id: 'mikro_num_hex',
      courseId: 'mikro',
      courseName: 'Mikrodenetleyici',
      moduleName: 'Sayı Sistemleri',
      title: '16’lık (Onaltılık) Sistem',
      type: 'exercise',
      href: '11a-mikrodenetleyici.html?mod=num&step=3',
      topicHint: 'A=10, B=11, C=12, D=13, E=14, F=15. Her 4 bit bir 16’lık rakama karşılık gelir.',
      questions: [
        ['Onaltılık A onluk kaçtır?', ['9', '10', '11'], '10', 'A = 10'],
        ['Onaltılık F onluk kaçtır?', ['15', '16', '14'], '15', 'F = 15'],
        ['Onaltılık 1F onluk kaçtır?', ['15', '31', '32'], '31', '16 + 15 = 31'],
        ['İkilik 1111 onaltılık olarak hangisi?', ['A', 'F', '10'], 'F', '1111 = 15 = F']
      ]
    },
    mikro_num_mix: {
      id: 'mikro_num_mix',
      courseId: 'mikro',
      courseName: 'Mikrodenetleyici',
      moduleName: 'Sayı Sistemleri',
      title: 'Sayı Sistemleri Karışık Alıştırma',
      type: 'exercise',
      href: '11a-mikrodenetleyici.html?mod=num&step=4',
      topicHint: 'Basamak değerlerini (8, 4, 2, 1) ve A–F karşılıklarını (10–15) birlikte düşün.',
      questions: [
        ['Onluk 13 sayısının ikilik karşılığı hangisi?', ['1011', '1101', '1110'], '1101', '8 + 4 + 1 = 13'],
        ['Onaltılık B onluk kaç eder?', ['10', '11', '12'], '11', 'A = 10, B = 11'],
        ['Onluk 15 sayısı onaltılık olarak nasıl yazılır?', ['E', 'F', '10'], 'F', '15 tek rakamla yazılır: F'],
        ['Onaltılık A sayısı ikilik olarak yazılırsa?', ['1010', '1100', '0101'], '1010', 'A = 10 = 8 + 2'],
        ['Onluk 16 sayısı onaltılık olarak nasıl yazılır?', ['F', '10', '16'], '10', '16 = bir tane 16 ve sıfır tane 1'],
        ['Onluk 255 sayısı onaltılık olarak nasıl yazılır?', ['FF', 'F0', 'EE'], 'FF', '255 = 15 × 16 + 15']
      ]
    },
    mikro_num_test: {
      id: 'mikro_num_test',
      courseId: 'mikro',
      courseName: 'Mikrodenetleyici',
      moduleName: 'Sayı Sistemleri',
      title: 'Sayı Sistemleri Konu Testi',
      type: 'test',
      href: '11a-mikrodenetleyici.html?mod=num&step=5',
      topicHint: '2’likte 0-1, 16’lıkta 0-9 ve A-F sembolleri kullanılır; 1 bayt 8 bittir.',
      questions: [
        ['İkilik sistemde hangi rakamlar kullanılır?', ['0 ve 1', '0–7', '0–9'], '0 ve 1', ''],
        ['Onaltılık sistemde kaç farklı sembol vardır?', ['10', '16', '8'], '16', '0–9 ve A–F'],
        ['İkilik 1100 sayısı onluk kaçtır?', ['10', '12', '14'], '12', '8 + 4'],
        ['Onluk 9 sayısının ikilik karşılığı hangisi?', ['1001', '1010', '0110'], '1001', '8 + 1'],
        ['Onaltılık 1F onluk kaçtır?', ['15', '31', '16'], '31', '16 + 15'],
        ['Onaltılık FF onluk kaçtır?', ['255', '256', '150'], '255', '15 × 16 + 15'],
        ['İkilik 11111111 onaltılık olarak hangisi?', ['FF', 'F0', '8F'], 'FF', '1111 = F, iki tane'],
        ['Bir baytta kaç bit vardır?', ['4', '8', '16'], '8', '']
      ]
    },
    mikro_logic_which: {
      id: 'mikro_logic_which',
      courseId: 'mikro',
      courseName: 'Mikrodenetleyici',
      moduleName: 'Lojik Kapılar',
      title: 'Hangi Lojik Kapı?',
      type: 'exercise',
      href: '11a-mikrodenetleyici.html?mod=logic&step=5',
      topicHint: 'İkisi birden → VE, en az biri → VEYA, tersi → DEĞİL, sadece farklıysa → ÖZEL VEYA (XOR).',
      questions: [
        ['Pres makinesi: işçi iki elini birden butonlara basmadan çalışmasın.', K, V, 'İkisi birden gerekiyor.'],
        ['İki odada yangın sensörü var. Hangi odada duman çıkarsa çıksın alarm çalsın.', K, VY, 'Biri yeterli.'],
        ['Buzdolabı kapısı kapalıyken lamba sönsün, açılınca yansın.', K, D, 'Giriş ne ise çıkış tersi.'],
        ['Merdiven otomatiği: alt veya üst kattan tek biri basınca yansın, ikisi aynı yöne basarsa sönsün.', K, X, 'Girişler farklıysa 1, aynıysa 0.'],
        ['Bilgisayar açılsın: fiş takılı olmalı ve düğmeye basılmalı.', K, V, 'İkisi de lazım.'],
        ['Ev zili, iki kapıdan birine basılınca çalıyor.', K, VY, 'Biri yeterli.'],
        ['Hava kararınca sokak lambası yansın.', K, D, 'Karanlık (0) olunca lamba (1) olur.']
      ]
    },
    mikro_logic_chip: {
      id: 'mikro_logic_chip',
      courseId: 'mikro',
      courseName: 'Mikrodenetleyici',
      moduleName: 'Lojik Kapılar',
      title: 'Entegre Seçimi (7408, 7432, 7404, 7486)',
      type: 'exercise',
      href: '11a-mikrodenetleyici.html?mod=logic&step=6',
      topicHint: '7408 (VE), 7432 (VEYA), 7404 (DEĞİL - 6 kapı), 7486 (XOR).',
      questions: [
        ['İki şart birden sağlansın istiyoruz. Hangi entegreyi seçeriz?', ['7408', '7432', '7404', '7486'], '7408', 'VE kapısı 7408’dedir.'],
        ['Şartlardan biri sağlansa yeter. Hangi entegre?', ['7408', '7432', '7404', '7486'], '7432', 'VEYA kapısı 7432’dedir.'],
        ['Sinyali tersine çevirmek istiyoruz. Hangi entegre?', ['7408', '7432', '7404', '7486'], '7404', 'DEĞİL kapısı 7404’tedir.'],
        ['İki giriş farklı olduğunda çıkış 1 olsun istiyoruz. Hangi entegre?', ['7408', '7432', '7404', '7486'], '7486', 'ÖZEL VEYA (XOR) kapısı 7486’dadır.'],
        ['Hangi entegrenin içinde 6 kapı var?', ['7408', '7432', '7404', '7486'], '7404', '7404’te 6 adet DEĞİL kapısı vardır.']
      ]
    },
    mikro_logic_test: {
      id: 'mikro_logic_test',
      courseId: 'mikro',
      courseName: 'Mikrodenetleyici',
      moduleName: 'Lojik Kapılar',
      title: 'Lojik Kapılar Konu Testi',
      type: 'test',
      href: '11a-mikrodenetleyici.html?mod=logic&step=8',
      topicHint: 'Kapı kurallarını ve 74 serisi entegrelerin bacak düzenini hatırla.',
      questions: [
        ['İki girişi de 1 olduğunda çıkış 1 veren kapı hangisi?', K, V, ''],
        ['Girişine 1 verince çıkışı 0 olan kapı hangisi?', K, D, ''],
        ['Girişleri birbirinden farklı olduğunda çıkış 1 veren kapı hangisi?', K, X, ''],
        ['VE işlemi için hangi entegreyi seçeriz?', ['7408', '7432', '7404', '7486'], '7408', ''],
        ['VEYA işlemi için hangi entegreyi seçeriz?', ['7408', '7432', '7404', '7486'], '7432', ''],
        ['ÖZEL VEYA (XOR) işlemi için hangi entegreyi seçeriz?', ['7408', '7432', '7404', '7486'], '7486', ''],
        ['7404 (DEĞİL) entegresinde 1 numaralı bacak giriş ise çıkış kaç numaradır?', ['2', '3', '7'], '2', 'Tek girişli olduğu için 1 giriş, 2 çıkıştır.'],
        ['7408, 7432, 7404 ve 7486’da +5V kaç numaralı bacağa bağlanır?', ['7', '14', '1'], '14', '']
      ]
    },
    mobil_0: {
      id: 'mobil_0',
      courseId: 'mobil',
      courseName: 'Mobil Uygulamalar',
      moduleName: 'Mobil Uygulamalar',
      title: 'Mobil Uygulama Nedir?',
      type: 'exercise',
      href: '11a-mobil.html?topic=0',
      topicHint: 'Mobil uygulamalar telefon ve tabletlerde çalışır; Flutter’da Dart dili kullanılır.',
      questions: [
        ['Mobil uygulama ne için kullanılır?', ['Telefon veya tablette belirli bir işi yapmak için', 'Yalnızca bilgisayar dosyalarını saklamak için', 'İnternet bağlantısını kapatmak için'], 'Telefon veya tablette belirli bir işi yapmak için', 'Mobil uygulama telefon veya tablette çalışan yazılımdır.'],
        ['Flutter uygulamalarında yaygın olarak hangi programlama dili kullanılır?', ['Dart', 'HTML', 'SQL'], 'Dart', 'Flutter geliştirmede Dart dili kullanılır.']
      ]
    },
    mobil_2: {
      id: 'mobil_2',
      courseId: 'mobil',
      courseName: 'Mobil Uygulamalar',
      moduleName: 'Flutter Projesi',
      title: 'Flutter Projesi ve Dosyalar',
      type: 'exercise',
      href: '11a-mobil.html?topic=2',
      topicHint: 'VS Code’da projenin ana klasörü açılır; başlangıç kodu lib/main.dart içindedir.',
      questions: [
        ['VS Code’da Flutter projesini açarken ne seçmelisin?', ['Projenin ana klasörünü', 'Yalnızca main.dart dosyasını', 'Bir ekran görüntüsünü'], 'Projenin ana klasörünü', 'Proje klasörü kaynak kodu ve ayar dosyalarını birlikte içerir.'],
        ['Uygulamanın başlangıç kodu çoğunlukla hangi dosyadadır?', ['lib/main.dart', 'README.png', 'pubspec.jpg'], 'lib/main.dart', 'main.dart uygulamanın başlangıç kodunu içerir.']
      ]
    },
    mobil_3: {
      id: 'mobil_3',
      courseId: 'mobil',
      courseName: 'Mobil Uygulamalar',
      moduleName: 'Dart Temelleri',
      title: 'Dart Veri Türleri ve Yazdırma',
      type: 'exercise',
      href: '11a-mobil.html?topic=3',
      topicHint: 'String metin, int tam sayı, bool doğru/yanlış tutar; konsola yazdırma print() ile yapılır.',
      questions: [
        ['Bir öğrencinin adını saklamak için hangi tür uygundur?', ['String', 'bool', 'double'], 'String', 'Ad metin olduğu için String türü kullanılır.'],
        ['true veya false değerlerini hangi tür saklar?', ['bool', 'int', 'String'], 'bool', 'bool doğru/yanlış değerlerini tutar.'],
        ['Bir değişkenin değerini konsola yazdırmak için hangi komut kullanılır?', ['print()', 'Row()', 'Scaffold()'], 'print()', 'print() değeri konsola yazdırır.']
      ]
    },
    mobil_4: {
      id: 'mobil_4',
      courseId: 'mobil',
      courseName: 'Mobil Uygulamalar',
      moduleName: 'Arayüz ve Widget’lar',
      title: 'Widget Görevleri',
      type: 'exercise',
      href: '11a-mobil.html?topic=4',
      topicHint: 'Column dikey, Row yatay sıralar; Scaffold ekranın standart iskeletini oluşturur.',
      questions: [
        ['Çocuk widget’larını dikey sıralamak için hangisi kullanılır?', ['Column', 'Row', 'Icon'], 'Column', 'Column dikey, Row yatay yerleşim sağlar.'],
        ['Uygulama ekranının standart gövde ve AppBar alanını hangi widget sağlar?', ['Scaffold', 'String', 'print()'], 'Scaffold', 'Scaffold standart Material ekran iskeletidir.']
      ]
    },
    mobil_5: {
      id: 'mobil_5',
      courseId: 'mobil',
      courseName: 'Mobil Uygulamalar',
      moduleName: 'Etkileşim ve Durum',
      title: 'Etkileşim ve Durum Yönetimi',
      type: 'exercise',
      href: '11a-mobil.html?topic=5',
      topicHint: 'Tıklama olayı onPressed özelliğine yazılır; durum değişince ekranı setState() günceller.',
      questions: [
        ['Butona basılınca çalışacak kod hangi özelliğe yazılır?', ['onPressed', 'mainAxisSize', 'fontSize'], 'onPressed', 'onPressed kullanıcı tıklamasına yanıt verir.'],
        ['Değişen bir değerden sonra ekranın yenilenmesini hangi çağrı sağlar?', ['setState()', 'print()', 'Padding()'], 'setState()', 'setState() durum değişikliğini arayüze yansıtır.']
      ]
    },
    mobil_6: {
      id: 'mobil_6',
      courseId: 'mobil',
      courseName: 'Mobil Uygulamalar',
      moduleName: 'Test ve Mini Proje',
      title: 'Test ve Proje Kararları',
      type: 'exercise',
      href: '11a-mobil.html?topic=6',
      topicHint: 'Hata mesajındaki dosya ve satırı incelemek, arayüzü cihaz/emülatörde test etmek önemlidir.',
      questions: [
        ['Uygulama farklı ekran boyutlarında taşarsa ne yapmalısın?', ['Arayüzü emülatör veya cihazda kontrol edip düzenlemelisin', 'Hata mesajlarını görmezden gelmelisin', 'Uygulamayı kaydetmeden kapatmalısın'], 'Arayüzü emülatör veya cihazda kontrol edip düzenlemelisin', 'Farklı ekranlarda test etmek taşma ve okunabilirlik sorunlarını gösterir.'],
        ['Bir hata mesajı aldığında en uygun ilk adım hangisidir?', ['Mesajdaki dosya ve satırı incelemek', 'Bütün proje dosyalarını silmek', 'Dosya uzantılarını rastgele değiştirmek'], 'Mesajdaki dosya ve satırı incelemek', 'Hata mesajı sorunun bulunduğu yeri anlamaya yardımcı olur.']
      ]
    },
    grafik_0: {
      id: 'grafik_0',
      courseId: 'grafik',
      courseName: 'Grafik ve Canlandırma',
      moduleName: 'Bilgisayarın Temelleri',
      title: 'Donanım ve Yazılımı Ayırt Et',
      type: 'exercise',
      href: '11a-grafik.html?topic=0',
      topicHint: 'RAM geçicidir, uygulama yazılımları belirli işler yapar, kaydetme kısayolu Ctrl+S’tir.',
      questions: [
        ['Bilgisayar kapanınca geçici çalışma alanındaki bilgiler hangi parçada silinir?', ['RAM', 'USB bellek', 'Bulut depolama'], 'RAM', 'RAM geçici bellektir.'],
        ['Aşağıdakilerden hangisi bir uygulama yazılımıdır?', ['Photoshop', 'Güç kaynağı', 'Anakart'], 'Photoshop', 'Photoshop belirli bir iş için kullanılan yazılımdır.'],
        ['Çalışmanı kaydetmek için hangi kısayolu kullanırsın?', ['Ctrl + S', 'Ctrl + P', 'Ctrl + A'], 'Ctrl + S', 'Düzenli kaydetmek çalışmanı korur.']
      ]
    },
    grafik_1: {
      id: 'grafik_1',
      courseId: 'grafik',
      courseName: 'Grafik ve Canlandırma',
      moduleName: 'Diskler ve Dosya Gezgini',
      title: 'Dosya Yolunu Oku',
      type: 'exercise',
      href: '11a-grafik.html?topic=1',
      prompt: '<p>Aşağıdaki yolu incele:</p><code class="path">C:\\Users\\sena\\Belgeler\\grafik_projeler\\calismalar\\afis_v1.psd</code>',
      topicHint: 'Dosya yolu soldan sağa sürücü → klasörler → dosya adı ve uzantısı şeklinde okunur.',
      questions: [
        ['Dosya hangi diskte bulunuyor?', ['C:', 'D:', 'USB'], 'C:', 'Yol C: sürücüsüyle başlıyor.'],
        ['Dosyanın adı ve uzantısı hangisidir?', ['afis_v1.psd', 'calismalar', 'grafik_projeler'], 'afis_v1.psd', 'Dosya yolu dosya adı ve uzantısıyla biter.'],
        ['Dosyanın içinde bulunduğu klasör hangisidir?', ['calismalar', 'Belgeler', 'Users'], 'calismalar', 'Dosya adından hemen önceki klasör calismalar.']
      ]
    },
    grafik_2: {
      id: 'grafik_2',
      courseId: 'grafik',
      courseName: 'Grafik ve Canlandırma',
      moduleName: 'Dosya ve Klasörler',
      title: 'Uzantı ve Dosya Adı',
      type: 'exercise',
      href: '11a-grafik.html?topic=2',
      topicHint: 'PNG saydamlığı destekler; dosya adlarında küçük harf ve alt çizgi tercih edilir.',
      questions: [
        ['Saydam arka planı destekleyebilen görsel uzantısı hangisidir?', ['.png', '.jpg', '.mp4'], '.png', 'PNG saydamlığı destekleyebilir.'],
        ['“Yeni Afiş Çalışması.psd” için uygun bir ad hangisidir?', ['yeni_afis_calismasi.psd', 'Yeni Afiş Çalışması.psd', 'yeni afis son.psd'], 'yeni_afis_calismasi.psd', 'Küçük harf, alt çizgi ve Türkçe karakter içermeyen ad tercih edilir.'],
        ['Bir JPG dosyasını gerçekten Photoshop çalışma dosyası yapmak için ne yapmalısın?', ['Photoshop ile açıp Farklı Kaydet kullanmak', 'Dosya adının sonuna .psd yazmak', 'Dosyayı başka klasöre taşımak'], 'Photoshop ile açıp Farklı Kaydet kullanmak', 'Uzantıyı değiştirmek dosyanın biçimini dönüştürmez.']
      ]
    },
    grafik_3: {
      id: 'grafik_3',
      courseId: 'grafik',
      courseName: 'Grafik ve Canlandırma',
      moduleName: 'İndirme ve Güvenlik',
      title: 'Güvenli İndirme ve ZIP Dosyası',
      type: 'exercise',
      href: '11a-grafik.html?topic=3',
      topicHint: 'Görsel izinlerini kontrol et, ZIP dosyalarını önce ayıkla ve indirme listesini kullan.',
      questions: [
        ['İndirdiğin bir görselin kullanım iznini ve kaynağını nasıl ele almalısın?', ['İzin koşullarını kontrol edip kaynağını yazmalısın', 'Kaynağı gizlemelisin', 'İnternetteki tüm görselleri serbest saymalısın'], 'İzin koşullarını kontrol edip kaynağını yazmalısın', 'Görsellerin kullanım koşullarını kontrol et ve kaynağını belirt.'],
        ['ZIP arşiviyle çalışmaya başlamadan önce ne yapmalısın?', ['Tümünü ayıkla', 'Uzantıyı .psd yap', 'Arşivi sil'], 'Tümünü ayıkla', 'Önce arşivden çıkar, sonra ayıklanan dosyalarla çalış.'],
        ['İndirdiğin dosyayı tarayıcıdan hızlıca bulmanın yolu nedir?', ['İndirme listesinden Klasörde göster seçmek', 'Görev Yöneticisi’ni açmak', 'Dosya adını .png yapmak'], 'İndirme listesinden Klasörde göster seçmek', 'Tarayıcıdaki indirme listesi dosyanın konumunu açabilir.']
      ]
    },
    grafik_5: {
      id: 'grafik_5',
      courseId: 'grafik',
      courseName: 'Grafik ve Canlandırma',
      moduleName: 'Sorun Çözme ve Tekrar',
      title: 'Soruna Uygun Çözümü Seç',
      type: 'exercise',
      href: '11a-grafik.html?topic=5',
      topicHint: 'Donan program için Görev Yöneticisi, silinen dosya için Geri Dönüşüm Kutusu ve düzenli yedekleme.',
      questions: [
        ['Yanıt vermeyen bir programı kapatmak için hangi aracı kullanabilirsin?', ['Görev Yöneticisi', 'Paint', 'PowerPoint'], 'Görev Yöneticisi', 'Ctrl + Shift + Esc ile açabilirsin.'],
        ['Yanlışlıkla sildiğin bir dosyayı ilk olarak nerede ararsın?', ['Geri Dönüşüm Kutusu', 'Ayarlar', 'Görev çubuğu'], 'Geri Dönüşüm Kutusu', 'Kutuda dosyaya sağ tıklayıp geri yükleyebilirsin.'],
        ['Bir dosya açılmıyorsa ilk olarak neyi kontrol etmelisin?', ['Uzantısını ve uygun programı', 'Ekran parlaklığını', 'Masaüstü duvar kâğıdını'], 'Uzantısını ve uygun programı', 'Dosya türüne uygun bir uygulama gerekir.'],
        ['Okul bilgisayarında çalışmanı korumak için ne yapmalısın?', ['USB belleğe veya buluta yedeklemelisin', 'Yalnızca masaüstüne kaydetmelisin', 'Dosyanın uzantısını silmelisin'], 'USB belleğe veya buluta yedeklemelisin', 'Okul bilgisayarındaki yerel dosyalar silinebilir.']
      ]
    }
  };

  global.BILISIM_QUESTIONS = {
    SETS,
    LIST: Object.values(SETS),
    getAllQuestions: function (courseFilter) {
      const out = [];
      Object.values(SETS).forEach(set => {
        if (courseFilter && courseFilter !== 'all' && set.courseId !== courseFilter) return;
        set.questions.forEach((q, idx) => {
          out.push({
            uid: `${set.id}:${idx}`,
            setId: set.id,
            courseId: set.courseId,
            courseName: set.courseName,
            moduleName: set.moduleName,
            prompt: set.prompt || '',
            topicHint: set.topicHint || '',
            data: q
          });
        });
      });
      return out;
    }
  };
})(window);
