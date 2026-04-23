document.addEventListener('DOMContentLoaded', function() {
    // 1. Logika untuk Panah Navigasi di Top Destinations
    const prevBtn = document.querySelector('.fa-chevron-left').parentElement;
    const nextBtn = document.querySelector('.fa-chevron-right').parentElement;
    const destCards = document.querySelectorAll('.dest-card');

    nextBtn.addEventListener('click', () => {
        // Simulasi scroll atau rotasi konten
        console.log("Menampilkan destinasi berikutnya...");
        destCards.forEach(card => {
            card.style.transform = "scale(0.98)";
            setTimeout(() => card.style.transform = "scale(1)", 200);
        });
    });

    prevBtn.addEventListener('click', () => {
        console.log("Menampilkan destinasi sebelumnya...");
        // Tambahkan logika slide di sini jika menggunakan library seperti Swiper.js
    });

    // 2. Fungsi Tombol "Book Now" dan "Browse all packages"
    const buttons = document.querySelectorAll('.btn-dark, .btn-light');
    buttons.forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.innerText;
            alert(`Mengarahkan Anda ke halaman: ${action}`);
        });
    });

    // 3. Efek Hover Dinamis pada Kartu Destinasi
    destCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transition = "all 0.4s ease";
            card.style.boxShadow = "0 10px 20px rgba(0,0,0,0.3)";
        });
        card.addEventListener('mouseleave', () => {
            card.style.boxShadow = "none";
        });
    });

    // 4. Fitur Pencarian Sederhana
    const searchInput = document.querySelector('.search-box input');
    if(searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const query = this.value;
                alert('Mencari destinasi: ' + query);
                this.value = ''; // Reset input
            }
        });
    }
});