// Memotret semua template untuk galeri. Jalankan `npm run preview` dulu di terminal lain.
import sharp from "sharp";
import { buka, daftar, ALAMAT } from "./peramban.mjs";
const b = await buka(), p = await b.newPage();
await p.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
for (const s of daftar) {
  await p.setViewport({ width: 1280, height: 860, deviceScaleFactor: 1.5 });
  await p.goto(`${ALAMAT}/contoh/${s}/?bingkai=1`, { waitUntil: "networkidle0" });
  // Muat semua foto malas, lalu lepaskan bilah yang menempel supaya tidak muncul di tengah potret.
  await p.evaluate(async () => { document.querySelectorAll("img").forEach((i) => (i.loading = "eager")); await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); await document.fonts.ready; });
  await p.addStyleTag({ content: ".tanda-contoh{display:none}.kanan .tumpuk{height:100%!important}" }).catch(() => {});
  const penuh = await p.screenshot({ clip: { x: 0, y: 0, width: 1280, height: Math.min(1500, await p.evaluate(() => document.documentElement.scrollHeight)) }, captureBeyondViewport: true });
  await sharp(penuh).resize({ width: 1600 }).webp({ quality: 60 }).toFile(`public/potret/${s}.webp`);
  await sharp(penuh).resize({ width: 800 }).webp({ quality: 62 }).toFile(`public/potret/${s}-hp.webp`);
  await p.setViewport({ width: 390, height: 760, deviceScaleFactor: 2 });
  await p.reload({ waitUntil: "networkidle0" });
  await sharp(await p.screenshot()).resize({ width: 480 }).webp({ quality: 66 }).toFile(`public/potret/${s}-390.webp`);
}
await b.close();
