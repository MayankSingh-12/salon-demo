import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { sites } from "./build/sites-vite-plugin";

export default defineConfig({
    plugins: [react(), sites()],
    // Relative asset paths keep this build portable for GitHub Pages project sites.
    base: "./",
});
