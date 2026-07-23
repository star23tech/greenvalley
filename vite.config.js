import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative URLs work for project sites, user sites, and custom domains.
  base: './',
  plugins: [react()],
});
