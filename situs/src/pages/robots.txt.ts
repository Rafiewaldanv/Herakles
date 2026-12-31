import type { APIRoute } from "astro";
// Contoh template tidak dilarang di sini: Google harus bisa membukanya untuk membaca tanda noindex.
export const GET: APIRoute = ({ site }) => new Response(`User-agent: *\nAllow: /\n${site ? `Sitemap: ${new URL("/sitemap.xml", site)}\n` : ""}`);
