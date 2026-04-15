// script.js
document.addEventListener("DOMContentLoaded", function () {
    // Inisialisasi Animate On Scroll (AOS)
    AOS.init({
        duration: 800,        // durasi animasi 800ms
        easing: 'ease-in-out',// jenis ease
        once: true,           // animasi hanya diputar sekali saat di-scroll
        offset: 100           // butuh jarak scroll 100px sebelum elemen muncul
    });

    // Efek Navbar saat halaman di-scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });
});
