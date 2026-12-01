import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { isA2uiCustomElement } from './src/renderer/custom-elements';

export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          isCustomElement: isA2uiCustomElement,
        },
      },
    }),
  ],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
  },
});
