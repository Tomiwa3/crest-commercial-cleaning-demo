// Set the current year in the footer automatically.
function setFooterYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

// Toggle the mobile navigation menu and close it after link clicks.
function setupMobileMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("primary-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Check one form field and return an error message if it is invalid.
function validateField(field) {
  const value = field.value.trim();
  const label = field.labels?.[0]?.textContent.replace("*", "").trim() || "This field";
  if (!value) return `${label} is required.`;
  if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return "Enter a valid email address.";
  if (field.name === "postcode" && !/^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i.test(value)) return "Enter a valid UK postcode (e.g. M3 4LQ).";
  if (field.name === "message" && value.length < 10) return "Add a brief note (at least 10 characters).";
  return "";
}

// Display or clear the inline error message for a single field.
function showFieldError(field, message) {
  const errorEl = document.getElementById(`${field.id}-error`);
  field.setAttribute("aria-invalid", message ? "true" : "false");
  if (errorEl) errorEl.textContent = message;
}

// Show the status banner above the form for error summaries or demo confirmation.
function showBanner(banner, message, type) {
  banner.textContent = message;
  banner.className = `form-banner ${type}`;
  banner.hidden = false;
}

// Validate the quote form on submit and show a demo-only confirmation banner.
function setupQuoteForm() {
  const form = document.getElementById("quote-form");
  const banner = document.getElementById("form-banner");
  if (!form || !banner) return;
  const fields = Array.from(form.querySelectorAll("input, select, textarea"));
  const revalidate = (e) => {
    if (e.target.getAttribute("aria-invalid") === "true") showFieldError(e.target, validateField(e.target));
  };
  form.addEventListener("input", revalidate);
  form.addEventListener("change", revalidate);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let firstInvalid = null;
    fields.forEach((field) => {
      const error = validateField(field);
      showFieldError(field, error);
      if (error && !firstInvalid) firstInvalid = field;
    });
    if (firstInvalid) {
      showBanner(banner, "Please check the highlighted fields and try again.", "is-error");
      firstInvalid.focus();
      return;
    }
    const name = form.elements.businessName.value.trim();
    showBanner(banner, `Demo confirmation: quote request received for ${name}. No real email was sent.`, "is-success");
    form.reset();
  });
}

setFooterYear();
setupMobileMenu();
setupQuoteForm();
