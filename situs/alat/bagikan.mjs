// Membuat gambar yang muncul saat tautan dibagikan di WhatsApp: satu untuk semua halaman, satu untuk tiap produk. Jalankan `npm run preview` dulu.
import { buka, ALAMAT } from "./peramban.mjs";
const b = await buka(), p = await b.newPage();
await p.setViewport({ width: 1200, height: 630 });
const potret = async (jalur, keluar, kaki) => {
  await p.goto(ALAMAT + jalur, { waitUntil: "networkidle0" });
  await p.evaluate(async (kaki) => {
    const merek = document.querySelector(".merek").outerHTML, judul = kaki ? document.querySelector("h1").textContent : "Usahamu bagus.<br>Orang harus tahu.";
    document.body.innerHTML = `<div style="position:fixed;inset:0;background:var(--kuning);padding:64px 72px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden"><div style="zoom:1.5">${merek}</div><h1 style="font-size:${kaki ? 104 : 124}px;line-height:.98">${judul}</h1><p style="font-size:32px">${kaki || "Website untuk usaha. Konsultasi gratis lewat WhatsApp."}</p></div>`;
    await document.fonts.ready;
  }, kaki);
  await p.screenshot({ path: `public/${keluar}.jpg`, type: "jpeg", quality: 86 });
};
await potret("/", "bagikan");
for (const [url, nama] of [["landing-page", "Landing page"], ["portofolio", "Portofolio"], ["company-profile", "Company profile"], ["web-transaksi", "Web transaksi"], ["dashboard", "Dashboard admin"]]) await potret(`/produk/${url}/`, `bagikan-${url}`, `${nama} untuk usahamu. Bisa dicoba dulu.`);
await b.close();
