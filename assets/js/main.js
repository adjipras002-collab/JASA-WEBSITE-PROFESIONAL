/* =========================================
   KHAJE'STUDIO OFFICIAL SCRIPT
   Fitur: Mobile Menu, Scroll Reveal, Typing Effect, 3D Tilt, Portfolio Filter
   ========================================= */

// --- 1. SETUP VARIABEL & SELEKTOR ---
const nav = document.querySelector('nav');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const allLinks = document.querySelectorAll('.nav-links a');

// --- 2. MOBILE MENU & STICKY NAVBAR ---
// Toggle Menu Hamburger
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Animasi ikon burger (opsional, bisa ditambah css nanti)
});

// Tutup menu saat link diklik
allLinks.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Sticky Navbar Effect (Transparan ke Solid)
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});


// --- 3. TYPING EFFECT (EFEK MENGETIK) - PERBAIKAN ---
const textElement = document.querySelector('.typing-text');
const words = ["Bisnis Masa Depan", "Brand Profesional", "Penjualan Meningkat"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
        // SEDANG MENGHAPUS
        charIndex--;
        textElement.textContent = currentWord.substring(0, charIndex);
    } else {
        // SEDANG MENGETIK
        charIndex++;
        textElement.textContent = currentWord.substring(0, charIndex);
    }

    // ATUR KECEPATAN
    let typeSpeed = isDeleting ? 100 : 200;

    // JIKA KATA SUDAH TERTULIS SEMUA
    if (!isDeleting && charIndex === currentWord.length) {
        // Berhenti sejenak saat kata full, baru mulai menghapus
        typeSpeed = 2000; // Pause 2 detik agar terbaca user
        isDeleting = true;
    } 
    // JIKA KATA SUDAH TERHAPUS SEMUA
    else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length; // Pindah ke kata berikutnya
        typeSpeed = 500; // Jeda sedikit sebelum ngetik baru
    }

    setTimeout(typeEffect, typeSpeed);
}

// Jalankan efek saat halaman dimuat
document.addEventListener('DOMContentLoaded', typeEffect);

// --- 4. SCROLL REVEAL (EFEK MUNCUL SAAT SCROLL) ---
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 150;

    revealElements.forEach((reveal) => {
        const elementTop = reveal.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            reveal.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);


// --- 5. 3D TILT EFFECT (EFEK KARTU MIRING 3D) ---
// Efek ini membuat kartu bergerak mengikuti mouse
const tiltCards = document.querySelectorAll('[data-tilt]');

tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Hitung rotasi berdasarkan posisi mouse
        const xRotation = -((y - rect.height/2) / 10); // Rotasi sumbu X
        const yRotation = ((x - rect.width/2) / 10);  // Rotasi sumbu Y
        
        // Terapkan transformasi
        card.style.transform = `perspective(500px) rotateX(${xRotation}deg) rotateY(${yRotation}deg) scale(1.05)`;
        card.style.borderColor = 'var(--primary)'; // Highlight border
    });

    // Reset posisi saat mouse keluar
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(500px) rotateX(0) rotateY(0) scale(1)';
        card.style.borderColor = 'rgba(255, 255, 255, 0.1)';
    });
});


// --- 6. PORTFOLIO FILTER (FILTER KATEGORI) ---
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Hapus class active dari semua tombol
        filterBtns.forEach(b => b.classList.remove('active'));
        // Tambah class active ke tombol yang diklik
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        portfolioItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-item') === filterValue) {
                item.style.display = 'flex'; // Tampilkan
                setTimeout(() => item.classList.add('active'), 100); // Trigger animasi reveal
            } else {
                item.style.display = 'none'; // Sembunyikan
                item.classList.remove('active');
            }
        });
    });
});