# VERDEXA - Yayınlanabilir Web Sitesi Projesi

Bu proje, **VERDEXA Ambalaj** markası için geliştirilmiş; SEO uyumlu, mobil duyarlı (responsive), dinamik sepet & sipariş altyapısına sahip, modern ve prodüksiyona hazır (production-ready) bir web sitesidir.

---

## 🚀 Öne Çıkan Özellikler

- **Modern & Kurumsal Tasarım:** Yeşil & Lacivert renk teması, Inter tipografisi, yumuşak geçişler ve gölgelendirmeler.
- **Tam Mobil Uyumluluk (Responsive):** Mobil ekranlar için hamburger menü, off-canvas çekmece navigasyonu ve dokunma dostu butonlar.
- **Canlı Arama (Live Autocomplete):** Arama çubuğuna yazıldığında ürünleri anlık olarak listeleyen ve direkt yönlendiren arama motoru.
- **Dinamik Sepet Yönetimi (`localStorage`):**
  - Ürünleri paketiyle sepete ekleme
  - Sepette adet artırma/azaltma, ürün silme
  - Kupon kodu uygulama (örn. `KUTU10` ile %10 indirim, `YAZ20` ile %20 indirim)
  - KDV (%20) ve 2.500 TL üzeri ücretsiz kargo baremi hesaplama
  - Sayfalar arası canlı sepet sayacı (badge)
- **İnteraktif Özel Kutu & Teklif Hesaplayıcı:** Kutu tipi, ölçü, baskı tekniği ve adet seçimine göre anlık birim/toplam fiyat hesaplama ve teklif formu.
- **Checkout & Sipariş Tamamlama:** Form doğrulamalı, ödeme opsiyonlu (Kredi Kartı / Havale / Kapıda Ödeme) ve otomatik sipariş numarası üreten sipariş akışı.
- **Canlı Destek & İletişim:** Sağ altta sabit WhatsApp hızlı iletişim butonu ve interaktif formlar.
- **SEO & Performans:** `sitemap.xml`, `robots.txt`, `manifest.json`, OpenGraph etiketleri ve SVG favicon.

---

## 📁 Sayfa Yapısı

| Dosya | Açıklama |
|---|---|
| `index.html` | Ana Sayfa (Hero, Kategoriler, Çok Satanlar, Özel Baskı Tanıtımı, SSS, Footer) |
| `tum-urunler.html` | Tüm Ürünler Kataloğu (Kategori filtreleme ve fiyata göre sıralama) |
| `gida-kutulari.html` | Gıda Kutuları Kategorisi (Baklava, pizza, pasta, sushi, döner) |
| `hediye-perakende.html` | Hediye & Perakende Kutuları (Lüks çikolata, koleksiyon, butik pasta) |
| `ozel-baski.html` | Özel Baskı & Kutu Hesaplama Robotu ve Teklif Formu |
| `etiketler.html` | Kutu Kapatma Etiketleri ve Ambalaj Aksesuarları |
| `kampanyalar.html` | Güncel İndirimler, Fırsatlar ve Kupon Kodları |
| `hakkimizda.html` | Kurumsal Bilgiler, Üretim Standartları ve İstatistikler |
| `iletisim.html` | İletişim Formu, Adres, Telefonlar ve Google Harita |
| `sepet.html` | Alışveriş Sepeti (Dinamik liste, kupon kodu ve sipariş özeti) |
| `siparis-ver.html` | Güvenli Sipariş Tamamlama (Checkout) ve Başarı Ekranı |
| `hesap.html` | Kullanıcı Girişi ve Hızlı Sipariş Takip Ekranı |
| `urun-baklava.html` | Baklava ve Şerbetli Tatlı Kutusu Detay Sayfası |
| `urun-pide.html` | Pide ve Pizza Kutusu Detay Sayfası |
| `urun-pasta.html` | Kulplu Pasta ve Kek Kutusu Detay Sayfası |
| `urun-cikolata.html` | Lüks 16'lı Çikolata ve Lokum Kutusu Detay Sayfası |
| `urun-luks-pasta.html` | Pencereli Butik Pasta Kutusu Detay Sayfası |
| `urun-koleksiyon.html` | Prestij Mıknatıslı Taslama Koleksiyon Kutusu Detay Sayfası |
| `urun-sushi.html` | Pencereli Kraft Sushi & Noodle Kutusu Detay Sayfası |
| `urun-doner.html` | Yırtmaçlı Döner & Dürüm Servis Kutusu Detay Sayfası |
| `kvkk.html` | KVKK ve Gizlilik Politikası Aydınlatma Metni |
| `mesafeli-satis-sozlesmesi.html` | Mesafeli Satış Sözleşmesi ve İade Koşulları |

---

## 🌐 Web Sitesini Yayınlama (Deployment) Rehberi

Bu proje saf modern web standartlarıyla (HTML5, CSS3, JavaScript) geliştirildiği için herhangi bir sunucu veya statik barındırma servisinde sıfır konfigürasyonla çalışır.

### Seçenek 1: Vercel ile Yayınlama (Önerilen - Ücretsiz & Hızlı)
1. Projeyi bir GitHub reponuza yükleyin.
2. [Vercel.com](https://vercel.com) adresine giriş yapıp **Add New Project** deyin.
3. GitHub reponuzu seçin ve **Deploy** butonuna tıklayın.
4. Siteniz 10 saniye içinde `https://projeniz.vercel.app` olarak yayına alınacaktır. Projedeki `vercel.json` otomatik olarak devreye girer.

### Seçenek 2: Netlify ile Yayınlama
1. [Netlify.com](https://netlify.com) adresine gidin.
2. Proje klasörünü sürükleyip Netlify Drop alanına bırakın (veya GitHub bağlayın).
3. Siteniz anında global CDN üzerinde canlıya alınır. Projedeki `netlify.toml` güvenlik başlıklarını otomatik uygular.

### Seçenek 3: cPanel / FTP / Geleneksel Web Hosting
1. Hosting kontrol panelinize (cPanel, Plesk vb.) veya FTP programına (FileZilla) giriş yapın.
2. Bu klasör içerisindeki tüm dosya ve klasörleri (`index.html`, `css/`, `js/`, `assets/`, vb.) `public_html` (veya `httpdocs`) dizinine yükleyin.
3. Alan adınız (örn. `www.verdexa.com`) üzerinden siteniz hemen yayına girecektir.

### Seçenek 4: GitHub Pages ile Yayınlama
1. GitHub reponuzda **Settings > Pages** sekmesine gidin.
2. **Branch** olarak `main` ve `/ (root)` seçip kaydedin.

---

## 💻 Yerel Geliştirme ve Önizleme

Projeyi bilgisayarınızda canlı önizlemek için:

```bash
# Node.js kurulu ise:
npm run dev

# veya herhangi bir yerel sunucu ile:
npx serve . -l 3000
```
Tarayıcınızda `http://localhost:3000` adresini açarak siteyi gezinebilirsiniz.

