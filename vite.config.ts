import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { enquiryApi } from './server/vite-plugin.ts'

export default defineConfig(({mode}) => ({
  plugins: [react(), tailwindcss(), enquiryApi({...loadEnv(mode,process.cwd(),''),...process.env} as Record<string,string>)],
}))
