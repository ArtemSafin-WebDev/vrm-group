(() => {
  function fitShortGallery(container, slides) {
    container.style.maxInlineSize = "";
    if (slides.length < 2) return;

    let trackWidth = 0;
    let widestSlide = 0;
    for (const slide of slides) {
      const width = slide.getBoundingClientRect().width;
      trackWidth += width + (parseFloat(getComputedStyle(slide).marginInlineEnd) || 0);
      widestSlide = Math.max(widestSlide, width);
    }

    // Leave room to navigate when every photo would fit in the viewport at once.
    if (widestSlide > 0 && trackWidth <= container.clientWidth + 1) {
      container.style.maxInlineSize = `${Math.ceil(widestSlide)}px`;
    }
  }

  function initGallerySlider(element) {
    const container = element.querySelector(".swiper");
    if (!container || container.swiper || typeof window.Swiper !== "function") return;

    const controls = element.querySelector(".gallery-slider__controls");
    const pagination = element.querySelector(".gallery-slider__pagination");
    const isArticle = element.classList.contains("gallery-slider--article");
    const slides = Array.from(container.querySelectorAll(":scope > .swiper-wrapper > .swiper-slide"));
    const fitOnResize = isArticle && slides.length > 1;

    if (fitOnResize) fitShortGallery(container, slides);

    function updateControls(slider) {
      if (controls) {
        controls.hidden = slider.slides.length <= 1 || (isArticle && slider.isLocked);
      }

      if (isArticle && pagination) {
        const current = slider.isLocked
          ? 1
          : slider.isEnd
            ? slider.slides.length
            : slider.activeIndex + 1;
        pagination.querySelector(".swiper-pagination-current").textContent = current;
        pagination.querySelector(".swiper-pagination-total").textContent = slider.slides.length;
      }
    }

    if (isArticle && pagination) {
      const current = document.createElement("span");
      current.className = "swiper-pagination-current";
      const total = document.createElement("span");
      total.className = "swiper-pagination-total";
      pagination.replaceChildren(current, "/", total);
    }

    const slider = new window.Swiper(container, {
      slidesPerView: "auto",
      slidesOffsetAfter() {
        if (!container.style.maxInlineSize) return 0;
        return Math.max(0, this.size - slides.at(-1).getBoundingClientRect().width);
      },
      speed: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 600,
      watchOverflow: true,
      updateOnWindowResize: !fitOnResize,
      a11y: {
        prevSlideMessage: "Предыдущий слайд",
        nextSlideMessage: "Следующий слайд",
        firstSlideMessage: "Первый слайд",
        lastSlideMessage: "Последний слайд",
        slideLabelMessage: "{{index}} из {{slidesLength}}",
      },
      pagination: !isArticle && pagination ? { el: pagination, type: "fraction" } : false,
      navigation: {
        prevEl: element.querySelector(".gallery-slider__arrow--prev"),
        nextEl: element.querySelector(".gallery-slider__arrow--next"),
      },
      on: {
        init: updateControls,
        slideChange: updateControls,
        resize: updateControls,
        lock: updateControls,
        unlock: updateControls,
      },
    });

    if (fitOnResize) {
      const viewport = container.parentElement;
      let width = viewport.clientWidth;
      const observer = new ResizeObserver(() => {
        if (!container.isConnected) {
          observer.disconnect();
          return;
        }

        if (width === viewport.clientWidth) return;
        width = viewport.clientWidth;
        const activeIndex = slider.activeIndex;
        fitShortGallery(container, slides);
        slider.update();
        slider.slideTo(activeIndex, 0, false);
        updateControls(slider);
      });
      observer.observe(viewport);
      slider.on("destroy", () => observer.disconnect());
    }
  }

  function initGallerySliders(root) {
    if (root.matches?.(".gallery-slider")) initGallerySlider(root);
    root.querySelectorAll(".gallery-slider").forEach(initGallerySlider);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => initGallerySliders(document), { once: true });
  } else {
    initGallerySliders(document);
  }

  window.acf?.addAction("render_block_preview/type=gallery-slider", ($block) => {
    initGallerySliders($block[0]);
  });
})();
