/**
 * VERDEXA - Ana Etkileşim ve UI Fonksiyonları (Fiyat Bilgisiz / Teklif Odaklı)
 */

document.addEventListener('DOMContentLoaded', () => {
  const safeInit = (fn, name) => {
    try { fn(); } catch (err) { console.warn(`Module ${name} init:`, err); }
  };

  safeInit(initAiPackagingBot, 'AiPackagingBot');
  safeInit(initMobileDrawer, 'MobileDrawer');
  safeInit(initLiveSearch, 'LiveSearch');
  safeInit(initFaqAccordion, 'FaqAccordion');
  safeInit(initDetailTabs, 'DetailTabs');
  safeInit(initDetailPackSelector, 'DetailPackSelector');
  safeInit(initThumbnailGallery, 'ThumbnailGallery');
  safeInit(initNewsletter, 'Newsletter');
  safeInit(initCustomBoxConfigurator, 'CustomBoxConfigurator');
  safeInit(initCatalogFilters, 'CatalogFilters');
  safeInit(initContactForm, 'ContactForm');
});

/* ==========================================================================
   1. MOBİL MENÜ / ÇEKMECE
   ========================================================================== */
function initMobileDrawer() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  const closeBtn = document.querySelector('.drawer-close');
  const overlay = document.querySelector('.drawer-overlay');

  if (!toggleBtn || !drawer) return;

  function openDrawer() {
    drawer.classList.add('open');
    if (overlay) overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  toggleBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (overlay) overlay.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeDrawer();
    }
  });
}

/* ==========================================================================
   2. CANLI ARAMA (AUTOCOMPLETE)
   ========================================================================== */
function initLiveSearch() {
  const searchInputs = document.querySelectorAll('.search-input-field');
  
  searchInputs.forEach(input => {
    const parent = input.closest('.search-container');
    if (!parent) return;

    let dropdown = parent.querySelector('.search-results-dropdown');
    if (!dropdown) {
      dropdown = document.createElement('div');
      dropdown.className = 'search-results-dropdown';
      parent.appendChild(dropdown);
    }

    input.addEventListener('input', (e) => {
      const query = (e.target.value || '').trim().toLowerCase('tr');
      if (query.length < 2) {
        dropdown.classList.remove('active');
        dropdown.innerHTML = '';
        return;
      }

      if (typeof PRODUCTS_DATA === 'undefined') return;

      const matches = PRODUCTS_DATA.filter(p => 
        p.title.toLowerCase('tr').includes(query) || 
        p.categoryName.toLowerCase('tr').includes(query) ||
        p.description.toLowerCase('tr').includes(query) ||
        p.material.toLowerCase('tr').includes(query)
      ).slice(0, 5);

      if (matches.length === 0) {
        dropdown.innerHTML = `
          <div style="padding: 16px; text-align: center; color: var(--gray-500); font-size: 13px;">
            <i class="fa-solid fa-circle-question" style="margin-bottom: 6px; font-size: 18px; display: block;"></i>
            "${query}" için sonuç bulunamadı.
          </div>
        `;
      } else {
        dropdown.innerHTML = matches.map(item => `
          <a href="${item.link}" class="search-result-item">
            <img src="${item.image}" alt="${item.title}">
            <div class="search-result-info">
              <h4>${item.title}</h4>
              <span style="color:var(--primary); font-size:12px; font-weight:600;"><i class="fa-solid fa-file-invoice"></i> Teklif Al / İncele</span>
            </div>
          </a>
        `).join('');
      }

      dropdown.classList.add('active');
    });

    document.addEventListener('click', (e) => {
      if (!parent.contains(e.target)) {
        dropdown.classList.remove('active');
      }
    });
  });
}

/* ==========================================================================
   3. SSS (FAQ) AKORDİYON
   ========================================================================== */
function initFaqAccordion() {
  const faqQuestions = document.querySelectorAll('.faq-question');
  
  faqQuestions.forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isOpen = item.classList.contains('active');

      document.querySelectorAll('.faq-item').forEach(other => {
        if (other !== item) {
          other.classList.remove('active');
          const otherAns = other.querySelector('.faq-answer');
          if (otherAns) otherAns.style.maxHeight = null;
        }
      });

      if (!isOpen) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      } else {
        item.classList.remove('active');
        answer.style.maxHeight = null;
      }
    });
  });
}

/* ==========================================================================
   4. ÜRÜN DETAY SEKMELERİ (TABS)
   ========================================================================== */
