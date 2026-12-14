/* ==========================================================================
   MAIN SCRIPT — Yeabsira.dev
   Data rendering, theme persistence, scrollspy, modal, clipboard & form
   ========================================================================== */

(function () {
  "use strict";

  const ICONS = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    database: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg>',
    layout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>',
    atom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"/><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z"/><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    wind: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/></svg>',
    server: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>',
    route: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/></svg>',
    coffee: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/></svg>',
    terminal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
    zap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    git: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><path d="M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9"/><path d="M12 12v3"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
    arrowUpRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
  };

  function getIcon(name) {
    return ICONS[name] || ICONS.code;
  }

  // ==================== 1. RENDER DATA-DRIVEN SECTIONS ====================
  const data = window.PORTFOLIO_DATA || { pillars: [], projects: [], skills: [] };

  function renderPillars() {
    const container = document.getElementById("pillarsContainer");
    if (!container) return;

    container.innerHTML = data.pillars
      .map(
        (pillar) => `
        <article class="card-surface pillar-card reveal">
          <div class="pillar-icon" aria-hidden="true">${getIcon(pillar.icon)}</div>
          <div>
            <h3 class="pillar-title">${pillar.title}</h3>
            <p class="pillar-desc">${pillar.description}</p>
          </div>
        </article>`
      )
      .join("");
  }

  function renderProjects() {
    const container = document.getElementById("projectsContainer");
    if (!container) return;

    container.innerHTML = data.projects
      .map((project) => {
        const flagshipClass = project.featured ? "is-flagship" : "";
        const stackTags = project.stack
          .map((tech) => `<span class="tech-tag">${tech}</span>`)
          .join("");

        const liveLinkHtml = project.liveUrl
          ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="project-link">
               ${getIcon("external")}
               <span>Live Demo</span>
             </a>`
          : "";

        return `
          <article class="card-surface project-card ${flagshipClass} reveal" data-project-id="${project.id}">
            <div class="project-visual">
              <div class="browser-chrome" aria-hidden="true">
                <span class="chrome-dot"></span>
                <span class="chrome-dot"></span>
                <span class="chrome-dot"></span>
                <span class="chrome-label">${project.category}</span>
              </div>
              <div class="project-media-wrap">
                <img src="${project.image}" alt="${project.imageAlt}" class="project-img" loading="lazy" />
              </div>
            </div>
            <div class="project-body">
              <div>
                <div class="project-meta">
                  <span class="project-category">${project.category}</span>
                </div>
                <h3 class="project-title">${project.title}</h3>
                <p class="project-summary">${project.summary}</p>
                <div class="project-stack">${stackTags}</div>
              </div>
              <div class="project-actions">
                <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-link">
                  ${getIcon("github")}
                  <span>Source Code</span>
                </a>
                ${liveLinkHtml}
                <button type="button" class="project-link project-details-btn" data-open-modal="${project.id}">
                  <span>Case Study</span>
                  ${getIcon("arrowUpRight")}
                </button>
              </div>
            </div>
          </article>`;
      })
      .join("");
  }

  function renderSkills() {
    const container = document.getElementById("skillsContainer");
    if (!container) return;

    container.innerHTML = data.skills
      .map(
        (group) => `
        <article class="card-surface skill-group reveal">
          <div class="skill-group-header">
            <h3 class="skill-group-title">${group.category}</h3>
            <span class="skill-group-index">${group.index}</span>
          </div>
          <div class="skill-badges">
            ${group.items
              .map(
                (item) => `
                <div class="skill-badge">
                  ${getIcon(item.icon)}
                  <span>${item.name}</span>
                </div>`
              )
              .join("")}
          </div>
        </article>`
      )
      .join("");
  }

  renderPillars();
  renderProjects();
  renderSkills();

  // ==================== 2. THEME PERSISTENCE ====================
  const themeToggle = document.getElementById("themeToggle");
  const rootEl = document.documentElement;

  function applyTheme(theme) {
    if (theme === "light") {
      rootEl.setAttribute("data-theme", "light");
    } else {
      rootEl.removeAttribute("data-theme");
    }
    if (themeToggle) {
      const isLight = theme === "light";
      themeToggle.innerHTML = isLight ? getIcon("moon") : getIcon("sun");
      themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
      );
    }
  }

  const savedTheme = localStorage.getItem("theme") === "light" ? "light" : "dark";
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const current = rootEl.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "light" ? "dark" : "light";
      localStorage.setItem("theme", next);
      applyTheme(next);
    });
  }

  // ==================== 3. MOBILE DRAWER ====================
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  function setDrawerOpen(isOpen) {
    if (!mobileDrawer || !mobileMenuBtn) return;
    mobileDrawer.classList.toggle("open", isOpen);
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
  }

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", function () {
      const isOpen = mobileDrawer.classList.contains("open");
      setDrawerOpen(!isOpen);
    });

    mobileDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setDrawerOpen(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && mobileDrawer.classList.contains("open")) {
        setDrawerOpen(false);
      }
    });
  }

  // ==================== 4. SCROLLSPY ====================
  const sections = document.querySelectorAll("main section[id]");
  const allNavLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");

  function updateActiveNav() {
    const scrollPos = window.scrollY + 140;
    let currentId = "home";

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = section.getAttribute("id");
      }
    });

    allNavLinks.forEach(function (link) {
      const matches = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("active", matches);
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  // ==================== 5. REVEAL ANIMATIONS ====================
  const revealEls = document.querySelectorAll(".reveal");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  // ==================== 6. CASE STUDY MODAL ====================
  const modalOverlay = document.getElementById("projectModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalImage = document.getElementById("modalImage");
  const modalOverview = document.getElementById("modalOverview");
  const modalFeatures = document.getElementById("modalFeatures");
  const modalArchitecture = document.getElementById("modalArchitecture");
  const modalStack = document.getElementById("modalStack");
  const modalFooter = document.getElementById("modalFooter");

  let lastFocusedEl = null;

  function openProjectModal(projectId) {
    const project = data.projects.find((p) => p.id === projectId);
    if (!project || !modalOverlay) return;

    lastFocusedEl = document.activeElement;

    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;
    modalImage.src = project.image;
    modalImage.alt = project.imageAlt;
    modalOverview.textContent = project.caseStudy.overview;
    modalArchitecture.textContent = project.caseStudy.architecture;

    modalFeatures.innerHTML = project.caseStudy.features
      .map((item) => `<li>${item}</li>`)
      .join("");

    modalStack.innerHTML = project.stack
      .map((tech) => `<span class="tech-tag">${tech}</span>`)
      .join("");

    const liveBtn = project.liveUrl
      ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
           ${getIcon("external")}
           <span>Live Demo</span>
         </a>`
      : "";

    modalFooter.innerHTML = `
      <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">
        ${getIcon("github")}
        <span>Source Code</span>
      </a>
      ${liveBtn}
    `;

    modalOverlay.classList.add("open");
    modalOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalCloseBtn?.focus();
  }

  function closeProjectModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove("open");
    modalOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  document.addEventListener("click", function (e) {
    const trigger = e.target.closest("[data-open-modal]");
    if (trigger) {
      openProjectModal(trigger.getAttribute("data-open-modal"));
    }
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeProjectModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener("click", function (e) {
      if (e.target === modalOverlay) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modalOverlay && modalOverlay.classList.contains("open")) {
      closeProjectModal();
    }
  });

  // ==================== 7. COPY EMAIL TO CLIPBOARD ====================
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const emailTextEl = document.getElementById("contactEmailValue");

  if (copyEmailBtn && emailTextEl) {
    copyEmailBtn.addEventListener("click", async function () {
      const email = emailTextEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.classList.add("copied");
        copyEmailBtn.innerHTML = `${getIcon("check")}<span>Copied!</span>`;
        setTimeout(() => {
          copyEmailBtn.classList.remove("copied");
          copyEmailBtn.innerHTML = `${getIcon("copy")}<span>Copy</span>`;
        }, 2200);
      } catch {
        // Fallback selection if clipboard API is unavailable
        const range = document.createRange();
        range.selectNodeContents(emailTextEl);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
    });
  }

  // ==================== 8. CONTACT FORM VALIDATION ====================
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  function setStatus(message, type) {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.className = `form-status is-visible ${type === "success" ? "is-success" : "is-error"}`;
  }

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const nameInput = document.getElementById("name");
      const emailInput = document.getElementById("email");
      const messageInput = document.getElementById("message");

      [nameInput, emailInput, messageInput].forEach((el) => el?.classList.remove("is-invalid"));

      const name = nameInput?.value.trim() || "";
      const email = emailInput?.value.trim() || "";
      const message = messageInput?.value.trim() || "";

      if (!name) {
        nameInput?.classList.add("is-invalid");
        nameInput?.focus();
        setStatus("Please enter your name.", "error");
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        emailInput?.classList.add("is-invalid");
        emailInput?.focus();
        setStatus("Please enter a valid email address.", "error");
        return;
      }

      if (!message) {
        messageInput?.classList.add("is-invalid");
        messageInput?.focus();
        setStatus("Please include a brief message about your project.", "error");
        return;
      }

      setStatus("Message received. Thank you for reaching out — I will respond shortly.", "success");
      contactForm.reset();

      setTimeout(() => {
        if (formStatus) {
          formStatus.classList.remove("is-visible", "is-success", "is-error");
        }
      }, 4500);
    });
  }

  // ==================== 9. BACK TO TOP ====================
  const backToTopBtn = document.getElementById("backToTopBtn");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }
})();