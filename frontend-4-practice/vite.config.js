// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import apiMiddleware from "./server/server.js";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "mock-api",
      configureServer(server) {
        server.middlewares.use(apiMiddleware);
      },
    },
  ],
});