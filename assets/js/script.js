'use strict';



/**
 * PRELOAD
 * 
 * loading will be end after document is loaded
 */

const preloader = document.querySelector("[data-preaload]");

window.addEventListener("load", function () {
  if (preloader) {
    preloader.classList.add("loaded");
    document.body.classList.add("loaded");
  }
});

// Fallback timeout to dismiss preloader after 3 seconds
setTimeout(function() {
  if (preloader && !preloader.classList.contains("loaded")) {
    preloader.classList.add("loaded");
    document.body.classList.add("loaded");
  }
}, 3000);



/**
 * add event listener on multiple elements
 */

const addEventOnElements = function (elements, eventType, callback) {
  for (let i = 0, len = elements.length; i < len; i++) {
    elements[i].addEventListener(eventType, callback);
  }
}



/**
 * NAVBAR
 */

const navbar = document.querySelector("[data-navbar]");
const navTogglers = document.querySelectorAll("[data-nav-toggler]");
const overlay = document.querySelector("[data-overlay]");

const toggleNavbar = function () {
  navbar.classList.toggle("active");
  overlay.classList.toggle("active");
  document.body.classList.toggle("nav-active");
}

addEventOnElements(navTogglers, "click", toggleNavbar);



/**
 * HEADER & BACK TOP BTN
 * Smart navbar: hides on scroll down, reappears on scroll up
 */

const header = document.querySelector("[data-header]");
const backTopBtn = document.querySelector("[data-back-top-btn]");

let lastScrollPos = 0;

window.addEventListener("scroll", function () {
  const currentScroll = window.scrollY;

  /* active state for box-shadow & back-to-top btn */
  if (currentScroll >= 50) {
    header.classList.add("active");
    if (backTopBtn) backTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    if (backTopBtn) backTopBtn.classList.remove("active");
  }

  /* hide on scroll DOWN, show on scroll UP */
  if (currentScroll > lastScrollPos && currentScroll > 100) {
    header.classList.add("hide");
  } else {
    header.classList.remove("hide");
  }

  lastScrollPos = currentScroll <= 0 ? 0 : currentScroll;
});



/**
 * HERO SLIDER
 */

const heroSlider = document.querySelector("[data-hero-slider]");
const heroSliderItems = document.querySelectorAll("[data-hero-slider-item]");
const heroSliderPrevBtn = document.querySelector("[data-prev-btn]");
const heroSliderNextBtn = document.querySelector("[data-next-btn]");

if (heroSlider && heroSliderItems.length > 0 && heroSliderPrevBtn && heroSliderNextBtn) {
  let currentSlidePos = 0;
  let lastActiveSliderItem = heroSliderItems[0];

  const updateSliderPos = function () {
    lastActiveSliderItem.classList.remove("active");
    heroSliderItems[currentSlidePos].classList.add("active");
    lastActiveSliderItem = heroSliderItems[currentSlidePos];
  }

  const slideNext = function () {
    if (currentSlidePos >= heroSliderItems.length - 1) {
      currentSlidePos = 0;
    } else {
      currentSlidePos++;
    }

    updateSliderPos();
  }

  heroSliderNextBtn.addEventListener("click", slideNext);

  const slidePrev = function () {
    if (currentSlidePos <= 0) {
      currentSlidePos = heroSliderItems.length - 1;
    } else {
      currentSlidePos--;
    }

    updateSliderPos();
  }

  heroSliderPrevBtn.addEventListener("click", slidePrev);

  /**
   * auto slide
   */

  let autoSlideInterval;

  const autoSlide = function () {
    autoSlideInterval = setInterval(function () {
      slideNext();
    }, 7000);
  }

  addEventOnElements([heroSliderNextBtn, heroSliderPrevBtn], "mouseover", function () {
    clearInterval(autoSlideInterval);
  });

  addEventOnElements([heroSliderNextBtn, heroSliderPrevBtn], "mouseout", autoSlide);

  window.addEventListener("load", autoSlide);
}



/**
 * PARALLAX EFFECT
 */

const parallaxItems = document.querySelectorAll("[data-parallax-item]");

if (parallaxItems.length > 0) {
  let x, y;

  window.addEventListener("mousemove", function (event) {

    x = (event.clientX / window.innerWidth * 10) - 5;
    y = (event.clientY / window.innerHeight * 10) - 5;

    // reverse the number eg. 20 -> -20, -5 -> 5
    x = x - (x * 2);
    y = y - (y * 2);

    for (let i = 0, len = parallaxItems.length; i < len; i++) {
      x = x * Number(parallaxItems[i].dataset.parallaxSpeed);
      y = y * Number(parallaxItems[i].dataset.parallaxSpeed);
      parallaxItems[i].style.transform = `translate3d(${x}px, ${y}px, 0px)`;
    }

  });
}



