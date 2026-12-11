document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".game-slide");
  const dotsContainer = document.getElementById("carouselDots");
  const prevBtn = document.getElementById("prevGameBtn");
  const nextBtn = document.getElementById("nextGameBtn");

  let currentIndex = 0;
  let updateCarousel = () => {};

  if (slides.length > 0 && dotsContainer && prevBtn && nextBtn) {
    const totalSlides = slides.length;

    // create dot max 3
    const maxDots = Math.min(totalSlides, 3); // <<<<<<<<<<<<<<<< max

    for (let i = 0; i < maxDots; i++) {
      const dot = document.createElement("span");
      dot.classList.add("dot");
      dotsContainer.appendChild(dot);
    }
    const dots = dotsContainer.querySelectorAll(".dot");

    updateCarousel = function () {
      slides.forEach((slide, index) => {
        slide.classList.toggle("active", index === currentIndex);
      });

      dots.forEach((dot, i) => {
        dot.classList.remove("center-active");
        if (totalSlides === 1 && i === 0) {
          dot.classList.add("center-active");
        } else if (totalSlides === 2 && i === currentIndex) {
          dot.classList.add("center-active");
        } else if (totalSlides >= 3 && i === 1) {
          dot.classList.add("center-active");
        }
      });
    };

    nextBtn.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % totalSlides;
      updateCarousel();
    });

    prevBtn.addEventListener("click", () => {
      currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
      updateCarousel();
    });

    updateCarousel();
  }

  // -------------------------------------------------------------------------------

  const carouselsWithGit = document.querySelectorAll(".game-carousel[data-github-url]");

  carouselsWithGit.forEach((carousel) => {
    const githubUrl = (carousel.getAttribute("data-github-url") || "").trim();
    if (!githubUrl) return;

    carousel.querySelectorAll(".slide-text-box").forEach((box) => {
      let topBar = box.querySelector(".slide-top-bar");
      const tabs = box.querySelector(".sub-slide-tabs");

      if (!topBar) {
        topBar = document.createElement("div");
        topBar.className = "slide-top-bar";

        if (tabs) {
          tabs.parentNode.insertBefore(topBar, tabs);
          topBar.appendChild(tabs);
        } else {
          box.prepend(topBar);
        }
      }

      if (!topBar.querySelector(".slide-git-btn")) {
        const gitBtn = document.createElement("a");
        gitBtn.href = githubUrl;
        gitBtn.target = "_blank";
        gitBtn.rel = "noopener noreferrer";
        gitBtn.className = "slide-git-btn";
        gitBtn.title = "GitHub this project";
        gitBtn.innerHTML = '<i class="fa-brands fa-github"></i>';
        topBar.prepend(gitBtn);
      }
    });
  });

  // -------------------------------------------------------------------------------

  const slideBoxes = document.querySelectorAll(".slide-text-box");

  slideBoxes.forEach((box) => {
    const tabBtns = box.querySelectorAll(".sub-tab-btn");
    const subPages = box.querySelectorAll(".sub-slide-page");

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-target");

        tabBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        subPages.forEach((page) => {
          if (page.getAttribute("data-page") === target) {
            page.classList.add("active");
          } else {
            page.classList.remove("active");
          }
        });
      });
    });
  });

  // -------------------------------------------------------------------------------------

  const jumpLinks = document.querySelectorAll(".jump-to-slide");
  const slideList = Array.from(slides);

  jumpLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#") || href === "#") return;

      const targetEl = document.querySelector(href);
      if (!targetEl) return;

      e.preventDefault();

      const targetSlide = targetEl.closest(".game-slide");
      if (targetSlide) {
        const targetIndex = slideList.indexOf(targetSlide);
        if (targetIndex !== -1) {
          currentIndex = targetIndex;
          updateCarousel();
        }

        const tabTarget = targetEl.classList.contains("sub-slide-page")
          ? targetEl.getAttribute("data-page")
          : link.getAttribute("data-tab");

        if (tabTarget) {
          const targetTabBtn = targetSlide.querySelector(
            `.sub-tab-btn[data-target="${tabTarget}"]`,
          );
          if (targetTabBtn) {
            targetTabBtn.click();
          }
        }
      }

      const scrollTarget = targetEl.closest(".stack-section") || targetEl;
      scrollTarget.scrollIntoView({ behavior: "smooth" });
    });
  });
});

// ------------------------------------------------------------------------------------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {
  const imageContainers = document.querySelectorAll(".sub-slide-image");
  if (imageContainers.length === 0) return;

  const lightbox = document.createElement("div");
  lightbox.className = "img-lightbox-modal";
  lightbox.innerHTML = `
    <button type="button" class="close-lightbox-btn" title="ปิด (Esc)">&times;</button>
    <img src="" alt="Expanded View" />
  `;
  document.body.appendChild(lightbox);

  const lightboxImg = lightbox.querySelector("img");
  const closeBtn = lightbox.querySelector(".close-lightbox-btn");

  const openLightbox = (src) => {
    lightboxImg.src = src;
    lightbox.classList.add("open");
  };

  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lightboxImg.src = "";
  };

  imageContainers.forEach((container) => {
    const img = container.querySelector("img");
    if (!img) return;

    const expandBtn = document.createElement("button");
    expandBtn.type = "button";
    expandBtn.className = "expand-img-btn";
    expandBtn.innerHTML = "⛶";
    expandBtn.title = "ขยายรูปภาพ";

    expandBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openLightbox(img.src);
    });

    img.addEventListener("click", () => {
      openLightbox(img.src);
    });

    container.appendChild(expandBtn);
  });

  closeBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("open")) {
      closeLightbox();
    }
  });
});
