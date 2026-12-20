import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  base: '/Travel_agency/',
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        about: "about.html",
        destination: "destination.html",
        packages: "packages.html",
        contact: "contact.html",
      },
    },
  },
});
