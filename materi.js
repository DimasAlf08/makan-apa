// Halaman Materi: determinan, OBE, SPL, eigen, operasi dasar, dan pengujian.
{
  pakaiContoh();
  let langkahKe = 0,
    main = null,
    tiga = MENU.map((_, j) => j)
      .filter((j) => u[j] !== null)
      .slice(0, 3);

  function gambarSPL() {
    clearInterval(main);
    main = null;
    const ada = MENU.map((_, j) => j).filter((j) => u[j] !== null);
    tiga = tiga.filter((j) => u[j] !== null);
    $("chip").innerHTML = ada
      .map(
        (j) =>
          `<button id="k${j}" data-j="${j}" aria-pressed="${tiga.includes(j)}">${MENU[j]}</button>`,
      )
      .join("");
    if (tiga.length < 3) {
      $("spl").innerHTML =
        `<p class="hitung">${ada.length < 3 ? "Nilai minimal 3 makanan dulu di halaman Coba." : `Pilih ${3 - tiga.length} makanan lagi.`}</p>`;
      return;
    }
    const A = tiga.map((j) => KRITERIA[j]),
      b = tiga.map((j) => u[j]),
      det = determinan(A),
      h = selesaikanSPL(A, b);
    let akhir;
    if (h.jenis === "tunggal") {
      const besar = h.x.indexOf(Math.max(...h.x));
      akhir = `<p class="big">Paling penting: ${NAMA_K[besar]}</p><p>${NAMA_K.map((n, i) => `${n} ${rapi(h.x[i])}`).join(", ")}</p><p>Cek: ${tiga.map((j, i) => `${MENU[j].toLowerCase()} jadi ${rapi(kaliVektor(A, h.x)[i])}`).join(", ")}, sama dengan nilai kamu.</p><p>Bobot minus artinya makin tinggi kriterianya, makin rendah nilaimu. Hasilnya cuma dari 3 makanan, jadi bisa berubah kalau pilihannya diganti.</p>`;
    } else
      akhir = `<p class="big">${h.jenis === "tidak ada" ? "Nggak ada jawabannya" : "Jawabannya tak hingga banyak"}</p><p>${h.jenis === "tidak ada" ? "Ada baris yang bilang 0 = angka lain, jadi persamaannya bertentangan." : "Ada baris yang jadi nol semua, jadi persamaannya kurang."}</p>`;
    $("spl").innerHTML =
      `<div class="scroll">A = ${mat(A)} &nbsp; nilai = ${kol(b)}</div><p><b>det(A) = ${rapi(det)}</b>. ${nol(det) ? "Karena 0, bobotnya nggak bisa ditentukan dengan satu jawaban." : "Karena bukan 0, bobotnya pasti ada dan cuma satu."}</p><div class="putar" id="putar"></div><div class="hitung">${akhir}</div>`;
    langkahKe = 0;
    const gambarLangkah = () => {
      const l = h.langkah[langkahKe],
        lama = h.langkah[langkahKe - 1],
        n = h.langkah.length - 1;
      const baris = l.M.map(
        (b, i) =>
          `<tr class="${lama && b.some((x, j) => !nol(x - lama.M[i][j])) ? "ubah" : ""}">${b.map((x, j) => `<td${j === 3 ? ' class="b"' : ""}>${rapi(x)}</td>`).join("")}</tr>`,
      ).join("");
      $("putar").innerHTML =
        `<p>OBE langkah ${langkahKe} dari ${n}: ${l.ket}</p><div class="scroll"><table class="mat">${baris}</table></div><div class="garis"><i style="width:${n ? (langkahKe / n) * 100 : 100}%"></i></div><div class="kendali"><button id="mundur"${langkahKe ? "" : " disabled"}>Sebelumnya</button><button id="putarOBE">${main ? "Berhenti" : "Putar"}</button><button id="maju"${langkahKe < n ? "" : " disabled"}>Berikutnya</button></div>`;
    };
    const berhenti = () => {
      clearInterval(main);
      main = null;
    };
    $("putar").onclick = (e) => {
      const id = e.target.id,
        n = h.langkah.length - 1;
      if (id === "mundur") {
        berhenti();
        langkahKe--;
      } else if (id === "maju") {
        berhenti();
        langkahKe++;
      } else if (id === "putarOBE") {
        if (main) berhenti();
        else {
          if (langkahKe === n) langkahKe = 0;
          main = setInterval(() => {
            if (langkahKe < n) langkahKe++;
            if (langkahKe >= n) berhenti();
            gambarLangkah();
          }, 1300);
        }
      } else return;
      gambarLangkah();
      const f = $(id);
      (f.disabled ? $("putarOBE") : f).focus();
    };
    gambarLangkah();
  }

  $("chip").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const j = +b.dataset.j;
    tiga = tiga.includes(j)
      ? tiga.filter((x) => x !== j)
      : [...tiga, j].slice(-3);
    gambarSPL();
    denyut($("spl"));
    $("k" + j).focus();
  });
  gambarSPL();

  // Bagian yang tidak bergantung pada nilai pengguna.
  const S = R.map((a, i) =>
    R.map((b, k) => (i === k ? 1 : kemiripan(a, b).nilai)),
  );
  const E = powerIteration(S),
    Sv = kaliVektor(S, E.v),
    wakil = E.v.indexOf(Math.max(...E.v));
  $("lambda").textContent = `${ORANG[wakil]}, λ = ${rapi(E.lambda, 4)}`;
  $("eigen").innerHTML =
    `<tr><th>Orang</th><th>v</th><th>S · v</th><th>λ · v</th></tr>` +
    ORANG.map(
      (o, i) =>
        `<tr><td>${i === wakil ? `<b>${o}</b>` : o}</td><td>${rapi(E.v[i], 4)}</td><td>${rapi(Sv[i], 4)}</td><td>${rapi(E.lambda * E.v[i], 4)}</td></tr>`,
    ).join("");
  const D = [R[1].slice(0, 3), R[7].slice(0, 3)];
  $("dasar").innerHTML =
    `<div class="scroll">A = ${mat(D)} &nbsp; Aᵀ = ${mat(transpose(D))}</div><div class="scroll">A + A = ${mat(tambah(D, D))} &nbsp; 2 · A = ${mat(kaliSkalar(2, D))}</div>`;

  const kamu = [5, 4, 1, null],
    andi = [5, 5, 1, 5],
    citra = [1, 2, 5, 2];
  const UJI = [
    ["Kemiripan, selera mirip", rapi(kemiripan(kamu, andi).nilai, 4), "0,9939"],
    ["Kemiripan, selera beda", rapi(kemiripan(kamu, citra).nilai, 4), "0,5071"],
    ["Hanya 1 menu yang sama", rapi(kemiripan([5, null], [1, 3]).nilai), "0"],
    [
      "Skor menu belum dicoba",
      rapi(hitungSkor(kamu, [andi, citra], 3).skor[3]),
      "3,99",
    ],
    [
      "Determinan 3×3",
      rapi(
        determinan([
          [1, 2, 3],
          [0, 1, 4],
          [5, 6, 0],
        ]),
      ),
      "1",
    ],
    [
      "Rotasi 90° pada (1; 0; 0)",
      kaliVektor(rotasi(0, Math.PI / 2), [1, 0, 0])
        .map((x) => rapi(x))
        .join("; "),
      "0; 0; −1",
    ],
    ["Determinan rotasi", rapi(determinan(rotasi(0.7, -1.1))), "1"],
    [
      "Baris kembar, det = 0",
      rapi(
        determinan([
          [4, 4, 3],
          [4, 4, 3],
          [3, 1, 2],
        ]),
      ),
      "0",
    ],
    [
      "SPL satu jawaban",
      selesaikanSPL(
        [
          [2, 1],
          [1, 3],
        ],
        [5, 10],
      )
        .x.map((x) => rapi(x))
        .join(" dan "),
      "1 dan 3",
    ],
    [
      "SPL tak hingga",
      selesaikanSPL(
        [
          [1, 2],
          [2, 4],
        ],
        [3, 6],
      ).jenis,
      "tak hingga",
    ],
    [
      "SPL tanpa jawaban",
      selesaikanSPL(
        [
          [1, 2],
          [2, 4],
        ],
        [3, 7],
      ).jenis,
      "tidak ada",
    ],
    [
      "Eigen terbesar",
      rapi(
        powerIteration([
          [2, 1],
          [1, 2],
        ]).lambda,
      ),
      "3",
    ],
  ];
  $("uji").innerHTML =
    "<tr><th>Kasus</th><th>Program</th><th>Acuan</th><th>Hasil</th></tr>" +
    UJI.map(
      ([n, p, a]) =>
        `<tr><td>${n}</td><td>${p}</td><td>${a}</td><td><b>${p === a ? "Cocok" : "Beda"}</b></td></tr>`,
    ).join("");
}
