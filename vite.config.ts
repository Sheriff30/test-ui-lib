import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@api": path.resolve(__dirname, "./src/api"),
      "@components": path.resolve(__dirname, "./src/components"),
      "@hooks": path.resolve(__dirname, "./src/lib/hooks"),
      "@contexts": path.resolve(__dirname, "./src/lib/contexts"),
      "@constants": path.resolve(__dirname, "./src/lib/constants"),
      "@utils": path.resolve(__dirname, "./src/lib/utils"),
      "@hoc": path.resolve(__dirname, "./src/lib/hoc"),
      "@app-types": path.resolve(__dirname, "./src/types"),
      "@routes": path.resolve(__dirname, "./src/routes"),
      "@pages": path.resolve(__dirname, "./src/pages"),
      "@views": path.resolve(__dirname, "./src/views"),
      "@layouts": path.resolve(__dirname, "./src/layouts"),
      "@validations": path.resolve(__dirname, "./src/validations"),
      "@locales": path.resolve(__dirname, "./src/locales"),
      "@assets": path.resolve(__dirname, "./src/assets"),
      "@app-config": path.resolve(__dirname, "./src/app-config"),
    },
  },
})
