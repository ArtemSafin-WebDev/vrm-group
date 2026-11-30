(() => {
  function initGallerySlider(element) {
    const container = element.querySelector(".swiper");
    if (!container || container.swiper || typeof window.Swiper !== "function") return;

    const controls = element.querySelector(".gallery-slider__controls");
    const pagination = element.querySelector(".gallery-slider__pagination");
    const isArticle = element.classList.contains("gallery-slider--article");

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

    new window.Swiper(container, {
      slidesPerView: "auto",
      speed: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 600,
      watchOverflow: true,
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
