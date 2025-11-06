import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/gothic_literature_world_map/',
  server: {
    port: 3003,
    open: true
  }
});
