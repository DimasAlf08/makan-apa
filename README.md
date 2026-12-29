# Makan Apa?

Website rekomendasi makanan kantin dengan matriks. Proyek 1 mata kuliah Aljabar Matriks.

| | |
|---|---|
| Nama | Dimas Alfianto |
| NIM | 2555301218 |
| Dosen | Mona Elviyenti, S.Si., M.Si. |

Pengguna memberi nilai pada makanan yang pernah dicoba, dari nggak suka (1) sampai suka banget (5). Website mencari orang yang seleranya mirip, lalu menyarankan menu yang mereka suka.

## Cara menjalankan

Buka `index.html` di browser. Tidak perlu memasang apa pun. Internet hanya dipakai untuk memuat jenis huruf dari Google Fonts.

## Isi

| File | Isi |
|---|---|
| `index.html` | Halaman Beranda |
| `coba.html` | Halaman Coba |
| `cara-kerja.html` | Halaman Cara Kerja |
| `materi.html` | Halaman Materi |
| `tentang.html` | Halaman Tentang |
| `style.css` | Tampilan dan animasi semua halaman |
| `umum.js` | Data dan fungsi yang dipakai semua halaman, termasuk penyimpanan jawaban |
| `beranda.js`, `coba.js`, `cara-kerja.js`, `materi.js` | Interaksi tiap halaman |
| `matriks.js` | Algoritma matriks yang ditulis dari nol, tanpa pustaka |
| `foto` | Foto makanan |
| `gambar` | Gambar 8 menu di spanduk |
| `LOG_AI.md` | Catatan penggunaan AI |

Nilai orang lain dan kriteria menu adalah **data contoh buatan**, bukan hasil survei.

## Pemetaan materi

| Materi | Peran | Fungsi di `matriks.js` | Halaman |
|---|---|---|---|
| Dasar matriks | Fitur utama | `transpose`, `tambah`, `kaliSkalar`, `kaliVektor` | Cara Kerja, Materi |
| Ruang vektor | Fitur utama | `dot`, `panjang`, `kemiripan` | Cara Kerja |
| Transformasi linier | Fitur utama | `hitungSkor` | Cara Kerja |
| Rotasi 3D | Modul eksplorasi | `kaliMatriks`, `rotasi` | Cara Kerja |
| Determinan | Modul pendukung | `determinan` | Materi |
| OBE dan SPL | Modul pendukung | `selesaikanSPL` | Materi |
| Nilai dan vektor eigen | Modul eksplorasi | `powerIteration` | Materi |

Rotasi 3D, determinan, OBE, SPL, dan eigen tidak ikut menentukan saran.

## Sumber

- Foto makanan: Pinterest. Hak cipta foto tetap milik pembuatnya.
- Gambar di folder `gambar`: digambar dengan bantuan AI (Claude) dalam format SVG.
- Jenis huruf: Rammetto One, Caprasimo, dan Hanken Grotesk dari Google Fonts.
- Kode dibuat dengan bantuan AI (Claude). Catatan lengkapnya ada di `LOG_AI.md`.

## Batasan

- Butuh minimal 2 makanan yang dinilai supaya saran muncul.
- Nilai 1 sampai 5 semuanya positif, jadi kemiripan antar orang cenderung tinggi.
- Skor adalah perkiraan dari nilai orang lain, bukan jaminan pengguna akan suka.
