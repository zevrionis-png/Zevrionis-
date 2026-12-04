/* =========================================
   ZEVRIONIS
   WEBSITE INTERACTIONS
========================================= */


/* =========================================
   SETTINGS (edit these)
========================================= */

// Your WhatsApp number in international format, with no "+" or spaces.
// Example: "2348012345678"
// Leave it empty until you have it. The buttons still work without it.
const WHATSAPP_NUMBER = "2348140987265";

// Your WhatsApp Business link
const WHATSAPP_LINK = "https://wa.me/message/5ZYHBNJBEVUPJ1";


/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

function closeMenu() {
  if (!nav || !menuToggle) return;

  nav.classList.remove("show");
  menuToggle.classList.remove("active");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}

if (menuToggle && nav) {

  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("show");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "×" : "☰";
  });

  // Close the menu when a link is tapped
  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  // Close the menu when the visitor taps outside it
  document.addEventListener("click", event => {
    if (!nav.contains(event.target) && !menuToggle.contains(event.target)) {
      closeMenu();
    }
  });

  // Close the menu with the Escape key
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("show")) {
      closeMenu();
      menuToggle.focus();
    }
  });

}


/* =========================================
   "GET THIS PACKAGE" BUTTONS
========================================= */

document.querySelectorAll(".package-contact").forEach(button => {

  button.addEventListener("click", event => {

    // No number yet: the button opens its normal WhatsApp link (the href)
    if (!WHATSAPP_NUMBER) return;

    // Number added: open WhatsApp with the package name already typed in
    event.preventDefault();

    const packageName = button.dataset.package || "Website Development";

    const message =
      `Hello ZEVRIONIS, I am interested in the ${packageName} package. Please send me more details.`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener"
    );

  });

});


/* =========================================
   PROJECT ENQUIRY FORM
========================================= */

const quoteForm = document.getElementById("quoteForm");
const quoteStatus = document.getElementById("quoteStatus");

if (quoteForm) {

  quoteForm.addEventListener("submit", event => {

    event.preventDefault();

    const getValue = id => document.getElementById(id)?.value.trim() || "";

    const customerName = getValue("customerName");
    const customerEmail = getValue("customerEmail");
    const customerWhatsApp = getValue("customerWhatsApp");
    const businessName = getValue("businessName") || "Not provided";
    const projectPackage = document.getElementById("projectPackage")?.value || "";
    const projectDescription = getValue("projectDescription");

    if (!customerName || !customerEmail || !customerWhatsApp || !projectPackage || !projectDescription) {

      if (quoteStatus) {
        quoteStatus.textContent = "Please complete all required fields.";
      }

      return;

    }

    const subject = encodeURIComponent("New ZEVRIONIS Project Enquiry");

    const body = encodeURIComponent(
`NEW PROJECT ENQUIRY

Name: ${customerName}

Email: ${customerEmail}

WhatsApp: ${customerWhatsApp}

Business Name: ${businessName}

Selected Package: ${projectPackage}

Project Description:
${projectDescription}


Sent through the ZEVRIONIS website.`
    );

    const emailLink = `mailto:zevrionis@gmail.com?subject=${subject}&body=${body}`;

    // Tell the visitor what is happening, and offer WhatsApp in case no email app opens
    if (quoteStatus) {

      quoteStatus.textContent = "Opening your email app. If nothing opens, ";

      const fallback = document.createElement("a");
      fallback.href = WHATSAPP_LINK;
      fallback.target = "_blank";
      fallback.rel = "noopener";
      fallback.textContent = "send your enquiry on WhatsApp instead.";

      quoteStatus.appendChild(fallback);

    }

    window.location.href = emailLink;

  });

}


/* =========================================
   CURRENT YEAR
========================================= */

const copyrightYear = document.getElementById("copyrightYear");

if (copyrightYear) {
  copyrightYear.textContent = new Date().getFullYear();
}


/* =========================================
   SCROLL REVEAL ANIMATIONS
========================================= */

const revealElements = document.querySelectorAll(
  ".section-heading, .work-card, .package-card, .step, .cta-banner"
);

const prefersReducedMotion =
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion && "IntersectionObserver" in window) {

  revealElements.forEach(element => element.classList.add("reveal"));

  const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

      if (!entry.isIntersecting) return;

      const element = entry.target;

      element.classList.add("visible");
      observer.unobserve(element);

      // When the reveal finishes, remove the helper classes so hover effects work normally
      const finish = () => element.classList.remove("reveal", "visible");

      element.addEventListener("transitionend", finish, { once: true });
      setTimeout(finish, 1000);

    });

  }, { threshold: 0.15 });

  revealElements.forEach(element => revealObserver.observe(element));

}
