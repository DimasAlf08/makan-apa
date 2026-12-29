// Algoritma matriks, ditulis dari nol tanpa pustaka.
// Matriks = daftar baris, misalnya [[1, 2], [3, 4]]. Vektor = daftar angka, misalnya [1, 2].

const nol = (x) => Math.abs(x) < 1e-9; // angka sekecil ini dianggap 0 (akibat pembulatan)

// --- Dasar matriks ---

function transpose(A) {
  // baris menjadi kolom
  return A[0].map((_, j) => A.map((baris) => baris[j]));
}

function tambah(A, B) {
  // jumlahkan elemen yang letaknya sama
  return A.map((baris, i) => baris.map((x, j) => x + B[i][j]));
}

function kaliSkalar(k, A) {
  // semua elemen dikali k
  return A.map((baris) => baris.map((x) => k * x));
}

function kaliVektor(A, v) {
  // tiap baris A dikali titik dengan v
  return A.map((baris) => dot(baris, v));
}

function kaliMatriks(A, B) {
  // baris A dikali titik dengan kolom B
  const Bt = transpose(B);
  return A.map((baris) => Bt.map((kolom) => dot(baris, kolom)));
}

// --- Rotasi 3D (transformasi linier) ---

function rotasi(tegak, datar) {
  // putar mendatar dulu, lalu miringkan. Sudut dalam radian
  const ct = Math.cos(tegak),
    st = Math.sin(tegak),
    cd = Math.cos(datar),
    sd = Math.sin(datar);
  const X = [
    [1, 0, 0],
    [0, ct, -st],
    [0, st, ct],
  ];
  const Y = [
    [cd, 0, sd],
    [0, 1, 0],
    [-sd, 0, cd],
  ];
  return kaliMatriks(X, Y);
}

// --- Ruang vektor ---

function dot(u, v) {
  // u1*v1 + u2*v2 + ...
  let total = 0;
  for (let i = 0; i < u.length; i++) total += u[i] * v[i];
  return total;
}

function panjang(v) {
  return Math.sqrt(dot(v, v));
}

function kemiripan(u, v) {
  // cosine, hanya dari menu yang sama-sama dinilai
  const sama = u.map((_, j) => j).filter((j) => u[j] !== null && v[j] !== null);
  if (sama.length < 2) return { nilai: 0, sama }; // satu menu saja selalu menghasilkan 1
  const a = sama.map((j) => u[j]),
    b = sama.map((j) => v[j]);
  return { nilai: dot(a, b) / (panjang(a) * panjang(b)), sama };
}

// --- Rekomendasi (transformasi linier) ---

function hitungSkor(u, R, tetangga) {
  const mirip = R.map((v) => kemiripan(u, v).nilai);
  const urut = mirip
    .map((_, i) => i)
    .sort((a, b) => mirip[b] - mirip[a])
    .slice(0, tetangga);
  const s = mirip.map((x, i) => (urut.includes(i) ? x : 0)); // hanya orang yang paling mirip
  const R0 = R.map((b) => b.map((x) => (x === null ? 0 : x))); // yang kosong diisi 0
  const M = R.map((b) => b.map((x) => (x === null ? 0 : 1))); // penanda: 1 = sudah dinilai
  const atas = kaliVektor(transpose(R0), s);
  const bawah = kaliVektor(transpose(M), s); // pembagi, supaya 0 pengisi tidak ikut dihitung
  return {
    mirip,
    s,
    skor: atas.map((x, j) => (nol(bawah[j]) ? null : x / bawah[j])),
  };
}

// --- Determinan ---

function determinan(A) {
  // ekspansi kofaktor baris pertama
  if (A.length === 1) return A[0][0];
  let total = 0;
  for (let j = 0; j < A.length; j++) {
    const minor = A.slice(1).map((baris) => baris.filter((_, k) => k !== j));
    total += (j % 2 ? -1 : 1) * A[0][j] * determinan(minor);
  }
  return total;
}

// --- OBE dan SPL ---

function selesaikanSPL(A, b) {
  // eliminasi Gauss-Jordan pada [A | b]
  const m = A.length,
    n = A[0].length;
  const M = A.map((baris, i) => [...baris, b[i]]);
  const salin = () => M.map((baris) => baris.map((x) => (nol(x) ? 0 : x)));
  const langkah = [{ ket: "Matriks awal", M: salin() }];
  let r = 0; // baris yang sedang dikerjakan
  for (let c = 0; c < n && r < m; c++) {
    let p = r; // pivoting: cari angka terbesar supaya tidak membagi dengan 0
    for (let i = r; i < m; i++)
      if (Math.abs(M[i][c]) > Math.abs(M[p][c])) p = i;
    if (nol(M[p][c])) continue;
    if (p !== r) {
      [M[r], M[p]] = [M[p], M[r]];
      langkah.push({ ket: `Tukar baris ${r + 1} dan ${p + 1}`, M: salin() });
    }
    const k = M[r][c];
    if (!nol(k - 1)) {
      M[r] = M[r].map((x) => x / k);
      langkah.push({ ket: `Baris ${r + 1} dibagi ${rapi(k)}`, M: salin() });
    }
    for (let i = 0; i < m; i++) {
      const f = M[i][c];
      if (i === r || nol(f)) continue;
      M[i] = M[i].map((x, j) => x - f * M[r][j]);
      langkah.push({
        ket: `Baris ${i + 1} dikurangi ${rapi(f)} × baris ${r + 1}`,
        M: salin(),
      });
    }
    r++;
  }
  // Baris [0 0 0 | c] dengan c bukan 0 berarti 0 = c, mustahil.
  if (M.some((baris) => baris.slice(0, n).every(nol) && !nol(baris[n]))) {
    return { jenis: "tidak ada", langkah };
  }
  if (r < n) return { jenis: "tak hingga", langkah };
  return {
    jenis: "tunggal",
    x: M.slice(0, n).map((baris) => baris[n]),
    langkah,
  };
}

// --- Nilai dan vektor eigen ---

function powerIteration(A) {
  // kalikan vektor dengan A berulang sampai arahnya tetap
  let v = A.map(() => 1 / Math.sqrt(A.length));
  for (let i = 0; i < 1000; i++) {
    const w = kaliVektor(A, v),
      p = panjang(w);
    if (nol(p)) return { lambda: 0, v };
    const baru = w.map((x) => x / p);
    const selisih = Math.max(...baru.map((x, j) => Math.abs(x - v[j])));
    v = baru;
    if (selisih < 1e-12) break;
  }
  return { lambda: dot(v, kaliVektor(A, v)), v };
}

// --- Tulisan angka ---

function rapi(x, d = 2) {
  // koma desimal, tanpa nol berlebih
  if (x === null) return "?";
  const teks = String(Number((nol(x) ? 0 : x).toFixed(d)));
  return teks.replace(".", ",").replace("-", "−");
}
