/* ==========================================================================
   Lumière House (by Creative Kairos)
   Site Configuration, Portfolio Exhibition, Filter, Lightbox & Contact
   --------------------------------------------------------------------------
   To replace placeholder images with real studio work:
   Update the `image`, `title`, `format`, `lighting`, `caption`, and `status`
   fields inside STUDIO_CONFIG.projects below.
   ========================================================================== */

const STUDIO_CONFIG = {
  brandName: "Lumière House",
  parentCompany: "Creative Kairos",
  contactEmail: "studio@creativekairos.com", // Replace with live studio email
  projects: [
    {
      id: "01",
      title: "Exterior & daylight study",
      category: "Architecture",
      format: "Landscape · 3:2",
      lighting: "Direct morning light",
      status: "Placeholder",
      layout: "wide-left",
      ratio: "ratio-landscape",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
      caption: "Temporary reference image demonstrating wide architectural framing and morning shadow placement. Replace with an original studio project."
    },
    {
      id: "02",
      title: "Editorial color & movement",
      category: "Editorial",
      format: "Portrait · 4:5",
      lighting: "Outdoor afternoon light",
      status: "Placeholder",
      layout: "narrow-right",
      ratio: "ratio-portrait",
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1100&q=85",
      caption: "Temporary reference image demonstrating vertical lookbook pacing beside wide horizontal plates. Replace with an original studio project."
    },
    {
      id: "03",
      title: "Surface & ceramic study",
      category: "Still life",
      format: "Portrait · 4:5",
      lighting: "Soft diffused studio light",
      status: "Placeholder",
      layout: "narrow-left",
      ratio: "ratio-portrait",
      image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1100&q=85",
      caption: "Temporary reference image demonstrating object texture and quiet tonal separation. Replace with an original studio project."
    },
    {
      id: "04",
      title: "Interior space & volume",
      category: "Architecture",
      format: "Landscape · 3:2",
      lighting: "Overcast daylight",
      status: "Placeholder",
      layout: "wide-right",
      ratio: "ratio-landscape",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
      caption: "Temporary reference image demonstrating balanced interior exposure and architectural line control. Replace with an original studio project."
    },
    {
      id: "05",
      title: "Natural light portrait study",
      category: "Portrait",
      format: "Wide · 16:10",
      lighting: "Window light",
      status: "Placeholder",
      layout: "center-wide",
      ratio: "ratio-wide",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1400&q=85",
      caption: "Temporary reference image demonstrating restrained portrait framing and skin-tone balance. Replace with an original studio project."
    }
  ]
};

let activeFilter = "All";
let currentLightboxIndex = 0;
let lastFocusedTrigger = null;
let lastContactSummary = "";

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getFilteredProjects() {
  if (activeFilter === "All") return STUDIO_CONFIG.projects;
  return STUDIO_CONFIG.projects.filter((item) => item.category === activeFilter);
}

function makeFallbackSvg(id, title) {
  const safeId = escapeXml(id);
  const safeTitle = escapeXml(title);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="#EAE6DC"/><rect x="48" y="48" width="1104" height="704" fill="none" stroke="#89867D" stroke-width="1.5"/><text x="80" y="108" font-family="Arial, sans-serif" font-size="22" fill="#636159">${safeId} · Lumière House (Placeholder)</text><text x="80" y="704" font-family="Georgia, serif" font-size="36" fill="#24231F">${safeTitle}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function createTextEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  el.textContent = text;
  return el;
}

function attachFallback(img, id, title) {
  img.addEventListener(
    "error",
    () => {
      img.src = makeFallbackSvg(id, title);
    },
    { once: true }
  );
}

function initHero() {
  const heroImg = document.getElementById("heroPlateImg");
  const first = STUDIO_CONFIG.projects[0];
  if (heroImg && first) {
    attachFallback(heroImg, first.id, first.title);
  }
  const trigger = document.getElementById("heroPlateTrigger");
  if (trigger && first) {
    trigger.addEventListener("click", () => {
      activeFilter = "All";
      syncFilterButtons();
      renderExhibition();
      renderIndexTable();
      openLightboxById(first.id, trigger);
    });
  }
}

