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