/**
 * ACCORDION IMAGE GALLERY WITH AUTO-SLIDING
 */

const accordionGallery = document.querySelector("[data-accordion-gallery]");
const accordionTrack = document.querySelector("[data-accordion-track]");
const accordionSlides = document.querySelectorAll("[data-accordion-slide]");
const accordionDots = document.querySelectorAll("[data-accordion-dot]");
const accordionPrevBtn = document.querySelector("[data-accordion-prev]");
const accordionNextBtn = document.querySelector("[data-accordion-next]");

if (accordionGallery && accordionTrack && accordionSlides.length > 0) {
  const totalSlides = accordionSlides.length;
  let currentSlide = 0;
  let currentItemIndex = 0;
  let autoSlideInterval = null;

  const getSlideItems = (slideIndex) => {
    return Array.from(accordionSlides[slideIndex].querySelectorAll("[data-accordion-item]"));
  };

  const setActiveItem = (slideItems, index) => {
    slideItems.forEach((item, idx) => {
      item.classList.toggle("active", idx === index);
    });
    currentItemIndex = index;
  };

  const goToSlide = (slideIndex, activeIdx = 0) => {
    currentSlide = (slideIndex + totalSlides) % totalSlides;
    accordionTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

    accordionDots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === currentSlide);
    });

    const slideItems = getSlideItems(currentSlide);
    if (slideItems.length > 0) {
      setActiveItem(slideItems, Math.min(activeIdx, slideItems.length - 1));
    }
  };

  const nextSlide = () => {
    const slideItems = getSlideItems(currentSlide);
    if (currentItemIndex + 1 < slideItems.length) {
      setActiveItem(slideItems, currentItemIndex + 1);
    } else {
      goToSlide(currentSlide + 1, 0);
    }
  };

  const prevSlide = () => {
    const slideItems = getSlideItems(currentSlide);
    if (currentItemIndex - 1 >= 0) {
      setActiveItem(slideItems, currentItemIndex - 1);
    } else {
      const prevIdx = (currentSlide - 1 + totalSlides) % totalSlides;
      const prevItems = getSlideItems(prevIdx);
      goToSlide(prevIdx, Math.max(0, prevItems.length - 1));
    }
  };

  const startAutoSlide = () => {
    stopAutoSlide();
    autoSlideInterval = setInterval(nextSlide, 3200);
  };

  const stopAutoSlide = () => {
    if (autoSlideInterval) {
      clearInterval(autoSlideInterval);
      autoSlideInterval = null;
    }
  };

  accordionSlides.forEach((slide, slideIdx) => {
    const items = slide.querySelectorAll("[data-accordion-item]");
    items.forEach((item, itemIdx) => {
      const activate = () => {
        if (slideIdx === currentSlide) {
          setActiveItem(Array.from(items), itemIdx);
        }
      };
      item.addEventListener("mouseenter", activate);
      item.addEventListener("click", activate);
    });
  });

  accordionDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      goToSlide(Number(dot.dataset.accordionDot), 0);
      startAutoSlide();
    });
  });

  if (accordionPrevBtn) {
    accordionPrevBtn.addEventListener("click", () => {
      prevSlide();
      startAutoSlide();
    });
  }

  if (accordionNextBtn) {
    accordionNextBtn.addEventListener("click", () => {
      nextSlide();
      startAutoSlide();
    });
  }

  accordionGallery.addEventListener("mouseenter", stopAutoSlide);
  accordionGallery.addEventListener("mouseleave", startAutoSlide);

  goToSlide(0, 0);
  startAutoSlide();
}



/**
 * HOMEPAGE PROMO POPUP (1.5s delay)
 */

const promoPopup = document.getElementById("promoPopup");

if (promoPopup) {
  const promoCloseTriggers = promoPopup.querySelectorAll("[data-promo-close]");

  const openPromoPopup = () => {
    promoPopup.hidden = false;
    window.requestAnimationFrame(() => {
      promoPopup.classList.add("is-open");
    });
  };

  const closePromoPopup = () => {
    promoPopup.classList.remove("is-open");
    window.setTimeout(() => {
      promoPopup.hidden = true;
    }, 350);
  };

  promoCloseTriggers.forEach((trigger) => {
    trigger.addEventListener("click", closePromoPopup);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && promoPopup.classList.contains("is-open")) {
      closePromoPopup();
    }
  });

  window.setTimeout(openPromoPopup, 1500);
}



/**
 * 5-STAR REVIEWS CAROUSEL
 */

const reviewsCarousel = document.querySelector("[data-reviews-carousel]");

