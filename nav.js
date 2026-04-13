const nav = document.getElementById("main-nav");

window.addEventListener("scroll", () => {
  if (!nav) return;

  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});

window.toggleMenu = function() {
  const menu = document.getElementById('mobile-menu');
  const ham = document.getElementById('hamburger');
  menu.classList.toggle('open');
  ham.classList.toggle('open');
  document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
};

window.toggleOrderMenu = function() {
  const dropdown = document.getElementById('order-dropdown');
  dropdown.classList.toggle('open');
};

document.addEventListener('click', function(e) {
  if (!e.target.closest('.nav-order-wrap')) {
    document.getElementById('order-dropdown').classList.remove('open');
  }
});

