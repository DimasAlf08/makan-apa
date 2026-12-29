// Halaman Coba: pertanyaan satu per satu, lalu saran.
{
  const ASAP = `<svg class="asap" viewBox="0 0 60 40" aria-hidden="true">${[14, 30, 46].map((x) => `<path d="M${x} 38q-7-9 0-17t0-17" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>`).join("")}</svg>`;
  const TUDUNG = `<svg class="tudung" viewBox="0 0 110 100" aria-hidden="true"><path d="M4 84Q10 16 55 14T106 84q-51 18-102 0z" fill="#e5322d"/><path d="M4 84Q10 16 55 14 38 40 34 92 18 90 4 84zM55 14q22 26 25 77 14-2 26-7Q100 16 55 14z" fill="#ffd23c"/><path d="M12 54q43-14 86 0M7 70q48-15 96 0" fill="none" stroke="#fff4dc" stroke-width="4"/><path d="M4 84q51 18 102 0" fill="none" stroke="#8f1512" stroke-width="5" stroke-linecap="round"/><circle cx="55" cy="11" r="7" fill="#8f1512"/></svg>`;
  // Tenda bergaris merah putih dengan tepi melengkung.
  const GARIS = Array.from({ length: 16 }, (_, k) => {
    const x = k * 75,
      w = k % 2 ? "#fff" : "#df2119";
    return `<path d="M${x} 0h75v112a37.5 34 0 0 1-75 0z" fill="${w}"/><path d="M${x} 96h75v16a37.5 34 0 0 1-75 0z" fill="#0000001f"/>`;
  }).join("");
  for (const k of document.querySelectorAll(".tenda")) k.innerHTML = GARIS;
  let kini = 0,
    nanti = 0,
    dibuang = null,
    terbuka = false; // true kalau tudungnya sudah dibuka

  // Lima jawaban. Urutannya menjadi nilai 1 sampai 5 di matriks.
  const JAWAB = [
    "Nggak suka",
    "Kurang suka",
    "Biasa aja",
    "Suka",
    "Suka banget",
  ];
  const kotak =
    '<span class="kotak"><svg viewBox="0 0 38 36" aria-hidden="true"><path d="M6 20q5 4 8 11Q20 14 35 3"/></svg></span>';
  $("jawab").innerHTML = JAWAB.map(
    (x, k) => `<button id="j${k + 1}" data-n="${k + 1}">${kotak}${x}</button>`,
  )
    .reverse()
    .join("");
  $("belum").innerHTML = kotak + "Belum pernah coba";

  const terjawab = (j) => u[j] !== null || lewat.has(j);
  const berikutnya = () => {
    // makanan berikutnya yang belum dijawab, atau -1 kalau habis
    for (let k = 1; k <= MENU.length; k++) {
      const j = (Math.max(0, kini) + k) % MENU.length;
      if (!terjawab(j)) return j;
    }
    return -1;
  };
  function gambarTanya() {
    const isi = u.filter((x) => x !== null).length,
      habis = kini < 0;
    const soal = habis
      ? isi < 2
        ? "Belum cukup nih"
        : "Sip, selesai!"
      : `Kamu suka ${MENU[kini].toLowerCase()}?`;
    if ($("soal").textContent !== soal) {
      $("soal").textContent = soal;
      $("soal").className = "";
      void $("soal").offsetWidth;
      $("soal").className = "ganti";
    }
    $("petunjuk").textContent = habis
      ? "Ini jawabanmu. Pencet kalau ada yang mau diganti."
      : "Centang satu.";
    $("besar").hidden = $("jawab").hidden = $("belum").hidden = habis;
    $("rekap").hidden = !habis;
    $("tanya").className = habis ? "habis" : "";
    $("rekap").innerHTML = habis
      ? MENU.map(
          (m, j) =>
            `<button data-j="${j}" style="--k:${j}">${m}<span class="isian">${u[j] === null ? (lewat.has(j) ? "belum pernah" : "belum dijawab") : JAWAB[u[j] - 1].toLowerCase()}</span></button>`,
        ).join("")
      : "";
    $("selesai").hidden = !habis || isi < 2;
    if (!habis && $("besar").dataset.j !== String(kini)) {
      $("besar").innerHTML = piring(kini);
      $("besar").dataset.j = kini;
      $("besar").className = "";
      void $("besar").offsetWidth;
      $("besar").className = "masuk";
    }
    for (const b of $("jawab").children)
      b.setAttribute("aria-pressed", !habis && u[kini] === +b.dataset.n);
    $("belum").setAttribute("aria-pressed", !habis && lewat.has(kini));
    const siap = isi >= 2 && !habis;
    $("intip").hidden = !siap;
    $("info").textContent = siap
      ? "Lanjut jawab, atau buka sarannya sekarang."
      : habis
        ? ""
        : `Nilai ${2 - isi} makanan ${isi ? "lagi" : "yang pernah kamu coba"} biar ada sarannya.`;
    $("kosong").hidden = !isi && !lewat.size && !dibuang;
    $("kosong").textContent = dibuang ? "Balikin jawabanku" : "Mulai lagi";
    if (!$("pip").children.length)
      $("pip").innerHTML = MENU.map(
        (m, j) => `<button id="p${j}" data-j="${j}">${piring(j)}</button>`,
      ).join("");
    [...$("pip").children].forEach((b, j) => {
      b.className = lewat.has(j) ? "sudah lewat" : terjawab(j) ? "sudah" : "";
      j === kini
        ? b.setAttribute("aria-current", "step")
        : b.removeAttribute("aria-current");
      b.setAttribute(
        "aria-label",
        `${MENU[j]}, ${u[j] !== null ? JAWAB[u[j] - 1].toLowerCase() : lewat.has(j) ? "belum pernah coba" : "belum dijawab"}`,
      );
    });
  }
  function keMakanan(j) {
    clearTimeout(nanti);
    nanti = 0;
    kini = j;
    $("besar").dataset.j = ""; // piring selalu masuk lagi, juga untuk makanan yang sama
    gambar();
  }
  function jawab(n) {
    // n = null berarti belum pernah coba
    if (kini < 0 || nanti) return;
    dibuang = null;
    u[kini] = n;
    if (n === null) lewat.add(kini);
    else lewat.delete(kini);
    gambar();
    // Reaksi piring: suka meloncat, biasa mengangguk, nggak suka menggeleng.
    $("besar").className =
      n === null ? "belum" : n > 3 ? "suka" : n === 3 ? "biasa" : "nggak";
    nanti = setTimeout(() => {
      keMakanan(berikutnya());
      if (kini < 0)
        ($("selesai").offsetWidth ? $("selesai") : $("kosong")).focus({
          preventScroll: true,
        });
    }, 480);
  }

  // Isi warung ikut keadaan di sebelah kiri. Tudung tertutup selama masih ada pertanyaan.
  function isiWarung() {
    const isi = u.filter((x) => x !== null).length,
      sisa = MENU.filter((_, j) => !terjawab(j)).length;
    if (kini >= 0)
      return {
        judul: "Saranmu masih ditutup",
        pesan: sisa
          ? `Jawab ${sisa} makanan lagi, nanti tudungnya kebuka.`
          : "Centang dulu jawabannya, nanti tudungnya kebuka lagi.",
      };
    if (isi < 2)
      return {
        judul: "Belum bisa nyaranin",
        pesan: "Nilai minimal 2 makanan yang pernah kamu coba.",
      };
    if (isi === MENU.length) {
      // Semua sudah dicoba, jadi yang ditampilkan nilai pengunjung sendiri, bukan saran.
      const daftar = u
        .map((x, j) => ({ x, j }))
        .sort((a, b) => b.x - a.x)
        .slice(0, 3);
      return {
        judul: `${daftar[0].x > 2 ? "Favoritmu" : "Paling mending"} ${MENU[daftar[0].j].toLowerCase()}!`,
        kepala: "Semua udah kamu coba. Ini nilai tertinggi dari kamu.",
        daftar,
      };
    }
    const daftar = pilihSaran(hitungSkor(u, R, 3).skor);
    return {
      judul: `Coba ${MENU[daftar[0].j].toLowerCase()}!`,
      kepala: "Perkiraan nilai kamu, dari 5",
      daftar,
      saran: true,
    };
  }

  const PIRING_KOSONG = piring(0).replace(/<image[^>]*>/, "");
  let tampil = "";
  function gambar() {
    simpan();
    const w = isiWarung();
    terbuka = !!w.daftar;
    gambarTanya();
    if ($("judul").textContent !== w.judul) {
      $("judul").textContent = w.judul;
      denyut($("judul"));
    }
    $("selesai").textContent = w.saran ? "Lihat saranku" : "Lihat favoritku";

    // Piring hanya diganti kalau isinya berubah, supaya tudungnya tidak terbuka berulang.
    const isiBaru = w.daftar ? w.judul + w.daftar.map((a) => a.j) : "tutup";
    if (isiBaru !== tampil) {
      tampil = isiBaru;
      $("saran").className = w.daftar ? "" : "pesan";
      $("saran").innerHTML = (w.daftar ?? [0, 0, 0])
        .map((a, k) =>
          w.daftar
            ? `<div class="saji">${piring(a.j)}${k ? "" : ASAP}${TUDUNG}</div>`
            : `<div class="saji">${PIRING_KOSONG}${TUDUNG}</div>`,
        )
        .join("");
    }
    isiKalau(
      $("label"),
      w.daftar
        ? `<div class="nota"><p>${w.kepala}</p><section style="display:contents">${w.daftar
            .map(
              ({ x, j }) =>
                `<div>${MENU[j]}<i></i><span class="n">${rapi(x, 1)}</span></div>${w.saran && x < 3 ? "<small>mungkin kurang cocok</small>" : ""}`,
            )
            .join("")}</section></div>`
        : `<p class="tunggu">${w.pesan}</p>`,
    );

    tandai();
    if (w.daftar)
      isiKalau(
        $("mini"),
        `${piring(w.daftar[0].j)}<span>${w.judul}</span><b>${rapi(w.daftar[0].x, 1)}</b>`,
      );
  }

  const tandai = () => {
    const k = $("warung").getBoundingClientRect();
    $("mini").hidden = !terbuka || k.top < innerHeight - 200;
  };
  addEventListener("scroll", tandai, { passive: true });

  $("jawab").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) jawab(+b.dataset.n);
  });
  $("rekap").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) {
      keMakanan(+b.dataset.j);
      $("j3").focus({ preventScroll: true });
    }
  });
  $("belum").addEventListener("click", () => jawab(null));
  $("selesai").addEventListener("click", () =>
    $("warung").scrollIntoView({ behavior: halus() }),
  );
  $("pip").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) {
      keMakanan(+b.dataset.j);
      $("p" + kini).focus();
    }
  });
  $("mini").addEventListener("click", () =>
    $("warung").scrollIntoView({ behavior: halus() }),
  );
  $("intip").addEventListener("click", () => {
    keMakanan(-1); // makanan yang belum dijawab dianggap belum dinilai
    $("warung").scrollIntoView({ behavior: halus(), block: "nearest" });
  });
  $("kosong").addEventListener("click", () => {
    const nota = $("nota");
    if (nota.className === "sobek") return;
    if (dibuang) {
      // jawaban lama dikembalikan
      u = dibuang.u;
      lewat = dibuang.lewat;
      dibuang = null;
      keMakanan(berikutnya());
      scrollTo({ top: 0, behavior: halus() });
      return;
    }
    clearTimeout(nanti);
    nanti = 0;
    nota.className = "sobek";
    setTimeout(
      () => {
        dibuang = { u, lewat };
        u = MENU.map(() => null);
        lewat = new Set();
        nota.className = "baru";
        keMakanan(0);
        scrollTo({ top: 0, behavior: halus() });
      },
      halus() === "auto" ? 0 : 380,
    );
  });

  const diminta = titipan.get("m"); // makanan yang diklik di Beranda
  keMakanan(
    /^[0-7]$/.test(diminta ?? "") ? +diminta : terjawab(0) ? berikutnya() : 0,
  );
  if (diminta !== null && kini >= 0) $("j3").focus({ preventScroll: true });
}
