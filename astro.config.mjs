import { defineConfig } from 'astro/config';
import { SITE_URL } from './src/config/site.mjs';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
  vite: {
    server: {
      watch: {
        ignored: [
          '**/upload/**',
          '**/.gemini/**',
          '**/.android/**',
          '**/.gradle/**',
          '**/node_modules/**'
        ]
      }
    }
  }
});