if (reviewsCarousel) {
  const reviewsTrack = reviewsCarousel.querySelector("[data-reviews-track]");
  const reviewSlides = reviewsCarousel.querySelectorAll(".review-slide");
  const prevReviewBtn = reviewsCarousel.querySelector("[data-reviews-prev]");
  const nextReviewBtn = reviewsCarousel.querySelector("[data-reviews-next]");
  const reviewDots = document.querySelectorAll("[data-review-dot]");

  let currentReviewIndex = 0;
  let reviewAutoTimer = null;
  let touchStartX = 0;

  const goToReview = (index) => {
    const total = reviewSlides.length;
    currentReviewIndex = ((index % total) + total) % total;
    if (reviewsTrack) {
      reviewsTrack.style.transform = `translate3d(-${currentReviewIndex * 100}%, 0, 0)`;
    }
    reviewDots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === currentReviewIndex);
    });
  };

  const stopReviewAuto = () => {
    if (reviewAutoTimer) {
      window.clearInterval(reviewAutoTimer);
      reviewAutoTimer = null;
    }
  };

  const startReviewAuto = () => {
    stopReviewAuto();
    reviewAutoTimer = window.setInterval(() => {
      goToReview(currentReviewIndex + 1);
    }, 5500);
  };

  if (prevReviewBtn) {
    prevReviewBtn.addEventListener("click", () => {
      goToReview(currentReviewIndex - 1);
      startReviewAuto();
    });
  }

  if (nextReviewBtn) {
    nextReviewBtn.addEventListener("click", () => {
      goToReview(currentReviewIndex + 1);
      startReviewAuto();
    });
  }

  reviewDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      goToReview(Number(dot.dataset.reviewDot));
      startReviewAuto();
    });
  });

  reviewsCarousel.addEventListener("mouseenter", stopReviewAuto);
  reviewsCarousel.addEventListener("mouseleave", startReviewAuto);

  reviewsCarousel.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].clientX;
    stopReviewAuto();
  }, { passive: true });

  reviewsCarousel.addEventListener("touchend", (e) => {
    const deltaX = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(deltaX) > 40) {
      goToReview(deltaX < 0 ? currentReviewIndex + 1 : currentReviewIndex - 1);
    }
    startReviewAuto();
  }, { passive: true });

  goToReview(0);
  startReviewAuto();
}



/**
 * STORY SECTION 3-PIC CAROUSEL
 */

const aboutCarousel = document.querySelector("[data-about-carousel]");

if (aboutCarousel) {
  const aboutTrack = aboutCarousel.querySelector("[data-about-track]");
  const aboutSlides = aboutCarousel.querySelectorAll(".about-carousel-slide");
  const prevAboutBtn = aboutCarousel.querySelector("[data-about-prev]");
  const nextAboutBtn = aboutCarousel.querySelector("[data-about-next]");
  const aboutDots = aboutCarousel.querySelectorAll("[data-about-dot]");

  let currentAboutIndex = 0;
  let aboutAutoTimer = null;
  let aboutTouchStartX = 0;

  const goToAboutSlide = (index) => {
    const total = aboutSlides.length;
    currentAboutIndex = ((index % total) + total) % total;
    if (aboutTrack) {
      aboutTrack.style.transform = `translate3d(-${currentAboutIndex * 100}%, 0, 0)`;
    }
    aboutDots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === currentAboutIndex);
    });
  };

  const stopAboutAuto = () => {
    if (aboutAutoTimer) {
      window.clearInterval(aboutAutoTimer);
      aboutAutoTimer = null;
    }
  };

  const startAboutAuto = () => {
    stopAboutAuto();
    aboutAutoTimer = window.setInterval(() => {
      goToAboutSlide(currentAboutIndex + 1);
    }, 4500);
  };

  if (prevAboutBtn) {
    prevAboutBtn.addEventListener("click", () => {
      goToAboutSlide(currentAboutIndex - 1);
      startAboutAuto();
    });
  }

  if (nextAboutBtn) {
    nextAboutBtn.addEventListener("click", () => {
      goToAboutSlide(currentAboutIndex + 1);
      startAboutAuto();
    });
  }

  aboutDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      goToAboutSlide(Number(dot.dataset.aboutDot));
      startAboutAuto();
    });
  });

  aboutCarousel.addEventListener("mouseenter", stopAboutAuto);
  aboutCarousel.addEventListener("mouseleave", startAboutAuto);

  aboutCarousel.addEventListener("touchstart", (e) => {
    aboutTouchStartX = e.changedTouches[0].clientX;
    stopAboutAuto();
  }, { passive: true });

  aboutCarousel.addEventListener("touchend", (e) => {
    const deltaX = e.changedTouches[0].clientX - aboutTouchStartX;
    if (Math.abs(deltaX) > 40) {
      goToAboutSlide(deltaX < 0 ? currentAboutIndex + 1 : currentAboutIndex - 1);
    }
    startAboutAuto();
  }, { passive: true });

  goToAboutSlide(0);
  startAboutAuto();
}
