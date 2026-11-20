/**
 * HAIR OBEN - Hair Atelier • Gaziantep
 * Interactive Application Scripts
 * --------------------------------------------------
 * 1. Before & After Interactive Slider (Touch & Mouse)
 * 2. Transformation Tabs (Balayage vs. Mocha Data Switch)
 * 3. Customer Reviews Filtering
 * 4. Interactive Map View Switcher & Zoom Simulation
 * 5. One-Click Address Copy & Toast Notification
 * 6. Sticky Header Scroll Dynamics
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. STICKY HEADER SCROLL DYNAMICS
     ========================================================================== */
  const header = document.getElementById('header');
  const handleScroll = () => {
    if (window.scrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();


  /* ==========================================================================
     2. BEFORE & AFTER INTERACTIVE COMPARISON SLIDER
     ========================================================================== */
  const baSlider = document.getElementById('baSlider');
  const beforeLayer = document.getElementById('beforeLayer');
  const baHandle = document.getElementById('baHandle');
  const beforeImage = document.getElementById('beforeImage');
  const sliderDragHint = document.getElementById('sliderDragHint');

  let isDragging = false;

  // Maintain image width inside cropped layer to prevent stretching
  const syncBeforeImageWidth = () => {
    if (baSlider && beforeImage) {
      const containerWidth = baSlider.offsetWidth;
      beforeImage.style.width = `${containerWidth}px`;
    }
  };

  const updateSliderPosition = (clientX) => {
    if (!baSlider || !beforeLayer || !baHandle) return;

    const rect = baSlider.getBoundingClientRect();
    let posX = clientX - rect.left;

    // Constrain within container boundaries (1% to 99%)
    posX = Math.max(0, Math.min(posX, rect.width));
    const percentage = (posX / rect.width) * 100;

    beforeLayer.style.width = `${percentage}%`;
    baHandle.style.left = `${percentage}%`;

    // Hide drag hint after first slide interaction
    if (sliderDragHint && sliderDragHint.style.display !== 'none') {
      sliderDragHint.style.opacity = '0';
      setTimeout(() => {
        sliderDragHint.style.display = 'none';
      }, 300);
    }
  };

  // Mouse Handlers
  if (baSlider) {
    baSlider.addEventListener('mousedown', (e) => {
      isDragging = true;
      updateSliderPosition(e.clientX);
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      updateSliderPosition(e.clientX);
    });

    window.addEventListener('mouseup', () => {
      isDragging = false;
    });

    // Touch Handlers for Mobile & Tablet
    baSlider.addEventListener('touchstart', (e) => {
      isDragging = true;
      if (e.touches[0]) {
        updateSliderPosition(e.touches[0].clientX);
      }
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (!isDragging || !e.touches[0]) return;
      updateSliderPosition(e.touches[0].clientX);
    }, { passive: true });

    window.addEventListener('touchend', () => {
      isDragging = false;
    });

    window.addEventListener('resize', syncBeforeImageWidth);
    syncBeforeImageWidth();
  }


  /* ==========================================================================
     3. TRANSFORMATION CATEGORY TABS (BALAYAGE & MOCHA DATA SWITCH)
     ========================================================================== */
  const transformTabs = document.querySelectorAll('.transform-tab-btn');
  const afterImage = document.getElementById('afterImage');
  const transformTag = document.getElementById('transformTag');
  const transformTitle = document.getElementById('transformTitle');
  const transformDesc = document.getElementById('transformDesc');
  const transformTechnique = document.getElementById('transformTechnique');
  const transformFormula = document.getElementById('transformFormula');
  const transformGloss = document.getElementById('transformGloss');
  const transformDuration = document.getElementById('transformDuration');

  const transformationData = {
    balayage: {
      afterSrc: 'assets/images/after-balayage.jpg',
      beforeSrc: 'assets/images/before-balayage.jpg',
      tag: 'İmza Balyaj & Sombre',
      title: 'Şampanya Sarısı & Yumuşak Balyaj (Seamless Melt)',
      desc: 'Daha önce evde veya farklı yerlerde yapılmış, turunculaşmış ve lif bütünlüğünü kaybetmiş saç tonu; mikro-folyo AirTouch tekniği ve plex bağ güçlendirici ile saça en ufak zarar verilmeden parlak, kremsi şampanya ışıltısına kavuşturuldu.',
      technique: 'AirTouch & Babylights',
      formula: 'Bond-Protector + Asidik Gloss',
      gloss: '+%87 Luminous Shine',
      duration: '5 - 7 Ay Dip Uyumlu'
    },
    gelin: {
      afterSrc: 'assets/images/after-gelin.jpg',
      beforeSrc: 'assets/images/before-gelin.jpg',
      tag: 'VIP Gelin Başı & Özel Gün Protokolü',
      title: 'Romantik Duvaklı Gelin Başı & Yüz Mimarisi Tasarımı',
      desc: 'Düğün konseptine, duvak yapısına ve gelinliğin yaka mimarisine özel olarak tasarlanan VIP gelin başı; saç telleri tüy gibi hafifletilerek el yapımı kristal/inci aksesuar ve duvak montajı ile tamamlandı. 24 saat boyunca ter, nem ve eğlenceye karşı bozulmayan eşsiz sabitleme.',
      technique: 'Özel Gelin Mimarisi & Duvak Montajı',
      formula: '24 Saat Neme Dirençli Nem Kalkanı',
      gloss: 'HD Fotoğraf & Işık Uyumu',
      duration: 'Düğün Boyu Sıfır Bozulma'
    },
    topuz: {
      afterSrc: 'assets/images/after-topuz.jpg',
      beforeSrc: 'assets/images/before-topuz.jpg',
      tag: 'Özel Davet & Gelin Topuzu',
      title: 'Modern Dokulu Düşük Topuz (Airy Textured Chignon)',
      desc: 'Doğal, hafif dalgalı ve sönük formdaki saç; sırt dekolteli tasarım elbiseye ve yüz hatlarına uyumlu modern dokulu alçak topuza dönüştürüldü. Saça hava kazandıran mikro-krep ve tekstüre spreyler eşliğinde minimalist inci tokalarla zenginleştirildi.',
      technique: 'Airy Textured Chignon & Mikro Dokulama',
      formula: 'Esnek Tutuşlu Lüks Kuru Doku Spreyi',
      gloss: 'Doğal İpeksi Mat/Saten Yansıma',
      duration: 'Tüm Gece Kusursuz Form'
    },
    kaynak: {
      afterSrc: 'assets/images/sac-kaynak.jpg',
      beforeSrc: 'assets/images/before-balayage.jpg',
      tag: 'Görünmez Mikro Saç Kaynak',
      title: '0.5 mm Mikro Kapsül & Yoğun Hacim Dönüşümü',
      desc: 'İnce telli ve omuz hizasındaki saça 180 adet %100 doğal ham Slav saçı, mikro kapsül teknolojisiyle sıfır potlukla eklendi. Toplandığında, fönlendiğinde veya rüzgarda dışarıdan bağlantı noktaları kesinlikle fark edilmez.',
      technique: '0.5 mm Nano Mikro Kapsül',
      formula: '%100 Doğal Ham Slav Saçı',
      gloss: '+55 cm Lüks Uzunluk & Hacim',
      duration: '4 - 6 Ay Konforlu Kullanım'
    },
    mocha: {
      afterSrc: 'assets/images/after-mocha.jpg',
      beforeSrc: 'assets/images/before-mocha.jpg',
      tag: 'Likit Gloss & Pigment Restorasyonu',
      title: 'Likit Mocha Parlaklık & Yoğun Onarım',
      desc: 'Kuru ve matlaşmış saç tellerine uygulanan soğuk kahve mikro-pigment yüklemesi ve asidik gloss banyosu sayesinde saç lifleri kapatıldı, ayna parlaklığında zengin ve kadifemsi bir yansıma elde edildi.',
      technique: 'Acidic Glossing & Balans',
      formula: 'Mikro-Pigment + Hyaluronik Asit',
      gloss: '+%94 Liquid Mirror Effect',
      duration: '3 - 4 Ay Yoğun Yansıma'
    }
  };

  transformTabs.forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-transform');
      if (!type || !transformationData[type]) return;

      // Update Active Tab State
      transformTabs.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const data = transformationData[type];

      // Smooth Fade Transitions
      if (beforeImage && afterImage) {
        beforeImage.style.opacity = '0.4';
        afterImage.style.opacity = '0.4';

        setTimeout(() => {
          beforeImage.src = data.beforeSrc;
          afterImage.src = data.afterSrc;
          beforeImage.style.opacity = '1';
          afterImage.style.opacity = '1';
          syncBeforeImageWidth();
        }, 150);
      }

      // Update Text Details
      if (transformTag) transformTag.textContent = data.tag;
      if (transformTitle) transformTitle.textContent = data.title;
      if (transformDesc) transformDesc.textContent = data.desc;
      if (transformTechnique) transformTechnique.textContent = data.technique;
      if (transformFormula) transformFormula.textContent = data.formula;
      if (transformGloss) transformGloss.textContent = data.gloss;
      if (transformDuration) transformDuration.textContent = data.duration;

      // Update WhatsApp consultation link dynamically
      const transformWhatsappBtn = document.getElementById('transform-whatsapp-btn');
      if (transformWhatsappBtn) {
        const msg = encodeURIComponent(`Merhaba, Hair Oben web sitenizdeki ${data.title} (${data.tag}) dönüşümünü inceledim. Saçım için randevu ve bilgi almak istiyorum.`);
        transformWhatsappBtn.href = `https://wa.me/905550464134?text=${msg}`;
      }
    });
  });


  /* ==========================================================================
     3B. SERVICES CATEGORY FILTERING (RENKLENDİRME, KAYNAK, GELİN, VB.)
     ========================================================================== */
  const serviceFilterBtns = document.querySelectorAll('.service-filter-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  serviceFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      serviceFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      serviceCards.forEach(card => {
        const category = card.getAttribute('data-category');
        let shouldShow = false;

        if (filter === 'all' || category === filter) {
          shouldShow = true;
        } else if (filter === 'renk' && ['renk', 'balyaj', 'sombre', 'ombre'].includes(category)) {
          shouldShow = true;
        } else if (filter === 'gelin-topuz' && ['gelin-topuz', 'gelin', 'topuz'].includes(category)) {
          shouldShow = true;
        } else if (filter === 'makyaj-kesim' && ['makyaj', 'kesim'].includes(category)) {
          shouldShow = true;
        }

        if (shouldShow) {
          card.style.display = 'flex';
          card.style.animation = 'fadeInCard 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });


  /* ==========================================================================
     3C. INTERACTIVE QUICK SERVICE ADVISOR & APPOINTMENT ASSISTANT
     ========================================================================== */
  const advisorChips = document.querySelectorAll('.advisor-chip');
  const advisorHairChips = document.querySelectorAll('.advisor-hair-chip');
  const summaryService = document.getElementById('advisorSummaryService');
  const summaryHair = document.getElementById('advisorSummaryHair');
  const advisorWhatsappBtn = document.getElementById('advisorWhatsappBtn');

  let selectedService = 'Renklendirme & Balyaj';
  let selectedHair = 'Orta Boy Saç';

  const updateAdvisorLink = () => {
    if (!advisorWhatsappBtn) return;
    const message = `Merhaba, Hair Oben web siteniz üzerinden ${selectedService} işlemi (${selectedHair}) hakkında detaylı fiyat ve randevu uygunluğu almak istiyorum.`;
    advisorWhatsappBtn.href = `https://wa.me/905550464134?text=${encodeURIComponent(message)}`;

    if (summaryService) summaryService.textContent = selectedService;
    if (summaryHair) summaryHair.textContent = selectedHair;
  };

  advisorChips.forEach(chip => {
    chip.addEventListener('click', () => {
      advisorChips.forEach(c => c.classList.remove('selected'));
      chip.classList.add('selected');
      selectedService = chip.getAttribute('data-service') || chip.textContent.trim();
      updateAdvisorLink();
    });
  });

  advisorHairChips.forEach(chip => {
    chip.addEventListener('click', () => {
      advisorHairChips.forEach(c => c.classList.remove('selected'));
      chip.classList.add('selected');
      selectedHair = chip.getAttribute('data-hair') || chip.textContent.trim();
      updateAdvisorLink();
    });
  });

  updateAdvisorLink();


  /* ==========================================================================
     4. GOOGLE REVIEWS FILTERING
     ========================================================================== */
  const reviewFilterBtns = document.querySelectorAll('.review-filter-btn');
  const reviewCards = document.querySelectorAll('.review-card');

  reviewFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      reviewFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      reviewCards.forEach(card => {
        const category = card.getAttribute('data-category');
        let shouldShow = false;

        if (filter === 'all' || category === filter) {
          shouldShow = true;
        } else if (filter === 'renk' && ['renk', 'balayage', 'sombre', 'ombre'].includes(category)) {
          shouldShow = true;
        } else if (filter === 'gelin' && ['gelin', 'topuz'].includes(category)) {
          shouldShow = true;
        } else if (filter === 'makyaj' && ['makyaj', 'kesim'].includes(category)) {
          shouldShow = true;
        }

        if (shouldShow) {
          card.style.display = 'flex';
          card.style.animation = 'fadeInCard 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });



  /* ==========================================================================
     6. ONE-CLICK ADDRESS COPY & TOAST NOTIFICATION
     ========================================================================== */
  const copyAddressBtn = document.getElementById('copyAddressBtn');
  const salonAddressText = document.getElementById('salonAddressText');
  const copyBtnLabel = document.getElementById('copyBtnLabel');
  const toastNotice = document.getElementById('toastNotice');
  const toastMessage = document.getElementById('toastMessage');

  let toastTimeout;

  const showToast = (message) => {
    if (!toastNotice) return;
    if (toastMessage) toastMessage.textContent = message;

    toastNotice.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastNotice.classList.remove('show');
    }, 3200);
  };

  if (copyAddressBtn && salonAddressText) {
    copyAddressBtn.addEventListener('click', async () => {
      const address = salonAddressText.textContent.trim();
      try {
        await navigator.clipboard.writeText(address);
        if (copyBtnLabel) {
          const originalText = copyBtnLabel.textContent;
          copyBtnLabel.textContent = 'Kopyalandı! ✓';
          setTimeout(() => {
            copyBtnLabel.textContent = originalText;
          }, 2000);
        }
        showToast('Salon adresi panoya başarıyla kopyalandı!');
      } catch (err) {
        // Fallback for non-https / older browsers
        const tempInput = document.createElement('textarea');
        tempInput.value = address;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);

        showToast('Adres panoya kopyalandı!');
      }
    });
  }

});
