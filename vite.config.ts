import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        realEstate: resolve(import.meta.dirname, 'real-estate.html'),
        mortgage: resolve(import.meta.dirname, 'mortgage.html'),
        notary: resolve(import.meta.dirname, 'notary.html'),
        taxPrep: resolve(import.meta.dirname, 'tax-prep.html'),
        about: resolve(import.meta.dirname, 'about.html'),
        contact: resolve(import.meta.dirname, 'contact.html'),
      },
    },
  },
});
