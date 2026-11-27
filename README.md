# AA21 Tours & Travel – Landing Page Umrah

Landing page biro perjalanan umrah **fiktif** "AA21 Tours & Travel".

> Tugas MK Program Web Aplikasi Haji dan Umrah – Muhammad Ardiyansyah (2530211046)
> Prodi Manajemen Haji dan Umrah, IAI Ma'arif Darul Fikri Indramayu · Dosen: Andriyanto

## Struktur folder

```
aa21-tours-travel/
├── index.html      ← isi halaman
├── css/style.css   ← tampilan (warna, tata letak, responsif)
├── js/script.js    ← interaksi (menu HP, FAQ, simulasi biaya, form WhatsApp)
├── img/            ← taruh foto galeri di sini (opsional)
└── README.md
```

## Cara membuka di VS Code

1. Buka VS Code → **File > Open Folder** → pilih folder `aa21-tours-travel`.
2. Pasang ekstensi **Live Server** (Ritwick Dey).
3. Klik kanan `index.html` → **Open with Live Server**. Halaman otomatis refresh setiap kali disimpan.

## Cara online-kan dengan Git + GitHub Pages

```bash
git init
git add .
git commit -m "Landing page AA21 Tours & Travel"
git branch -M main
git remote add origin https://github.com/USERNAME/aa21-tours-travel.git
git push -u origin main
```

Lalu di GitHub: **Settings > Pages > Source: Deploy from a branch → main / (root) → Save**.
Beberapa menit kemudian situs tampil di `https://USERNAME.github.io/aa21-tours-travel/`.

Setiap ada perubahan:

```bash
git add .
git commit -m "pesan perubahan"
git push
```

## Catatan

- Harga, hotel, testimoni, dan angka jemaah adalah contoh untuk keperluan tugas.
- Mengganti harga: ubah di `js/script.js` (bagian `HARGA`) **dan** teks harga di `index.html`.
- Memakai foto galeri: simpan di `img/`, lalu ganti `<div class="galeri-img g1">…</div>` dengan `<img src="img/nama-foto.jpg" alt="…">`.
