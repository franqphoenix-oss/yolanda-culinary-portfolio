// Menu Icon toggle function

const menuIcon = document.querySelector("#menu-icon");
const navLinks = document.querySelector(".nav-links");

menuIcon.onclick = () => {
  navLinks.classList.toggle("active");
};

// Experience & .reveal animation javascript

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  const windowHeight = window.innerHeight;

  reveals.forEach((el) => {
    const rect = el.getBoundingClientRect();
    const elementTop = rect.top;

    if (elementTop < windowHeight - 50) {
      el.classList.add("active");
    }
  });
}

// 🔁 RESET FUNCTION
function resetAnimations() {
  reveals.forEach((el) => {
    el.classList.remove("active");
  });

  // re-trigger after tiny delay so animation plays again
  setTimeout(revealOnScroll, 80);
}

// 📍 DETECT TOP / BOTTOM
let scrollTimeout;

window.addEventListener("scroll", () => {
  clearTimeout(scrollTimeout);

  scrollTimeout = setTimeout(() => {
    const scrollTop = window.scrollY;
    const scrollBottom =
      window.innerHeight + scrollTop >= document.body.offsetHeight - 2;

    if (scrollTop === 0 || scrollBottom) {
      resetAnimations();
    }
  }, 900); // ⏱ your 0.3s delay

  revealOnScroll();
});

window.addEventListener("load", revealOnScroll);
