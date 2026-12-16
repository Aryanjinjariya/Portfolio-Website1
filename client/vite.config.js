import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
	plugins: [
		tailwindcss(),
		react({
			babel: {
				plugins: [['babel-plugin-react-compiler']]
			}
		})
	],

	build: {
		rollupOptions: {
			output: {
				manualChunks: {
					react: ['react', 'react-dom', 'react-router-dom'],
					animation: ['framer-motion'],
					icons: ['lucide-react', 'react-icons'],
					utilities: ['axios']
				}
			}
		}
	}
})
	