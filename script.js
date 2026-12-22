document.addEventListener("DOMContentLoaded", () => {

  // Mobile navigation
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute(
      "aria-label",
      open ? "Close navigation" : "Open navigation"
    );
  });

  document.querySelectorAll(".nav-link, .nav-cta").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Scroll reveal animations
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  // Experience counter animation
  const counter = document.querySelector(".count-up");

  if (counter && "IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      entries => {
        if (!entries[0].isIntersecting) return;

        const target = Number(counter.dataset.count || 23);
        const duration = 1400;
        const start = performance.now();

        function tick(now) {
          const progress = Math.min(
            (now - start) / duration,
            1
          );

          const eased = 1 - Math.pow(1 - progress, 4);
          counter.textContent = Math.round(target * eased);

          if (progress < 1) {
            requestAnimationFrame(tick);
          }
        }

        requestAnimationFrame(tick);
        counterObserver.disconnect();
      },
      { threshold: 0.5 }
    );

    counterObserver.observe(counter);
  } else if (counter) {
    counter.textContent = counter.dataset.count || "23";
  }

  // Product category filters
  const filterButtons = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(item =>
        item.classList.remove("active")
      );

      button.classList.add("active");

      const filter = button.dataset.filter;

      productCards.forEach(card => {
        const show =
          filter === "all" ||
          card.dataset.category === filter;

        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Product enquiry buttons
  const productSelect = document.getElementById("product");

  document.querySelectorAll(".product-enquire").forEach(button => {
    button.addEventListener("click", () => {
      productSelect.value = button.dataset.product;

      document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
      });

      window.setTimeout(() => {
        document.getElementById("name").focus();
      }, 550);
    });
  });

  // Gallery lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeButton = document.getElementById("lightboxClose");

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
  }

  document.querySelectorAll(".gallery-item").forEach(item => {
    item.addEventListener("click", () => {
      lightboxImage.src = item.dataset.image;
      lightboxImage.alt = item.querySelector("img").alt;

      lightboxCaption.textContent =
        item.dataset.caption || "";

      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  closeButton.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeLightbox();
    }
  });

  // Enquiry form
  // Opens the visitor's email application with the details prepared.
  const enquiryForm = document.getElementById("enquiryForm");
  const formStatus = document.getElementById("formStatus");

  enquiryForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!enquiryForm.reportValidity()) return;

    const value = id =>
      document.getElementById(id).value.trim();

    const subject = encodeURIComponent(
      `Website enquiry: ${value("product")}`
    );

    const body = encodeURIComponent(
`Dear Keshava Medi Devices Team,

I would like to make a business enquiry.

Name: ${value("name")}
Company: ${value("company") || "Not provided"}
Email: ${value("email")}
Phone: ${value("phone")}
Product: ${value("product")}

Message:
${value("message")}

Regards,
${value("name")}`
    );

    formStatus.textContent =
      "Your email application is opening. Review the details and press Send to submit your enquiry.";

    window.location.href =
      `mailto:ed@doraindustries.com?subject=${subject}&body=${body}`;
  });

  // Active navigation while scrolling
  const sections = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;

          document.querySelectorAll(".nav-link").forEach(link => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") ===
              `#${entry.target.id}`
            );
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach(section =>
      sectionObserver.observe(section)
    );
  }

  // Automatic copyright year
  document.getElementById("year").textContent =
    new Date().getFullYear();

});