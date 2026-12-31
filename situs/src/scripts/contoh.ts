// Dipakai semua template: nama usaha, tombol WhatsApp, telepon, dan petunjuk arah contoh.
const tempat = [...document.querySelectorAll<HTMLElement>("[data-nama]")];
const bawaan = tempat.map((x) => x.textContent!);
function pasang(n: unknown) {
  const nama = typeof n === "string" ? n.trim().slice(0, 40) : "";
  tempat.forEach((x, i) => { x.textContent = nama || bawaan[i]; });
  document.title = (nama || bawaan[0] || "Contoh") + " (contoh rancangan)";
}
pasang(new URLSearchParams(location.hash.slice(1)).get("nama"));
addEventListener("message", (e) => { if (e.origin === location.origin && e.data && "nama" in e.data) pasang(e.data.nama); });

const kotak = document.querySelector<HTMLDialogElement>("#wa-contoh")!;
document.addEventListener("click", (e) => {
  const t = (e.target as Element).closest<HTMLElement>("[data-wa],[data-telp],[data-peta]");
  if (t) {
    e.preventDefault(); const { wa, peta } = t.dataset;
    const [a, b, isi] = wa !== undefined ? ["membuka WhatsApp", " dengan pesan:", wa] : peta !== undefined ? ["membuka Google Maps dengan petunjuk arah ke", ":", peta] : ["langsung menelepon", ":", "Nomor telepon usahamu"];
    kotak.querySelector("#wa-a")!.textContent = a; kotak.querySelector("#wa-b")!.textContent = b; kotak.querySelector("#wa-isi")!.textContent = isi; kotak.showModal();
  }
  else if (e.target === kotak) kotak.close();
});

// Gerak bersama. Tanpa ini (motion dikurangi, atau skrip mati) nilai bawaan di CSS tetap tampak utuh.
if (matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const semua = (s: string) => [...document.querySelectorAll<HTMLElement>(s)], jepit = (n: number) => Math.min(1, Math.max(0, n));
  // data-gulir="keluar": --p 0 ke 1 selama bagian itu meninggalkan layar. Selain itu: 0 ke 1 selama ia melintasi layar.
  const gulir = semua("[data-gulir]"); let antre = 0;
  const ukur = () => { antre = 0; for (const e of gulir) { const r = e.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) continue; e.style.setProperty("--p", jepit(e.dataset.gulir === "keluar" ? -r.top / r.height : e.dataset.gulir === "tahan" ? -r.top / (r.height - innerHeight) : (innerHeight - r.top) / (innerHeight + r.height)).toFixed(4)); } };
  const minta = () => { antre ||= requestAnimationFrame(ukur); };
  if (gulir.length) { addEventListener("scroll", minta, { passive: true }); addEventListener("resize", minta); ukur(); }
  // data-kursor: --mx dan --my dari -1 sampai 1, menyusul kursor dengan halus.
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) for (const e of semua("[data-kursor]")) {
    let x = 0, y = 0, tx = 0, ty = 0, jalan = 0;
    const langkah = () => { x += (tx - x) * 0.09; y += (ty - y) * 0.09; e.style.setProperty("--mx", x.toFixed(3)); e.style.setProperty("--my", y.toFixed(3)); jalan = Math.abs(tx - x) + Math.abs(ty - y) > 0.004 ? requestAnimationFrame(langkah) : 0; };
    const tuju = (a: number, b: number) => { tx = a; ty = b; jalan ||= requestAnimationFrame(langkah); };
    e.addEventListener("pointermove", (v) => { const r = e.getBoundingClientRect(); tuju(((v.clientX - r.left) / r.width) * 2 - 1, ((v.clientY - r.top) / r.height) * 2 - 1); });
    e.addEventListener("pointerleave", () => tuju(0, 0));
  }
}
