// Dipakai semua halaman: data, gambar piring, menu atas, dan jawaban pengunjung.

const $ = (id) => document.getElementById(id);
const MENU = [
  "Ayam geprek",
  "Mie goreng",
  "Bakso",
  "Nasi goreng",
  "Salad buah",
  "Soto ayam",
  "Roti bakar",
  "Nasi uduk",
];
// Data contoh. null = belum pernah coba. Ganti dengan hasil survei.
const ORANG = [
  "MHS-01",
  "MHS-02",
  "MHS-03",
  "MHS-04",
  "MHS-05",
  "MHS-06",
  "MHS-07",
  "MHS-08",
];
const R = [
  [5, 4, null, 5, 1, null, 2, null],
  [5, 5, 5, 4, 1, 4, 2, 3],
  [1, 2, 2, null, 5, 3, 4, null],
  [4, 5, 4, 5, null, 4, null, 4],
  [2, 1, null, 2, 5, 2, 5, 1],
  [null, 4, 5, 4, 2, 5, 3, 4],
  [5, null, 4, 5, 1, 3, null, 5],
  [2, 2, 3, 1, 4, null, 5, 2],
];
// Rasa, murah, porsi untuk setiap menu, skala 1 sampai 5 (data contoh).
const KRITERIA = [
  [5, 3, 4],
  [4, 4, 3],
  [4, 3, 3],
  [4, 4, 5],
  [3, 1, 2],
  [4, 4, 3],
  [3, 4, 1],
  [3, 5, 4],
];
const NAMA_K = ["rasa", "murah", "porsi"];
const CONTOH = [5, 4, null, null, 1, null, null, null];

// Foto makanan bulat (folder foto) di atas piring enamel bertitik biru dan merah.
const TITIK = Array.from({ length: 24 }, (_, k) => {
  const a = (k * Math.PI) / 12;
  return `<circle cx="${(50 + 44.6 * Math.cos(a)).toFixed(2)}" cy="${(50 + 44.6 * Math.sin(a)).toFixed(2)}" r="${k % 2 ? 1 : 1.9}" fill="${k % 4 ? "#1746b0" : "#df2119"}"/>`;
}).join("");
const piring = (i) =>
  `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48.5" fill="#fff" stroke="#c9d1ea"/>${TITIK}<circle cx="50" cy="50" r="41" fill="#e8ecf8"/><image href="foto/${MENU[i].toLowerCase().replace(" ", "-")}.webp" x="9.5" y="9.5" width="81" height="81"/></svg>`;
// Isi diganti hanya kalau berubah, supaya foto tidak berkedip.
const isiKalau = (el, html) => {
  if (el.dataset.isi !== html) {
    el.innerHTML = html;
    el.dataset.isi = html;
  }
};

const mat = (M, garis) =>
  `<table class="mat">${M.map((b) => `<tr>${b.map((x, j) => `<td${j === garis ? ' class="b"' : ""}>${rapi(x)}</td>`).join("")}</tr>`).join("")}</table>`;
const kol = (v) => mat(v.map((x) => [x]));

function halus() {
  return matchMedia("(prefers-reduced-motion:reduce)").matches
    ? "auto"
    : "smooth";
}

// --- Jawaban pengunjung ---
// Disimpan di browser supaya halaman lain bisa membacanya.
const KUNCI = "makan-apa-jawaban";
let u = MENU.map(() => null), // nilai 1 sampai 5, null = belum dinilai
  lewat = new Set(), // makanan yang dijawab "belum pernah coba"
  contoh = false; // true kalau u sedang berisi nilai contoh

const keTeks = () => u.map((x, j) => x ?? (lewat.has(j) ? "x" : "-")).join("");
function dariTeks(teks) {
  if (!/^[1-5x-]{8}$/.test(teks ?? "")) return false;
  u = [...teks].map((c) => (c > "0" && c < "6" ? +c : null));
  lewat = new Set([...teks].flatMap((c, j) => (c === "x" ? [j] : [])));
  return true;
}
function simpan() {
  try {
    localStorage.setItem(KUNCI, keTeks());
  } catch {}
}

// Kalau dibuka langsung dari folder, sebagian browser memisahkan simpanan tiap file.
// Karena itu jawaban juga dititipkan di alamat tautan.
const titipan = new URLSearchParams(location.hash.slice(1));
if (dariTeks(titipan.get("j"))) simpan();
else
  try {
    dariTeks(localStorage.getItem(KUNCI));
  } catch {}
