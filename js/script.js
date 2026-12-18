// Display the current year in the footer.
document.getElementById("year").textContent = new Date().getFullYear();

// Open and close the mobile navigation menu.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", function () {
  const opened = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", opened);
  menuToggle.textContent = opened ? "✕" : "☰";
});
navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Switch between light and dark themes.
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  themeToggle.textContent = dark ? "☀️" : "🌙";
  themeToggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
});

// Filter project cards.
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const filter = button.dataset.filter;
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    projectCards.forEach(function (card) {
      const show = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !show);
    });
  });
});

// Validate the contact form in the browser. This demo does not send messages.
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    formStatus.textContent = "Please complete all fields correctly.";
    return;
  }
  const name = document.getElementById("visitorName").value.trim();
  formStatus.textContent = "Thank you, " + name + "! The demo form was checked successfully.";
  contactForm.reset();
});
