import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
	plugins: [react()],
	//to be used only at development
	// server: {
	// 	proxy: {
	// 		"/api": {
	// 			target: "http://localhost:4000",
	// 			changeOrigin: true,
	// 		},
	// 	},
	// },
});
