import type { APIRoute } from "astro";
import { daftarProduk, template } from "../data/template";
// Peta situs butuh alamat lengkap, jadi baru dibuat setelah PUBLIC_URL diisi.
export const getStaticPaths = () => (import.meta.env.SITE ? [{ params: { peta: "sitemap" } }] : []);
export const GET: APIRoute = ({ site }) => {
  const jalur = ["/", "/produk/", ...daftarProduk.map(([, x]) => `/produk/${x.url}/`), ...template.map((t) => `/template/${t.slug}/`), "/cara-kerja/", "/harga/", "/tentang/", "/privasi/", "/kredit/"];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${jalur.map((j) => `<url><loc>${new URL(j, site)}</loc></url>`).join("")}</urlset>`, { headers: { "Content-Type": "application/xml" } });
};
