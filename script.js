// Week 3: JavaScript interactions for Creative Studio

// 1. Mobile navigation: open and close the menu.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

// Close the mobile menu after a navigation link is selected.
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

// 2. Theme switcher: toggle the dark-theme class on the body.
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  const darkModeEnabled = document.body.classList.toggle("dark-theme");
  themeToggle.textContent = darkModeEnabled ? "☀️" : "🌙";
  themeToggle.setAttribute(
    "aria-label",
    darkModeEnabled ? "Switch to light mode" : "Switch to dark mode"
  );
});

// 3. Project filter: show only cards matching the selected category.
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const emptyMessage = document.getElementById("emptyMessage");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;
    let visibleCount = 0;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    projectCards.forEach((card) => {
      const shouldShow =
        selectedCategory === "all" ||
        card.dataset.category === selectedCategory;

      card.hidden = !shouldShow;
      if (shouldShow) visibleCount++;
    });

    emptyMessage.hidden = visibleCount !== 0;
  });
});

// 4. Contact form validation.
const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const formStatus = document.getElementById("formStatus");

function showError(elementId, message) {
  document.getElementById(elementId).textContent = message;
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault(); // Stop the browser from reloading the page.

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let isValid = true;

  showError("nameError", "");
  showError("emailError", "");
  showError("messageError", "");
  formStatus.textContent = "";

  if (name.length < 2) {
    showError("nameError", "Please enter a name with at least 2 characters.");
    isValid = false;
  }

  if (!emailPattern.test(email)) {
    showError("emailError", "Please enter a valid email address.");
    isValid = false;
  }

  if (message.length < 10) {
    showError("messageError", "Please write a message with at least 10 characters.");
    isValid = false;
  }

  if (isValid) {
    formStatus.textContent = `Thank you, ${name}! Your demo message has been validated.`;
    contactForm.reset();
  }
});

// 5. Back-to-top button: display it after the user scrolls down.
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 350);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// 6. Automatically display the current year in the footer.
document.getElementById("year").textContent = new Date().getFullYear();
