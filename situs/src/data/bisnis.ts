// Semua yang sering berubah ada di sini: nama, kuota, harga, dan pesan WhatsApp.
export const NAMA = import.meta.env.PUBLIC_NAMA || "Herakles";
const WA = (import.meta.env.PUBLIC_WA || "").replace(/\D/g, "");
if (import.meta.env.PROD && !/^62\d{8,13}$/.test(WA)) throw new Error("PUBLIC_WA di situs/.env kosong atau salah. Tulis dengan awalan 62.");

export const nomorWA = "+" + WA.replace(/^(62)(\d{3})(\d{4})(\d+)$/, "$1 $2-$3-$4");

// Tampil di halaman Tentang. Kalau `foto` diisi, misalnya "/pemilik.jpg" di public/, foto itu berdiri di samping nama. Paling pas foto tanpa latar.
export const pemilik = { nama: "Rafie Waldan Valerie", latar: "Lulusan Teknik Komputer, Universitas Diponegoro", foto: "/pendiri.webp" };

// Isi dengan jumlah yang sebenarnya, dan ubah tanggalnya setiap angka ini diperiksa.
export const kuotaPer = "31 Desember 2026";
// Saat sisa nol, tulisan promo hilang sendiri.
const gratis = { kuota: 3, terisi: 1 };
const pembukaan = { kuota: 10, terisi: 0 };
export const sisaGratis = Math.max(0, gratis.kuota - gratis.terisi);
export const kuotaGratis = gratis.kuota;
export const sisaPembukaan = Math.max(0, pembukaan.kuota - pembukaan.terisi);
export const kuotaPembukaan = pembukaan.kuota;

export const rp = (n: number) => "Rp" + n.toLocaleString("id-ID");

export const paket = [
  { nama: "Hemat", untuk: "Untuk yang baru pertama punya website", pembukaan: 250_000, biasa: 350_000, tahunan: 150_000, daftar: ["1 halaman, tombol WhatsApp siap kirim", "Landing page atau portofolio", "Peta, jam buka, daftar layanan", "Alamat di bawah domain Herakles", "Revisi 1 kali"] },
  { nama: "Usaha", untuk: "Untuk bengkel, kafe, salon, dan toko", pembukaan: 550_000, biasa: 750_000, tahunan: 400_000, utama: true, daftar: ["Semua isi Hemat", "Domain sendiri, seperti namausahamu.com", "Daftar harga dan galeri foto", "Profil Google Maps dibereskan", "Revisi 2 kali"] },
  { nama: "Lengkap", untuk: "Untuk usaha dengan banyak layanan", pembukaan: 1_100_000, biasa: 1_500_000, tahunan: 600_000, daftar: ["Semua isi Usaha", "Company profile sampai 5 halaman", "Halaman sendiri untuk tiap layanan", "Semua teks kami yang tulis", "Revisi 2 kali"] },
];
export const rawat = 100_000;
// Tabel perbandingan di halaman Harga. true = ada, false = tidak ada.
export const banding: [string, ...(string | boolean)[]][] = [
  ["Tombol WhatsApp siap kirim", true, true, true],
  ["Peta, jam buka, daftar layanan", true, true, true],
  ["Daftar harga dan galeri foto", false, true, true],
  ["Alamat website", "Di bawah domain Herakles", "Domain sendiri", "Domain sendiri"],
  ["Profil Google Maps dibereskan", false, true, true],
  ["Jumlah halaman", "1", "1", "Sampai 5"],
  ["Semua teks kami yang tulis", false, false, true],
  ["Revisi", "1 kali", "2 kali", "2 kali"],
];

// Pesan pembuka di WhatsApp. Yang sudah diketahui terisi sendiri, sisanya dilengkapi calon klien.
export type Isian = { nama?: string; jenis?: string; template?: string; paket?: string };
export function pesan({ nama = "", jenis = "", template = "", paket = "" }: Isian = {}) {
  return [
    `Halo ${NAMA}, saya mau konsultasi gratis untuk website usaha saya.`,
    "",
    `*Nama usaha:* ${nama}`,
    `*Jenis usaha:* ${jenis}`,
    "*Kota:* ",
    "*Yang saya butuhkan:* (contoh: daftar harga, menu, peta, booking)",
    ...(template ? [`*Template yang saya suka:* ${template}`] : []),
    ...(paket ? [`*Paket yang saya lirik:* ${paket}`] : []),
    "*Ingin mulai:* ",
    "*Instagram atau Google Maps:* (kalau ada)",
    "",
    "Terima kasih, saya tunggu kabarnya.",
  ].join("\n");
}
export const tautanWA = (i?: Isian) => `https://wa.me/${WA}?text=${encodeURIComponent(pesan(i))}`;
