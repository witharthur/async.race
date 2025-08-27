import { defineConfig, loadEnv, UserConfigExport } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig(({ mode }: { mode: string }) => {
  // Load env variables for the current mode (development/production/etc.)
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [react()],
    resolve: {
      alias: {
        "@containers": path.resolve(__dirname, "src/containers"),
        "@components": path.resolve(__dirname, "src/components"),
        "@hooks": path.resolve(__dirname, "src/hooks"),
        "@pages": path.resolve(__dirname, "src/pages"),
        "@assets": path.resolve(__dirname, "src/assets"),
        "@store": path.resolve(__dirname, "src/store"),
        "@utils": path.resolve(__dirname, "src/utils"),
        "@type": path.resolve(__dirname, "src/types"),
      },
    },
    server: {
      proxy: {
        "/garage-api": {
          target: env.VITE_API_URL, // <-- read from .env
          changeOrigin: true,
        },
      },
    },
  };
});
