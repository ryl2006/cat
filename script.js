/* ==========================================================================
   拾光影像工作室（Shiguang Studio）全站共用原生 JavaScript
   嚴格零框架／零外部套件，可直接於標準瀏覽器與 GitHub Pages 運行
   護欄規範：所有 DOM 操作前必先檢查元素存在，避免跨頁載入拋出錯誤
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initHeroCarousel();
  initGalleryFilterAndLightbox();
  initFaqAccordion();
  initContactForm();
});

/* --------------------------------------------------------------------------
   1. 手機版漢堡選單切換
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggleBtn = document.getElementById('menu-toggle');
  const siteNav = document.getElementById('site-nav');
  if (!toggleBtn || !siteNav) return;

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', String(!isExpanded));
    siteNav.classList.toggle('is-open', !isExpanded);
  });

  const navLinks = siteNav.querySelectorAll('a');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      toggleBtn.setAttribute('aria-expanded', 'false');
      siteNav.classList.remove('is-open');
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
      toggleBtn.setAttribute('aria-expanded', 'false');
      siteNav.classList.remove('is-open');
      toggleBtn.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && siteNav.classList.contains('is-open')) {
      toggleBtn.setAttribute('aria-expanded', 'false');
      siteNav.classList.remove('is-open');
    }
  });
}

/* --------------------------------------------------------------------------
   2. 首頁 Hero 三大主題輪播圖
   -------------------------------------------------------------------------- */
function initHeroCarousel() {
  const carousel = document.getElementById('hero-carousel');
  if (!carousel) return;

  const slides = Array.from(carousel.querySelectorAll('.hero-slide'));
  const dots = Array.from(carousel.querySelectorAll('.hero-dot'));
  const prevBtn = carousel.querySelector('.hero-control--prev');
  const nextBtn = carousel.querySelector('.hero-control--next');

  if (slides.length === 0) return;

  let currentIndex = 0;
  let timerId = null;
  const AUTOPLAY_MS = 5500;

  function goToSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === currentIndex;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    dots.forEach((dot, i) => {
      const active = i === currentIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', String(active));
    });
  }

  function startAutoplay() {
    stopAutoplay();
    timerId = window.setInterval(() => {
      goToSlide(currentIndex + 1);
    }, AUTOPLAY_MS);
  }

  function stopAutoplay() {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(currentIndex - 1);
      startAutoplay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToSlide(currentIndex + 1);
      startAutoplay();
    });
  }

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      goToSlide(index);
      startAutoplay();
    });
  });

  carousel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      goToSlide(currentIndex - 1);
      startAutoplay();
    } else if (event.key === 'ArrowRight') {
      goToSlide(currentIndex + 1);
      startAutoplay();
    }
  });

  carousel.addEventListener('mouseenter', stopAutoplay);
  carousel.addEventListener('mouseleave', startAutoplay);
  carousel.addEventListener('focusin', stopAutoplay);
  carousel.addEventListener('focusout', (event) => {
    if (!carousel.contains(event.relatedTarget)) {
      startAutoplay();
    }
  });

  goToSlide(0);
  startAutoplay();
}

/* --------------------------------------------------------------------------
   3. 首頁精選作品篩選（全部／形象照／情侶寫真／商業空間）與燈箱 Lightbox
   -------------------------------------------------------------------------- */
function initGalleryFilterAndLightbox() {
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  const lightbox = document.getElementById('lightbox');

  if (filterBtns.length > 0 && galleryItems.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selectedCategory = btn.getAttribute('data-filter') || 'all';

        filterBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');

        galleryItems.forEach((item) => {
          const itemCategory = item.getAttribute('data-category');
          const shouldShow =
            selectedCategory === 'all' || itemCategory === selectedCategory;
          item.classList.toggle('is-hidden', !shouldShow);
        });
      });
    });
  }

  if (!lightbox) return;

  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCategory = document.getElementById('lightbox-category');
  const closeBtn = document.getElementById('lightbox-close');
  const triggers = Array.from(document.querySelectorAll('.gallery-trigger'));

  function openLightbox(trigger) {
    if (!lightboxImg || !lightboxTitle || !lightboxCategory) return;

    const imgEl = trigger.querySelector('img');
    const title = trigger.getAttribute('data-title') || '';
    const categoryLabel = trigger.getAttribute('data-category-label') || '';

    if (imgEl) {
      lightboxImg.src = imgEl.getAttribute('src') || '';
      lightboxImg.alt = imgEl.getAttribute('alt') || title;
    }
    lightboxTitle.textContent = title;
    lightboxCategory.textContent = categoryLabel;

    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => openLightbox(trigger));
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeLightbox);
  }

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });
}

