document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".game-slide");
  const dotsContainer = document.getElementById("carouselDots");
  const prevBtn = document.getElementById("prevGameBtn");
  const nextBtn = document.getElementById("nextGameBtn");

  if (slides.length === 0) return;

  let currentIndex = 0;
  const totalSlides = slides.length;

  // create dot max 3
  const maxDots = Math.min(totalSlides, 3); // <<<<<<<<<<<<<<<< max

  for (let i = 0; i < maxDots; i++) {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    dotsContainer.appendChild(dot);
  }
  const dots = dotsContainer.querySelectorAll(".dot");

  function updateCarousel() {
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
  }

  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateCarousel();
  });

  prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateCarousel();
  });

  updateCarousel();
});

// -------------------------------------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {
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
});
