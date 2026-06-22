/* ============================================================
   script.js — Interaktivitas Portfolio
   
   Konsep utama JavaScript yang dipakai di file ini:
   - DOM Manipulation: mengakses & mengubah elemen HTML dari JS
   - querySelector: cara "menemukan" elemen di halaman
   - addEventListener: "dengerin" event (scroll, klik, dsb.)
   - IntersectionObserver: deteksi apakah elemen lagi kelihatan di layar
   - setTimeout / setInterval: timing & animasi berbasis waktu
============================================================ */


/* ============================================================
   FITUR 1: EFEK TYPING DI HERO
   ============================================================
   Cara kerja:
   - Ambil elemen <span class="highlight"> yang berisi nama
   - Hapus teksnya, simpan ke variabel
   - Ketik ulang satu huruf per huruf dengan jeda waktu (setTimeout)
*/

// Bungkus semuanya di DOMContentLoaded supaya JS ini baru jalan
// SETELAH semua elemen HTML selesai di-load oleh browser.
// Kalau tanpa ini, querySelector di bawah bisa return null
// karena elemen-nya belum "ada" saat JS dieksekusi.
document.addEventListener('DOMContentLoaded', function () {

  // --- FITUR 1: TYPING EFFECT ---

  // querySelector = cari 1 elemen pertama yang cocok dengan selector CSS
  const nameElement = document.querySelector('.hero__title .highlight');

  // Pastikan elemennya ada sebelum diproses, biar nggak error
  if (nameElement) {
    const fullText = nameElement.textContent; // simpan teks aslinya: "Nama Kamu"
    nameElement.textContent = '';             // kosongkan dulu di layar

    let charIndex = 0; // penanda: huruf keberapa yang sedang diketik

    function typeNextChar() {
      if (charIndex < fullText.length) {
        // Tambahkan 1 huruf ke elemen
        nameElement.textContent += fullText[charIndex];
        charIndex++;

        // Panggil diri sendiri lagi setelah 80ms
        // Inilah yang bikin efek "diketik satu per satu"
        // Nilai lebih besar = lebih lambat, lebih kecil = lebih cepat
        setTimeout(typeNextChar, 80);
      }
    }

    // Mulai efek setelah 400ms (biar ada jeda sedikit setelah halaman load)
    setTimeout(typeNextChar, 400);
  }


  /* ============================================================
     FITUR 2: ACTIVE TAB NAVBAR SAAT SCROLL
     ============================================================
     Cara kerja:
     - IntersectionObserver "mengawasi" semua <section>
     - Kalau lebih dari 40% section kelihatan di layar = itu section aktif
     - Tab navbar yang sesuai dikasih class 'tab--active' 
       (supaya bisa di-style berbeda di CSS)
  */

  // querySelectorAll = cari SEMUA elemen yang cocok, return NodeList (mirip array)
  const sections = document.querySelectorAll('section[id]');
  const tabs = document.querySelectorAll('.tab');

  // Fungsi helper: hapus kelas 'tab--active' dari semua tab
  function clearActiveTabs() {
    tabs.forEach(tab => tab.classList.remove('tab--active'));
  }

  // Buat IntersectionObserver
  // Callback ini dipanggil otomatis setiap ada perubahan visibility section
  const sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      // entry.isIntersecting = true kalau section lagi kelihatan di layar
      if (entry.isIntersecting) {
        clearActiveTabs();

        // Cari tab yang href-nya cocok dengan id section yang lagi kelihatan
        // Contoh: section id="skills" → cari tab dengan href="#skills"
        const matchingTab = document.querySelector(
          `.tab[href="#${entry.target.id}"]`
        );

        if (matchingTab) {
          matchingTab.classList.add('tab--active');
        }
      }
    });
  }, {
    // threshold: 0.4 = callback baru dipanggil kalau 40% section udah kelihatan
    // Bisa diubah 0–1 sesuai selera
    threshold: 0.4
  });

  // Daftarkan tiap section ke observer
  sections.forEach(section => sectionObserver.observe(section));


  /* ============================================================
     FITUR 3: SCROLL REVEAL (elemen muncul saat di-scroll)
     ============================================================
     Cara kerja:
     - Semua elemen dengan class 'reveal' dimulai dalam kondisi
       transparan dan sedikit turun (via CSS)
     - IntersectionObserver deteksi kapan elemen masuk ke viewport
     - Saat masuk, tambahkan class 'reveal--visible' → animasi muncul (via CSS)
     
     PENTING: Animasinya didefinisikan di CSS, JS hanya toggle class-nya.
     Ini contoh "separation of concerns" antara JS dan CSS.
  */

  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal--visible');

        // Setelah elemen terlihat, berhenti observe elemen itu.
        // Biar animasinya hanya jalan sekali, nggak reset tiap kali di-scroll.
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15 // 15% elemen keliatan = mulai animasi
  });

  revealElements.forEach(el => revealObserver.observe(el));

}); // ← tutup DOMContentLoaded


/* ============================================================
   CATATAN: Ada class 'tab--active' dan 'reveal', 'reveal--visible'
   yang dipakai JS tapi belum ada di CSS kita.
   
   Tambahkan ini di BAGIAN AKHIR file style.css kamu:

   .tab--active {
     color: var(--color-accent);
     background-color: var(--color-bg-soft);
   }

   .reveal {
     opacity: 0;
     transform: translateY(24px);
     transition: opacity 0.5s ease, transform 0.5s ease;
   }

   .reveal--visible {
     opacity: 1;
     transform: translateY(0);
   }
   
   ============================================================ */