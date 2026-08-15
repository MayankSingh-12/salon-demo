import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [react()],
    // Relative asset paths keep this build portable for GitHub Pages project sites.
    base: "./",
});
