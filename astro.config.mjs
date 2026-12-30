import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL || 'https://residentsguidetohove.uk',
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
