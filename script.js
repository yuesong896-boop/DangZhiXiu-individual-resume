(function () {
  'use strict';

  // 英雄区背景轮播：图片放在 images/hero/，命名为 hero-1.jpg、hero-2.jpg … 最多 hero-10.jpg
  var heroBg = document.getElementById('hero-bg');
  if (heroBg) {
    var slides = heroBg.querySelectorAll('.hero-bg-slide');
    var imageDir = heroBg.getAttribute('data-image-dir') || 'images/hero';
    var imageCount = parseInt(heroBg.getAttribute('data-image-count'), 10) || 8;
    var imageExt = heroBg.getAttribute('data-image-ext') || 'jpg';
    var currentSlide = 0;

    for (var i = 0; i < slides.length; i++) {
      if (i < imageCount) {
        slides[i].style.backgroundImage = 'url(' + imageDir + '/hero-' + (i + 1) + '.' + imageExt + ')';
      }
    }

    function nextHeroSlide() {
      slides[currentSlide].classList.remove('active');
      currentSlide = (currentSlide + 1) % imageCount;
      slides[currentSlide].classList.add('active');
    }

    if (imageCount > 0) {
      slides[0].classList.add('active');
      setInterval(nextHeroSlide, 4500);
    }
  }

  // 分类筛选
  var filterBtns = document.querySelectorAll('.filter-btn');
  var galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var category = this.getAttribute('data-category');
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      this.classList.add('active');

      galleryItems.forEach(function (item) {
        var itemCategory = item.getAttribute('data-category');
        if (category === 'all' || itemCategory === category) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // 移动端导航
  var navToggle = document.querySelector('.nav-toggle');
  var navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
      navLinks.classList.toggle('open');
    });
  }

  // 灯箱：点击作品放大
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.querySelector('.lightbox-img');
  var lightboxCaption = document.querySelector('.lightbox-caption');
  var lightboxClose = document.querySelector('.lightbox-close');

  function openLightbox(frame) {
    var img = frame.querySelector('.gallery-img');
    var title = frame.querySelector('.gallery-overlay h3');
    var sub = frame.querySelector('.gallery-overlay p');
    if (!img || !lightbox) return;

    if (img.tagName === 'IMG' && img.src) {
      lightboxImg.style.backgroundImage = 'url(' + img.src + ')';
    } else if (img.style.backgroundImage) {
      lightboxImg.style.backgroundImage = img.style.backgroundImage;
    } else {
      lightboxImg.style.backgroundImage = '';
      lightboxImg.style.background = window.getComputedStyle(img).background;
    }
    lightboxImg.style.backgroundSize = 'contain';
    lightboxImg.style.backgroundPosition = 'center';
    lightboxImg.style.backgroundRepeat = 'no-repeat';
    lightboxCaption.textContent = title ? title.textContent + (sub ? ' · ' + sub.textContent : '') : '';
    lightbox.setAttribute('aria-hidden', 'false');
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.gallery-frame').forEach(function (frame) {
    frame.addEventListener('click', function () {
      openLightbox(frame);
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lightbox && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });
})();
