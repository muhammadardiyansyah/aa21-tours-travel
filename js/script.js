/* =========================================================
   SCRIPT.JS - Interaksi Landing Page AA21 Tours & Travel
   Tugas MK Program Web Aplikasi Haji dan Umrah
   Muhammad Ardiyansyah (2530211046)
   ========================================================= */

// ---------- 1. DATA HARGA PAKET ----------
// Jika harga berubah, cukup ubah angka di sini.
const HARGA = {
    Silver: 35000000,
    Ramadan: 42900000,
    Gold: 38500000
};

const NAMA_PAKET = {
    Silver: 'Paket Silver (Desember 2026)',
    Ramadan: 'Umrah Awal Ramadan 1448 H',
    Gold: 'Paket Gold (Des 2026 / Jan 2027)'
};

const NOMOR_WA = '6285342614686'; // nomor WhatsApp tujuan (format 62...)

// Fungsi bantu: ubah angka 42900000 menjadi "Rp 42.900.000"
function formatRupiah(angka) {
    return 'Rp ' + angka.toLocaleString('id-ID');
}

// Fungsi bantu: hitung total = harga paket x jumlah jemaah
function hitungTotal(paket, jumlah) {
    const j = Math.max(1, parseInt(jumlah) || 1); // minimal 1 orang
    return HARGA[paket] * j;
}

// ---------- 2. MENU HP (tombol hamburger) ----------
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', function () {
    navMenu.classList.toggle('open');
    // ganti ikon ☰ menjadi ✕ dan sebaliknya
    const ikon = menuToggle.querySelector('i');
    ikon.classList.toggle('fa-bars');
    ikon.classList.toggle('fa-xmark');
});

// Tutup menu otomatis setelah salah satu link diklik
navMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
        navMenu.classList.remove('open');
        const ikon = menuToggle.querySelector('i');
        ikon.classList.add('fa-bars');
        ikon.classList.remove('fa-xmark');
    });
});

// ---------- 3. NAVBAR: bayangan saat scroll + menu aktif ----------
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');

window.addEventListener('scroll', function () {
    // tambahkan bayangan jika halaman sudah di-scroll
    navbar.classList.toggle('scrolled', window.scrollY > 20);

    // tandai menu sesuai bagian yang sedang dilihat
    let aktif = '';
    sections.forEach(function (sec) {
        if (window.scrollY >= sec.offsetTop - 120) aktif = sec.id;
    });
    navLinks.forEach(function (link) {
        link.classList.toggle('active', link.getAttribute('href') === '#' + aktif);
    });
});

// ---------- 4. SIMULASI BIAYA ----------
const simPaket = document.getElementById('simPaket');
const simJumlah = document.getElementById('simJumlah');
const simTotal = document.getElementById('simTotal');
let jumlahJemaah = 1;

function updateSimulasi() {
    simJumlah.textContent = jumlahJemaah;
    simTotal.textContent = formatRupiah(hitungTotal(simPaket.value, jumlahJemaah));
}

document.getElementById('btnPlus').addEventListener('click', function () {
    if (jumlahJemaah < 50) jumlahJemaah++;
    updateSimulasi();
});
document.getElementById('btnMinus').addEventListener('click', function () {
    if (jumlahJemaah > 1) jumlahJemaah--;
    updateSimulasi();
});
simPaket.addEventListener('change', updateSimulasi);

// Tombol "Lanjut Booking" membuka modal dengan pilihan dari simulasi
document.getElementById('simBooking').addEventListener('click', function () {
    bukaModal(simPaket.value, jumlahJemaah);
});

// ---------- 5. MODAL PENDAFTARAN ----------
const modal = document.getElementById('modal');
const mPaket = document.getElementById('mPaket');
const mJumlah = document.getElementById('mJumlah');
const mTotal = document.getElementById('mTotal');

function updateTotalModal() {
    mTotal.textContent = formatRupiah(hitungTotal(mPaket.value, mJumlah.value));
}

function bukaModal(paket, jumlah) {
    mPaket.value = paket || 'Ramadan';
    mJumlah.value = jumlah || 1;
    updateTotalModal();
    modal.classList.add('show');
    document.body.style.overflow = 'hidden'; // kunci scroll halaman di belakang
}

