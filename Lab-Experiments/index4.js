const toggle = document.getElementById("toggle");

// Apply a theme and remember it
function setTheme(theme) {
  document.body.setAttribute("data-theme", theme);
  toggle.textContent = theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
  localStorage.setItem("theme", theme);
}

setTheme(localStorage.getItem("theme") || "light");

toggle.addEventListener("click", function () {
  const isDark = document.body.getAttribute("data-theme") === "dark";
  setTheme(isDark ? "light" : "dark");
});

// Show or hide card details
document.querySelectorAll(".more").forEach(function (button) {
  button.addEventListener("click", function () {
    const details = button.nextElementSibling;
    details.hidden = !details.hidden;
    button.textContent = details.hidden ? "View More" : "View Less";
  });
});
