document.addEventListener('DOMContentLoaded', function() {
    // 1. FUNGSI MODE GELAP/TERANG
    const toggleButton = document.getElementById('theme-toggle');
    const body = document.body;

    if (toggleButton) {
        toggleButton.addEventListener('click', function() {
            body.classList.toggle('dark-mode');
            
            // Simpan preferensi mode ke Local Storage
            const isDarkMode = body.classList.contains('dark-mode');
            localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
        });
    }

    // Muat preferensi mode saat halaman dimuat
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
    }

    // 2. FUNGSI TAMPILKAN/SEMBUNYIKAN DETAIL PROYEK
    const detailToggles = document.querySelectorAll('.detail-toggle');

    detailToggles.forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const details = document.getElementById(targetId);
            
            if (details) {
                details.classList.toggle('hidden');
                
                // Mengubah teks tombol
                if (details.classList.contains('hidden')) {
                    this.textContent = 'Lihat Detail';
                } else {
                    this.textContent = 'Sembunyikan Detail';
                }
            }
        });
    });
});