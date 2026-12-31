// Gabungkan potret jadi satu lembar: node alat/lembar.mjs <keluar> <tinggi> <berkas...>
import sharp from "sharp";
const [, , keluar, t, ...f] = process.argv, b = await Promise.all(f.map((x) => sharp(x).resize({ height: +t, width: 760, fit: "inside" }).png().toBuffer({ resolveWithObject: true })));
let x = 0; const l = b.map(({ data, info }) => { const o = { input: data, left: x, top: 0 }; x += info.width + 16; return o; });
await sharp({ create: { width: x, height: +t, channels: 3, background: "#888" } }).composite(l).png().toFile(keluar);
