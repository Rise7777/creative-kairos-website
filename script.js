/* ==========================================================================
   Creative Kairos — Interactive Lookbook, Archive Index & Exhibition Lightbox
   ========================================================================== */

const STUDIO_PLATES = [
  {
    id: "CK-01",
    title: "Casa Solis travertine pavilion",
    client: "Atelier Vermeer Architects",
    discipline: "Architecture",
    year: "2026",
    location: "Lisbon",
    format: "Phase One IQ4 150MP · 45mm tilt-shift",
    lighting: "Unmodified morning eastern sun, 07:40 local",
    layout: "wide-left",
    ratio: "ratio-landscape",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
    caption: "Monolithic limestone elevations photographed over three consecutive mornings to register shadow geometry across the courtyard facade."
  },
  {
    id: "CK-02",
    title: "Autumn tailoring study No. 04",
    client: "Maison Kestrel",
    discipline: "Editorial",
    year: "2026",
    location: "Milan",
    format: "Hasselblad 907X · 55mm f/2.5",
    lighting: "North-facing studio clerestory with negative fill",
    layout: "tall-right",
    ratio: "ratio-portrait",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1100&q=85",
    caption: "Lookbook series examining unlined wool silhouettes and raw linen drape for the Autumn/Winter collection monograph."
  },
  {
    id: "CK-03",
    title: "Stoneware vessels & cast plaster",
    client: "Kuroda Editions",
    discipline: "Still life",
    year: "2026",
    location: "Studio A",
    format: "Medium format digital · 120mm macro",
    lighting: "Single diffused overhead scrim, 5200K continuous",
    layout: "tall-left",
    ratio: "ratio-portrait",
    image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1100&q=85",
    caption: "Catalog documentation of hand-thrown stoneware glazes, prioritizing surface grain and quiet tonal separation."
  },
  {
    id: "CK-04",
    title: "Timber gallery & concrete stair",
    client: "Nordic Craft Foundation",
    discipline: "Architecture",
    year: "2025",
    location: "Copenhagen",
    format: "4x5 large format · Kodak Portra 160",
    lighting: "Ambient overcast daylight through diffused roof lights",
    layout: "wide-right",
    ratio: "ratio-landscape",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
    caption: "Permanent exhibition archive documenting the acoustic oak ceiling and cantilevered stair prior to public opening."
  },
  {
    id: "CK-05",
    title: "Portrait of sculptor H. Lindholm",
    client: "Monograph Quarterly",
    discipline: "Portrait",
    year: "2025",
    location: "Stockholm",
    format: "Medium format film · 80mm f/2.8",
    lighting: "Available workshop window light, reflector fill",
    layout: "half-left",
    ratio: "ratio-portrait",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1100&q=85",
    caption: "Environmental sitting photographed in the artist's plaster studio for the annual European Makers print issue."
  },
  {
    id: "CK-06",
    title: "Botanical glass & linen study",
    client: "Sable Apothecary",
    discipline: "Still life",
    year: "2025",
    location: "Studio B",
    format: "Phase One IQ4 150MP · 90mm",
    lighting: "Hard directional fresnel through architectural louvers",
    layout: "half-right",
    ratio: "ratio-landscape",
    image: "https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&w=1300&q=85",
    caption: "Packaging and print campaign studies focused on refraction, amber glass density, and unbleached textile backdrops."
  },
  {
    id: "CK-07",
    title: "Coastal concrete residence",
    client: "Studio Varga",
    discipline: "Editorial",
    year: "2025",
    location: "Mallorca",
    format: "Medium format digital · 38mm",
    lighting: "Late afternoon coastal haze, 17:15 local",
    layout: "center-feature",
    ratio: "ratio-wide",
    image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=85",
    caption: "Multi-day architectural and lifestyle commission balancing interior spatial clarity with quiet human scale."
  }
];

let activeFilter = "All";
let currentLightboxIndex = 0;
let lastFocusedTrigger = null;

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getFilteredPlates() {
  if (activeFilter === "All") return STUDIO_PLATES;
  return STUDIO_PLATES.filter((item) => item.discipline === activeFilter);
}

