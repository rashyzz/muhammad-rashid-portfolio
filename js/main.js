document.addEventListener("DOMContentLoaded", () => {
  // 0. Avengers Stark-Tech HUD Preloader
  const avengersLoader = document.getElementById("avengersLoader");
  const loaderStatus = document.getElementById("loaderStatus");
  if (avengersLoader) {
    const statusSteps = [
      { delay: 800, text: "LOADING PYTHON & DJANGO MODULES..." },
      { delay: 1750, text: "SYSTEMS ONLINE // WELCOME" }
    ];
    statusSteps.forEach((step) => {
      setTimeout(() => {
        if (loaderStatus) loaderStatus.textContent = step.text;
      }, step.delay);
    });

    const hideLoader = () => {
      setTimeout(() => {
        document.body.classList.add("hud-ready");
        avengersLoader.classList.add("loader-hidden");
        setTimeout(() => avengersLoader.remove(), 700);
      }, 2500);
    };

    if (document.readyState === "complete") {
      hideLoader();
    } else {
      window.addEventListener("load", hideLoader, { once: true });
    }
  }

  // 1. Dynamic footer year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Dark / Light theme toggle with localStorage persistence
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");

  const applyTheme = (theme) => {
    htmlEl.setAttribute("data-bs-theme", theme);
    if (themeIcon) {
      themeIcon.className = theme === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
    }
  };

  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = htmlEl.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
      localStorage.setItem("portfolio-theme", nextTheme);
      applyTheme(nextTheme);
    });
  }

  // 3. Typing animation for hero roles
  const typedRoleEl = document.getElementById("typedRole");
  const roles = [
    "Python & Django",
    "Django REST & JWT",
    "React.js & JavaScript",
    "MySQL & Bootstrap 5"
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const typeLoop = () => {
    if (!typedRoleEl) return;
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typedRoleEl.textContent = currentRole.slice(0, --charIndex);
    } else {
      typedRoleEl.textContent = currentRole.slice(0, ++charIndex);
    }

    let delay = isDeleting ? 45 : 85;
    if (!isDeleting && charIndex === currentRole.length) {
      delay = 1600;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 350;
    }

    setTimeout(typeLoop, delay);
  };
  typeLoop();

  // 4. Project category filtering
  const filterButtons = document.querySelectorAll("#projectFilters .btn-filter");
  const projectItems = document.querySelectorAll(".project-item");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      projectItems.forEach((item) => {
        const matches = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("d-none", !matches);
        item.classList.remove("filter-show");
        if (matches) {
          void item.offsetWidth;
          item.classList.add("filter-show");
        }
      });
    });
  });

  // 5. Project details modal population
  const projectModalEl = document.getElementById("projectModal");
  const projectModal = projectModalEl ? new bootstrap.Modal(projectModalEl) : null;

  document.querySelectorAll(".view-project-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!projectModal) return;
      document.getElementById("projectModalLabel").textContent = btn.dataset.title || "";
      document.getElementById("modalCategory").textContent = btn.dataset.category || "";
      document.getElementById("modalSummary").textContent = btn.dataset.summary || "";
      document.getElementById("modalStack").textContent = btn.dataset.stack || "";
      document.getElementById("modalGithub").href = btn.dataset.github || "#";
      document.getElementById("modalLive").href = btn.dataset.live || "#";

      const highlightsList = document.getElementById("modalHighlights");
      highlightsList.innerHTML = "";
      const highlights = (btn.dataset.highlights || "").split("|").filter(Boolean);
      highlights.forEach((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        highlightsList.appendChild(li);
      });

      projectModal.show();
    });
  });

  // 6. Collapse mobile navbar & trigger Stark HUD jump sweep on nav click
  const navbarCollapse = document.getElementById("navbarNav");
  const hudTeleportFlash = document.getElementById("hudTeleportFlash");
  document.querySelectorAll("#mainNav .nav-link, .navbar-brand").forEach((link) => {
    link.addEventListener("click", () => {
      if (hudTeleportFlash) {
        hudTeleportFlash.classList.remove("active");
        void hudTeleportFlash.offsetWidth;
        hudTeleportFlash.classList.add("active");
      }
      if (navbarCollapse) {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) {
          bsCollapse.hide();
        }
      }
    });
  });

  // 6b. HUD scroll progress beam
  const hudScrollProgress = document.getElementById("hudScrollProgress");
  if (hudScrollProgress) {
    const updateScrollProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      hudScrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    };
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    updateScrollProgress();
  }

  // 7. Contact form validation & demo submission
  const contactForm = document.getElementById("contactForm");
  const formAlert = document.getElementById("formAlert");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.checkValidity()) {
        event.stopPropagation();
        contactForm.classList.add("was-validated");
        return;
      }

      contactForm.classList.remove("was-validated");
      contactForm.reset();
      if (formAlert) {
        formAlert.classList.remove("d-none");
        setTimeout(() => formAlert.classList.add("d-none"), 5000);
      }
    });
  }

  // 8. IntersectionObserver scroll-reveal with subtle stagger
  const revealElements = document.querySelectorAll(".reveal");
  document.querySelectorAll(".row").forEach((row) => {
    const rowReveals = row.querySelectorAll(":scope > .reveal");
    rowReveals.forEach((el, idx) => {
      el.style.transitionDelay = `${Math.min(idx * 90, 360)}ms`;
    });
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealElements.forEach((el) => observer.observe(el));

    // 8b. Avengers HUD Section-to-Section Scroll Scanner & Armor Materialize
    const hudSections = document.querySelectorAll("section[id]:not(#hero)");
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const sec = entry.target;
          if (entry.isIntersecting) {
            sec.classList.add("section-entered");
            sec.classList.remove("section-scanning");
            void sec.offsetWidth;
            sec.classList.add("section-scanning");
          } else {
            sec.classList.remove("section-scanning");
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -60px 0px" }
    );
    hudSections.forEach((sec) => sectionObserver.observe(sec));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
    document.querySelectorAll("section[id]:not(#hero)").forEach((sec) => sec.classList.add("section-entered"));
  }

  // 9. Card mouse-follow spotlight glow
  document.querySelectorAll(".custom-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });

  // 10. Custom cursor (dot + smooth trailing ring) on fine-pointer devices
  const cursorDot = document.getElementById("cursorDot");
  const cursorRing = document.getElementById("cursorRing");
  const prefersFinePointer = window.matchMedia("(pointer: fine)").matches;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (cursorDot && cursorRing && prefersFinePointer && !prefersReducedMotion) {
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let hasMoved = false;

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(animateRing);
    };
    requestAnimationFrame(animateRing);

    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
      if (!hasMoved) {
        ringX = mouseX;
        ringY = mouseY;
        hasMoved = true;
        document.body.classList.add("cursor-visible");
      }
    });

    document.addEventListener("mouseleave", () => {
      document.body.classList.remove("cursor-visible");
    });

    document.addEventListener("mouseenter", () => {
      if (hasMoved) {
        document.body.classList.add("cursor-visible");
      }
    });

    document.addEventListener("mousedown", () => {
      cursorDot.classList.add("cursor-active");
      cursorRing.classList.add("cursor-active");
    });

    document.addEventListener("mouseup", () => {
      cursorDot.classList.remove("cursor-active");
      cursorRing.classList.remove("cursor-active");
    });

    const interactiveSelector = "a, button, input, textarea, .project-card, .skill-card, .stat-card, .skill-badge, .hero-3d-card";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(interactiveSelector)) {
        cursorDot.classList.add("cursor-hover");
        cursorRing.classList.add("cursor-hover");
      }
    });

    document.addEventListener("mouseout", (e) => {
      if (e.target.closest(interactiveSelector)) {
        cursorDot.classList.remove("cursor-hover");
        cursorRing.classList.remove("cursor-hover");
      }
    });
  }

  // 11. 3D tilt & glare effect on Hero Portrait Card
  const hero3dCard = document.getElementById("hero3dCard");
  if (hero3dCard && prefersFinePointer && !prefersReducedMotion) {
    const maxTilt = 14;

    hero3dCard.addEventListener("mousemove", (e) => {
      const rect = hero3dCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateY = ((x - centerX) / centerX) * maxTilt;
      const rotateX = -((y - centerY) / centerY) * maxTilt;

      hero3dCard.style.transition = "transform 0.08s ease-out, box-shadow 0.35s ease";
      hero3dCard.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
      hero3dCard.style.setProperty("--glare-x", `${(x / rect.width) * 100}%`);
      hero3dCard.style.setProperty("--glare-y", `${(y / rect.height) * 100}%`);
    });

    hero3dCard.addEventListener("mouseleave", () => {
      hero3dCard.style.transition = "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease";
      hero3dCard.style.transform = "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    });
  }
});
