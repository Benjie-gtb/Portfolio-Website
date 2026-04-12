const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".navbar a");
const themeToggle = document.querySelector("#theme-toggle");
const modal = document.querySelector("#project-modal");
const modalTitle = document.querySelector("#project-modal-title");
const modalText = document.querySelector("#project-modal-text");
const modalClose = document.querySelector("#modal-close");
const projectButtons = document.querySelectorAll(".project-more");

const themeKey = "portfolio-theme";

menuIcon.addEventListener("click", () => {
  menuIcon.classList.toggle("bx-x");
  navbar.classList.toggle("active");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menuIcon.classList.remove("bx-x");
    navbar.classList.remove("active");
  });
});

const setTheme = (theme) => {
  document.documentElement.setAttribute("data-theme", theme);
  const icon = themeToggle.querySelector("i");
  icon.className = theme === "dark" ? "bx bx-sun" : "bx bx-moon";
  localStorage.setItem(themeKey, theme);
};

const savedTheme = localStorage.getItem(themeKey);
if (savedTheme) {
  setTheme(savedTheme);
}

themeToggle.addEventListener("click", () => {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  setTheme(currentTheme === "dark" ? "light" : "dark");
});

const closeModal = () => {
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
};

projectButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".project-card");
    const title = card.querySelector("h3").textContent.trim();
    const fullText = card.querySelector(".project-full").textContent.trim();

    modalTitle.textContent = title;
    modalText.textContent = fullText;
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  });
});

modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});
