import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import eslint from 'vite-plugin-eslint';
import tsconfigPaths from 'vite-tsconfig-paths';
import * as path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  base: '',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      'rc-util': path.resolve(__dirname, './node_modules/rc-util/lib'),
    },
  },
  optimizeDeps: {
    include: ['rc-util'],
  },
  plugins: [eslint({ cache: false, useEslintrc: true }), react(), tsconfigPaths()],
  assetsInclude: ['**/*.md'],
});
