function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  menu.classList.toggle("open");
  icon.classList.toggle("open");
}

// Dark / light mode

// Function to toggle the theme
function toggleTheme(themeIcons) {
  const currentTheme = document.body.getAttribute("theme");

  if (currentTheme === "dark") {
    setLightMode(themeIcons);
  } else {
    setDarkMode(themeIcons);
  }
}

// Function to set dark mode
function setDarkMode(themeIcons) {
  document.body.setAttribute("theme", "dark");
  localStorage.setItem("theme", "dark");

  themeIcons.forEach((icon) => {
    icon.src = icon.getAttribute("src-dark");
  });
}

// Function to set light mode
function setLightMode(themeIcons) {
  document.body.removeAttribute("theme");
  localStorage.setItem("theme", "light");

  themeIcons.forEach((icon) => {
    icon.src = icon.getAttribute("src-light");
  });
}

// Check if a theme preference is stored in localStorage
const storedTheme = localStorage.getItem("theme");

if (storedTheme === "dark") {
  setDarkMode(document.querySelectorAll(".icon")); // Pass themeIcons as a parameter
} else {
  setLightMode(document.querySelectorAll(".icon")); // Pass themeIcons as a parameter
}

// Add event listeners to toggle the theme when the checkboxes are changed
const themeToggle1 = document.getElementById("switch"); // Normal navbar switch
const themeToggle2 = document.getElementById("switch2"); // Hamburger menu switch

themeToggle1.addEventListener("change", () => toggleTheme(document.querySelectorAll(".icon"))); // Pass themeIcons as a parameter
themeToggle2.addEventListener("change", () => toggleTheme(document.querySelectorAll(".icon"))); // Pass themeIcons as a parameter
