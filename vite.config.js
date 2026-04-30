import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        step01: resolve(__dirname, 'steps/step-01/index.html'),
        step02: resolve(__dirname, 'steps/step-02/index.html'),
        step03: resolve(__dirname, 'steps/step-03/index.html'),
        step04: resolve(__dirname, 'steps/step-04/index.html'),
        step05: resolve(__dirname, 'steps/step-05/index.html'),
        step06: resolve(__dirname, 'steps/step-06/index.html')
      }
    }
  }
});
