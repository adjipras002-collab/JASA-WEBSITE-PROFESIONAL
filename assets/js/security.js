/* --- KHAJE'STUDIO SECURITY SHIELD --- */
/* Script ini melindungi website dari klik kanan, inspect element, dan copy paste */

// 1. DILARANG KLIK KANAN (CONTEXT MENU)
document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
    alert("⚠️ Akses Ditolak: Konten dilindungi Hak Cipta Khaje'Studio.");
});

// 2. DILARANG MENGGUNAKAN TOMBOL SHORTCUT (F12, Ctrl+U, Ctrl+S, dll)
document.onkeydown = function(e) {
    // Mencegah F12 (Inspect Element)
    if (e.keyCode == 123) {
        return false;
    }
    
    // Mencegah Ctrl+I (Inspect Element)
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) {
        return false;
    }

    // Mencegah Ctrl+J (Console)
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) {
        return false;
    }

    // Mencegah Ctrl+U (View Source)
    if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) {
        return false;
    }

    // Mencegah Ctrl+S (Save Page)
    if (e.ctrlKey && e.keyCode == 'S'.charCodeAt(0)) {
        alert("⚠️ Maaf, Anda tidak diizinkan menyimpan halaman ini.");
        return false;
    }

    // Mencegah Ctrl+C (Copy)
    if (e.ctrlKey && e.keyCode == 'C'.charCodeAt(0)) {
        alert("⚠️ Teks tidak bisa disalin!");
        return false;
    }
};

// 3. DILARANG DRAG GAMBAR (Agar gambar tidak bisa ditarik ke desktop)
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('dragstart', function(e) {
        e.preventDefault();
    });
});

// 4. PESAN PERINGATAN DI CONSOLE (Untuk yang maksa buka Developer Tools)
console.clear();
console.log("%c⚠️ PERINGATAN KEAMANAN!", "color: red; font-size: 30px; font-weight: bold;");
console.log("%cIni adalah fitur browser yang ditujukan untuk pengembang. Jika seseorang menyuruh Anda menyalin-menempel sesuatu di sini untuk mengaktifkan fitur atau 'meretas' akun seseorang, itu adalah penipuan.", "font-size: 16px;");
console.log("%c© Khaje'Studio Security System", "color: blue; font-size: 14px;");