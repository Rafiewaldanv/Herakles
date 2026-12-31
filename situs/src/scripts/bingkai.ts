// Menskalakan iframe selebar data-w px supaya pas di wadahnya, dan mengirim nama usaha ke dalamnya.
const ukur = (el: HTMLElement) => {
  const w = Number(el.dataset.w), s = el.clientWidth / w;
  if (!s) return;
  el.style.setProperty("--w", w + "px");
  el.style.setProperty("--s", String(s));
  el.style.setProperty("--h", el.clientHeight / s + "px");
};
export function siapkan(el: HTMLElement) { ukur(el); new ResizeObserver(() => ukur(el)).observe(el); }
export function kirimNama(f: HTMLIFrameElement | null, nama: string) {
  f?.contentWindow?.postMessage({ nama }, location.origin);
}
export const alamat = (slug: string, nama: string) =>
  `/contoh/${slug}/?bingkai=1${nama ? "#nama=" + encodeURIComponent(nama) : ""}`;
