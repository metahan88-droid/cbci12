import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    base: './', // Ensures assets are loaded correctly on GitHub Pages
    plugins: [react()],
    define: {
      // Polyfill process.env.API_KEY for compatibility
      // Use empty string fallback to avoid "process is not defined" error if key is missing
      'process.env.API_KEY': JSON.stringify(env.API_KEY || env.VITE_API_KEY || ''),
    },
  };
});