// value
const ScrollTrigger = 200;
const ResetTrigger = 5;
const ShrunkClass = "shrunk";
const header = document.getElementById("shrinkHeader");
let isShrunk = false;

//

function updateShrinkHeader() {
  if (!header) return;

  const currentScroll = window.scrollY;

  if (!isShrunk && currentScroll > ScrollTrigger) {
    isShrunk = true;
    header.classList.add(ShrunkClass);
  } else if (isShrunk && currentScroll <= ResetTrigger) {
    isShrunk = false;
    header.classList.remove(ShrunkClass);
  }
}

window.addEventListener("scroll", updateShrinkHeader, { passive: true });
updateShrinkHeader();
