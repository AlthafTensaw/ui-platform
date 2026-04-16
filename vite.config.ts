import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@platform": "/src/platform",
      "@store": "/src/app/store",
      "@components": "/src/components",
      "@hooks": "/src/hooks",
      "@services": "/src/services",
      "@utils": "/src/utils",
      "@styles": "/src/styles",
    },
  },
});