function initDetailTabs() {
  const tabBtns = document.querySelectorAll('.tab-nav-btn');
  if (!tabBtns.length) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-tab');
      
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      document.querySelectorAll('.tab-pane').forEach(pane => {
        pane.classList.remove('active');
      });

      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   5. ÜRÜN DETAY ADET / PAKET SEÇİCİ
   ========================================================================== */
let currentDetailMultiplier = 1;

function initDetailPackSelector() {
  const packBtns = document.querySelectorAll('.pack-btn');
  if (!packBtns.length) return;

  packBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      packBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const multiplier = parseInt(btn.getAttribute('data-multiplier'), 10) || 1;
      currentDetailMultiplier = multiplier;
    });
  });
}

function handleDetailAddToCart(productId) {
  const qtyInput = document.getElementById('detail-qty-input');
  const qty = qtyInput ? parseInt(qtyInput.value, 10) : 1;
  addToCart(productId, qty, currentDetailMultiplier);
}

function updateDetailQty(change) {
  const input = document.getElementById('detail-qty-input');
  if (!input) return;
  let val = parseInt(input.value, 10) || 1;
  val += change;
  if (val < 1) val = 1;
  input.value = val;
}

/* ==========================================================================
   6. FOTOĞRAF GALERİSİ (THUMBNAILS)
   ========================================================================== */
function initThumbnailGallery() {
  const thumbs = document.querySelectorAll('.thumb-item');
  const mainImg = document.getElementById('main-product-img');

  if (!thumbs.length || !mainImg) return;

  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      const img = thumb.querySelector('img');
      if (img) {
        mainImg.src = img.src;
      }
    });
  });
}

/* ==========================================================================
   7. KATALOG VE FİLTRELEME (tum-urunler.html)
   ========================================================================== */
function initCatalogFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.catalog-product-item');

  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      productCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   8. ÖZEL BASKI & TEKLİF HESAPLAYICI (ozel-baski.html)
   ========================================================================== */
function initCustomBoxConfigurator() {
  const typeCards = document.querySelectorAll('.box-type-select-card');
  const customForm = document.getElementById('custom-quote-form');

  if (typeCards.length) {
    typeCards.forEach(card => {
      card.addEventListener('click', () => {
        typeCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
      });
    });
  }

  if (customForm) {
    customForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showModal(
        'Teklif Talebiniz Alındı!',
        'Özel tasarım kutu talebiniz grafik ve üretim uzmanlarımıza iletildi. En geç 2 saat içinde detaylı fiyatlandırma ve baskı şablonu ile size dönüş yapacağız.',
        'success'
      );
      customForm.reset();
    });
  }
}

/* ==========================================================================
   10. İLETİŞİM FORMU (iletisim.html)
   ========================================================================== */
function initContactForm() {
  const contactForm = document.getElementById('contact-form');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showModal(
      'Mesajınız İletildi!',
      'Bizimle iletişime geçtiğiniz için teşekkür ederiz. Müşteri temsilcimiz en kısa sürede sizinle bağlantı kuracaktır.',
      'success'
    );
    contactForm.reset();
  });
}

/* ==========================================================================
   11. E-BÜLTEN
   ========================================================================== */
function initNewsletter() {
  const forms = document.querySelectorAll('.newsletter-form');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (input && input.value) {
        showToast('E-bülten kaydınız başarıyla tamamlandı!', 'success');
        input.value = '';
      }
    });
  });
}

/* ==========================================================================
   MODAL HELPER
   ========================================================================== */
function showModal(title, message, iconType = 'success', onClose = null) {
  let modalBackdrop = document.getElementById('app-modal-backdrop');
  if (!modalBackdrop) {
    modalBackdrop = document.createElement('div');
    modalBackdrop.id = 'app-modal-backdrop';
    modalBackdrop.className = 'modal-backdrop';
    document.body.appendChild(modalBackdrop);
  }

  let iconHtml = '<i class="fa-solid fa-check"></i>';
  if (iconType === 'info') iconHtml = '<i class="fa-solid fa-info"></i>';

  modalBackdrop.innerHTML = `
    <div class="modal-card">
      <div class="modal-icon-success">${iconHtml}</div>
      <h3 style="font-size:22px; font-weight:800; color:var(--navy); margin-bottom:12px;">${title}</h3>
      <p style="color:var(--gray-600); font-size:14px; line-height:1.6; margin-bottom:24px;">${message}</p>
      <button type="button" class="btn btn-primary btn-block btn-lg" id="modal-close-btn">Tamam</button>
    </div>
  `;

  modalBackdrop.classList.add('active');

  const closeBtn = document.getElementById('modal-close-btn');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modalBackdrop.classList.remove('active');
      if (typeof onClose === 'function') onClose();
    });
  }
}


