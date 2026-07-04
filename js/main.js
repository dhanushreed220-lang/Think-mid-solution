// ============================================================
// Think Med Solutions — site interactions
// Forms submit to FormSubmit.co — a free form backend that
// requires NO account, NO signup, and NO API keys. It emails
// every submission straight to midsolution570@gmail.com and
// auto-replies "thank you" to whoever filled the form in.
// ============================================================

document.addEventListener("DOMContentLoaded", function () {
  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  var navToggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      nav.classList.toggle("open");
    });
  }

  // FAQ accordion
  document.querySelectorAll(".faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".faq-item");
      var wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(function (el) {
        el.classList.remove("open");
      });
      if (!wasOpen) item.classList.add("open");
    });
  });

  // Point every form's hidden "_next" field at THIS site's own
  // thank-you page, whatever domain it happens to be running on
  // (localhost, a vercel.app preview, or a custom domain later).
  document.querySelectorAll('input[name="_next"]').forEach(function (input) {
    input.value = window.location.origin + "/thank-you.html";
  });

  // Basic required-field validation before the browser submits
  // the form normally to FormSubmit (a real page navigation —
  // this is what makes the "thank you" auto-reply email work).
  document.querySelectorAll("form.tm-form").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      if (!form.checkValidity()) {
        e.preventDefault();
        form.reportValidity();
        return;
      }
      var btn = form.querySelector('button[type="submit"]');
      if (btn) {
        btn.disabled = true;
        btn.textContent = "Sending...";
      }
      // Let the browser continue the normal form submission/redirect.
    });
  });
});
