/**
 * VERDEXA - Ürün Veri Tabanı
 * Forming the Future of Packaging
 */

const PRODUCTS_DATA = [
  {
    id: "verdexa-eco-luxe-cikolata",
    title: "Eco-Luxe Prestij Koleksiyon Kutusu",
    category: "eco-luxe",
    categoryName: "Verdexa Eco-Luxe",
    packQty: 100,
    unit: "100 Adet Paket",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80",
    badge: "Eco-Luxe & Varak",
    badgeType: "copper",
    link: "urun-cikolata.html",
    description: "Kadife dokulu mat gece yeşili sıvama, sıcak bakır/rose gold varak yaldız ve %100 geri dönüştürülmüş küspe 3D molded separatör.",
    dimensions: "24 x 18 x 5 cm (16 Bölmeli)",
    material: "Sert Taslama Mukavva + Sıfır Plastik Kadife Dokulu Yüzey",
    featured: true
  },
  {
    id: "verdexa-express-unbox-kraft",
    title: "Express Unbox E-Ticaret Kilitli Kutu",
    category: "express-unbox",
    categoryName: "Verdexa Express Unbox",
    packQty: 100,
    unit: "100 Adet Paket",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80",
    badge: "Bantsız Kilit & NFC",
    badgeType: "nfc",
    link: "urun-koleksiyon.html",
    description: "Bant gerektirmeyen kendinden kilitli pratik açım (unboxing) mekanizması, isteğe bağlı gömülü mikro NFC çipi ve tohumlu iç astar.",
    dimensions: "30 x 22 x 10 cm (E-Ticaret M Boy)",
    material: "Yüksek Mukavemetli E-Flute Mikro Oluklu + Tohumlu Bitki Katmanı",
    featured: true
  },
  {
    id: "verdexa-bio-shield-baklava",
    title: "Bio-Shield Bitkisel Kaplamalı Baklava & Tatlı Kutusu",
    category: "bio-shield",
    categoryName: "Verdexa Bio-Shield",
    packQty: 100,
    unit: "100 Adet Paket",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
    badge: "Sıfır Plastik Bio-Shield",
    badgeType: "seed",
    link: "urun-baklava.html",
    description: "Sentetik selofan ve plastik laminasyon yerine %100 biyobozunur su bazlı bitkisel bariyer. Şerbet ve yağ sızdırmaz, toprağa karışabilir.",
    dimensions: "26 x 19 x 5 cm (1 Kg Kapasite)",
    material: "350 gr Doğal Kraft Bristol + Bitkisel Bio-Shield Kaplama",
    featured: true
  },
  {
    id: "verdexa-bio-shield-pizza",
    title: "Bio-Shield Termal Hava Tahliyeli Pizza Kutusu",
    category: "bio-shield",
    categoryName: "Verdexa Bio-Shield",
    packQty: 100,
    unit: "100 Adet Paket",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
    badge: "Bio-Shield Termal",
    badgeType: "bio",
    link: "urun-pide.html",
    description: "Bitkisel yağ bariyeri ve patentli buğu tahliye kanalları ile pizzanın gevrekliğini muhafaza eden %100 kompostlanabilir kutu.",
    dimensions: "33 x 33 x 4 cm (Büyük Boy)",
    material: "E Dalga Mikro Oluklu Mukavva + Doğal Bitkisel Yağ Kalkanı",
    featured: true
  },
  {
    id: "verdexa-eco-luxe-pasta",
    title: "Eco-Luxe Pencereli Butik Pasta & Kozmetik Kutusu",
    category: "eco-luxe",
    categoryName: "Verdexa Eco-Luxe",
    packQty: 100,
    unit: "100 Adet Paket",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
    badge: "Eco-Luxe Selüloz",
    badgeType: "copper",
    link: "urun-luks-pasta.html",
    description: "Mısır nişastası bazlı şeffaf biyoplastik pencereli, sıcak bakır yaldız logolu, lüks sunum ve kozmetik set ambalajı.",
    dimensions: "30 x 30 x 18 cm",
    material: "450 gr Geri Dönüşümlü Bristol + Biyobozunur Şeffaf Pencere",
    featured: true
  },
  {
    id: "verdexa-bio-shield-sushi",
    title: "Bio-Shield Pencereli Gurme Sushi & Noodle Kutusu",
    category: "bio-shield",
    categoryName: "Verdexa Bio-Shield",
    packQty: 100,
    unit: "100 Adet Paket",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80",
    badge: "Sıfır Kimyasal",
    badgeType: "seed",
    link: "urun-sushi.html",
    description: "Uzak doğu mutfağı ve sıcak servis için geliştirilmiş, mikroplastik salınımı yapmayan bitkisel iç astarlı sızdırmaz kraft kutu.",
    dimensions: "20 x 13 x 5 cm",
    material: "Ham Kraft Karton + Su Bazlı Bitkisel İç Kaplama",
    featured: true
  },
  {
    id: "verdexa-express-doner",
    title: "Express Unbox Yırtmaçlı Servis & Dürüm Kutusu",
    category: "express-unbox",
    categoryName: "Verdexa Express Unbox",
    packQty: 100,
    unit: "100 Adet Paket",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80",
    badge: "Hızlı Unbox",
    badgeType: "nfc",
    link: "urun-doner.html",
    description: "Kolay açılan fermuar perforasyonlu tasarım, el yakmayan ısı yalıtımı ve sos sızdırmaz bitkisel iç kaplama.",
    dimensions: "30 x 7 x 6 cm",
    material: "300 gr Çevre Dostu Doğal Karton",
    featured: false
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PRODUCTS_DATA };
}