/* ==========================================================================
   AI PACKAGING ASSISTANT & CHATBOT ENGINE
   ========================================================================== */
function initAiPackagingBot() {
  const toggleBtn = document.getElementById('ai-chat-toggle');
  const chatWidget = document.getElementById('ai-chat-widget');
  const closeBtn = document.getElementById('ai-chat-close');
  const chatForm = document.getElementById('ai-chat-form');
  const userInput = document.getElementById('ai-user-input');
  const messagesContainer = document.getElementById('ai-chat-messages');

  if (!toggleBtn || !chatWidget) return;

  toggleBtn.addEventListener('click', () => {
    chatWidget.classList.toggle('active');
    if (chatWidget.classList.contains('active') && userInput) {
      setTimeout(() => userInput.focus(), 200);
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      chatWidget.classList.remove('active');
    });
  }

  // Handle Quick Prompts
  window.askAiPrompt = function(questionText) {
    if (userInput) userInput.value = questionText;
    if (chatForm) chatForm.dispatchEvent(new Event('submit'));
  };

  if (chatForm) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = (userInput.value || '').trim();
      if (!query) return;

      // Add User Message
      appendMessage('user', query);
      userInput.value = '';

      // Add Typing Indicator
      const typingEl = showTypingIndicator();
      messagesContainer.scrollTop = messagesContainer.scrollHeight;

      // Simulate AI Processing
      setTimeout(() => {
        if (typingEl) typingEl.remove();
        const responseHtml = generateAiResponse(query);
        appendMessage('bot', responseHtml);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
      }, 700);
    });
  }

  function appendMessage(sender, htmlContent) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `ai-message ${sender}`;
    msgDiv.innerHTML = `<div class="ai-msg-bubble">${htmlContent}</div>`;
    messagesContainer.appendChild(msgDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  function showTypingIndicator() {
    const indicator = document.createElement('div');
    indicator.className = 'ai-message bot';
    indicator.innerHTML = `
      <div class="ai-typing-indicator">
        <div class="ai-typing-dot"></div>
        <div class="ai-typing-dot"></div>
        <div class="ai-typing-dot"></div>
      </div>
    `;
    messagesContainer.appendChild(indicator);
    return indicator;
  }

  function generateAiResponse(text) {
    const q = text.toLowerCase('tr');

    // 1. Tohumlu Kutu
    if (q.includes('tohum') || q.includes('bitki') || q.includes('toprak') || q.includes('ağaç') || q.includes('çiçek')) {
      return `🌱 <strong>Tohumlu Kutu Teknolojisi:</strong><br>
      VERDEXA'nın özel tohumlu karton katmanları, organik kır çiçeği tohumları içerir. Ürününüz kullanıldıktan sonra ambalaj çöpe atılmaz; saksıya veya toprağa gömüldüğünde %100 biyobozunarak filizlenir ve yeşerir!`;
    }

    // 2. Akıllı Ambalaj / NFC / AR
    if (q.includes('nfc') || q.includes('ar') || q.includes('akıllı') || q.includes('çip') || q.includes('telefon') || q.includes('dijital') || q.includes('tarat')) {
      return `📱 <strong>Akıllı Ambalaj (NFC & AR):</strong><br>
      Kutunun gövdesine entegre edilen mikro NFC çipleri veya Artırılmış Gerçeklik (AR) kodları ile müşterileriniz telefonlarını kutuya yaklaştırdığında doğrudan markanızın video hikayesini, özel indirimlerini veya interaktif unboxing deneyimini izleyebilir.`;
    }

    // 3. Bio-Shield / Plastiksiz Kaplama / Gıda
    if (q.includes('bio-shield') || q.includes('plastik') || q.includes('gıda') || q.includes('kaplama') || q.includes('yağ') || q.includes('şerbet') || q.includes('selofan') || q.includes('sızdırmaz')) {
      return `🌿 <strong>Sıfır Plastik Bio-Shield Kaplama:</strong><br>
      Petrol türevi plastik selofan yerine su bazlı bitkisel formüllü kaplama kullanıyoruz. Şerbet, yağ ve neme %100 dayanıklıdır; gıda ile temasa tam uygun olup hiçbir kimyasal veya mikroplastik salınımı yapmaz.`;
    }

    // 4. Eco-Luxe / Express Unbox / Koleksiyonlar
    if (q.includes('eco-luxe') || q.includes('express unbox') || q.includes('koleksiyon') || q.includes('kategori') || q.includes('lüks') || q.includes('taslama') || q.includes('e-ticaret')) {
      return `👑 <strong>VERDEXA Koleksiyon Mimarisi:</strong><br>
      • <strong>Verdexa Eco-Luxe:</strong> Kadife dokulu, sıcak bakır/rose gold varaklı sert taslama lüks kutular.<br>
      • <strong>Verdexa Express Unbox:</strong> E-ticaret için bantsız kilitli ve tohumlu hızlı unboxing kutuları.<br>
      • <strong>Verdexa Bio-Shield:</strong> Gıda ve kozmetik için kimyasalsız bitkisel bariyerli ambalajlar.`;
    }

    // 5. 3D Molded Separatör
    if (q.includes('separatör') || q.includes('bölme') || q.includes('molded') || q.includes('küspe') || q.includes('sünger')) {
      return `🧩 <strong>Kişiselleştirilmiş 3D Molded Separatör:</strong><br>
      Plastik veya strafor süngerler yerine %100 geri dönüştürülmüş bitkisel küspe hamurundan, ürününüzün formuna milimetrik uyumlu çevre dostu iç yataklar üretiyoruz.`;
    }

    // 6. Minimum Sipariş (MOQ) & Teslimat & Kargo
    if (q.includes('adet') || q.includes('moq') || q.includes('minimum') || q.includes('kargo') || q.includes('teslimat') || q.includes('ne kadar sürede')) {
      return `📦 <strong>Sipariş ve Teslimat Bilgisi:</strong><br>
      • <strong>Standart Ürünler:</strong> 100'lü paketler halinde aynı gün kargoya verilir.<br>
      • <strong>Özel Baskı & İnovasyon:</strong> Minimum 1.000 adettir. Ortalama üretim süresi onay sonrası 5-7 iş günüdür.<br>
      • 2.500 TL üzeri siparişlerde kargo ücretsizdir!`;
    }

    // 7. Adres & İletişim / Fabrika
    if (q.includes('adres') || q.includes('iletişim') || q.includes('nerede') || q.includes('telefon') || q.includes('mail') || q.includes('konum') || q.includes('üretim yeri')) {
      return `📍 <strong>VERDEXA İletişim Bilgileri:</strong><br>
      • <strong>Adres:</strong> Dudullu OSB Mah. Ambalajcılar Cad. No:12 Ümraniye / İstanbul<br>
      • <strong>Telefon:</strong> <a href="tel:02165550000" style="color:var(--copper); font-weight:700;">0 (216) 555 00 00</a><br>
      • <strong>E-Posta:</strong> <a href="mailto:info@verdexa.com" style="color:var(--copper); font-weight:700;">info@verdexa.com</a><br>
      • Dilerseniz aşağıdaki yeşil butondan WhatsApp uzmanımıza hemen yazabilirsiniz.`;
    }

    // 8. Fiyat / Teklif
    if (q.includes('fiyat') || q.includes('teklif') || q.includes('maliyet') || q.includes('hesapla') || q.includes('kaç para')) {
      return `💼 <strong>Hızlı Fiyat Teklifi:</strong><br>
      Kendi ölçü ve adetlerinize göre anlık teklif almak için <a href="ozel-baski.html" style="color:var(--copper); font-weight:700; text-decoration:underline;">Özel Baskı & Teklif Robotu</a> sayfamızı kullanabilir veya <a href="https://wa.me/905550000000" target="_blank" style="color:#25d366; font-weight:700;">WhatsApp</a> hattımızdan anında uzman desteği alabilirsiniz!`;
    }

    // Default intelligent response
    return `✨ <strong>VERDEXA AI Asistanı:</strong><br>
    Sorunuzu aldım! VERDEXA olarak Tohumlu Kutu Teknolojisi, Akıllı NFC Ambalaj, Sıfır Plastik Bio-Shield ve Özel Eco-Luxe tasarımlar yapıyoruz.<br><br>
    Spesifik bir ürün veya adet için <a href="ozel-baski.html" style="color:var(--copper); font-weight:700;">buradan teklif oluşturabilir</a> ya da doğrudan <a href="https://wa.me/905550000000" target="_blank" style="color:#25d366; font-weight:700;">WhatsApp Müşteri Temsilcimizle</a> görüşebilirsiniz.`;
  }
}
