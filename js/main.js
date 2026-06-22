const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const tripForm = document.querySelector("[data-trip-form]");
const leadForm = document.querySelector("[data-lead-form]");
const formNote = document.querySelector("[data-form-note]");
const autoCarousels = document.querySelectorAll(
  "[data-destination-carousel], [data-testimonial-carousel]",
);

const syncHeaderState = () => {
  const isScrolled = window.scrollY > 12;
  header.classList.toggle("is-scrolled", isScrolled);
};

syncHeaderState();
window.addEventListener("scroll", syncHeaderState, { passive: true });

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  header.classList.toggle("nav-active", isOpen);
  document.body.classList.toggle("nav-open", isOpen);
});

nav.addEventListener("click", (event) => {
  if (!(event.target instanceof HTMLAnchorElement)) {
    return;
  }

  nav.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  header.classList.remove("nav-active");
  document.body.classList.remove("nav-open");
});

autoCarousels.forEach((carousel) => {
  const slides = Array.from(carousel.querySelectorAll("[data-carousel-slide]"));
  const dots = Array.from(carousel.querySelectorAll("[data-carousel-dot]"));
  const previousButton = carousel.querySelector("[data-carousel-prev]");
  const nextButton = carousel.querySelector("[data-carousel-next]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let activeIndex = Math.max(
    slides.findIndex((slide) => slide.classList.contains("is-active")),
    0,
  );
  let timerId;
  let isPaused = false;

  const showSlide = (index) => {
    activeIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeIndex;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
    });

    dots.forEach((dot, dotIndex) => {
      const isActive = dotIndex === activeIndex;
      dot.classList.toggle("is-active", isActive);
      dot.setAttribute("aria-current", String(isActive));
    });
  };

  const stopAutoplay = () => {
    window.clearInterval(timerId);
    timerId = undefined;
  };

  const startAutoplay = () => {
    if (reduceMotion || isPaused || timerId || slides.length < 2) {
      return;
    }

    timerId = window.setInterval(() => {
      showSlide(activeIndex + 1);
    }, 5600);
  };

  const restartAutoplay = () => {
    stopAutoplay();
    startAutoplay();
  };

  previousButton?.addEventListener("click", () => {
    showSlide(activeIndex - 1);
    restartAutoplay();
  });

  nextButton?.addEventListener("click", () => {
    showSlide(activeIndex + 1);
    restartAutoplay();
  });

  dots.forEach((dot, dotIndex) => {
    dot.addEventListener("click", () => {
      showSlide(dotIndex);
      restartAutoplay();
    });
  });

  carousel.addEventListener("mouseenter", () => {
    isPaused = true;
    stopAutoplay();
  });

  carousel.addEventListener("mouseleave", () => {
    isPaused = false;
    startAutoplay();
  });

  carousel.addEventListener("focusin", () => {
    isPaused = true;
    stopAutoplay();
  });

  carousel.addEventListener("focusout", () => {
    isPaused = false;
    startAutoplay();
  });

  showSlide(activeIndex);
  startAutoplay();
});

tripForm.addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#journeys").scrollIntoView({ behavior: "smooth" });
});

leadForm.addEventListener("submit", (event) => {
  event.preventDefault();
  leadForm.reset();
  formNote.textContent =
    "Thanks. This demo form is ready to connect to your lead backend.";
});