function renderExhibition() {
  const grid = document.getElementById("lookbookGrid");
  if (!grid) return;
  const projects = getFilteredProjects();
  grid.replaceChildren();

  projects.forEach((project, idx) => {
    const figure = document.createElement("figure");
    figure.className = "work-item";
    const layoutKey =
      activeFilter === "All"
        ? project.layout
        : idx % 2 === 0
          ? "half-left"
          : "half-right";
    figure.dataset.layout = layoutKey;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "image-trigger";
    btn.setAttribute("aria-label", `Inspect ${project.title}, study ${project.id}`);
    btn.addEventListener("click", () => openLightboxById(project.id, btn));

    const frame = document.createElement("div");
    frame.className = `media-frame ${project.ratio}`;

    const img = document.createElement("img");
    img.src = project.image;
    img.alt = `${project.title} — ${project.category} placeholder image`;
    img.loading = "lazy";
    img.decoding = "async";
    attachFallback(img, project.id, project.title);

    frame.appendChild(img);
    btn.appendChild(frame);

    const meta = document.createElement("div");
    meta.className = "work-meta";
    meta.appendChild(createTextEl("span", "work-title", project.title));
    meta.appendChild(createTextEl("span", "work-number", project.id));

    const sub = createTextEl(
      "div",
      "work-sub",
      `${project.category} · ${project.status}`
    );

    btn.appendChild(meta);
    btn.appendChild(sub);
    figure.appendChild(btn);
    grid.appendChild(figure);
  });
}

function renderIndexTable() {
  const tbody = document.getElementById("archiveBody");
  const countEl = document.getElementById("archiveCount");
  if (!tbody) return;

  const projects = getFilteredProjects();
  tbody.replaceChildren();

  if (countEl) {
    countEl.textContent = `${projects.length} ${projects.length === 1 ? "entry" : "entries"}`;
  }

  projects.forEach((project) => {
    const tr = document.createElement("tr");
    tr.className = "index-row";
    tr.tabIndex = 0;
    tr.setAttribute("role", "button");
    tr.setAttribute("aria-label", `Open details for ${project.title}`);

    tr.appendChild(createTextEl("td", "", project.id));
    tr.appendChild(createTextEl("td", "col-title", project.title));
    tr.appendChild(createTextEl("td", "", project.category));
    tr.appendChild(createTextEl("td", "", project.format));
    tr.appendChild(createTextEl("td", "", project.status));

    const actionTd = document.createElement("td");
    actionTd.className = "col-action";
    actionTd.appendChild(createTextEl("span", "view-label", "View"));
    tr.appendChild(actionTd);

    tr.addEventListener("click", () => openLightboxById(project.id, tr));
    tr.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightboxById(project.id, tr);
      }
    });

    tbody.appendChild(tr);
  });
}

function syncFilterButtons() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    const active = (btn.dataset.filter || "All") === activeFilter;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

function initFilters() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter || "All";
      syncFilterButtons();
      renderExhibition();
      renderIndexTable();
    });
  });
}

/* Exhibition Viewer (Lightbox) */
const lightboxEl = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImage");
const lbCounter = document.getElementById("lbCounter");
const lbPlateId = document.getElementById("lbPlateId");
const lbTitle = document.getElementById("lbTitle");
const lbCaption = document.getElementById("lbCaption");
const lbDiscipline = document.getElementById("lbDiscipline");
const lbFormat = document.getElementById("lbFormat");
const lbLighting = document.getElementById("lbLighting");
const lbStatus = document.getElementById("lbStatus");

function populateLightbox(index) {
  const projects = getFilteredProjects();
  if (!projects.length || !lbImg) return;
  currentLightboxIndex = (index + projects.length) % projects.length;
  const project = projects[currentLightboxIndex];

  lbImg.onerror = () => {
    lbImg.onerror = null;
    lbImg.src = makeFallbackSvg(project.id, project.title);
  };
  lbImg.src = project.image;
  lbImg.alt = `${project.title} — ${project.category} placeholder image`;

  lbCounter.textContent = `${String(currentLightboxIndex + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;
  lbPlateId.textContent = `Study ${project.id}`;
  lbTitle.textContent = project.title;
  lbCaption.textContent = project.caption;
  lbDiscipline.textContent = project.category;
  lbFormat.textContent = project.format;
  lbLighting.textContent = project.lighting;
  lbStatus.textContent = `${project.status} — replace in script.js`;
}

function openLightboxById(id, triggerEl) {
  if (!lightboxEl) return;
  const projects = getFilteredProjects();
  const idx = projects.findIndex((p) => p.id === id);
  lastFocusedTrigger = triggerEl || document.activeElement;
  populateLightbox(idx >= 0 ? idx : 0);
  lightboxEl.classList.add("is-open");
  lightboxEl.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  const closeBtn = document.getElementById("lbClose");
  if (closeBtn) closeBtn.focus();
}

function closeLightbox() {
  if (!lightboxEl || !lightboxEl.classList.contains("is-open")) return;
  lightboxEl.classList.remove("is-open");
  lightboxEl.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
    lastFocusedTrigger.focus();
  }
  lastFocusedTrigger = null;
}

function initLightbox() {
  if (!lightboxEl) return;
  const closeBtn = document.getElementById("lbClose");
  const prevBtn = document.getElementById("lbPrev");
  const nextBtn = document.getElementById("lbNext");

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (prevBtn) prevBtn.addEventListener("click", () => populateLightbox(currentLightboxIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => populateLightbox(currentLightboxIndex + 1));

  lightboxEl.addEventListener("click", (e) => {
    if (e.target === lightboxEl || e.target.classList.contains("lightbox-body")) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!lightboxEl.classList.contains("is-open")) return;
    if (e.key === "Escape") {
      closeLightbox();
      return;
    }
    if (e.key === "ArrowLeft") {
      populateLightbox(currentLightboxIndex - 1);
      return;
    }
    if (e.key === "ArrowRight") {
      populateLightbox(currentLightboxIndex + 1);
      return;
    }
    if (e.key === "Tab") {
      const focusable = Array.from(
        lightboxEl.querySelectorAll("button:not([disabled]), [href], [tabindex]:not([tabindex='-1'])")
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

/* Mobile Navigation */
function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("siteNav");
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };

  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
}

/* Active Section Nav Indicator */
function initActiveNav() {
  const links = Array.from(document.querySelectorAll(".site-nav a[href^='#']"));
  if (!links.length || typeof IntersectionObserver === "undefined") return;
  const sections = links
    .map((a) => document.getElementById(a.getAttribute("href").slice(1)))
    .filter(Boolean);
  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (!visible.length) return;
      const activeId = visible[0].target.id;
      links.forEach((link) => {
        if (link.getAttribute("href") === `#${activeId}`) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    },
    { rootMargin: "-25% 0px -60% 0px", threshold: [0.1, 0.35, 0.6] }
  );

  sections.forEach((section) => observer.observe(section));
}