function makeFallbackSvg(plateId, title) {
  const safeId = escapeXml(plateId);
  const safeTitle = escapeXml(title);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="#E6DEC8"/><rect x="48" y="48" width="1104" height="704" fill="none" stroke="#C9BFA9" stroke-width="2"/><text x="80" y="110" font-family="Inter, Helvetica, Arial, sans-serif" font-size="22" fill="#5A4F46">${safeId} · Creative Kairos</text><text x="80" y="700" font-family="Georgia, serif" font-size="34" fill="#231C17">${safeTitle}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function createTextElement(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  el.textContent = text;
  return el;
}

function attachFallback(img, plateId, title) {
  img.addEventListener(
    "error",
    () => {
      img.src = makeFallbackSvg(plateId, title);
    },
    { once: true }
  );
}

function initHeroFallback() {
  const heroImg = document.getElementById("heroPlateImg");
  if (!heroImg) return;
  attachFallback(heroImg, "CK-01", "Casa Solis travertine pavilion");
}

function renderLookbook() {
  const grid = document.getElementById("lookbookGrid");
  const plates = getFilteredPlates();
  if (!grid) return;

  grid.replaceChildren();

  plates.forEach((plate, idx) => {
    const figure = document.createElement("figure");
    figure.className = "work-card";
    const layoutKey =
      activeFilter === "All"
        ? plate.layout
        : idx % 2 === 0
          ? "half-left"
          : "half-right";
    figure.dataset.layout = layoutKey;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "work-trigger";
    btn.setAttribute("aria-label", `Inspect ${plate.title}, plate ${plate.id}`);
    btn.addEventListener("click", () => openLightboxById(plate.id, btn));

    const frame = document.createElement("div");
    frame.className = `plate-frame ${plate.ratio}`;

    const img = document.createElement("img");
    img.src = plate.image;
    img.alt = `${plate.title} — ${plate.client}`;
    img.loading = "lazy";
    attachFallback(img, plate.id, plate.title);

    frame.appendChild(img);
    btn.appendChild(frame);

    const metaBar = document.createElement("div");
    metaBar.className = "work-meta-bar";
    metaBar.appendChild(createTextElement("span", "work-title", plate.title));
    metaBar.appendChild(createTextElement("span", "work-plate-no", plate.id));

    const subMeta = document.createElement("div");
    subMeta.className = "work-submeta";
    subMeta.appendChild(createTextElement("span", "", plate.client));
    subMeta.appendChild(
      createTextElement("span", "", `${plate.discipline} · ${plate.year}`)
    );

    btn.appendChild(metaBar);
    btn.appendChild(subMeta);
    figure.appendChild(btn);
    grid.appendChild(figure);
  });
}

function renderArchiveTable() {
  const tbody = document.getElementById("archiveBody");
  const countEl = document.getElementById("archiveCount");
  const plates = getFilteredPlates();
  if (!tbody) return;

  tbody.replaceChildren();
  if (countEl) {
    countEl.textContent = `${plates.length} ${plates.length === 1 ? "commission" : "commissions"} listed`;
  }

  plates.forEach((plate) => {
    const tr = document.createElement("tr");
    tr.className = "archive-row";
    tr.tabIndex = 0;
    tr.setAttribute("role", "button");
    tr.setAttribute("aria-label", `Open technical sheet for ${plate.title}`);

    tr.appendChild(createTextElement("td", "", plate.id));
    tr.appendChild(createTextElement("td", "col-project", plate.title));
    tr.appendChild(createTextElement("td", "", plate.client));
    tr.appendChild(createTextElement("td", "", plate.discipline));
    tr.appendChild(createTextElement("td", "", plate.location));
    tr.appendChild(createTextElement("td", "", plate.year));

    const actionCell = document.createElement("td");
    actionCell.className = "col-action";
    actionCell.appendChild(
      createTextElement("span", "archive-view-cue", "Inspect plate")
    );
    tr.appendChild(actionCell);

    tr.addEventListener("click", () => openLightboxById(plate.id, tr));
    tr.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightboxById(plate.id, tr);
      }
    });

    tbody.appendChild(tr);
  });
}

function initFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter || "All";
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderLookbook();
      renderArchiveTable();
    });
  });
}

