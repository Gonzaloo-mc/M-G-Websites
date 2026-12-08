// @ts-check
import { defineConfig } from 'astro/config';

// Sitio 100 % estático: el resultado de `npm run build` (carpeta dist/)
// es HTML, CSS y JS que funciona en cualquier alojamiento.
// `site` queda pendiente hasta tener dominio definitivo.
export default defineConfig({
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
