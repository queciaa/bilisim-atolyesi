(function () {
  const $ = (selector, element = document) => element.querySelector(selector);
  const Store = window.BilisimStore;
  const UI = window.BilisimUI;
  const SETS = window.BILISIM_QUESTIONS.SETS;
  const make = UI.make;

  const topics = [
    /* ======================================================================
       BÖLÜM 1 — DOSYA OLUŞTURMA VE UZANTILAR
       ====================================================================== */
    {
      t: 'Dosya & Uzantılar',
      h: 'Bölüm 1 — Dosya Oluşturma ve Uzantılar',
      p: 'Proje klasörü açma, .html ve .css uzantıları ile web dosya adlandırma kuralları.',
      content: `<h3>1. Proje klasörü açma</h3>
        <p>Bir web sitesi tek bir dosyadan oluşmaz; sayfalar, stiller ve görseller birlikte çalışır. Bu yüzden çalışmaya başlamadan önce proje için ayrı bir klasör aç:</p>
        <ol>
          <li>Bilgisayarında <code>web_projem</code> adında yeni bir klasör oluştur.</li>
          <li>VS Code’u açıp <b>Dosya → Klasör Aç</b> seçeneğiyle bu klasörü aç.</li>
          <li>Yeni dosya simgesine tıklayarak HTML ve CSS dosyalarını bu klasörün içine kaydet.</li>
        </ol>

        <h3>2. Temel web dosya uzantıları</h3>
        <div class="info-grid">
          <div><b>.html</b><br>Web sayfasının iskeletini ve içeriğini (başlık, metin, görsel, tablo, form) tutar. Ana sayfa genelde <code>index.html</code> olarak adlandırılır.</div>
          <div><b>.css</b><br>Sayfanın görsel stilini (renk, yazı tipi, boyut, kenarlık) belirler. Örnek: <code>stil.css</code>.</div>
        </div>

        <h3>3. Dosya adlandırma kuralları</h3>
        <div class="web-callout">
          <strong>Altın Kural:</strong> Dosya ve klasör adlarında <b>Türkçe karakter</b> (<code>ç, ğ, ı, İ, ö, ş, ü</code>) ve <b>boşluk</b> kullanma. Küçük harf kullan; kelimeleri ayırmak için tire (<code>-</code>) veya alt çizgi (<code>_</code>) tercih et.
        </div>
        <table>
          <tr><th>Yanlış Ad</th><th>Doğru Ad</th><th>Neden?</th></tr>
          <tr><td><span class="bad-chip">Sipariş Sayfası.html</span></td><td><span class="good-chip">siparis-sayfasi.html</span></td><td>Türkçe karakter (ş, ı) ve boşluk içeriyor.</td></tr>
          <tr><td><span class="bad-chip">İletişim.HTML</span></td><td><span class="good-chip">iletisim.html</span></td><td>Büyük harf ve Türkçe harf sunucuda sorun çıkarabilir.</td></tr>
          <tr><td><span class="bad-chip">ana stil.css</span></td><td><span class="good-chip">stil.css</span></td><td>Boşluk yerine tek kelime veya tire/alt çizgi kullan.</td></tr>
          <tr><td><span class="bad-chip">urunler.html.txt</span></td><td><span class="good-chip">urunler.html</span></td><td>Çift uzantı olursa tarayıcı sayfa yerine düz metin görür.</td></tr>
        </table>`,
      quizTitle: 'Çalışma: Uzantı ve adlandırma kuralları',
      setKey: 'web_0',
      activity: 'Uygulama: İlk web proje klasörünü hazırla',
      tasks: [
        'Bilgisayarımda Türkçe karakter ve boşluk olmadan web_projem klasörü açtım.',
        'VS Code içinde bu klasörü açıp index.html ve stil.css dosyalarını oluşturdum.',
        'Dosya uzantılarının .txt olmadan doğru şekilde .html ve .css olduğunu kontrol ettim.'
      ]
    },

    /* ======================================================================
       BÖLÜM 2 — METİN & MEDYA (HTML5 GENEL TEKRAR)
       ====================================================================== */
    {
      t: 'Metin & Medya',
      h: 'Bölüm 2 — Metin & Medya (HTML5 Genel Tekrar)',
      p: 'Başlıklar, paragraflar, metin biçimlendirme ve görsel, video, ses etiketleri.',
      content: `<h3>1. Metin ve başlık etiketleri</h3>
        <table>
          <tr><th>Etiket</th><th>Görevi</th></tr>
          <tr><td><code>&lt;h1&gt; ... &lt;h6&gt;</code></td><td>Başlık etiketleri. <code>&lt;h1&gt;</code> en büyük ana başlık, <code>&lt;h6&gt;</code> en küçük alt başlıktır.</td></tr>
          <tr><td><code>&lt;p&gt; ... &lt;/p&gt;</code></td><td>Paragraf oluşturur.</td></tr>
          <tr><td><code>&lt;strong&gt; ... &lt;/strong&gt;</code></td><td>Önemli metni <strong>kalın</strong> gösterir.</td></tr>
          <tr><td><code>&lt;i&gt; ... &lt;/i&gt;</code></td><td>Metni <i>eğik (italik)</i> gösterir.</td></tr>
          <tr><td><code>&lt;br&gt;</code></td><td>Tek satır aşağı indirir (kapanış etiketi yoktur).</td></tr>
          <tr><td><code>&lt;hr&gt;</code></td><td>Bölümleri ayırmak için yatay çizgi çizer (kapanış etiketi yoktur).</td></tr>
        </table>
        <pre><code>&lt;h1&gt;Bilişim Atölyesi&lt;/h1&gt;
&lt;h2&gt;HTML5 Metin Tekrarı&lt;/h2&gt;
&lt;p&gt;Web sayfalarında &lt;strong&gt;temiz kod&lt;/strong&gt; yazmak &lt;i&gt;çok önemlidir&lt;/i&gt;.&lt;br&gt;Yeni satırdan devam edebiliriz.&lt;/p&gt;
&lt;hr&gt;</code></pre>

        <h3>2. Görsel ekleme: &lt;img&gt;</h3>
        <p><code>&lt;img&gt;</code> etiketi kapanış etiketi olmadan kullanılır. En temel 3 niteliği şunlardır:</p>
        <ul>
          <li><code>src</code>: Görsel dosyasının yolu (ör. <code>pide.jpg</code>).</li>
          <li><code>alt</code>: Görsel yüklenemezse veya ekran okuyucu kullanılırsa okunacak alternatif metin.</li>
          <li><code>width</code>: Görselin piksel cinsinden genişliği.</li>
        </ul>
        <pre><code>&lt;img src="pide.jpg" alt="Taş fırından çıkan sıcak kaşarlı pide" width="320"&gt;</code></pre>

        <h3>3. Video ve ses ekleme: &lt;video&gt; ve &lt;audio&gt;</h3>
        <p>HTML5 ile video ve ses dosyaları ek bir eklenti gerekmeden doğrudan tarayıcıda oynatılır. Dosya kaynağı içteki <code>&lt;source&gt;</code> etiketiyle verilir:</p>
        <ul>
          <li><code>&lt;video&gt;</code>: <code>controls</code> (oynat/duraklat çubuğu), <code>muted</code> (sessiz başlama), <code>width</code> ve <code>height</code> nitelikleri.</li>
          <li><code>&lt;audio&gt;</code>: <code>controls</code> (oynatma denetimleri) ve <code>loop</code> (bitince başa sarıp sürekli çalma) nitelikleri.</li>
        </ul>
        <pre><code>&lt;video controls muted width="400" height="240"&gt;
  &lt;source src="tanitim.mp4" type="video/mp4"&gt;
  Tarayıcınız video etiketini desteklemiyor.
&lt;/video&gt;

&lt;audio controls loop&gt;
  &lt;source src="fon-muzigi.mp3" type="audio/mpeg"&gt;
  Tarayıcınız ses etiketini desteklemiyor.
&lt;/audio&gt;</code></pre>`,
      quizTitle: 'Çalışma: Metin ve medya etiketlerini pekiştir',
      setKey: 'web_1',
      activity: 'Uygulama: Metin ve medya bloğu yaz',
      tasks: [
        'Sayfama h1, h2, p, strong, i, br ve hr etiketleriyle bir tanıtım bölümü yazdım.',
        'src, alt ve width niteliklerini doldurarak bir img etiketi ekledim.',
        'controls ve muted içeren bir video etiketi ile controls ve loop içeren bir audio etiketi yazdım.'
      ]
    },

    /* ======================================================================
       BÖLÜM 3 — LİSTELER VE BAĞLANTILAR
       ====================================================================== */
    {
      t: 'Listeler & Linkler',
      h: 'Bölüm 3 — Listeler ve Bağlantılar',
      p: 'Sırasız/sıralı listeler (ul, ol, li) ve tüm bağlantı türleri (a etiketi).',
      content: `<h3>1. Listeler: &lt;ul&gt;, &lt;ol&gt; ve &lt;li&gt;</h3>
        <p>Her liste maddesi <code>&lt;li&gt;...&lt;/li&gt;</code> içine yazılır. Sırasız listeler <code>&lt;ul&gt;</code>, sıralı listeler <code>&lt;ol&gt;</code> ile oluşturulur.</p>
        <div class="info-grid">
          <div><b>&lt;ul type="circle"&gt;</b><br>Madde işaretlerini içi boş daire (çember) şeklinde gösterir.</div>
          <div><b>&lt;ol type="a" start="3"&gt;</b><br>Küçük harflerle sıralar ve 3. harf olan <code>c</code>’den başlatır (c, d, e...).</div>
          <div><b>&lt;ol type="i"&gt;</b><br>Küçük Romen rakamlarıyla sıralar (i, ii, iii, iv...).</div>
          <div><b>&lt;li&gt;...&lt;/li&gt;</b><br>Hem <code>&lt;ul&gt;</code> hem <code>&lt;ol&gt;</code> içindeki her bir maddeyi tanımlar.</div>
        </div>
        <pre><code>&lt;h3&gt;İçecekler&lt;/h3&gt;
&lt;ul type="circle"&gt;
  &lt;li&gt;Ayran&lt;/li&gt;
  &lt;li&gt;Şalgam&lt;/li&gt;
  &lt;li&gt;Limonata&lt;/li&gt;
&lt;/ul&gt;

&lt;h3&gt;c’den Başlayan Sıralı Liste&lt;/h3&gt;
&lt;ol type="a" start="3"&gt;
  &lt;li&gt;Hamuru aç&lt;/li&gt;
  &lt;li&gt;İç harcı ekle&lt;/li&gt;
  &lt;li&gt;Taş fırında pişir&lt;/li&gt;
&lt;/ol&gt;

&lt;h3&gt;Romen Rakamlı Liste&lt;/h3&gt;
&lt;ol type="i"&gt;
  &lt;li&gt;Başlangıç&lt;/li&gt;
  &lt;li&gt;Ana Yemek&lt;/li&gt;
  &lt;li&gt;Tatlı&lt;/li&gt;
&lt;/ol&gt;</code></pre>

        <h3>2. Bağlantılar (Linkler): &lt;a&gt;</h3>
        <p>Bağlantı adresi her zaman <code>href</code> niteliğine yazılır. Farklı link türleri:</p>
        <table>
          <tr><th>Link Türü</th><th>Örnek Kod</th><th>Açıklama</th></tr>
          <tr><td>Dış sayfa (yeni sekme + ipucu)</td><td><code>&lt;a href="https://meb.gov.tr" target="_blank" title="MEB Sitesi"&gt;MEB&lt;/a&gt;</code></td><td><code>target="_blank"</code> yeni sekmede açar, <code>title</code> fare gelince ipucu gösterir.</td></tr>
          <tr><td>Yerel dosya</td><td><code>&lt;a href="yeni.html"&gt;Yeni Sayfa&lt;/a&gt;</code></td><td>Aynı klasördeki başka bir HTML dosyasına gider.</td></tr>
          <tr><td>Sayfa içi bağlantı</td><td><code>&lt;a href="#iletisim"&gt;İletişime Git&lt;/a&gt;</code></td><td>Sayfadaki <code>id="iletisim"</code> olan bölüme kaydırır.</td></tr>
          <tr><td>E-posta linki</td><td><code>&lt;a href="mailto:bilgi@ornek.com"&gt;E-posta Gönder&lt;/a&gt;</code></td><td>Varsayılan e-posta uygulamasını açar.</td></tr>
          <tr><td>Telefon linki</td><td><code>&lt;a href="tel:+905551112233"&gt;Bizi Ara&lt;/a&gt;</code></td><td>Telefonda arama ekranını açar.</td></tr>
          <tr><td>Resimli link</td><td><code>&lt;a href="yeni.html"&gt;&lt;img src="logo.png" alt="Logo" width="80"&gt;&lt;/a&gt;</code></td><td>Görsele tıklandığında belirtilen sayfaya gider.</td></tr>
        </table>
        <pre><code>&lt;!-- Sayfa içi hedef bölüm --&gt;
&lt;h2 id="iletisim"&gt;İletişim&lt;/h2&gt;
&lt;p&gt;
  &lt;a href="mailto:siparis@tasfirin.com"&gt;E-posta Gönder&lt;/a&gt; |
  &lt;a href="tel:+902120000000"&gt;Telefonla Ara&lt;/a&gt;
&lt;/p&gt;</code></pre>`,
      quizTitle: 'Çalışma: Listeler ve bağlantılar',
      setKey: 'web_2',
      activity: 'Uygulama: Menü listesi ve bağlantılar oluştur',
      tasks: [
        'type="circle" kullanan bir ul listesi ile type="a" start="3" ve type="i" kullanan ol listeleri yazdım.',
        'target="_blank" ve title içeren bir dış bağlantı ile yerel yeni.html bağlantısı ekledim.',
        'mailto:, tel:, sayfa içi #id ve resimli link örneklerini HTML sayfamda test ettim.'
      ]
    },

    /* ======================================================================
       BÖLÜM 4 — TABLOLAR VE IFRAME
       ====================================================================== */
    {
      t: 'Tablolar & Iframe',
      h: 'Bölüm 4 — Tablolar ve Iframe',
      p: 'Düz HTML tablolar (table, tr, th, td, rowspan, colspan) ve iframe ile sayfa/video gömme.',
      content: `<h3>1. HTML Tablo yapısı ve hücre birleştirme</h3>
        <ul>
          <li><code>&lt;table border="1" cellpadding="8"&gt;</code>: Tablo kenarlığı (<code>border</code>) ve hücre içi boşluk (<code>cellpadding</code>).</li>
          <li><code>&lt;tr&gt;</code>: Tablo satırı oluşturur.</li>
          <li><code>&lt;th&gt;</code>: Kalın başlık hücresi oluşturur.</li>
          <li><code>&lt;td&gt;</code>: Normal veri hücresi oluşturur; <code>align="center"</code> veya <code>align="right"</code> ile hizalanabilir.</li>
          <li><code>rowspan</code>: <strong>Alt alta satırları</strong> dikey birleştirir. <code>colspan</code>: <strong>Yan yana sütunları</strong> yatay birleştirir.</li>
        </ul>
        <pre><code>&lt;table border="1" cellpadding="8"&gt;
  &lt;tr&gt;
    &lt;th&gt;Kategori&lt;/th&gt;
    &lt;th&gt;Ürün&lt;/th&gt;
    &lt;th&gt;Fiyat&lt;/th&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td rowspan="2" align="center"&gt;Pideler&lt;/td&gt;
    &lt;td&gt;Kaşarlı Pide&lt;/td&gt;
    &lt;td align="right"&gt;160 TL&lt;/td&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;Kıymalı Pide&lt;/td&gt;
    &lt;td align="right"&gt;180 TL&lt;/td&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td colspan="3" align="center"&gt;Tüm fiyatlara KDV dahildir.&lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;</code></pre>

        <div class="web-preview">
          <div class="web-preview-label">Örnek Tablo Görünümü (rowspan + colspan)</div>
          <table>
            <tr><th>Kategori</th><th>Ürün</th><th>Fiyat</th></tr>
            <tr>
              <td rowspan="2" style="text-align:center;vertical-align:middle;font-weight:700;background:var(--bg)">Pideler<br><small class="mut">(rowspan="2")</small></td>
              <td>Kaşarlı Pide</td>
              <td style="text-align:right">160 TL</td>
            </tr>
            <tr>
              <td>Kıymalı Pide</td>
              <td style="text-align:right">180 TL</td>
            </tr>
            <tr>
              <td colspan="3" style="text-align:center;background:var(--pri-soft);font-weight:700">Tüm fiyatlara KDV dahildir. <small>(colspan="3")</small></td>
            </tr>
          </table>
        </div>

        <h3>2. Iframe kullanımı</h3>
        <p><code>&lt;iframe&gt;</code>, mevcut HTML sayfasının içine başka bir web sayfası veya video penceresi gömmek için kullanılır:</p>
        <ul>
          <li><b>Sayfa gömme:</b> <code>src</code> niteliğine gömülecek sayfanın adresi yazılır.</li>
          <li><b>YouTube videosu gömme:</b> YouTube’un <i>Paylaş → Yerleştir (Embed)</i> adresine <code>allowfullscreen</code> eklenir.</li>
          <li><b>Linki iframe içinde açma:</b> Bağlantıdaki <code>target="cerceve"</code> değeri, iframe’in <code>name="cerceve"</code> değeriyle eşleşmelidir.</li>
        </ul>
        <pre><code>&lt;!-- 1. Başka bir sayfayı gömme --&gt;
&lt;iframe src="yeni.html" width="400" height="220"&gt;&lt;/iframe&gt;

&lt;!-- 2. YouTube videosu gömme --&gt;
&lt;iframe width="420" height="236"
  src="https://www.youtube.com/embed/VIDEO_KODU"
  title="HTML5 Ders Videosu"
  allowfullscreen&gt;
&lt;/iframe&gt;

&lt;!-- 3. Bağlantıyı belirli iframe içinde açma --&gt;
&lt;p&gt;
  &lt;a href="hakkimizda.html" target="cerceve"&gt;Hakkımızda&lt;/a&gt; |
  &lt;a href="iletisim.html" target="cerceve"&gt;İletişim&lt;/a&gt;
&lt;/p&gt;
&lt;iframe name="cerceve" src="hakkimizda.html" width="420" height="240"&gt;&lt;/iframe&gt;</code></pre>`,
      quizTitle: 'Çalışma: Tablo ve iframe soruları',
      setKey: 'web_3',
      activity: 'Uygulama: Hücre birleştirmeli tablo ve iframe ekle',
      tasks: [
        'table, tr, th, td, rowspan ve colspan kullanarak düz bir HTML tablosu oluşturdum.',
        'border, cellpadding ve align niteliklerini tablomda denedim.',
        'a target="cerceve" ve iframe name="cerceve" bağlantısını çalışan bir örnekte test ettim.'
      ]
    },

    /* ======================================================================
       BÖLÜM 5 — FORM ELEMANLARI (SADE HALİ)
       ====================================================================== */
    {
      t: 'Form Elemanları',
      h: 'Bölüm 5 — Form Elemanları (Sade Hali)',
      p: 'for ve id kullanmadan düz label, text, password, iki ayrı radio grubu, checkbox, select, textarea ve button.',
      content: `<div class="web-callout info">
          <strong>Sade Kullanım Kuralı:</strong> Bu bölümde <code>for</code> ve <code>id</code> niteliklerini <b>hiç kullanmıyoruz</b>. Etiketler için düz <code>&lt;label&gt;</code>, tekli seçim grupları için sadece <code>name</code> niteliği yeterlidir.
        </div>

        <h3>1. Temel form elemanları</h3>
        <table>
          <tr><th>Eleman</th><th>Görevi</th></tr>
          <tr><td><code>&lt;label&gt;...&lt;/label&gt;</code></td><td>Form alanının ne için olduğunu gösteren düz metin etiketi.</td></tr>
          <tr><td><code>&lt;input type="text"&gt;</code></td><td>Tek satırlık metin kutusu (Ad Soyad, Telefon vb.).</td></tr>
          <tr><td><code>&lt;input type="password"&gt;</code></td><td>Yazılan karakterleri gizleyen şifre kutusu.</td></tr>
          <tr><td><code>&lt;input type="radio" name="..."&gt;</code></td><td>Aynı <code>name</code> grubundaki seçeneklerden <b>yalnızca birini</b> seçtirir.</td></tr>
          <tr><td><code>&lt;input type="checkbox"&gt;</code></td><td>Birden fazla seçeneğin aynı anda işaretlenmesini sağlar.</td></tr>
          <tr><td><code>&lt;select&gt;</code> / <code>&lt;option&gt;</code></td><td>Açılır liste (dropdown) oluşturur.</td></tr>
          <tr><td><code>&lt;textarea rows="3" cols="25"&gt;</code></td><td>Çok satırlı metin alanı (adres, sipariş notu vb.).</td></tr>
          <tr><td><code>&lt;button&gt;...&lt;/button&gt;</code></td><td>Formu göndermek veya işlem başlatmak için buton.</td></tr>
        </table>

        <h3>2. Radio butonlarında 2 ayrı grup kuralı</h3>
        <p>Bir formda hem <b>Hamur Tipi</b> hem de <b>Ödeme Yöntemi</b> seçilecekse iki grubun <code>name</code> değerleri <b>farklı</b> olmalıdır:</p>
        <ul>
          <li>Hamur grubu: tüm seçeneklerde <code>name="hamur"</code></li>
          <li>Ödeme grubu: tüm seçeneklerde <code>name="odeme"</code></li>
        </ul>
        <p>Böylece öğrenci hem hamur tipinden 1 tane hem ödeme yönteminden 1 tane bağımsız olarak seçebilir.</p>

        <h3>3. Sade form kod örneği</h3>
        <pre><code>&lt;form&gt;
  &lt;p&gt;
    &lt;label&gt;Ad Soyad:&lt;/label&gt;&lt;br&gt;
    &lt;input type="text"&gt;
  &lt;/p&gt;

  &lt;p&gt;
    &lt;label&gt;Üye Şifresi:&lt;/label&gt;&lt;br&gt;
    &lt;input type="password"&gt;
  &lt;/p&gt;

  &lt;p&gt;
    &lt;label&gt;Hamur Tipi:&lt;/label&gt;&lt;br&gt;
    &lt;label&gt;&lt;input type="radio" name="hamur"&gt; İnce Hamur&lt;/label&gt;
    &lt;label&gt;&lt;input type="radio" name="hamur"&gt; Normal Hamur&lt;/label&gt;
    &lt;label&gt;&lt;input type="radio" name="hamur"&gt; Tam Buğday&lt;/label&gt;
  &lt;/p&gt;

  &lt;p&gt;
    &lt;label&gt;Ödeme Yöntemi:&lt;/label&gt;&lt;br&gt;
    &lt;label&gt;&lt;input type="radio" name="odeme"&gt; Kapıda Nakit&lt;/label&gt;
    &lt;label&gt;&lt;input type="radio" name="odeme"&gt; Kapıda Kart&lt;/label&gt;
    &lt;label&gt;&lt;input type="radio" name="odeme"&gt; Online Ödeme&lt;/label&gt;
  &lt;/p&gt;

  &lt;p&gt;
    &lt;label&gt;Ek Malzemeler:&lt;/label&gt;&lt;br&gt;
    &lt;label&gt;&lt;input type="checkbox"&gt; Ekstra Kaşar&lt;/label&gt;
    &lt;label&gt;&lt;input type="checkbox"&gt; Acı Biber&lt;/label&gt;
    &lt;label&gt;&lt;input type="checkbox"&gt; Tereyağı&lt;/label&gt;
  &lt;/p&gt;

  &lt;p&gt;
    &lt;label&gt;İçecek Seçimi:&lt;/label&gt;&lt;br&gt;
    &lt;select&gt;
      &lt;option&gt;Ayran&lt;/option&gt;
      &lt;option&gt;Şalgam&lt;/option&gt;
      &lt;option&gt;Limonata&lt;/option&gt;
    &lt;/select&gt;
  &lt;/p&gt;

  &lt;p&gt;
    &lt;label&gt;Adres / Sipariş Notu:&lt;/label&gt;&lt;br&gt;
    &lt;textarea rows="3" cols="25"&gt;&lt;/textarea&gt;
  &lt;/p&gt;

  &lt;button&gt;Siparişi Gönder&lt;/button&gt;
&lt;/form&gt;</code></pre>

        <div class="web-preview">
          <div class="web-preview-label">Canlı Önizleme (Dene — for ve id olmadan)</div>
          <form class="web-demo-form" onsubmit="event.preventDefault()">
            <div class="web-demo-row">
              <label>Ad Soyad:</label>
              <input type="text" placeholder="Örn: Ali Yılmaz">
            </div>
            <div class="web-demo-row">
              <label>Üye Şifresi:</label>
              <input type="password" placeholder="••••••">
            </div>
            <div class="web-demo-row">
              <label>Hamur Tipi (Grup 1 — name="hamur"):</label>
              <div class="web-demo-inline">
                <label><input type="radio" name="demo_hamur"> İnce Hamur</label>
                <label><input type="radio" name="demo_hamur"> Normal Hamur</label>
                <label><input type="radio" name="demo_hamur"> Tam Buğday</label>
              </div>
            </div>
            <div class="web-demo-row">
              <label>Ödeme Yöntemi (Grup 2 — name="odeme"):</label>
              <div class="web-demo-inline">
                <label><input type="radio" name="demo_odeme"> Kapıda Nakit</label>
                <label><input type="radio" name="demo_odeme"> Kapıda Kart</label>
                <label><input type="radio" name="demo_odeme"> Online Ödeme</label>
              </div>
            </div>
            <div class="web-demo-row">
              <label>Ek Malzemeler:</label>
              <div class="web-demo-inline">
                <label><input type="checkbox"> Ekstra Kaşar</label>
                <label><input type="checkbox"> Acı Biber</label>
                <label><input type="checkbox"> Tereyağı</label>
              </div>
            </div>
            <div class="web-demo-row">
              <label>İçecek Seçimi:</label>
              <select>
                <option>Ayran</option>
                <option>Şalgam</option>
                <option>Limonata</option>
              </select>
            </div>
            <div class="web-demo-row">
              <label>Adres / Sipariş Notu:</label>
              <textarea rows="3" cols="25" placeholder="Zili çalınız..."></textarea>
            </div>
            <button type="submit">Siparişi Gönder</button>
          </form>
        </div>`,
      quizTitle: 'Çalışma: Sade form elemanlarını pekiştir',
      setKey: 'web_4',
      activity: 'Uygulama: Kendi sade formunu kodla',
      tasks: [
        'for ve id kullanmadan düz label, input type="text" ve input type="password" yazdım.',
        'name="hamur" ve name="odeme" olmak üzere iki ayrı radio grubunun bağımsız çalıştığını tarayıcıda denedim.',
        'checkbox, select/option, textarea rows="3" cols="25" ve button elemanlarını formuma ekledim.'
      ]
    },

    /* ======================================================================
       BÖLÜM 6 — ETKİNLİK 1 (5 HATAYI BUL)
       ====================================================================== */
    {
      t: 'Etkinlik 1: 5 Hata',
      h: 'Bölüm 6 — Etkinlik 1: 5 Hatayı Bul',
      p: 'Aşağıdaki kısa HTML kodunu dikkatlice incele, 5 hatayı kendin bul ve ardından cevap anahtarını aç.',
      content: `<h3>Görev: Kodun içindeki 5 HTML hatasını bul!</h3>
        <p>Aşağıdaki kod parçasında tam <b>5 adet</b> yazım/etiket hatası gizli. Cevap anahtarını açmadan önce satır satır inceleyip defterine not al:</p>

        <pre><code>1 | &lt;h1&gt;Taş Fırın Menüsü&lt;/h2&gt;
2 |
3 | &lt;ul type="circle"&gt;
4 |   &lt;li&gt;Lahmacun&lt;/li&gt;
5 |   &lt;li&gt;Kaşarlı Pide
6 | &lt;/ul&gt;
7 |
8 | &lt;img href="pide.jpg" alt="Sıcak Pide" width="240"&gt;
9 |
10| &lt;p&gt;&lt;a src="siparis.html"&gt;Sipariş Sayfasına Git&lt;/a&gt;&lt;/p&gt;
11|
12| &lt;table border="1"&gt;
13|   &lt;tr&gt;
14|     &lt;td&gt;Ayran&lt;/td&gt;
15|     &lt;td&gt;35 TL&lt;/td&gt;
16| &lt;/table&gt;</code></pre>

        <details class="answer-key">
          <summary>🔑 Gizli Cevap Anahtarı (5 Hatayı Göster)</summary>
          <div class="answer-key-body">
            <ol>
              <li><b>Satır 1 — Hatalı kapanış etiketi:</b> <span class="bad-chip">&lt;h1&gt;...&lt;/h2&gt;</span> yerine <span class="good-chip">&lt;h1&gt;...&lt;/h1&gt;</span> olmalı.</li>
              <li><b>Satır 5 — Eksik liste kapanışı:</b> <span class="bad-chip">&lt;li&gt;Kaşarlı Pide</span> sonuna <span class="good-chip">&lt;/li&gt;</span> eklenmeli.</li>
              <li><b>Satır 8 — Görselde yanlış nitelik:</b> <span class="bad-chip">&lt;img href="pide.jpg"...&gt;</span> yerine <span class="good-chip">&lt;img src="pide.jpg"...&gt;</span> yazılmalı.</li>
              <li><b>Satır 10 — Linkte yanlış nitelik:</b> <span class="bad-chip">&lt;a src="siparis.html"&gt;</span> yerine <span class="good-chip">&lt;a href="siparis.html"&gt;</span> yazılmalı.</li>
              <li><b>Satır 15–16 — Eksik tablo satırı kapanışı:</b> 13. satırda açılan <code>&lt;tr&gt;</code> etiketi kapatılmamış; <code>&lt;/table&gt;</code> öncesine <span class="good-chip">&lt;/tr&gt;</span> eklenmeli.</li>
            </ol>
            <p><b>Düzeltilmiş Tam Kod:</b></p>
            <pre><code>&lt;h1&gt;Taş Fırın Menüsü&lt;/h1&gt;

&lt;ul type="circle"&gt;
  &lt;li&gt;Lahmacun&lt;/li&gt;
  &lt;li&gt;Kaşarlı Pide&lt;/li&gt;
&lt;/ul&gt;

&lt;img src="pide.jpg" alt="Sıcak Pide" width="240"&gt;

&lt;p&gt;&lt;a href="siparis.html"&gt;Sipariş Sayfasına Git&lt;/a&gt;&lt;/p&gt;

&lt;table border="1"&gt;
  &lt;tr&gt;
    &lt;td&gt;Ayran&lt;/td&gt;
    &lt;td&gt;35 TL&lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;</code></pre>
          </div>
        </details>`,
      quizTitle: 'Çalışma: Bulduğun hataları test et',
      setKey: 'web_5',
      activity: 'Uygulama: Hata avı kontrolü',
      tasks: [
        'Cevap anahtarını açmadan önce 5 hatayı satır numaralarıyla bulmaya çalıştım.',
        'Cevap anahtarını açıp kendi bulduklarımla karşılaştırdım ve düzeltilmiş kodu inceledim.'
      ]
    },

    /* ======================================================================
       BÖLÜM 7 — ETKİNLİK 2 (UYGULAMA GÖREVİ — siparis.html)
       ====================================================================== */
    {
      t: 'Etkinlik 2: Sipariş',
      h: 'Bölüm 7 — Etkinlik 2: Taş Fırın Pide & Lahmacun Salonu',
      p: 'rowspan + colspan tablo ve sade form elemanlarıyla eksiksiz siparis.html sayfasını oluştur.',
      content: `<div class="brief-box">
          <h4>🔥 Uygulama Görevi: Taş Fırın Pide &amp; Lahmacun Salonu</h4>
          <p style="margin:0">Proje klasöründe <code>siparis.html</code> adında bir web sayfası oluştur. Sayfa iki ana bölümden oluşmalıdır: <b>Menü Tablosu</b> ve <b>Sade Sipariş Formu</b>.</p>
        </div>

        <h3>1. Sayfa başlığı ve dosya adı</h3>
        <ul>
          <li>Dosya adı: <code>siparis.html</code> (Türkçe karakter ve boşluk yok).</li>
          <li>Sayfanın en üstünde <code>&lt;h1&gt;Taş Fırın Pide &amp; Lahmacun Salonu&lt;/h1&gt;</code> başlığı ve kısa bir tanıtım paragrafı yer alsın.</li>
        </ul>

        <h3>2. Menü tablosu kuralları (rowspan + colspan)</h3>
        <ul>
          <li><code>&lt;table border="1" cellpadding="8"&gt;</code> ile düz tablo oluştur.</li>
          <li>Sütun başlıkları için <code>&lt;th&gt;</code>, satırlar için <code>&lt;tr&gt;</code>, hücreler için <code>&lt;td&gt;</code> kullan.</li>
          <li>En az 1 yerde <code>rowspan</code> (ör. <b>Pideler</b> kategorisinde 2 veya 3 satırı birleştir) ve en az 1 yerde <code>colspan</code> (ör. alt satırda kampanya duyurusu için tüm sütunları birleştir) kullan.</li>
          <li>Hücrelerde <code>align</code> niteliğiyle hizalama yap.</li>
        </ul>

        <div class="web-preview">
          <div class="web-preview-label">Hedef Menü Tablosu Örneği</div>
          <table>
            <tr><th>Kategori</th><th>Ürün Adı</th><th>Porsiyon</th><th>Fiyat</th></tr>
            <tr>
              <td rowspan="3" style="text-align:center;vertical-align:middle;font-weight:700;background:var(--bg)">Pideler</td>
              <td>Kaşarlı Pide</td>
              <td style="text-align:center">1 Porsiyon</td>
              <td style="text-align:right">160 TL</td>
            </tr>
            <tr>
              <td>Kıymalı Pide</td>
              <td style="text-align:center">1 Porsiyon</td>
              <td style="text-align:right">180 TL</td>
            </tr>
            <tr>
              <td>Kuşbaşılı Kaşarlı Pide</td>
              <td style="text-align:center">1 Porsiyon</td>
              <td style="text-align:right">210 TL</td>
            </tr>
            <tr>
              <td rowspan="2" style="text-align:center;vertical-align:middle;font-weight:700;background:var(--bg)">Lahmacun</td>
              <td>Klasik Lahmacun</td>
              <td style="text-align:center">Adet</td>
              <td style="text-align:right">95 TL</td>
            </tr>
            <tr>
              <td>Acılı Antep Lahmacun</td>
              <td style="text-align:center">Adet</td>
              <td style="text-align:right">105 TL</td>
            </tr>
            <tr>
              <td colspan="4" style="text-align:center;background:var(--exercise-soft);font-weight:700">Kampanya: 2 Pide veya 4 Lahmacun Siparişine 1 Litre Ayran İkram!</td>
            </tr>
          </table>
        </div>

        <h3>3. Sipariş formu kuralları (Sade Hali — for ve id yok)</h3>
        <div class="web-callout">
          <strong>Dikkat:</strong> Formda kesinlikle <code>for</code> ve <code>id</code> kullanma. Sadece düz <code>&lt;label&gt;</code> etiketleri ve aşağıdaki elemanları ekle:
        </div>
        <ul>
          <li><b>Müşteri Adı Soyadı:</b> düz <code>&lt;label&gt;</code> + <code>&lt;input type="text"&gt;</code></li>
          <li><b>Üye Şifresi:</b> düz <code>&lt;label&gt;</code> + <code>&lt;input type="password"&gt;</code></li>
          <li><b>Hamur Seçimi (1. radio grubu):</b> <code>&lt;input type="radio" name="hamur"&gt;</code> (İnce / Normal / Tam Buğday)</li>
          <li><b>Ödeme Yöntemi (2. radio grubu):</b> <code>&lt;input type="radio" name="odeme"&gt;</code> (Nakit / Kart / Online)</li>
          <li><b>Ek Malzemeler:</b> en az 3 adet <code>&lt;input type="checkbox"&gt;</code> (Ekstra Kaşar, Acı Biber, Tereyağı vb.)</li>
          <li><b>İçecek Seçimi:</b> <code>&lt;select&gt;</code> içinde <code>&lt;option&gt;</code> seçenekleri</li>
          <li><b>Teslimat Adresi / Not:</b> <code>&lt;textarea rows="3" cols="25"&gt;&lt;/textarea&gt;</code></li>
          <li><b>Gönder Butonu:</b> <code>&lt;button&gt;Siparişi Tamamla&lt;/button&gt;</code></li>
        </ul>`,
      activity: 'Uygulama Kontrol Listesi: siparis.html teslim adımları',
      tasks: [
        'Proje klasörümde siparis.html dosyasını oluşturup ana başlığı ekledim.',
        'Menü tablosunda table, tr, th, td, border ve cellpadding kullanarak düz tablo yapısını kurdum.',
        'Tabloda hem rowspan hem colspan birleştirmelerini ve align hizalamasını doğru uyguladım.',
        'Formda for ve id kullanmadan düz label, text, password, select/option, textarea rows="3" cols="25" ve button ekledim.',
        'Hamur (name="hamur") ve Ödeme (name="odeme") için iki ayrı radio grubu ile ek malzemeler için checkbox seçenekleri oluşturdum.',
        'siparis.html dosyasını tarayıcıda açıp tablo ve formun sorunsuz göründüğünü doğruladım.'
      ]
    },

    /* ======================================================================
       BÖLÜM 8 — CSS'E GİRİŞ (stil.css)
       ====================================================================== */
    {
      t: 'CSS’e Giriş',
      h: 'Bölüm 8 — CSS’e Giriş (stil.css)',
      p: 'Harici stil.css dosyasını HTML’e bağlama, ilk 5 CSS özelliği ve basit ilk stil örneği.',
      content: `<h3>1. Harici CSS dosyasını HTML’e bağlama</h3>
        <p>Sayfanın tasarım kurallarını <code>stil.css</code> adlı ayrı bir dosyaya yazar, HTML dosyasının <code>&lt;head&gt;</code> bölümünde <code>&lt;link&gt;</code> etiketiyle bağlarız:</p>
        <pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="tr"&gt;
&lt;head&gt;
  &lt;meta charset="utf-8"&gt;
  &lt;title&gt;Taş Fırın&lt;/title&gt;
  &lt;link rel="stylesheet" href="stil.css"&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1&gt;Taş Fırın Pide &amp; Lahmacun&lt;/h1&gt;
  &lt;p&gt;Sıcak ve çıtır lezzetler her gün taze hazırlanır.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>

        <h3>2. İlk 5 CSS özelliği</h3>
        <table>
          <tr><th>Özellik</th><th>Ne İşe Yarar?</th><th>Örnek Kullanım</th></tr>
          <tr><td><code>color</code></td><td>Yazının rengini değiştirir.</td><td><code>color: #126477;</code></td></tr>
          <tr><td><code>background-color</code></td><td>Elemanın arka plan rengini belirler.</td><td><code>background-color: #FFF7EB;</code></td></tr>
          <tr><td><code>font-size</code></td><td>Yazı büyüklüğünü ayarlar.</td><td><code>font-size: 22px;</code></td></tr>
          <tr><td><code>font-family</code></td><td>Yazı tipini (font ailesini) seçer.</td><td><code>font-family: Arial, sans-serif;</code></td></tr>
          <tr><td><code>border</code></td><td>Elemanın etrafına çerçeve çizer (kalınlık, tür, renk).</td><td><code>border: 2px solid #126477;</code></td></tr>
        </table>

        <h3>3. Basit ilk stil.css örneği</h3>
        <pre><code>body {
  background-color: #FFF7EB;
  color: #172A2E;
  font-family: Arial, sans-serif;
  font-size: 16px;
}

h1 {
  color: #126477;
  font-size: 28px;
  border: 2px solid #126477;
}

p {
  color: #333333;
  font-size: 18px;
}</code></pre>

        <div class="web-preview">
          <div class="web-preview-label">İlk 5 CSS Özelliğinin Canlı Görünümü</div>
          <div class="css-live-sample">
            <h4>Taş Fırın Pide &amp; Lahmacun</h4>
            <p>Bu kutuda <code>background-color</code>, <code>color</code>, <code>font-family</code>, <code>font-size</code> ve <code>border</code> özellikleri birlikte uygulandı.</p>
          </div>
        </div>`,
      quizTitle: 'Çalışma: CSS’e giriş testi',
      setKey: 'web_7',
      isTestTopic: true,
      activity: 'Uygulama: siparis.html sayfasına stil.css bağla',
      tasks: [
        'Proje klasörümde stil.css dosyasını oluşturdum.',
        'HTML sayfamın head bölümüne <link rel="stylesheet" href="stil.css"> satırını ekledim.',
        'stil.css içinde color, background-color, font-size, font-family ve border özelliklerinin beşini de uygulayıp tarayıcıda gördüm.'
      ]
    }
  ];

  const doneTopics = Store.getCompletedTopics('web');
  const doneQuizzes = Store.getWebQuizzes();
  const completedTasks = new Map(topics.map((_, index) => [index, Store.getWebTasks(index)]));

  const urlParams = new URLSearchParams(window.location.search);
  let current = parseInt(urlParams.get('topic'), 10);
  if (Number.isNaN(current) || current < 0 || current >= topics.length) current = 0;

  function updateProgress() {
    const pct = Math.round((doneTopics.size / topics.length) * 100);
    $('#badge-topic').textContent = `${doneTopics.size} / ${topics.length} bölüm tamamlandı`;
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
        ? 'Bu bölüm tamamlandı ✓'
        : `Bölüm ${current + 1} / ${topics.length} · Tamamlanan: ${doneTopics.size}`;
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
    const topic = topics[topicIndex];
    const quizOk = !topic.setKey || doneQuizzes.has(topicIndex);
    const tasksOk = !topic.tasks || completedTasks.get(topicIndex).size === topic.tasks.length;
    if (quizOk && tasksOk) {
      doneTopics.add(topicIndex);
      Store.markTopicDone('web', topicIndex);
    }
    updateProgress();
  }

  function renderTopics() {
    const steps = $('#steps');
    steps.innerHTML = '';
    topics.forEach((topic, index) => {
      const button = make(
        'button',
        'pill' + (index === current ? ' cur' : '') + (doneTopics.has(index) ? ' ok' : '') + (topic.isTestTopic ? ' is-test' : ''),
        `${index + 1}. ${topic.t}`
      );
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
    const status = make(
      'span',
      'nav-status' + (doneTopics.has(current) ? ' done' : ''),
      doneTopics.has(current)
        ? 'Bu bölüm tamamlandı ✓'
        : `Bölüm ${current + 1} / ${topics.length} · Tamamlanan: ${doneTopics.size}`
    );
    const next = make(
      'button',
      'l-btn' + (doneTopics.has(current) ? '' : ' sec'),
      current === topics.length - 1 ? 'Son bölüm' : 'Sonraki ▶'
    );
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
        <span>Bölüm ${topicIndex + 1} / ${topics.length} · ${topic.t}</span>
        <span class="topic-status-pill ${isDone ? 'done' : ''}">${isDone ? 'Tamamlandı ✓' : 'Devam ediyor'}</span>
      </div>
      <h2>${topic.h}</h2>
      <p class="mut" style="margin:0">${topic.p}</p>
    `;

    const box = $('#box');
    box.innerHTML = '';

    // Bölüm içi hızlı geçiş sekmeleri
    const quickTabs = make('div', 'in-topic-tabs');
    quickTabs.innerHTML = `
      <a class="in-topic-tab" href="#sec-anlatim">📘 Konu Anlatımı</a>
      ${topic.setKey ? '<a class="in-topic-tab ex" href="#sec-alistirma">✏️ Alıştırma</a>' : ''}
      ${topic.tasks ? '<a class="in-topic-tab" href="#sec-uygulama">✅ Uygulama</a>' : ''}
    `;
    box.append(quickTabs);

    // 1. Konu Anlatımı ve Örnekler
    const lessonCard = make(
      'div',
      'card card-note section-card',
      `<span class="sec-tag note">1. Konu Anlatımı &amp; Örnekler</span>${topic.content}`
    );
    lessonCard.id = 'sec-anlatim';
    UI.wrapTables(lessonCard);
    box.append(lessonCard);

    // 2. Alıştırma / Quiz (varsa)
    if (topic.setKey) {
      const quizHeading = make('h3', 'exercise-heading', topic.quizTitle);
      quizHeading.id = 'sec-alistirma';
      box.append(quizHeading);

      const quizBox = make('div');
      box.append(quizBox);

      const startQuiz = () => {
        quizBox.innerHTML = '';
        const set = SETS[topic.setKey];
        UI.createQuiz(quizBox, {
          quizId: set.id,
          questions: set.questions,
          mode: topic.isTestTopic ? 'test' : 'exercise',
          topicHint: set.topicHint,
          finishLabel: 'Çalışmayı Bitir',
          onFinish: () => {
            doneQuizzes.add(topicIndex);
            Store.markWebQuizDone(topicIndex);
            finishTopicPart(topicIndex);
          }
        });
      };

      if (doneQuizzes.has(topicIndex)) {
        const completed = make(
          'div',
          'card card-try',
          '<span class="sec-tag try">Tamamlandı</span><h4>Bilgi çalışması tamamlandı ✓</h4><p class="mut">İstersen soruları yeniden çözüp tekrar edebilirsin.</p>'
        );
        const retry = make('button', 'l-btn sec', 'Soruları Tekrar Çöz');
        retry.type = 'button';
        retry.onclick = startQuiz;
        completed.append(retry);
        quizBox.append(completed);
      } else {
        startQuiz();
      }
    }

    // 3. Uygulama / Kontrol Listesi (varsa)
    if (topic.tasks) {
      const actHeading = make('h3', 'exercise-heading', topic.activity);
      actHeading.id = 'sec-uygulama';
      box.append(actHeading);

      const card = make(
        'div',
        'card card-try',
        '<span class="sec-tag try">Birlikte Deneyelim · Uygulama</span><p>Görevleri VS Code veya çalışma defterinde uygula. Tamamladıkça kutucukları işaretle.</p>'
      );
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
          Store.setWebTasks(topicIndex, tasks);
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
    }

    navigation();
    updateProgress();
    const curPill = $('.pill.cur');
    if (curPill) curPill.scrollIntoView({ inline: 'center', block: 'nearest' });
    window.scrollTo(0, 0);
  }

  render();
})();
