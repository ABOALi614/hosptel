window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  if (preloader) {
    preloader.classList.add("hide");
    setTimeout(() => preloader.remove(), 500);
  }
});

document.addEventListener("DOMContentLoaded", () => {
  AOS.init({ duration: 800, once: true, offset: 80 });

  new Swiper(".doctors-swiper", {
    loop: true,
    spaceBetween: 20,
    autoplay: { delay: 3200, disableOnInteraction: false },
    pagination: { el: ".doctors-swiper .swiper-pagination", clickable: true },
    breakpoints: {
      0: { slidesPerView: 1 },
      700: { slidesPerView: 2 },
      1000: { slidesPerView: 3 }
    }
  });

  new Swiper(".testimonials-swiper", {
    loop: true,
    spaceBetween: 20,
    autoplay: { delay: 3600, disableOnInteraction: false },
    pagination: { el: ".testimonials-swiper .swiper-pagination", clickable: true },
    breakpoints: {
      0: { slidesPerView: 1 },
      900: { slidesPerView: 2 }
    }
  });

  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      navMenu.classList.toggle("active");
    });
  }

  document.querySelectorAll(".dropdown > a").forEach((toggle) => {
    toggle.addEventListener("click", (e) => {
      if (window.innerWidth <= 860) {
        e.preventDefault();
        toggle.parentElement.classList.toggle("open");
      }
    });
  });

  document.querySelectorAll('.nav-menu a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 860) {
        navMenu.classList.remove("active");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  });

  const header = document.getElementById("header");
  const scrollTopBtn = document.getElementById("scrollTop");
  const onScroll = () => {
    if (window.scrollY > 120) {
      header.style.boxShadow = "0 10px 24px rgba(10, 61, 98, 0.16)";
      scrollTopBtn.classList.add("show");
    } else {
      header.style.boxShadow = "none";
      scrollTopBtn.classList.remove("show");
    }
  };
  window.addEventListener("scroll", onScroll);
  onScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const countUp = (counter) => {
    const target = Number(counter.getAttribute("data-target"));
    const duration = 1800;
    const startTime = performance.now();
    const isLarge = target > 999;

    const update = (currentTime) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      counter.textContent = isLarge ? value.toLocaleString() : value;
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  };

  const counters = document.querySelectorAll(".counter");
  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
          entry.target.dataset.animated = "true";
          countUp(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );
  counters.forEach((counter) => counterObserver.observe(counter));

  const appointmentForm = document.getElementById("appointmentForm");
  const formMessage = document.getElementById("formMessage");
  if (appointmentForm && formMessage) {
    appointmentForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(appointmentForm);
      const fields = ["name", "phone", "email", "department", "date"];
      const missing = fields.some((field) => !String(formData.get(field) || "").trim());
      const email = String(formData.get("email") || "").trim();
      const phone = String(formData.get("phone") || "").trim();

      if (missing) {
        formMessage.textContent = "Please fill all required fields.";
        formMessage.style.color = "#d62828";
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formMessage.textContent = "Please enter a valid email address.";
        formMessage.style.color = "#d62828";
        return;
      }
      if (!/^[+\d\s\-()]{7,}$/.test(phone)) {
        formMessage.textContent = "Please enter a valid phone number.";
        formMessage.style.color = "#d62828";
        return;
      }

      formMessage.textContent = "Appointment request submitted successfully. Our team will contact you shortly.";
      formMessage.style.color = "#00a896";
      appointmentForm.reset();
    });
  }

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxClose = document.getElementById("lightboxClose");
  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => {
      lightboxImage.src = item.src;
      lightbox.classList.add("show");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove("show");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("show")) closeLightbox();
  });
});
