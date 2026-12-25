import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// "./" keeps asset paths relative, so the build works on a
// github.io project page (https://<user>.github.io/<repo>/).
export default defineConfig({
  base: "./",
  plugins: [react()],
});
