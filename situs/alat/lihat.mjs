// Potret cepat untuk pemeriksaan: node alat/lihat.mjs <folder> <lebar> <tinggi|penuh> <jalur...>
import { buka, ALAMAT } from "./peramban.mjs";
const [, , map, w, t, ...jalur] = process.argv, b = await buka(), p = await b.newPage();
p.on("pageerror", (e) => console.log("GALAT", p.url(), e.message)); p.on("console", (m) => m.type() === "error" && console.log("KONSOL", p.url(), m.text()));
for (const j of jalur) {
  await p.setViewport({ width: +w, height: +t || 900, deviceScaleFactor: 1 });
  if (t === "penuh") await p.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  await p.goto(ALAMAT + j, { waitUntil: "networkidle0" });
  if (t === "penuh") await p.evaluate(async () => { document.querySelectorAll("img").forEach((i) => (i.loading = "eager")); await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
  await new Promise((r) => setTimeout(r, 900));
  await p.screenshot({ path: `${map}/${(j.replace(/\W+/g, "_") || "awal")}-${w}.png`, fullPage: t === "penuh" });
}
await b.close();
