const menuToggle = document.getElementById("menu-toggle");
const menuLinks = document.querySelectorAll("nav ul a");

// Close menu when a link is tapped
menuLinks.forEach(function(link){
  link.addEventListener("click", function() {
    menuToggle.checked = false;
  });
});

// Close menu when you tap outside it
document.addEventListener("click", function(e) {
  if (!e.target.closest("nav")) {
    menuToggle.checked = false;
  }
});

// Close menu with Esc key
document.addEventListener("keydown", function(e) {
  if (e.key === "Escape") {
    menuToggle.checked = false;
  }
});

// Auto year in footer
document.getElementById("year").textContent = new Date().getFullYear();

const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", function(e) {
  e.preventDefault();
  formMessage.textContent = "Thanks! Please also send me this message on WhatsApp so I see it faster.";
  contactForm.reset();
});