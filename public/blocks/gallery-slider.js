(() => {
  function initGallerySlider(element) {
    const container = element.querySelector(".swiper");
    if (!container || container.swiper || typeof window.Swiper !== "function") return;

    const pagination = element.querySelector(".gallery-slider__pagination");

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
      pagination: pagination ? { el: pagination, type: "fraction" } : false,
      navigation: {
        prevEl: element.querySelector(".gallery-slider__arrow--prev"),
        nextEl: element.querySelector(".gallery-slider__arrow--next"),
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
