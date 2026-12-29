// Halaman Cara Kerja: tabel nilai, sudut kemiripan, ruang 3D, dan hitungan skor.
{
  let animasi = 0,
    pilihOrang = 1; // orang yang sedang dibandingkan, mulai dari MHS-02

  function gambar() {
    const h = hitungSkor(u, R, 3),
      saran = pilihSaran(h.skor);
    const warna = (x, d) =>
      x === null
        ? ` class="k" style="--d:${d}"`
        : ` style="--d:${d};background:${["", "#fffbe0", "#fff3ac", "#ffe974", "#ffde38", "#ffd400"][x]}"`;
    $("tabelR").innerHTML =
      `<tr><th class="name">Orang</th>${MENU.map((m, j) => `<th aria-label="${m}">${piring(j)}<span>${m}</span></th>`).join("")}</tr><tr class="aku"><th class="name">Kamu</th>${u.map((x, j) => `<td${warna(x, j)}>${rapi(x)}</td>`).join("")}</tr>` +
      R.map(
        (b, i) =>
          `<tr class="${h.s[i] > 0 ? "pakai" : ""}"><th class="name">${ORANG[i]}</th>${b.map((x, j) => `<td${warna(x, j + i + 1)}>${rapi(x)}</td>`).join("")}</tr>`,
      ).join("");

    const urut = ORANG.map((_, i) => i).sort((a, b) => h.mirip[b] - h.mirip[a]);
    $("orang").innerHTML = urut
      .map(
        (i) =>
          `<button class="orang ${h.s[i] > 0 ? "pakai" : ""}" id="o${i}" data-i="${i}" aria-pressed="${i === pilihOrang}"><span>${ORANG[i]}</span><b>${rapi(h.mirip[i])}</b></button>`,
      )
      .join("");
    animasiSudut(h);
    gambarRuang();
    const v = R[pilihOrang],
      { nilai, sama } = kemiripan(u, v);
    const a = sama.map((j) => u[j]),
      b = sama.map((j) => v[j]);
    $("hitungMirip").innerHTML =
      sama.length < 2
        ? `<p>Kamu dan ${ORANG[pilihOrang]} baru punya ${sama.length} makanan yang sama-sama dinilai. Minimal 2, jadi dianggap 0.</p>`
        : `<p><b>Kamu dan ${ORANG[pilihOrang]}</b>, dari ${sama.map((j) => MENU[j].toLowerCase()).join(", ")}</p><p>Dikali lalu dijumlah: ${a.map((x, k) => `${x}×${b[k]}`).join(" + ")} = <b>${dot(a, b)}</b></p><p>Panjang vektor kamu: √(${a.map((x) => x + "²").join(" + ")}) = <b>${rapi(panjang(a), 3)}</b></p><p>Panjang vektor ${ORANG[pilihOrang]}: √(${b.map((x) => x + "²").join(" + ")}) = <b>${rapi(panjang(b), 3)}</b></p><p class="big">${dot(a, b)} ÷ (${rapi(panjang(a), 3)} × ${rapi(panjang(b), 3)}) = ${rapi(nilai)}</p>`;

    if (saran.length) {
      const j = saran[0].j,
        ik = h.s
          .map((s, i) => ({ s, i }))
          .filter((o) => o.s > 0 && R[o.i][j] !== null);
      // Diganti hanya kalau berubah, supaya batangnya tidak terisi ulang.
      isiKalau(
        $("hitungSkor"),
        `<h3 style="margin-bottom:14px">${MENU[j]}</h3><div class="gabung">${ik.map((o) => `<div><b>${ORANG[o.i]}</b><span><i style="width:${R[o.i][j] * 20}%">nilai ${R[o.i][j]}</i></span><b>× ${rapi(o.s, 3)}</b></div>`).join("")}</div><p>Jumlah hasil kali: <b>${rapi(
          ik.reduce((t, o) => t + o.s * R[o.i][j], 0),
          3,
        )}</b></p><p>Jumlah kemiripan: <b>${rapi(
          ik.reduce((t, o) => t + o.s, 0),
          3,
        )}</b></p><p class="big">${rapi(
          ik.reduce((t, o) => t + o.s * R[o.i][j], 0),
          3,
        )} ÷ ${rapi(
          ik.reduce((t, o) => t + o.s, 0),
          3,
        )} = ${rapi(saran[0].x)}</p>`,
      );
    } else
      $("hitungSkor").innerHTML = u.every((x) => x !== null)
        ? "<p>Semua makanan udah kamu nilai, jadi nggak ada yang perlu diperkirakan.</p>"
        : "<p>Hitungannya muncul setelah minimal 2 makanan dinilai.</p>";
  }

  let sudutTerlihat = false,
    sudutTerbuka = false,
    hSudut = null;
  new IntersectionObserver(
    (isi, amati) => {
      if (!isi.some((x) => x.isIntersecting)) return;
      amati.disconnect();
      sudutTerlihat = true;
      if (hSudut) setTimeout(() => animasiSudut(hSudut), 300); // sesudah gambarnya nimbul
    },
    { threshold: 0.35 },
  ).observe($("sudut"));
  // Panah membuka dari 0 derajat ke sudut sebenarnya. k = 0 sampai 1.
  function animasiSudut(h) {
    cancelAnimationFrame(animasi);
    if (halus() === "auto" || sudutTerbuka) return gambarSudut(h, 1);
    if (!sudutTerlihat) {
      // Gambarnya belum masuk layar, jadi panahnya menunggu dulu.
      gambarSudut(h, 0);
      hSudut = h;
      return;
    }
    sudutTerbuka = true;
    const awal = performance.now();
    (function maju(kini) {
      const t = Math.min(1, Math.max(0, kini - awal) / 1000);
      gambarSudut(h, 1 - (1 - t) ** 3);
      if (t < 1) animasi = requestAnimationFrame(maju);
    })(awal);
  }
  function gambarSudut(h, k) {
    // Panah pada sudut sebenarnya: sudut = arccos(kemiripan). Panah kamu mendatar.
    const ujung = (deg, p) => [
      40 + p * Math.cos((deg * Math.PI) / 180),
      370 - p * Math.sin((deg * Math.PI) / 180),
    ];
    const panah = (deg, p, w, t) => {
      const [x, y] = ujung(deg, p),
        a = ujung(deg + 1.6, p - 16),
        b = ujung(deg - 1.6, p - 16);
      return `<path d="M40 370L${ujung(deg, p - 10)}" stroke="${w}" stroke-width="${t}"/><path d="M${x} ${y}L${a}L${b}z" fill="${w}"/>`;
    };
    const der = (i) => (k * Math.acos(Math.min(1, h.mirip[i])) * 180) / Math.PI,
      dp = der(pilihOrang);
    const kecil = innerWidth <= 700,
      busur = ujung(dp, 150);
    $("sudut").innerHTML =
      [15, 30, 45, 60]
        .map((d) => {
          const [x, y] = ujung(d, 480);
          return `<path d="M40 370L${x} ${y}" stroke="#15204d30" stroke-dasharray="4 7"/>`;
        })
        .join("") +
      ORANG.map((_, i) => i)
        .sort((a, b) => h.mirip[b] - h.mirip[a])
        .filter((i) => h.mirip[i] > 0 && i !== pilihOrang)
        .reverse()
        .map(
          (i) =>
            `<g data-i="${i}">${panah(der(i), 400, h.s[i] > 0 ? "#1746b0" : "#b9c3e2", 4)}</g>`,
        )
        .join("") +
      (h.mirip[pilihOrang] > 0
        ? `<path d="M40 370L190 370A150 150 0 0 0 ${busur}z" fill="#ffd40099"/>` +
          panah(dp, 430, "#15204d", 6) +
          (([x, y]) =>
            `<text x="${Math.min(x + 8, kecil ? 440 : 505)}" y="${Math.min(y - 8, kecil ? 326 : 340)}">${ORANG[pilihOrang]}, ${rapi(dp, 1)}°</text>`)(
            ujung(dp, 430),
          )
        : "") +
      panah(0, 460, "#df2119", 8) +
      `<text x="512" y="376">Kamu</text>`;
  }

  // Ruang selera 3D. Titik di layar = P · titik, dengan P matriks rotasi dari matriks.js.
  let ruang = [0, 1, 4],
    arah = { a: 0.42, b: -0.6 },
    gerakRuang = 0;
  const penghuni = () =>
    ORANG.map((_, i) => i).filter((i) => ruang.every((j) => R[i][j] !== null));
  const didalam = (v) => ruang.map((j) => v[j]);
  function gambarRuang() {
    const ada = MENU.map((_, j) => j).filter((j) => u[j] !== null);
    ruang = ruang.filter((j) => u[j] !== null);
    for (const j of ada)
      if (ruang.length < 3 && !ruang.includes(j)) ruang.push(j);
    $("chip3").innerHTML = ada
      .map(
        (j) =>
          `<button id="r${j}" data-j="${j}" aria-pressed="${ruang.includes(j)}">${MENU[j]}</button>`,
      )
      .join("");
    const cukup = ruang.length === 3;
    $("panggung").style.visibility = $("arah").style.visibility = cukup
      ? ""
      : "hidden";
    $("matP").hidden = !cukup;
    if (!cukup) {
      $("jarak3").textContent =
        "Nilai minimal 3 makanan dulu di halaman Coba, baru ruangnya kebentuk.";
      return;
    }
    isiKalau(
      $("ujung3"),
      ruang.map((j) => `<div class="ujung">${piring(j)}</div>`).join(""),
    );
    const p = penghuni().includes(pilihOrang) ? pilihOrang : null;
    const mirip =
      p === null ? null : kemiripan(didalam(u), didalam(R[p])).nilai;
    $("jarak3").innerHTML =
      p === null
        ? `${ORANG[pilihOrang]} belum nilai ketiganya, jadi panahnya nggak ada di sini.`
        : `<b>Kamu dan ${ORANG[p]}: sudut ${rapi((Math.acos(Math.min(1, mirip)) * 180) / Math.PI, 1)}°</b>, kemiripan ${rapi(mirip, 3)} di tiga makanan ini.`;
    $("matP").innerHTML =
      `<div class="scroll">P = <table class="mat">${[0, 1, 2].map(() => "<tr><td></td><td></td><td></td></tr>").join("")}</table></div><p id="contohP"></p><p>det(P) = <b id="detP"></b>, artinya ruangnya cuma diputar, nggak melar.</p>`;
    lukisRuang();
  }
  function lukisRuang() {
    if (ruang.length < 3) return;
    const P = rotasi(arah.a, arah.b),
      S = 54,
      tengah = kaliVektor(P, [2.5, 2.5, 2.5]);
    const layar = (v) => {
      const [x, y, z] = kaliVektor(P, v);
      return [320 + (x - tengah[0]) * S, 285 - (y - tengah[1]) * S, z];
    };
    const garis = (v, w, warna, tebal, lain = "") => {
      const a = layar(v),
        b = layar(w);
      return `<path d="M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}" stroke="${warna}" stroke-width="${tebal}" fill="none" ${lain}/>`;
    };
    let s = "";
    for (let k = 0; k <= 5; k++)
      s +=
        garis([k, 0, 0], [k, 0, 5], "#15204d", k % 5 ? 1 : 2, 'opacity=".4"') +
        garis([0, 0, k], [5, 0, k], "#15204d", k % 5 ? 1 : 2, 'opacity=".4"');
    for (const [v, w] of [
      [
        [5, 0, 0],
        [5, 5, 0],
      ],
      [
        [0, 0, 5],
        [0, 5, 5],
      ],
      [
        [5, 0, 5],
        [5, 5, 5],
      ],
      [
        [0, 5, 0],
        [5, 5, 0],
      ],
      [
        [0, 5, 0],
        [0, 5, 5],
      ],
      [
        [5, 5, 0],
        [5, 5, 5],
      ],
      [
        [0, 5, 5],
        [5, 5, 5],
      ],
    ])
      s += garis(v, w, "#15204d", 1.5, 'opacity=".25"');
    const sumbu = [
      [5.35, 0, 0],
      [0, 5.35, 0],
      [0, 0, 5.35],
    ];
    for (const v of sumbu) s += garis([0, 0, 0], v, "#15204d", 4);
    const panah = (v, warna, tebal) => {
      const [x0, y0] = layar([0, 0, 0]),
        [x, y] = layar(v),
        p = Math.hypot(x - x0, y - y0),
        k = tebal * 2.1;
      if (p < k * 2)
        return `<circle cx="${x}" cy="${y}" r="${tebal * 1.4}" fill="${warna}"/>`;
      const dx = (x - x0) / p,
        dy = (y - y0) / p,
        bx = x - dx * k * 1.7,
        by = y - dy * k * 1.7;
      return `<path d="M${x0} ${y0}L${bx} ${by}" stroke="${warna}" stroke-width="${tebal}" stroke-linecap="round"/><path d="M${x} ${y}L${bx - dy * k} ${by + dx * k}L${bx + dy * k} ${by - dx * k}z" fill="${warna}"/>`;
    };
    const aku = didalam(u),
      isi = penghuni(),
      pilih = isi.includes(pilihOrang) ? didalam(R[pilihOrang]) : null;
    if (pilih) {
      // bidang sudut antara dua panah
      const a = aku.map((x) => x / panjang(aku)),
        b = pilih.map((x) => x / panjang(pilih)),
        o = layar([0, 0, 0]);
      s += `<path d="M${o[0]} ${o[1]}${Array.from({ length: 13 }, (_, k) => {
        const v = a.map((x, n) => x * (12 - k) + b[n] * k),
          q = layar(v.map((x) => (x / panjang(v)) * 3.6));
        return `L${q[0]} ${q[1]}`;
      }).join("")}z" fill="#fff" stroke="#15204d" stroke-width="1.5"/>`;
    }
    const semua = isi
      .filter((i) => i !== pilihOrang)
      .map((i) => ({ i, v: didalam(R[i]), warna: "#1746b0", t: 5 }));
    if (pilih) semua.push({ i: pilihOrang, v: pilih, warna: "#15204d", t: 7 });
    semua.push({ i: -1, v: aku, warna: "#df2119", t: 9 });
    semua.sort((a, b) => layar(a.v)[2] - layar(b.v)[2]);
    for (const o of semua)
      s += `<g${o.i < 0 ? "" : ` data-i="${o.i}"`}>${o.i < 0 ? "" : garis([0, 0, 0], o.v, "#0000", 26, 'pointer-events="stroke"')}${panah(o.v, o.warna, o.t)}</g>`;
    const nama = (v, teks, geser) => {
      const [x, y] = layar(v),
        o = layar([0, 0, 0]),
        kiri = x < o[0];
      return `<text x="${x + (kiri ? -14 : 14)}" y="${y + geser}" text-anchor="${kiri ? "end" : "start"}">${teks}</text>`;
    };
    if (pilih) {
      const beda = layar(pilih)[1] - layar(aku)[1],
        dekat = Math.abs(beda) < 30;
      s +=
        nama(pilih, ORANG[pilihOrang], dekat ? (beda < 0 ? -12 : 28) : 5) +
        nama(aku, "Kamu", dekat ? (beda < 0 ? 28 : -12) : 5);
    } else s += nama(aku, "Kamu", 5);
    $("kubus").innerHTML = s;
    const L = $("panggung").clientWidth,
      skala = L / 640;
    [...$("ujung3").children].forEach((el, k) => {
      const [x, y] = layar(sumbu[k].map((q) => q * 1.2)),
        o = layar([0, 0, 0]),
        d = el.offsetWidth / 2;
      el.style.opacity = Math.min(1, Math.hypot(x - o[0], y - o[1]) / 110); // sumbu yang menghadap kita dibuat pudar
      el.style.transform = `translate(${x * skala - d}px,${y * skala - d}px)`;
    });
    [...$("matP").querySelectorAll("td")].forEach(
      (el, k) => (el.textContent = rapi(P[Math.floor(k / 3)][k % 3])),
    );
    $("contohP").innerHTML = `P · kamu (${aku.join("; ")}) = <b>(${kaliVektor(
      P,
      aku,
    )
      .map((x) => rapi(x, 1))
      .join("; ")})</b>. Dua angka pertama jadi posisi di layar.`;
    $("detP").textContent = rapi(determinan(P));
  }
  // Ruang berputar sekali waktu pertama terlihat, tanda bisa digeser.
  let sudahPutar = false;
  function mulaiPutar() {
    if (sudahPutar || halus() === "auto") return;
    new IntersectionObserver(
      (isi, amati) => {
        if (!isi.some((x) => x.isIntersecting)) return;
        amati.disconnect();
        if (sudahPutar) return;
        sudahPutar = true;
        arah = { a: 0.42, b: -2.4 };
        putarKe(0.42, -0.6, 1500);
      },
      { threshold: 0.5 },
    ).observe($("panggung"));
  }
  function putarKe(a, b, lama = 700) {
    cancelAnimationFrame(gerakRuang);
    if (halus() === "auto") {
      arah = { a, b };
      return lukisRuang();
    }
    const dari = { ...arah },
      awal = performance.now();
    // Lewat jalan terpendek, supaya tidak berputar berkali-kali.
    const selisih = Math.atan2(Math.sin(b - dari.b), Math.cos(b - dari.b));
    const maju = (kini) => {
      const t = Math.min(1, Math.max(0, kini - awal) / lama),
        k = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2; // pelan, cepat, pelan
      arah = { a: dari.a + (a - dari.a) * k, b: dari.b + selisih * k };
      lukisRuang();
      if (t < 1) gerakRuang = requestAnimationFrame(maju);
    };
    gerakRuang = requestAnimationFrame(maju);
  }
  {
    const miring = (a) => Math.max(-0.2, Math.min(1.5708, a));
    let tarik = null;
    $("panggung").addEventListener("pointerdown", (e) => {
      if (e.button) return;
      e.preventDefault(); // tanpa ini, bingkai fokus keyboard muncul saat digeser
      cancelAnimationFrame(gerakRuang);
      tarik = {
        x: e.clientX,
        y: e.clientY,
        jauh: 0,
        v: 0,
        t: e.timeStamp,
        i: e.target.closest("g[data-i]")?.dataset.i,
      };
      $("panggung").setPointerCapture(e.pointerId);
    });
    $("panggung").addEventListener("pointermove", (e) => {
      if (!tarik) return;
      const dx = e.clientX - tarik.x,
        dy = e.clientY - tarik.y;
      tarik.jauh += Math.hypot(dx, dy);
      tarik.v = dx * 0.009;
      tarik.x = e.clientX;
      tarik.y = e.clientY;
      tarik.t = e.timeStamp;
      arah = { a: miring(arah.a + dy * 0.008), b: arah.b + dx * 0.009 };
      lukisRuang();
    });
    $("panggung").addEventListener("pointerup", (e) => {
      if (!tarik) return;
      const { jauh, i, t } = tarik;
      let v = tarik.v;
      tarik = null;
      if (jauh < 6) {
        if (i !== undefined) {
          pilihOrang = +i;
          gambar();
        }
        return;
      }
      if (halus() === "auto" || e.timeStamp - t > 80) return;
      const lanjut = () => {
        v *= 0.94;
        arah.b += v;
        lukisRuang();
        if (Math.abs(v) > 0.001) gerakRuang = requestAnimationFrame(lanjut);
      };
      gerakRuang = requestAnimationFrame(lanjut);
    });
    $("panggung").addEventListener("pointercancel", () => {
      tarik = null;
    });
    $("kubus").addEventListener("keydown", (e) => {
      const d = {
        ArrowLeft: [0, -0.15],
        ArrowRight: [0, 0.15],
        ArrowUp: [-0.12, 0],
        ArrowDown: [0.12, 0],
      }[e.key];
      if (!d) return;
      e.preventDefault();
      cancelAnimationFrame(gerakRuang);
      arah = { a: miring(arah.a + d[0]), b: arah.b + d[1] };
      lukisRuang();
    });
    $("arah").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (b) putarKe(+b.dataset.a, +b.dataset.b);
    });
    $("chip3").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      const j = +b.dataset.j;
      if (!ruang.includes(j)) ruang = [...ruang.slice(1), j];
      gambarRuang();
      denyut($("jarak3"));
      $("r" + j).focus();
    });
    addEventListener("resize", lukisRuang);
  }

  $("orang").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    pilihOrang = +b.dataset.i;
    gambar();
    denyut($("hitungMirip"));
    $("o" + pilihOrang).focus();
  });
  $("sudut").addEventListener("click", (e) => {
    const o = e.target.closest("g[data-i]");
    if (!o) return;
    pilihOrang = +o.dataset.i;
    gambar();
    denyut($("hitungMirip"));
  });

  pakaiContoh();
  $("tabelR").classList.add("baru"); // sel tabel muncul satu per satu sekali saja
  gambar();
  setTimeout(() => $("tabelR").classList.remove("baru"), 1200);
  mulaiPutar();
}
