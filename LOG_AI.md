# Laporan Penggunaan AI

Platform AI: Claude

Di awal, proyek ini juga punya versi Python. Repo ini hanya berisi versi web. File yang di log ditulis `web/index.html` dan `web/matriks.js` sekarang ada di folder utama.

Kata-kata prompt di tabel ini sudah dirapikan oleh AI. Maksudnya sama dengan prompt yang dikirim. Kata-kata aslinya ada di `LOG_AI_ASLI.md` dan di tangkapan layar.

| No | Bagian proyek | Prompt (dirapikan) | Keterangan |
|---|---|---|---|
| 1 | Pemilihan tema | Tolong pelajari tugas dan modul terlampir, lakukan riset, lalu berikan pendapat Anda. | AI menyarankan Proyek 5. Tidak jadi dipakai |
| 2 | Pemilihan sistem | Menurut Anda, sistem apa yang sebaiknya saya buat? | AI menyarankan simulator MatriksTangan. Tidak jadi dipakai |
| 3 | Persiapan alat | Di mana sebaiknya saya membuatnya? | AI menjelaskan VS Code dan Streamlit. Tindak lanjut: folder proyek disiapkan di laptop (No. 4). |
| 4 | Kode MatriksTangan | Gunakan folder ini untuk proyek. | AI menulis kode MatriksTangan. Sebagian `matriks.py` dipakai lagi di proyek ini |
| 5 | Pemahaman | Apa kegunaan sistem ini? | AI menjelaskan kegunaan MatriksTangan |
| 6 | Ganti tema | Saya ingin membuat sistem lain yang lebih mudah dipahami. | AI menyarankan rekomendasi makanan kantin (Proyek 1). Tindak lanjut: dipilih penulis sebagai topik (No. 7). |
| 7 | Pembuatan kode | Tolong buatkan sistem tersebut. | AI menulis seluruh kode, data contoh, pengujian, dan README. Pemeriksaan: hasil uji otomatis sesuai nilai acuan. |
| 8 | Cara pakai | Bagaimana cara menggunakan aplikasi ini? | AI menjelaskan cara menjalankan aplikasi. Tindak lanjut: diganti ke versi web (No. 9). |
| 9 | Versi web | Saya kurang memahami versi ini. Bisakah dibuatkan yang lebih sederhana dalam bentuk web? | AI menulis `web/index.html` dan `web/matriks.js`. Pemeriksaan: skor sama dengan versi Python pada 300 masukan acak. |
| 10 | Tampilan web | Tolong buat tampilannya lebih menarik. | AI mengubah desain `web/index.html` menjadi tema warung tenda. Hitungan tidak berubah. Tindak lanjut: diminta perbaikan lagi (No. 11). |
| 11 | Tampilan HP | Tolong tingkatkan lagi desainnya dan sesuaikan untuk layar HP. | AI menambah tampilan khusus HP dan animasi di `web/index.html`. Hitungan tidak berubah. Tindak lanjut: diminta disusun ulang (No. 12). |
| 12 | Struktur web | Tolong susun ulang seperti struktur website pada umumnya. | AI menyusun ulang `web/index.html` menjadi website dengan menu navigasi dan lima halaman. Hitungan tidak berubah. Tindak lanjut: diminta perbaikan desain (No. 13). |
| 13 | Desain dan animasi | Tolong perbaiki desain website dan tambahkan animasi. | AI mendesain ulang `web/index.html` bergaya spanduk warung dan menambah animasi (spanduk, tudung saji, nota, panah sudut, tabel, OBE). Hitungan tidak berubah. Tindak lanjut: dikembangkan lagi (No. 15). |
| 14 | Aturan proyek | Teknologi apa saja yang digunakan, dan apakah boleh dipakai untuk proyek ini? | AI menjelaskan teknologi yang dipakai dan mencocokkannya dengan aturan di modul. Tidak ada kode yang berubah. Tindak lanjut: aturan bahasa ditanyakan ke dosen (No. 26). |
| 15 | Animasi dan ruang 3D | Tolong buat website ini lebih menarik lagi. | AI menambah piring yang bisa dilempar dan ruang selera 3D di `web/index.html`, serta fungsi `kaliMatriks` dan `rotasi` di `web/matriks.js`. Hitungan saran tidak berubah. Pemeriksaan: panjang vektor tetap dan determinan rotasi bernilai 1. |
| 16 | Halaman Coba | Halaman Coba membingungkan. Saat memilih menu, tidak jelas tombol mana yang harus ditekan. | AI mengubah halaman Coba menjadi pertanyaan satu per satu dengan lima tombol wajah di `web/index.html`. Hitungan tidak berubah. Tindak lanjut: ditolak penulis dan diganti (No. 17). |
| 17 | Halaman Coba | Jangan gunakan gaya seperti ini. Tampilannya terlalu terlihat buatan AI. | AI mengganti tombol wajah dengan nota warung yang dicentang. Pertanyaan tetap satu per satu. Hitungan tidak berubah. Tindak lanjut: dipakai. |
| 18 | Halaman Coba | Tolong perbaiki tombol "Ulang dari awal". Jangan dibuat seperti itu. | AI mengganti tautan "Ulang dari awal" menjadi tombol "Mulai lagi" yang bisa dibatalkan. Hitungan tidak berubah. Tindak lanjut: dipakai. |
| 19 | Foto makanan | Tolong ganti gambar makanan dengan foto-foto ini. | AI mengganti gambar makanan dengan 8 foto dari saya (dipotong bulat, disimpan di `web/foto`). Hitungan tidak berubah. Tindak lanjut: dipakai. |
| 20 | Desain | Apakah efek kaca (glass) cocok untuk website ini? | AI memberi pendapat dan saran tempat yang cocok. Tidak ada kode yang berubah. Tindak lanjut: tidak diterapkan. |
| 21 | Halaman Tentang | Tolong isi halaman Tentang dengan nama Dimas Alfianto dan NIM 2555301218. | AI mengisi nama dan NIM di halaman Tentang. Data berasal dari penulis. |
| 22 | Halaman Tentang | Program studi saya Teknik Informatika, dosen saya Mona Elviyenti, S.Si., M.Si., dan foto makanan berasal dari Pinterest. | AI mengisi program studi, dosen, dan sumber foto. Data berasal dari penulis. |
| 23 | GitHub | Saya ingin mengunggah proyek ini ke GitHub. | AI menyiapkan README dan `index.html` untuk GitHub. Tindak lanjut: diunggah sendiri oleh penulis. |
| 24 | Pembagian file | Tolong buat file versi web secara terpisah, tidak digabung dengan Python. | AI memisahkan versi web dari versi Python. Tindak lanjut: dipakai. |
| 25 | Pembagian file | Tolong pisahkan CSS dari file index. | AI memindahkan CSS dari `index.html` ke `style.css`. Tampilan tidak berubah. Tindak lanjut: dipakai. |
| 26 | Pemahaman | Bahasa apa yang digunakan website ini? Bahasa apa yang diminta dosen saya? Menurut dosen saya, bahasanya bebas. | AI menjelaskan bahasa yang dipakai dan aturan bahasa di modul. Tidak ada kode yang berubah. Tindak lanjut: versi web tetap dipakai. |
| 27 | File proyek | Tolong kirimkan file proyeknya. | AI mengirim file proyek dalam bentuk ZIP. Tidak ada hasil yang perlu diuji. |
| 28 | Laporan AI | Apa kegunaan log AI ini? | AI menjelaskan kegunaan log ini. Tidak ada hasil yang perlu diuji. |
| 29 | Laporan AI | Tolong ubah kata-kata prompt menjadi lebih profesional seperti prompt internasional. | AI menambah kolom versi rapi. Prompt asli tidak diubah. Tindak lanjut: diminta diubah (No. 30). |
| 30 | Laporan AI | Silakan diubah saja. Dosen saya mengatakan tidak apa-apa. | AI membuat log dengan prompt yang dirapikan. Prompt asli dipindah ke `LOG_AI_ASLI.md`. Tindak lanjut: bahasanya diganti (No. 31). |
| 31 | Laporan AI | Tolong gunakan bahasa Indonesia. | AI mengganti versi rapi dari bahasa Inggris ke bahasa Indonesia. Tindak lanjut: dipakai. |
| 32 | Laporan akhir | Tolong bantu saya membuat laporan sesuai format terlampir. | AI mencari referensi dan menyusun draf laporan. Tindak lanjut: diperbarui (No. 42). |
| 33 | Pembagian file | Tolong pisahkan file HTML untuk setiap halaman. | AI memecah `index.html` menjadi lima file HTML dan memindahkan JavaScript ke file tersendiri. Tampilan dan hitungan tidak berubah. Pemeriksaan: semua halaman diuji otomatis tanpa galat. |
| 34 | Pemahaman | Apa tema website ini? Temanya harus sesuai tabel di modul. Apa kegunaan bagian saran ini? | AI menjelaskan tema dan mencocokkannya dengan Proyek 1 di modul. Tidak ada kode yang berubah. Tidak ada hasil yang perlu diuji. |
| 35 | Halaman Coba | Bagian saran tidak sinkron dengan jawaban. Tolong perbaiki. | AI mengubah `coba.js` supaya saran baru dibuka setelah pertanyaan selesai, dan menampilkan nilai tertinggi kalau semua makanan sudah dicoba. Rumus tidak berubah. Pemeriksaan: semua keadaan halaman Coba diuji otomatis. |
| 36 | Daftar menu | Angka apa ini, dan apakah nilainya bisa berubah? Tolong ubah. | AI menjelaskan angka rata-rata, lalu mengubah `beranda.js` supaya rata-rata ikut menghitung jawaban pengunjung. Pemeriksaan: rata-rata diuji sebelum dan sesudah menjawab. |
| 37 | Halaman Beranda | Tolong buat Beranda seperti contoh spanduk ini, tetapi tanpa tulisan pecel lele. | AI mengganti spanduk di `beranda.js` dan membuat 4 gambar baru di folder `gambar`. Hitungan tidak berubah. Tindak lanjut: gambarnya diminta diganti (No. 38). |
| 38 | Halaman Beranda | Tolong ganti gambar pada spanduk dengan gambar yang sesuai menu. | AI mengganti gambar spanduk dengan gambar 8 menu. Hitungan tidak berubah. Tindak lanjut: dipakai. |
| 39 | Animasi | Tolong tambahkan efek fade in dan fade out saat halaman digeser ke bawah. | AI menambah animasi gulir di `style.css`. Hitungan tidak berubah. Tindak lanjut: ditolak penulis dan diganti (No. 40). |
| 40 | Animasi | Tolong ganti efeknya menjadi isi yang nimbul saat digeser. | AI mengganti efek memudar dengan efek nimbul di `umum.js`. Hitungan tidak berubah. Tindak lanjut: disempurnakan (No. 41). |
| 41 | Animasi | Tolong perbaiki semua animasi dengan panduan motion design. | AI merapikan waktu dan gaya semua animasi di `style.css` dan berkas JavaScript. Hitungan tidak berubah. Pemeriksaan: lima halaman diuji otomatis tanpa galat. |
| 42 | Laporan akhir | Tolong perbaiki laporan, lengkapi semua bagian yang kosong, dan tunjukkan letak tulisan "AI". | AI memperbarui gambar, uraian, dan log pada laporan. Bagian yang membutuhkan bukti asli penulis dibiarkan kosong. |

Lampirkan tangkapan layar setiap prompt dan jawabannya.
