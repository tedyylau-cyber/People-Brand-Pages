import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const isAccountSite = repositoryName?.endsWith(".github.io");
const base = repositoryName && !isAccountSite ? `/${repositoryName}/` : "/";

export default defineConfig({
  base,
  plugins: [react()],
  build: {
    emptyOutDir: true,
    outDir: "dist-github",
  },
});
