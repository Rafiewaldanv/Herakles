import { defineConfig } from "astro/config";
import { loadEnv } from "vite";
const env = loadEnv("production", process.cwd(), "PUBLIC_");
export default defineConfig({
  site: env.PUBLIC_URL || undefined,
  build: { format: "directory" },
  // Pemadat CSS bawaan menggabungkan animation-timeline ke animation, lalu Chrome membuang seluruh animasinya.
  vite: { build: { cssMinify: false } },
  devToolbar: { enabled: false },
});