if (location.hash)
  try {
    history.replaceState(null, "", location.href.split("#")[0]);
  } catch {}

function alamat(file, makanan) {
  const p = new URLSearchParams();
  if (location.protocol === "file:") p.set("j", contoh ? "--------" : keTeks());
  if (makanan !== undefined) p.set("m", makanan);
  return String(p) ? `${file}#${p}` : file;
}
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[href]");
  if (!a) return;
  const file = a.getAttribute("href").split("#")[0];
  a.href = location.pathname.endsWith("/" + file) ? file : alamat(file);
});
// Kembali lewat tombol Back: muat ulang supaya angkanya ikut jawaban terbaru.
addEventListener("pageshow", (e) => {
  if (e.persisted) location.reload();
});

// Halaman hitungan butuh angka. Selama belum ada jawaban, dipakai nilai contoh.
function pakaiContoh() {
  contoh = u.every((x) => x === null);
  if (contoh) u = [...CONTOH];
  $("sumber").innerHTML = contoh
    ? 'Ini masih pakai nilai contoh. <a href="coba.html">Isi nilaimu sendiri</a>, angkanya ikut berubah.'
    : "Angka di halaman ini dihitung dari jawaban kamu di halaman Coba.";
}

// Makanan yang belum dinilai, dari skor tertinggi, paling banyak tiga.
const pilihSaran = (skor) =>
  skor
    .map((x, j) => ({ x, j }))
    .filter((a) => u[a.j] === null && a.x !== null)
    .sort((a, b) => b.x - a.x)
    .slice(0, 3);

// --- Menu atas ---
$("ikon").innerHTML = piring(3);
const tutupMenu = () => {
  $("nav").classList.remove("buka");
  $("garis3").setAttribute("aria-expanded", "false");
};
$("garis3").addEventListener("click", () =>
  $("garis3").setAttribute("aria-expanded", $("nav").classList.toggle("buka")),
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") tutupMenu();
});

// Denyut kecil pada kotak yang isinya baru berubah.
function denyut(el) {
  if (halus() === "smooth")
    el.animate(
      [
        { transform: "scale(0.96)", opacity: 0.4 },
        { transform: "scale(1.015)", opacity: 1, offset: 0.6 },
        { transform: "none" },
      ],
      { duration: 260, easing: "ease-out" },
    );
}

// --- Isi halaman nimbul saat digeser ---
const NIMBUL = [
  {
    opacity: 0,
    transform: "translateY(56px) scale(0.6)",
    easing: "cubic-bezier(0.16, 0.8, 0.4, 1)",
  },
  {
    opacity: 1,
    transform: "translateY(-5px) scale(1.045)",
    offset: 0.55,
    easing: "ease-in-out",
  },
  { opacity: 1, transform: "scale(0.99)", offset: 0.8, easing: "ease-out" },
  { opacity: 1, transform: "none" },
];
// Tiap bagian membesar dari kecil waktu masuk layar, dan siap nimbul lagi setelah keluar layar.
// Dijalankan setelah skrip halaman selesai, karena sebagian isi dibuat oleh skrip itu.
addEventListener("DOMContentLoaded", () => {
  if (halus() === "auto") return;
  const bagian = document.querySelectorAll(
    "main section:not(#depan, #dapur) > :not(.langkah, #ruang, .urut, #rakIsi), .langkah > *, #ruang > *, .urut > li, #rakIsi > div",
  );
  const masuk = new IntersectionObserver(
    (daftar) => {
      daftar
        .filter((d) => d.isIntersecting && d.target.style.opacity === "0")
        .forEach((d, k) => {
          d.target.style.opacity = "";
          d.target.classList.remove("sembunyi");
          d.target.animate(NIMBUL, {
            duration: 480,
            delay: Math.min(k, 5) * 55,
            fill: "backwards",
          });
        });
    },
    { rootMargin: "0px 0px -9% 0px" },
  );
  const sembunyi = (el) => {
    el.style.opacity = "0";
    el.classList.add("sembunyi");
  };
  const keluar = new IntersectionObserver((daftar) => {
    for (const d of daftar) if (!d.isIntersecting) sembunyi(d.target);
  });
  for (const el of bagian) {
    // Bagian yang tinggi membesar dari dekat tepi atasnya, bukan dari tengah.
    el.style.transformOrigin = "min(50%, 220px) min(50%, 120px)";
    if (el.getBoundingClientRect().top > innerHeight * 0.91) sembunyi(el);
    masuk.observe(el);
    keluar.observe(el);
  }
});
