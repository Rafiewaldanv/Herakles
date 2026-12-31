import { tautanWA } from "../data/bisnis";
const tenang = matchMedia("(prefers-reduced-motion: reduce)"), kursor = matchMedia("(hover: hover) and (pointer: fine)");

// Tombol mengikuti kursor beberapa piksel.
document.querySelectorAll<HTMLElement>(".tombol").forEach((t) => {
  t.addEventListener("pointermove", (e) => {
    if (tenang.matches || !kursor.matches) return;
    const k = t.getBoundingClientRect();
    t.style.setProperty("--mx", (((e.clientX - k.left) / k.width - 0.5) * 10).toFixed(1) + "px");
    t.style.setProperty("--my", (((e.clientY - k.top) / k.height - 0.5) * 8).toFixed(1) + "px");
  });
  t.addEventListener("pointerleave", () => { t.style.removeProperty("--mx"); t.style.removeProperty("--my"); });
});

// Nama usaha yang diketik diingat selama tab terbuka, lalu ikut masuk ke pesan WhatsApp.
export const namaTersimpan = () => { try { return sessionStorage.getItem("nama") || ""; } catch { return ""; } };
export function simpanNama(nama: string) { try { sessionStorage.setItem("nama", nama); } catch {} segarkan(); }
export function segarkan() {
  const nama = namaTersimpan();
  document.querySelectorAll<HTMLAnchorElement>("a[data-wa]").forEach((a) => { a.href = tautanWA({ ...JSON.parse(a.dataset.wa!), nama }); });
  document.querySelectorAll("[data-nama-usaha]").forEach((x) => { x.textContent = nama || "tinggal diisi"; x.classList.toggle("terisi", !!nama); });
}
segarkan();
addEventListener("pageshow", segarkan);

// Kepala berganti dari kuning ke putih setelah bagian pembuka lewat.
const awal = document.querySelector(".awal"), kepala = document.querySelector(".kepala");
if (awal && kepala) new IntersectionObserver(([e]) => kepala.classList.toggle("lewat", !e.isIntersecting), { rootMargin: "-72px 0px 0px 0px" }).observe(awal);

// Kaki halaman: senter di belakang nama, dan huruf yang memanjang di dekat kursor. Gerak dindingnya berhenti saat tidak terlihat.
const kaki = document.querySelector<HTMLElement>(".kaki"), dindingKaki = document.querySelector<HTMLElement>(".karya-kaki");
if (kaki && dindingKaki) {
  const huruf = [...kaki.querySelectorAll<HTMLElement>(".raksasa span")];
  new IntersectionObserver(([e]) => kaki.classList.toggle("diam", !e.isIntersecting)).observe(kaki);
  if (kursor.matches && !tenang.matches) {
    kaki.addEventListener("pointermove", (e) => {
      const k = kaki.getBoundingClientRect(), y = e.clientY - k.top;
      dindingKaki.style.setProperty("--kx", e.clientX - k.left + "px"); dindingKaki.style.setProperty("--ky", y + "px"); dindingKaki.style.setProperty("--kr", "340px");
      for (const h of huruf) { const r = h.getBoundingClientRect(); h.style.setProperty("--a", e.clientY > r.top - 80 ? Math.max(0, 1 - Math.abs(e.clientX - r.left - r.width / 2) / (k.width * 0.2)).toFixed(3) : "0"); }
    });
    kaki.addEventListener("pointerleave", () => { dindingKaki.style.setProperty("--kr", "0px"); huruf.forEach((h) => h.style.setProperty("--a", "0")); });
  }
}

// Di HP, tombol Konsultasi di kepala menghilang selama bagian pembuka, ajakan, kaki halaman, atau tombol WhatsApp lain terlihat.
if (kepala) {
  const terlihat = new Set<Element>(), pantau = new IntersectionObserver((e) => { e.forEach((x) => terlihat[x.isIntersecting ? "add" : "delete"](x.target)); kepala.classList.toggle("senyap", terlihat.size > 0); }, { rootMargin: "-72px 0px 0px 0px" });
  document.querySelectorAll("main > .awal, .ajak, .kaki, main .tombol[data-wa]").forEach((x) => pantau.observe(x));
}
