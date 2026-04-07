import { defineConfig } from 'vite'
import babel from 'vite-plugin-babel';
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), babel({
    babelConfig: {
      plugins: ['babel-plugin-react-compiler'],
    },
  }), tailwindcss()],
})
