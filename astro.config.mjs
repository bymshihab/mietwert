import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://mietwert.netlify.app',
  vite: { plugins: [tailwindcss()] },
});
