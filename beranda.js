// Halaman Beranda: spanduk berkibar, piring yang bisa dilempar, dan daftar menu.
{
  // Spanduk: satu gambar kain dipotong menjadi irisan tegak yang naik turun bergantian.
  let irisan = [];
  const kecilBanget = matchMedia("(max-width:700px)");
  function gambarSpanduk() {
    const hp = kecilBanget.matches,
      L = hp ? 760 : 1200,
      T = hp ? 730 : 410,
      n = hp ? 14 : 22,
      w = L / n;
    // Huruf tebal: bayangan cokelat bertumpuk di belakang, gradasi merah ke kuning di depan.
    const cat = (teks, y, ukuran, lebar) => {
      const huruf = (geser, gaya) =>
        `<text x="${L / 2 + geser}" y="${y + geser}" text-anchor="middle" textLength="${lebar}" lengthAdjust="spacingAndGlyphs" font-family="Caprasimo,'Cooper Black','Rammetto One',serif" font-size="${ukuran}" stroke-linejoin="round" ${gaya}>${teks}</text>`;
      return (
        [12, 8, 4]
          .map((g) =>
            huruf(g, 'fill="#3a1208" stroke="#3a1208" stroke-width="10"'),
          )
          .join("") +
        huruf(
          0,
          'fill="url(#api)" stroke="#3a1208" stroke-width="9" paint-order="stroke"',
        )
      );
    };
    // Delapan menu berjajar. Di HP jadi dua baris berisi empat.
    const kolom = hp ? 4 : 8,
      jarak = (L - 70) / kolom,
      lebarGbr = jarak - (hp ? 14 : 8),
      tinggiGbr = lebarGbr * 0.844;
    const barisan = MENU.map((m, j) => {
      const x = 35 + jarak * ((j % kolom) + 0.5) - lebarGbr / 2,
        y = T - 32 - tinggiGbr * (hp && j < 4 ? 2.06 : 1);
      return `<image href="gambar/${m.toLowerCase().replace(" ", "-")}.svg" x="${x}" y="${y}" width="${lebarGbr}" height="${tinggiGbr}"/>`;
    }).join("");
    $("spanduk").innerHTML =
      `<svg viewBox="0 0 ${L} ${T + 46}" aria-hidden="true"><defs>
  <linearGradient id="api" x1="0" y1="0" x2="0" y2="1"><stop offset=".18" stop-color="#d91f22"/><stop offset=".55" stop-color="#ee6a22"/><stop offset=".85" stop-color="#fbb829"/></linearGradient>
  <g id="kain"><rect y="30" width="${L}" height="${T - 14}" fill="#78b833"/><rect x="22" y="52" width="${L - 44}" height="${T - 58}" fill="#fff"/>
  ${hp ? cat("MAKAN", 214, 168, 600) + cat("APA?", 384, 176, 460) : cat("MAKAN APA?", 224, 182, 1050)}${barisan}</g>
  ${Array.from({ length: n }, (_, k) => `<clipPath id="iris${k}"><rect x="${k * w - 0.6}" y="0" width="${w + 1.2}" height="${T + 40}"/></clipPath>`).join("")}</defs>
  <path d="M-900 -40L14 40M${L + 900} -40L${L - 14} 40" stroke="#15204d" stroke-width="5"/>
  ${Array.from({ length: n }, (_, k) => `<g class="dorong"><g class="iris" style="animation-delay:${(-k * (hp ? 0.2 : 0.15)).toFixed(2)}s"><use href="#kain" clip-path="url(#iris${k})"/><rect x="${k * w - 0.6}" y="30" width="${w + 1.2}" height="${T - 14}"/></g></g>`).join("")}</svg>`;
    irisan = [...$("spanduk").querySelectorAll(".dorong")].map((el) => ({
      el,
      y: 0,
      v: 0,
    }));
  }
  gambarSpanduk();
  kecilBanget.addEventListener("change", gambarSpanduk);

  $("meja1").innerHTML = [3, 0, 2, 5, 1, 7, 4, 6]
    .map(
      (j) =>
        `<button data-j="${j}" aria-label="Kasih nilai ${MENU[j]}">${piring(j)}<span>${MENU[j]}</span></button>`,
    )
    .join("");

  // Kain ikut bergoyang: tiap irisan adalah pegas yang menarik irisan di sebelahnya.
  function dorongKain(x, y, gaya) {
    const k = $("spanduk").getBoundingClientRect();
    if (x < k.left || x > k.right || y < k.top || y > k.bottom) return;
    const n = Math.floor(((x - k.left) / k.width) * irisan.length);
    const g = Math.max(-260, Math.min(260, gaya)); // tetangganya ikut terdorong, supaya kain tidak tampak sobek
    irisan.forEach((s, i) => {
      s.v = Math.max(
        -300,
        Math.min(300, s.v + g * Math.exp(-((i - n) ** 2) / 14)),
      );
    });
    jalankan();
  }
  function goyangKain(dt) {
    let ramai = false;
    const y = irisan.map((s) => s.y);
    irisan.forEach((s, k) => {
      const kiri = y[k - 1] ?? y[k],
        kanan = y[k + 1] ?? y[k];
      s.v += (-55 * s.y + 700 * (kiri + kanan - 2 * s.y) - 3.2 * s.v) * dt;
      s.y += s.v * dt;
      if (Math.abs(s.y) > 0.15 || Math.abs(s.v) > 3) ramai = true;
    });
    for (const s of irisan)
      s.el.setAttribute(
        "transform",
        `translate(0 ${ramai ? s.y.toFixed(2) : 0})`,
      );
    return ramai;
  }
  $("spanduk").addEventListener("pointermove", (e) => {
    if (halus() === "smooth")
      dorongKain(
        e.clientX,
        e.clientY,
        (Math.abs(e.movementX) + Math.abs(e.movementY)) *
          (e.movementY < 0 ? -9 : 9),
      );
  });

  // Piring di meja: jatuh, menggelinding, saling tabrak, dan bisa dilempar.
  const PIRING = [...$("meja1").children].map((el) => ({
    el,
    gbr: el.querySelector("svg"),
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    sudut: 0,
    w: 0,
  }));
  let jari = 60,
    lebarMeja = 0,
    atap = -600,
    dipegang = null,
    geser = 0,
    jalan = 0,
    waktu = 0;
  const aktif = () => (kecilBanget.matches ? PIRING.slice(0, 5) : PIRING);
  function pasang(p) {
    p.el.style.transform = `translate(${p.x - jari}px,${p.y - jari}px)`;
    p.el.style.setProperty("--naik", -Math.min(0, p.y - LANTAI) + "px");
    p.gbr.style.transform = `rotate(${p.sudut}rad)`;
  }
  const LANTAI = 4;
  function tataMeja(jatuh) {
    const isi = aktif(),
      W = $("meja1").clientWidth;
    if (!W) return;
    lebarMeja = W;
    atap = -$("meja1").offsetTop;
    const sel = Math.min(148, (W - 24) / isi.length);
    jari = Math.min(128, sel - 8) / 2;
    isi.forEach((p, k) => {
      p.el.style.width = p.el.style.height = jari * 2 + "px";
      p.x = W / 2 + (k - (isi.length - 1) / 2) * sel;
      p.y = jatuh ? LANTAI - 70 - ((k * 53) % 130) : LANTAI;
      p.vx = p.vy = p.sudut = 0;
      p.w = jatuh ? (k % 2 ? 3 : -3) : 0;
      pasang(p);
    });
    if (jatuh) jalankan();
  }
  function gerakPiring(dt) {
    const isi = aktif();
    let ramai = !!dipegang;
    for (const p of isi) {
      if (p === dipegang) continue;
      p.vy += 2600 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.sudut += p.w * dt;
      if (p.y > LANTAI) {
        p.y = LANTAI;
        p.vy = p.vy > 120 ? -p.vy * 0.42 : 0;
        p.vx *= 1 - 1.6 * dt;
        p.w += (p.vx / jari - p.w) * Math.min(1, 14 * dt); // menggelinding
        if (Math.abs(p.vx) < 90) {
          p.w -= Math.sin(p.sudut) * 60 * dt;
          p.vx += (p.w * jari - p.vx) * 0.02;
        } // berat di bawah, jadi berhenti tegak
      }
      if (p.y < atap + jari) {
        p.y = atap + jari;
        p.vy = Math.abs(p.vy) * 0.4;
      }
      if (p.x < jari) {
        p.x = jari;
        p.vx = Math.abs(p.vx) * 0.6;
      }
      if (p.x > lebarMeja - jari) {
        p.x = lebarMeja - jari;
        p.vx = -Math.abs(p.vx) * 0.6;
      }
    }
    for (let i = 0; i < isi.length; i++)
      for (let k = i + 1; k < isi.length; k++) {
        const a = isi[i],
          b = isi[k],
          dx = b.x - a.x,
          dy = b.y - a.y,
          d = Math.hypot(dx, dy) || 1,
          masuk = jari * 2 - d;
        if (masuk <= 0) continue;
        const nx = dx / d,
          ny = dy / d,
          ma = a === dipegang ? 0 : b === dipegang ? 1 : 0.5;
        a.x -= nx * masuk * ma;
        a.y -= ny * masuk * ma;
        b.x += nx * masuk * (1 - ma);
        b.y += ny * masuk * (1 - ma);
        const dekat = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
        if (dekat < 0) {
          const s = 1.5 * dekat;
          a.vx += s * nx * ma;
          a.vy += s * ny * ma;
          b.vx -= s * nx * (1 - ma);
          b.vy -= s * ny * (1 - ma);
        }
      }
    for (const p of isi)
      if (
        Math.hypot(p.vx, p.vy) > 7 ||
        p.y < LANTAI - 1 ||
        Math.abs(p.w) > 0.08 ||
        Math.abs(Math.sin(p.sudut / 2)) > 0.03
      )
        ramai = true;
    return ramai;
  }
  function jalankan() {
    if (jalan || halus() === "auto") return;
    waktu = performance.now();
    let diam = 0;
    const maju = (kini) => {
      const dt = Math.min(0.032, Math.max(0, (kini - waktu) / 1000)) / 3;
      waktu = kini;
      let ramai = false;
      for (let k = 0; k < 3; k++) ramai = gerakPiring(dt) || ramai;
      aktif().forEach((p) => {
        pasang(p);
        if (Math.abs(p.vy) > 250 && p.y < LANTAI - 150) {
          const k = $("meja1").getBoundingClientRect();
          dorongKain(k.left + p.x, k.top + p.y, p.vy * 0.16);
        }
      });
      ramai = goyangKain(Math.min(0.02, dt * 3)) || ramai;
      diam = ramai ? 0 : diam + 1;
      jalan = diam < 12 ? requestAnimationFrame(maju) : 0;
    };
    jalan = requestAnimationFrame(maju);
  }
  PIRING.forEach((p) => {
    let px, py, pt, ax, ay;
    p.el.addEventListener("pointerdown", (e) => {
      if (e.button || halus() === "auto") return;
      geser = 0;
      px = ax = e.clientX;
      py = ay = e.clientY;
      pt = e.timeStamp;
      dipegang = p;
      p.vx = p.vy = p.w = 0;
      p.el.classList.add("pegang");
      p.el.setPointerCapture(e.pointerId);
      jalankan();
    });
    p.el.addEventListener("pointermove", (e) => {
      if (dipegang !== p) return;
      const dx = e.clientX - px,
        dy = e.clientY - py,
        dt = Math.max(8, e.timeStamp - pt) / 1000;
      geser = Math.max(geser, Math.hypot(e.clientX - ax, e.clientY - ay));
      if (geser < 6) return;
      p.x = Math.max(jari, Math.min(lebarMeja - jari, p.x + dx));
      p.y = Math.max(atap + jari, Math.min(LANTAI, p.y + dy));
      const batas = (v) => Math.max(-2400, Math.min(2400, v));
      p.vx = p.vx * 0.4 + batas(dx / dt) * 0.6;
      p.vy = p.vy * 0.4 + batas(dy / dt) * 0.6;
      p.w = (p.vx / jari) * 0.6;
      px = e.clientX;
      py = e.clientY;
      pt = e.timeStamp;
    });
    const lepas = (e) => {
      if (dipegang !== p) return;
      dipegang = null;
      p.el.classList.remove("pegang");
      if (e.timeStamp - pt > 90) p.vx = p.vy = 0;
      jalankan();
    };
    p.el.addEventListener("pointerup", lepas);
    p.el.addEventListener("pointercancel", lepas);
    p.el.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse" && !dipegang && p.y === LANTAI) {
        p.vy = -340;
        p.w = 2;
        jalankan();
      }
    });
    p.el.addEventListener("click", (e) => {
      if (e.detail && geser >= 6) return;
      location.href = alamat("coba.html", p.el.dataset.j);
    });
  });
  new ResizeObserver(() => {
    if ($("meja1").clientWidth !== lebarMeja) tataMeja(false);
  }).observe($("meja1"));

  // Rata-rata nilai tiap makanan: data contoh (R) ditambah jawaban pengunjung (u).
  $("rakIsi").innerHTML = MENU.map((m, j) => {
    const n = [...R, u].map((b) => b[j]).filter((x) => x !== null);
    return `<div>${piring(j)}${m}<i></i><b>${rapi(n.reduce((a, x) => a + x, 0) / n.length, 1)}</b></div>`;
  }).join("");
  $("ketRata").textContent = u.some((x) => x !== null)
    ? "Rata-rata nilai dari 8 orang di data contoh, ditambah jawaban kamu. Skalanya 1 sampai 5."
    : "Rata-rata nilai dari 8 orang di data contoh, bukan hasil survei. Skalanya 1 sampai 5. Angkanya berubah setelah kamu menjawab di halaman Coba.";

  tataMeja(halus() === "smooth");
}
