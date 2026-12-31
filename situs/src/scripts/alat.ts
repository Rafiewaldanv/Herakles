// Alat kecil untuk template transaksi dan dashboard.
export const $ = <T extends HTMLElement = HTMLElement>(s: string, a: ParentNode = document) => a.querySelector<T>(s)!;
export const $$ = <T extends HTMLElement = HTMLElement>(s: string, a: ParentNode = document) => [...a.querySelectorAll<T>(s)];
export const esc = (s: unknown) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const rp = (n: number) => "Rp" + n.toLocaleString("id-ID");
export const jam = (n: number) => String(n).padStart(2, "0") + ".00";
export const kode = (awal: string) => `${awal}-${Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, "7")}`;
export const hari = (n: number) => {
  const d = new Date(); d.setDate(d.getDate() + n); const f = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("id-ID", o);
  return { n, tgl: d.getDate(), pendek: n ? f({ weekday: "short" }) : "Hari ini", panjang: f({ weekday: "long", day: "numeric", month: "long" }), libur: [0, 6].includes(d.getDay()), kunci: `${d.getMonth()}-${d.getDate()}` };
};
// Angka tetap 0 sampai 1 dari sebuah teks, supaya jadwal contoh tidak berubah tiap dimuat.
export const tetap = (s: string) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 13; h = Math.imul(h, 1540483477); return ((h ^ (h >>> 15)) >>> 0) / 4294967296; };
// Mengganti isi tanpa kehilangan fokus keyboard.
export const isi = (el: HTMLElement, html: string) => {
  const k = (document.activeElement as HTMLElement | null)?.dataset?.k; el.innerHTML = html;
  if (k) el.querySelector<HTMLElement>(`[data-k="${CSS.escape(k)}"]`)?.focus({ preventScroll: true });
};
const ringkasRp = (n: number) => (n >= 1e6 ? (n / 1e6).toLocaleString("id-ID", { maximumFractionDigits: 2 }) + " jt" : Math.round(n / 1000) + " rb");
// Grafik batang satu seri. `kini` menandai batang yang sedang dibahas. Garis bantunya di puncak dan setengah skala.
const skalaDari = (n: number[]) => { const maks = Math.max(1, ...n), p = 10 ** Math.floor(Math.log10(maks)); return (Math.ceil((maks / p) * 2) / 2) * p; };
export const batang = (data: [string, number][], kini: number, judul: string) => {
  const skala = skalaDari(data.map((d) => d[1]));
  return `<div class="grafik" data-puncak="${ringkasRp(skala)}" data-tengah="${ringkasRp(skala / 2)}" role="img" aria-label="${esc(judul)}: ${data.map(([a, b]) => `${a} ${rp(b)}`).join(", ")}">${data.map(([a, b], i) => `<div class="${i === kini ? "kini" : ""}"><span class="tip">${rp(b)}</span><i style="height:calc((100% - 28px)*${(b / skala).toFixed(4)})"></i><small>${esc(a)}</small></div>`).join("")}</div>`;
};
// Grafik garis. `dulu` menggambar masa pembanding sebagai garis putus-putus. `tiap`: label sumbu ditulis setiap sekian titik.
export const garis = (data: [string, number][], judul: string, dulu?: number[], nama = ["Hari ini", "Kemarin"], tiap = 1) => {
  const skala = skalaDari([...data.map((d) => d[1]), ...(dulu ?? [])]), n = data.length;
  const lekuk = (v: number[]) => v.map((y, i) => { const x = ((i + 0.5) / n) * 100, t = 100 - (y / skala) * 100, x0 = ((i - 0.5) / n) * 100, m = (x + x0) / 2; return i ? `C${m.toFixed(2)} ${(100 - (v[i - 1] / skala) * 100).toFixed(2)} ${m.toFixed(2)} ${t.toFixed(2)} ${x.toFixed(2)} ${t.toFixed(2)}` : `M${x.toFixed(2)} ${t.toFixed(2)}`; }).join("");
  const utama = lekuk(data.map((d) => d[1])), tepi = (50 / n).toFixed(2);
  return `${dulu ? `<p class="legenda"><span>${nama[0]}</span><span class="dulu">${nama[1]}</span></p>` : ""}<div class="garis" data-puncak="${ringkasRp(skala)}" data-tengah="${ringkasRp(skala / 2)}" role="img" aria-label="${esc(judul)}: ${data.map(([a, b]) => `${a} ${rp(b)}`).join(", ")}"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path class="bidang" d="${utama}L${100 - Number(tepi)} 100L${tepi} 100Z"/>${dulu ? `<path class="dulu" d="${lekuk(dulu)}"/>` : ""}<path class="kini" d="${utama}"/></svg>${data.map(([a, b], i) => `<div class="${i === n - 1 ? "kini" : ""}" style="--v:${(b / skala).toFixed(4)};--i:${(i / Math.max(1, n - 1)).toFixed(3)}"><span class="tip">${esc(a)}: ${rp(b)}${dulu ? `<br>${nama[1]}: ${rp(dulu[i])}` : ""}</span><small>${i % tiap ? "" : esc(a)}</small></div>`).join("")}</div>`;
};
// Cincin bagian. Setiap potong punya barisnya sendiri di samping, jadi warna bukan satu-satunya penanda.
export const cincin = (data: [string, number, string, string][], tengah: string, ket: string) => {
  const t = Math.max(1, data.reduce((a, x) => a + x[1], 0)); let mulai = 0;
  return `<div class="cincin"><div class="bulat"><svg viewBox="0 0 120 120" aria-hidden="true">${data.map(([, v, w]) => { const p = (v / t) * 100, s = `<circle cx="60" cy="60" r="48" pathLength="100" stroke="${w}" stroke-dasharray="${Math.max(0, p - 0.9).toFixed(2)} 100" stroke-dashoffset="${(-mulai).toFixed(2)}"/>`; mulai += p; return s; }).join("")}</svg><p><b>${tengah}</b>${ket}</p></div><ul>${data.map(([n, v, w, k]) => `<li><i style="background:${w}"></i><span>${esc(n)}<small>${k}</small></span><b>${Math.round((v / t) * 100)}%</b></li>`).join("")}</ul></div>`;
};
export const pindah = (gambar: (lihat: string) => void) => {
  const t = $$("[data-lihat]"), ke = (v: string) => { t.forEach((x) => x.dataset.lihat === v ? x.setAttribute("aria-current", "page") : x.removeAttribute("aria-current")); gambar(v); const h = $("#hal"); h.classList.add("lihat-baru"); setTimeout(() => h.classList.remove("lihat-baru"), 1700); };
  // Bagian yang dibuka dicatat di alamat (#lihat=…), jadi muat ulang dan tombol kembali tidak keluar dari dashboard.
  const catatan = () => new URLSearchParams(location.hash.slice(1)), dariAlamat = () => t.find((x) => x.dataset.lihat === catatan().get("lihat"))?.dataset.lihat ?? t[0].dataset.lihat!;
  t.forEach((x) => x.addEventListener("click", () => {
    const v = x.dataset.lihat!; if (v !== dariAlamat()) { const c = catatan(); c.set("lihat", v); history[window.top === window.self ? "pushState" : "replaceState"](null, "", "#" + c); }
    ke(v); scrollTo({ top: 0, behavior: "instant" });
  }));
  addEventListener("popstate", () => { $$<HTMLDialogElement>("dialog[open]").forEach((x) => x.close()); ke(dariAlamat()); }); ke(dariAlamat());
};
// Pemberitahuan dengan tombol Urungkan, hilang setelah 8 detik kecuali sedang disorot atau difokus.
export const urungkan = (teks: string, balik: () => void) => {
  document.querySelector(".urung")?.remove(); const e = document.createElement("div"), b = document.createElement("button"); e.className = "urung"; e.setAttribute("role", "status"); b.type = "button"; b.textContent = "Urungkan";
  $("#hal").parentElement!.append(e); e.append(teks, b); b.addEventListener("click", () => { e.remove(); balik(); });
  const hilang = () => { if (e.matches(":hover,:focus-within")) setTimeout(hilang, 2000); else e.remove(); }; setTimeout(hilang, 8000);
};
// Garis penanda yang bergeser ke pilihan aktif. Gayanya memakai --x dan --w di wadah.
export const geser = (w: HTMLElement) => {
  const t = w.querySelector<HTMLElement>("[aria-pressed=true],[aria-current=page]"); if (!t) return;
  w.style.setProperty("--x", String(t.offsetLeft)); w.style.setProperty("--w", String(t.offsetWidth));
};