/* Contact Form with Email Handoff & Copy */
function initContactForm() {
  const form = document.getElementById("inquiryForm");
  const statusPanel = document.getElementById("formStatus");
  const statusText = document.getElementById("formStatusText");
  const mailtoLink = document.getElementById("contactMailtoLink");
  const copyBtn = document.getElementById("contactCopyBtn");
  if (!form || !statusPanel || !statusText || !mailtoLink) return;

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      if (!lastContactSummary) return;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(lastContactSummary);
          copyBtn.textContent = "Copied";
          window.setTimeout(() => {
            copyBtn.textContent = "Copy message";
          }, 2200);
          return;
        }
      } catch {
        // Fallback below
      }
      const temp = document.createElement("textarea");
      temp.value = lastContactSummary;
      temp.setAttribute("readonly", "");
      temp.style.position = "absolute";
      temp.style.left = "-9999px";
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
      copyBtn.textContent = "Copied";
      window.setTimeout(() => {
        copyBtn.textContent = "Copy message";
      }, 2200);
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let firstInvalid = null;

    const name = document.getElementById("clientName");
    const email = document.getElementById("clientEmail");
    const brief = document.getElementById("projectBrief");

    const nameErr = document.getElementById("nameError");
    const emailErr = document.getElementById("emailError");
    const briefErr = document.getElementById("briefError");

    const clearField = (input, err) => {
      err.textContent = "";
      input.removeAttribute("aria-invalid");
    };
    const failField = (input, err, msg) => {
      err.textContent = msg;
      input.setAttribute("aria-invalid", "true");
      if (!firstInvalid) firstInvalid = input;
    };

    clearField(name, nameErr);
    clearField(email, emailErr);
    clearField(brief, briefErr);

    if (!name.value.trim()) failField(name, nameErr, "Please enter your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      failField(email, emailErr, "Please enter a valid email address.");
    }
    if (brief.value.trim().length < 15) {
      failField(brief, briefErr, "Please add a short message (at least 15 characters).");
    }

    if (firstInvalid) {
      statusPanel.classList.remove("is-visible");
      firstInvalid.focus();
      return;
    }

    const discipline = document.getElementById("projectDiscipline").value;
    lastContactSummary = [
      `Inquiry — ${STUDIO_CONFIG.brandName} (${STUDIO_CONFIG.parentCompany})`,
      `Name: ${name.value.trim()}`,
      `Email: ${email.value.trim()}`,
      `Project type: ${discipline}`,
      "",
      brief.value.trim()
    ].join("\n");

    const subject = encodeURIComponent(`${discipline} inquiry — ${name.value.trim()}`);
    const body = encodeURIComponent(lastContactSummary);
    mailtoLink.href = `mailto:${STUDIO_CONFIG.contactEmail}?subject=${subject}&body=${body}`;

    statusText.textContent = `Message ready for ${name.value.trim()}. Static hosting cannot send email automatically, so use the button below to open your email app or copy your message.`;
    statusPanel.classList.add("is-visible");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initHero();
  renderExhibition();
  renderIndexTable();
  initFilters();
  initLightbox();
  initMobileNav();
  initActiveNav();
  initContactForm();
});
