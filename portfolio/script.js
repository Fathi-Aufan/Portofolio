/**
 * Portfolio - Backend Web Developer Student
 * script.js
 *
 * Fitur:
 * 1. Navbar: tambah class 'scrolled' saat scroll + highlight active link
 * 2. Smooth scroll untuk link anchor
 * 3. Tutup navbar mobile setelah klik link
 * 4. Highlight nav link sesuai section yang sedang terlihat (Intersection Observer)
 */

document.addEventListener('DOMContentLoaded', function () {

  /* ---- 1. Navbar scroll effect ---- */
  const navbar = document.getElementById('mainNavbar');

  function handleNavbarScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll(); // jalankan sekali saat load


  /* ---- 2. Tutup navbar mobile setelah klik link ---- */
  const navLinks = document.querySelectorAll('.nav-link');
  const navbarCollapse = document.getElementById('navbarNav');

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      // Hanya tutup jika navbar sedang terbuka (mode mobile)
      if (navbarCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) {
          bsCollapse.hide();
        }
      }
    });
  });


  /* ---- 3. Active nav link berdasarkan section yang terlihat ---- */
  const sections = document.querySelectorAll('section[id]');

  const observerOptions = {
    root: null,
    rootMargin: '-50% 0px -50% 0px', // trigger saat section ada di tengah viewport
    threshold: 0
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        // Hapus active dari semua nav link
        navLinks.forEach(function (link) {
          link.classList.remove('active');
        });

        // Tambah active ke nav link yang sesuai
        const activeLink = document.querySelector(
          '.nav-link[href="#' + entry.target.id + '"]'
        );
        if (activeLink) {
          activeLink.classList.add('active');
        }
      }
    });
  }, observerOptions);

  sections.forEach(function (section) {
    observer.observe(section);
  });


  /* ---- 4. Tahun otomatis di footer ---- */
  const footerYear = document.querySelector('.footer-year');
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

});
