/* ==========================================================================
   Lumière House (by Creative Kairos) — Photo & Video Booking Request
   ========================================================================== */

const BOOKING_CONFIG = {
  brandName: "Lumière House",
  parentCompany: "Creative Kairos",
  contactEmail: "studio@creativekairos.com" // Replace with live studio email
};

let lastSummaryText = "";

function getSelectedService() {
  const checked = document.querySelector("input[name='serviceType']:checked");
  return checked ? checked.value : "Photo + Video";
}

function formatDate(isoValue) {
  if (!isoValue) return "Not selected";
  const parts = isoValue.split("-");
  if (parts.length !== 3) return isoValue;
  const date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (Number.isNaN(date.getTime())) return isoValue;
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}

function updateSummary() {
  const sumService = document.getElementById("sumService");
  const sumType = document.getElementById("sumType");
  const sumLength = document.getElementById("sumLength");
  const sumDate = document.getElementById("sumDate");
  const sumLocation = document.getElementById("sumLocation");

  const shootType = document.getElementById("shootType");
  const sessionLength = document.getElementById("sessionLength");
  const bookingDate = document.getElementById("bookingDate");
  const shootLocation = document.getElementById("shootLocation");

  if (sumService) sumService.textContent = getSelectedService();
  if (sumType && shootType) sumType.textContent = shootType.value;
  if (sumLength && sessionLength) sumLength.textContent = sessionLength.value;
  if (sumDate && bookingDate) sumDate.textContent = formatDate(bookingDate.value);
  if (sumLocation && shootLocation) {
    sumLocation.textContent = shootLocation.value.trim() || "Not specified";
  }
}

function initDateMinimum() {
  const now = new Date();
  const minStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const bookingDate = document.getElementById("bookingDate");
  const backupDate = document.getElementById("backupDate");
  if (bookingDate) bookingDate.min = minStr;
  if (backupDate) backupDate.min = minStr;
}

function buildSummary() {
  const service = getSelectedService();
  const shootType = document.getElementById("shootType").value;
  const sessionLength = document.getElementById("sessionLength").value;
  const date = document.getElementById("bookingDate").value;
  const backupDate = document.getElementById("backupDate").value;
  const location = document.getElementById("shootLocation").value.trim();
  const budget = document.getElementById("budgetRange").value;
  const name = document.getElementById("clientName").value.trim();
  const email = document.getElementById("clientEmail").value.trim();
  const phone = document.getElementById("clientPhone").value.trim();
  const brief = document.getElementById("projectBrief").value.trim();

  const lines = [
    `Booking Request — ${BOOKING_CONFIG.brandName} (${BOOKING_CONFIG.parentCompany})`,
    `Coverage: ${service}`,
    `Shoot type: ${shootType}`,
    `Length: ${sessionLength}`,
    `Preferred date: ${formatDate(date)}`
  ];
  if (backupDate) lines.push(`Backup date: ${formatDate(backupDate)}`);
  lines.push(`Location: ${location}`);
  lines.push(`Budget range: ${budget}`);
  lines.push(`Name / studio: ${name}`);
  lines.push(`Email: ${email}`);
  if (phone) lines.push(`Phone: ${phone}`);
  lines.push("");
  lines.push("Deliverables & notes:");
  lines.push(brief);
  return lines.join("\n");
}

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

function initCopySummary() {
  const btn = document.getElementById("copySummaryBtn");
  if (!btn) return;

  btn.addEventListener("click", async () => {
    if (!lastSummaryText) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(lastSummaryText);
        btn.textContent = "Copied";
        window.setTimeout(() => {
          btn.textContent = "Copy summary";
        }, 2200);
        return;
      }
    } catch {
      // Fallback below
    }
    const temp = document.createElement("textarea");
    temp.value = lastSummaryText;
    temp.setAttribute("readonly", "");
    temp.style.position = "absolute";
    temp.style.left = "-9999px";
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
    btn.textContent = "Copied";
    window.setTimeout(() => {
      btn.textContent = "Copy summary";
    }, 2200);
  });
}

function initBookingForm() {
  const form = document.getElementById("bookingForm");
  const statusBox = document.getElementById("bookingStatus");
  const statusText = document.getElementById("bookingStatusText");
  const mailtoLink = document.getElementById("mailtoDraftLink");
  if (!form || !statusBox || !statusText || !mailtoLink) return;

  form.querySelectorAll("input, select, textarea").forEach((field) => {
    field.addEventListener("input", updateSummary);
    field.addEventListener("change", updateSummary);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let firstInvalid = null;

    const date = document.getElementById("bookingDate");
    const location = document.getElementById("shootLocation");
    const name = document.getElementById("clientName");
    const email = document.getElementById("clientEmail");
    const brief = document.getElementById("projectBrief");

    const dateErr = document.getElementById("dateError");
    const locationErr = document.getElementById("locationError");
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

    clearField(date, dateErr);
    clearField(location, locationErr);
    clearField(name, nameErr);
    clearField(email, emailErr);
    clearField(brief, briefErr);

    if (!date.value) {
      failField(date, dateErr, "Please select a preferred date.");
    } else if (date.min && date.value < date.min) {
      failField(date, dateErr, "Please choose today or a future date.");
    }

    if (!location.value.trim()) failField(location, locationErr, "Please specify a location.");
    if (!name.value.trim()) failField(name, nameErr, "Please enter your name or studio.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      failField(email, emailErr, "Please enter a valid email address.");
    }
    if (brief.value.trim().length < 15) {
      failField(brief, briefErr, "Please outline deliverables or scope (at least 15 characters).");
    }

    if (firstInvalid) {
      statusBox.classList.remove("is-visible");
      firstInvalid.focus();
      return;
    }

    lastSummaryText = buildSummary();
    const service = getSelectedService();
    const subject = encodeURIComponent(`${service} booking — ${name.value.trim()} (${date.value})`);
    const body = encodeURIComponent(lastSummaryText);
    mailtoLink.href = `mailto:${BOOKING_CONFIG.contactEmail}?subject=${subject}&body=${body}`;

    statusText.textContent = `Booking request ready for ${name.value.trim()} (${service}, ${formatDate(date.value)}). Static hosting cannot send email automatically, so open the email draft below or copy your summary.`;
    statusBox.classList.add("is-visible");

    const reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    statusBox.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "nearest"
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initDateMinimum();
  initMobileNav();
  initCopySummary();
  initBookingForm();
  updateSummary();
});
