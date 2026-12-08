// value
const ScrollTrigger = 200;
const ResetTrigger = 5;
const HiddenClass = "hidden";
const header = document.getElementById("shrinkHeader");
let isHidden = false;

//

function updateShrinkHeader() {
  if (!header) return;

  const currentScroll = window.scrollY;

  if (!isHidden && currentScroll > ScrollTrigger) {
    isHidden = true;
    header.classList.add(HiddenClass);
  } else if (isHidden && currentScroll <= ResetTrigger) {
    isHidden = false;
    header.classList.remove(HiddenClass);
  }
}

window.addEventListener("scroll", updateShrinkHeader, { passive: true });
updateShrinkHeader();
