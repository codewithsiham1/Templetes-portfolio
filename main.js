
  // Typed.js
  new Typed('.text', {
    strings: ['Frontend Developer'],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
  });
  const menuToggle = document.getElementById("menu-toggle");
  const navbar = document.getElementById("navbar");
  
  menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("active");
  });
