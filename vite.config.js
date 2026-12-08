import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  // Relative asset URLs, so the build works from any path (e.g. GitHub Pages project sites
  // served at https://<user>.github.io/<repo>/).
  base: "./",
  plugins: [tailwindcss()],
  test: {
    environment: "happy-dom",
    environmentOptions: {
      happyDOM: {
        settings: {
          disableCSSFileLoading: true,
          handleDisabledFileLoadingAsSuccess: true
        }
      }
    }
  }
});
