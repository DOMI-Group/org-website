import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.domi.or.id',
  output: 'static',
  vite: {
    build: {
      cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'],
    },
  },
});