function tutupModal() {
    modal.classList.remove('show');
    document.body.style.overflow = '';
}

// Semua tombol yang punya atribut data-paket akan membuka modal
document.querySelectorAll('[data-paket]').forEach(function (tombol) {
    tombol.addEventListener('click', function () {
        bukaModal(tombol.dataset.paket, 1);
    });
});

document.getElementById('modalClose').addEventListener('click', tutupModal);
// klik area gelap di luar kotak = tutup
modal.addEventListener('click', function (e) {
    if (e.target === modal) tutupModal();
});
// tekan tombol Esc = tutup
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') tutupModal();
});

mPaket.addEventListener('change', updateTotalModal);
mJumlah.addEventListener('input', updateTotalModal);

// ---------- 6. KIRIM DATA KE WHATSAPP ----------
// Menyusun pesan otomatis lalu membuka https://wa.me/...
function kirimWhatsApp(nama, hp, paket, jumlah) {
    const j = Math.max(1, parseInt(jumlah) || 1);
    const pesan =
        "Assalamu'alaikum AA21 Tours & Travel,\n\n" +
        "Saya ingin mendaftar umrah dengan data berikut:\n" +
        "- Nama: " + nama + "\n" +
        "- No. WhatsApp: " + hp + "\n" +
        "- Paket: " + NAMA_PAKET[paket] + "\n" +
        "- Jumlah Jemaah: " + j + " orang\n" +
        "- Estimasi Biaya: " + formatRupiah(hitungTotal(paket, j)) + "\n\n" +
        "Mohon info ketersediaan seat dan langkah selanjutnya. Terima kasih.";

    // encodeURIComponent mengubah spasi/enter/simbol agar aman di dalam link
    window.open('https://wa.me/' + NOMOR_WA + '?text=' + encodeURIComponent(pesan), '_blank');
}

// Form di dalam modal
document.getElementById('formModal').addEventListener('submit', function (e) {
    e.preventDefault(); // cegah halaman reload
    kirimWhatsApp(
        document.getElementById('mNama').value.trim(),
        document.getElementById('mHp').value.trim(),
        mPaket.value,
        mJumlah.value
    );
    tutupModal();
});

// Form di bagian Kontak
const fPaket = document.getElementById('paket');
const fJumlah = document.getElementById('jumlah');
const fTotal = document.getElementById('formTotal');

function updateTotalForm() {
    fTotal.textContent = formatRupiah(hitungTotal(fPaket.value, fJumlah.value));
}
fPaket.addEventListener('change', updateTotalForm);
fJumlah.addEventListener('input', updateTotalForm);

document.getElementById('formDaftar').addEventListener('submit', function (e) {
    e.preventDefault();
    kirimWhatsApp(
        document.getElementById('nama').value.trim(),
        document.getElementById('hp').value.trim(),
        fPaket.value,
        fJumlah.value
    );
});

// ---------- 7. FAQ (accordion buka-tutup) ----------
document.querySelectorAll('.faq-item').forEach(function (item) {
    const tombol = item.querySelector('.faq-question');
    const jawaban = item.querySelector('.faq-answer');

    tombol.addEventListener('click', function () {
        const sedangTerbuka = item.classList.contains('open');

        // tutup semua FAQ lain dulu
        document.querySelectorAll('.faq-item').forEach(function (lain) {
            lain.classList.remove('open');
            lain.querySelector('.faq-answer').style.maxHeight = null;
        });

        // jika tadi tertutup, buka yang diklik
        if (!sedangTerbuka) {
            item.classList.add('open');
            jawaban.style.maxHeight = jawaban.scrollHeight + 'px';
        }
    });
});

// ---------- 8. ANIMASI MUNCUL SAAT DI-SCROLL ----------
// IntersectionObserver "mengamati" elemen; saat terlihat di layar, diberi kelas "visible"
const pengamat = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            pengamat.unobserve(entry.target); // cukup sekali
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(function (el) {
    pengamat.observe(el);
});

// ---------- 9. TAHUN OTOMATIS DI FOOTER ----------
document.getElementById('tahun').textContent = new Date().getFullYear();