/* Exhibition Lightbox */
const lightboxEl = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImage");
const lbCounter = document.getElementById("lbCounter");
const lbPlateId = document.getElementById("lbPlateId");
const lbTitle = document.getElementById("lbTitle");
const lbCaption = document.getElementById("lbCaption");
const lbClient = document.getElementById("lbClient");
const lbDiscipline = document.getElementById("lbDiscipline");
const lbLocation = document.getElementById("lbLocation");
const lbFormat = document.getElementById("lbFormat");
const lbLighting = document.getElementById("lbLighting");

function populateLightbox(index) {
  const plates = getFilteredPlates();
  if (!plates.length || !lbImg) return;
  currentLightboxIndex = (index + plates.length) % plates.length;
  const plate = plates[currentLightboxIndex];

  lbImg.onerror = () => {
    lbImg.onerror = null;
    lbImg.src = makeFallbackSvg(plate.id, plate.title);
  };
  lbImg.src = plate.image;
  lbImg.alt = `${plate.title} — ${plate.client}`;

  lbCounter.textContent = `Plate ${String(currentLightboxIndex + 1).padStart(2, "0")} of ${String(plates.length).padStart(2, "0")}`;
  lbPlateId.textContent = `${plate.id} · ${plate.year}`;
  lbTitle.textContent = plate.title;
  lbCaption.textContent = plate.caption;
  lbClient.textContent = plate.client;
  lbDiscipline.textContent = plate.discipline;
  lbLocation.textContent = `${plate.location}, ${plate.year}`;
  lbFormat.textContent = plate.format;
  lbLighting.textContent = plate.lighting;
}

function openLightboxById(id, triggerEl) {
  if (!lightboxEl) return;
  const plates = getFilteredPlates();
  const idx = plates.findIndex((p) => p.id === id);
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
  if (prevBtn) {
    prevBtn.addEventListener("click", () =>
      populateLightbox(currentLightboxIndex - 1)
    );
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () =>
      populateLightbox(currentLightboxIndex + 1)
    );
  }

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

  toggle.addEventListener("click", () => {
    setOpen(!nav.classList.contains("is-open"));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
}

/* Active Section Navigation Highlight */
function initActiveNav() {
  const navLinks = Array.from(document.querySelectorAll(".site-nav a[href^='#']"));
  if (!navLinks.length || typeof IntersectionObserver === "undefined") return;

  const sections = navLinks
    .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
    .filter(Boolean);

  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (!visible.length) return;
      const activeId = visible[0].target.id;
      navLinks.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${activeId}`;
        if (isCurrent) {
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

/* Commission Inquiry Validation */
function initInquiryForm() {
  const form = document.getElementById("inquiryForm");
  const status = document.getElementById("formStatus");
  if (!form || !status) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let firstInvalid = null;

    const name = document.getElementById("clientName");
    const email = document.getElementById("clientEmail");
    const brief = document.getElementById("projectBrief");

    const nameErr = document.getElementById("nameError");
    const emailErr = document.getElementById("emailError");
    const briefErr = document.getElementById("briefError");

    const clearField = (input, errEl) => {
      errEl.textContent = "";
      input.removeAttribute("aria-invalid");
    };

    const failField = (input, errEl, message) => {
      errEl.textContent = message;
      input.setAttribute("aria-invalid", "true");
      if (!firstInvalid) firstInvalid = input;
    };

    clearField(name, nameErr);
    clearField(email, emailErr);
    clearField(brief, briefErr);

    if (!name.value.trim()) {
      failField(name, nameErr, "Please provide your name or studio.");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      failField(email, emailErr, "Please enter a valid email address.");
    }

    if (brief.value.trim().length < 20) {
      failField(
        brief,
        briefErr,
        "Please include a brief summary of scope, dates, or deliverables (at least 20 characters)."
      );
    }

    if (firstInvalid) {
      status.classList.remove("is-visible");
      firstInvalid.focus();
      return;
    }

    const discipline = document.getElementById("projectDiscipline").value;
    status.textContent = `Preview confirmation: commission dossier prepared for ${name.value.trim()} (${discipline}). No email is sent from this static site — contact studio@creativekairos.com directly.`;
    status.classList.add("is-visible");
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initHeroFallback();
  renderLookbook();
  renderArchiveTable();
  initFilters();
  initLightbox();
  initMobileNav();
  initActiveNav();
  initInquiryForm();
});
