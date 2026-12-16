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
		target: 'es2020',
		cssCodeSplit: true,
		rollupOptions: {
			output: {
				manualChunks(id) {
					if (!id.includes('node_modules')) return

					if (
						id.includes('/react/') ||
						id.includes('/react-dom/') ||
						id.includes('/react-router/')
					) {
						return 'react-vendor'
					}

					if (id.includes('/framer-motion/')) {
						return 'animation'
					}

					if (id.includes('/lucide-react/') || id.includes('/react-icons/')) {
						return 'icons'
					}

					if (id.includes('/axios/')) {
						return 'utilities'
					}
				}
			}
		}
	}
})
