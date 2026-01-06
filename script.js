 const items = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
  items.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 80) {
      el.style.opacity = 1;
      el.style.transform = "none";
    }
  });
});
