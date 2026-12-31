// Mengubah foto asli di ../desain/foto menjadi WebP ringan di public/foto.
import sharp from "sharp";
import { readdir, readFile } from "node:fs/promises";
const asal = new URL("../../desain/foto/", import.meta.url), tujuan = new URL("../public/foto/", import.meta.url);
const jalur = (u) => decodeURIComponent(u.pathname).replace(/^\/([A-Z]:)/, "$1");
// Hanya foto yang disebut di kode yang ikut, supaya hasil build tidak membawa foto yang tidak dipakai.
const src = jalur(new URL("../src/", import.meta.url));
const kode = (await Promise.all((await readdir(src, { recursive: true })).filter((f) => /\.(astro|ts|css)$/.test(f)).map((f) => readFile(src + f, "utf8")))).join("\n");
for (const f of await readdir(asal)) {
  const n = f.slice(0, -4);
  if (!f.endsWith(".jpg") || !new RegExp(`(?<![\\w-])${n}(-hp|-md)?(?![\\w-])`).test(kode)) continue;
  for (const [lebar, akhir] of [[1920, ""], [1080, "-md"], [720, "-hp"]])
    await sharp(jalur(new URL(f, asal))).resize({ width: lebar, withoutEnlargement: true }).webp({ quality: { 1920: 62, 1080: 68, 720: 72 }[lebar] }).toFile(jalur(new URL(n + akhir + ".webp", tujuan)));
}
