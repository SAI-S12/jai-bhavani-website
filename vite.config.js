import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Separate app: runs on its own port so it never clashes with erp-ui (4040).
export default defineConfig({
  plugins: [react()],
  server: { port: 4050 },
});
