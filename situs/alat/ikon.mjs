// Membuat ikon tab dan ikon layar utama HP dari logo rubah. Jalankan `node alat/ikon.mjs` setelah bentuk logo berubah.
import { writeFileSync } from "node:fs";
import sharp from "sharp";
const kepala = "M46 20L354 20Q360 20 360 26L360 62Q360 68 354 68L293 68L298 148Q302 174 318 194C270 198 246 226 228 254C220 267 211 274 200 274C189 274 180 267 172 254C154 226 130 198 82 194Q98 174 102 148L107 68L46 68Q40 68 40 62L40 26Q40 20 46 20ZM145.1 68L152 126Q200 118 248 126L254.9 68ZM134 168C136 177 143.5 182.5 152.5 184.5C161.5 186.5 172 185 180 180C173 165 162.5 158 153.25 156.75C144 155.5 136 160 134 168ZM266 168C264 160 256 155.5 246.75 156.75C237.5 158 227 165 220 180C228 184.5 238 186 246.75 184.125C255.5 182.25 263 177 266 168ZM136 233C147 242 155 253 162 264C171 278 184 286 200 286C216 286 229 278 238 264C245 253 253 242 264 233L272 340L228 340L226 318Q200 312 174 318L172 340L128 340Z";
// Khusus 16 px: digambar tepat di kotak piksel supaya matanya tetap terlihat.
const kecil = "M1 1L15 1L15 3L1 3ZM3 3L5 3L5 4L6 4L6 5L10 5L10 4L11 4L11 3L13 3L13 8L14 8L14 9L12 9L12 10L11 10L11 11L10 11L10 12L9 12L9 13L7 13L7 12L6 12L6 11L5 11L5 10L4 10L4 9L2 9L2 8L3 8ZM3 11L4 11L4 12L5 12L5 15L3 15ZM12 11L13 11L13 15L11 15L11 12L12 12ZM5 7L5 8L7 8L7 7ZM9 7L9 8L11 8L11 7Z";
const gambar = (isi, sudut) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect width="16" height="16" rx="${sudut}" fill="#FFC21A"/>${isi}</svg>`);
const besar = (tepi) => `<svg x="${tepi}" y="${tepi}" width="${16 - 2 * tepi}" height="${16 - 2 * tepi}" viewBox="40 20 320 320"><path fill="#16152E" d="${kepala}"/></svg>`;
const png = (isi, sudut, px) => sharp(gambar(isi, sudut), { density: 72 * px / 16 }).resize(px, px).png().toBuffer();
const ico = [[16, await png(`<path fill="#16152E" d="${kecil}"/>`, 0, 16)], ...await Promise.all([32, 48].map(async (px) => [px, await png(besar(1.5), 3, px)]))];
const kop = Buffer.alloc(6 + 16 * ico.length);
kop.writeUInt16LE(1, 2); kop.writeUInt16LE(ico.length, 4);
let letak = kop.length;
ico.forEach(([px, isi], i) => {
  const o = 6 + 16 * i;
  kop.writeUInt8(px, o); kop.writeUInt8(px, o + 1); kop.writeUInt16LE(1, o + 4); kop.writeUInt16LE(32, o + 6);
  kop.writeUInt32LE(isi.length, o + 8); kop.writeUInt32LE(letak, o + 12); letak += isi.length;
});
writeFileSync("public/favicon.ico", Buffer.concat([kop, ...ico.map(([, isi]) => isi)]));
writeFileSync("public/apple-touch-icon.png", await png(besar(2.5), 0, 180));