/* --------------------------------------------------------------------------
   4. 服務項目頁常見問題 FAQ 手風琴
   -------------------------------------------------------------------------- */
function initFaqAccordion() {
  const faqQuestions = Array.from(document.querySelectorAll('.faq-question'));
  if (faqQuestions.length === 0) return;

  faqQuestions.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      const answerId = btn.getAttribute('aria-controls');
      const answerPanel = answerId ? document.getElementById(answerId) : null;

      faqQuestions.forEach((otherBtn) => {
        if (otherBtn !== btn) {
          otherBtn.setAttribute('aria-expanded', 'false');
          const otherId = otherBtn.getAttribute('aria-controls');
          const otherPanel = otherId ? document.getElementById(otherId) : null;
          if (otherPanel) {
            otherPanel.style.maxHeight = '';
          }
        }
      });

      btn.setAttribute('aria-expanded', String(!isExpanded));
      if (answerPanel) {
        answerPanel.style.maxHeight = !isExpanded
          ? `${answerPanel.scrollHeight}px`
          : '';
      }
    });
  });
}

/* --------------------------------------------------------------------------
   5. 聯絡方式頁表單防呆、商業空間動態欄位與純前端送出轉換
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const serviceSelect = document.getElementById('service-type');
  const commercialFields = document.getElementById('commercial-fields');
  const dateInput = document.getElementById('shoot-date');
  const summaryBox = document.getElementById('booking-summary');
  const summaryPre = document.getElementById('summary-text');
  const copyBtn = document.getElementById('copy-summary-btn');
  const copyFeedback = document.getElementById('copy-feedback');
  const mailtoLink = document.getElementById('mailto-fallback');

  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.setAttribute('min', `${yyyy}-${mm}-${dd}`);
  }

  if (serviceSelect && window.location.search) {
    const params = new URLSearchParams(window.location.search);
    const preset = params.get('service');
    if (preset && Array.from(serviceSelect.options).some((opt) => opt.value === preset)) {
      serviceSelect.value = preset;
    }
  }

  function updateCommercialVisibility() {
    if (!serviceSelect || !commercialFields) return;
    const isCommercial = serviceSelect.value === '商業空間與品牌攝影';
    commercialFields.classList.toggle('is-visible', isCommercial);

    const companyInput = document.getElementById('company-name');
    if (companyInput) {
      companyInput.required = isCommercial;
    }
  }

  if (serviceSelect) {
    serviceSelect.addEventListener('change', updateCommercialVisibility);
    updateCommercialVisibility();
  }

  function setFieldError(inputEl, errorId, hasError) {
    const errorEl = document.getElementById(errorId);
    if (inputEl) {
      inputEl.classList.toggle('is-invalid', hasError);
    }
    if (errorEl) {
      errorEl.classList.toggle('is-visible', hasError);
    }
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nameInput = document.getElementById('client-name');
    const contactInput = document.getElementById('client-contact');
    const budgetSelect = document.getElementById('budget-range');
    const regionSelect = document.getElementById('shoot-region');
    const notesInput = document.getElementById('client-notes');
    const companyInput = document.getElementById('company-name');
    const quoteNeedSelect = document.getElementById('need-quote');
    const taxIdInput = document.getElementById('tax-id');

    let isValid = true;

    const nameVal = nameInput ? nameInput.value.trim() : '';
    const contactVal = contactInput ? contactInput.value.trim() : '';
    const serviceVal = serviceSelect ? serviceSelect.value : '';
    const budgetVal = budgetSelect ? budgetSelect.value : '';
    const dateVal = dateInput ? dateInput.value : '';
    const regionVal = regionSelect ? regionSelect.value : '';
    const notesVal = notesInput ? notesInput.value.trim() : '';

    setFieldError(nameInput, 'error-name', !nameVal);
    if (!nameVal) isValid = false;

    setFieldError(contactInput, 'error-contact', contactVal.length < 4);
    if (contactVal.length < 4) isValid = false;

    setFieldError(serviceSelect, 'error-service', !serviceVal);
    if (!serviceVal) isValid = false;

    setFieldError(budgetSelect, 'error-budget', !budgetVal);
    if (!budgetVal) isValid = false;

    const minDate = dateInput ? dateInput.getAttribute('min') || '' : '';
    const dateInvalid = !dateVal || (minDate && dateVal < minDate);
    setFieldError(dateInput, 'error-date', Boolean(dateInvalid));
    if (dateInvalid) isValid = false;

    const isCommercial = serviceVal === '商業空間與品牌攝影';
    const companyVal = companyInput ? companyInput.value.trim() : '';
    if (isCommercial) {
      setFieldError(companyInput, 'error-company', !companyVal);
      if (!companyVal) isValid = false;
    } else {
      setFieldError(companyInput, 'error-company', false);
    }

    if (!isValid) return;

    const lines = [
      '【拾光影像工作室｜預約檔期諮詢單】',
      `・聯絡人姓名：${nameVal}`,
      `・聯絡方式（Email / 手機 / LINE）：${contactVal}`,
      `・預約服務類別：${serviceVal}`,
      `・預算區間：${budgetVal}`,
      `・預計拍攝日期：${dateVal}`,
      `・拍攝地區：${regionVal || '雙北地區'}`
    ];

    if (isCommercial) {
      const quoteVal = quoteNeedSelect ? quoteNeedSelect.value : '是';
      const taxVal = taxIdInput ? taxIdInput.value.trim() : '';
      lines.push(`・公司／品牌名稱：${companyVal}`);
      lines.push(`・是否需要正式報價單：${quoteVal}`);
      if (taxVal) {
        lines.push(`・統一編號／發票抬頭：${taxVal}`);
      }
      lines.push('・備註：商業空間拍攝皆安排於非營業時間／完全淨空時段進行');
    }

    if (notesVal) {
      lines.push(`・需求補充說明：${notesVal}`);
    }

    const summaryText = lines.join('\n');

    if (summaryPre) {
      summaryPre.textContent = summaryText;
    }

    if (mailtoLink) {
      const subject = encodeURIComponent(`[官網預約諮詢] ${serviceVal} - ${nameVal} (${dateVal})`);
      const body = encodeURIComponent(summaryText);
      mailtoLink.setAttribute('href', `mailto:hello@shiguang-studio.tw?subject=${subject}&body=${body}`);
    }

    if (copyFeedback) {
      copyFeedback.textContent = '';
    }

    if (summaryBox) {
      summaryBox.classList.add('is-visible');
      summaryBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  if (copyBtn && summaryPre) {
    copyBtn.addEventListener('click', async () => {
      const textToCopy = summaryPre.textContent || '';
      try {
        await navigator.clipboard.writeText(textToCopy);
        if (copyFeedback) {
          copyFeedback.textContent = '已複製完整詢價內容！請開啟 LINE 搜尋官方帳號 @shiguang 貼上傳送即可完成預約確認。';
        }
      } catch (err) {
        const tempArea = document.createElement('textarea');
        tempArea.value = textToCopy;
        tempArea.setAttribute('readonly', '');
        tempArea.style.position = 'absolute';
        tempArea.style.left = '-9999px';
        document.body.appendChild(tempArea);
        tempArea.select();
        document.execCommand('copy');
        document.body.removeChild(tempArea);
        if (copyFeedback) {
          copyFeedback.textContent = '已複製完整詢價內容！請開啟 LINE 搜尋官方帳號 @shiguang 貼上傳送即可。';
        }
      }
    });
  }
}
