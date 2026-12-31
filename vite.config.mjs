import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig({
  // EAF rewrites external script types, so keep the module and styles inline.
  plugins: [vue(), tailwindcss(), viteSingleFile()],
  build: {
    target: 'chrome111',
    modulePreload: false,
  },
})
