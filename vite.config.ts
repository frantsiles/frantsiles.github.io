import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { contenido } from './src/contenido';

const SITIO = 'https://frantsiles.github.io';

/**
 * Publica la versión en inglés en /en/ con su propio <head> (idioma, título,
 * descripción, canonical y Open Graph), para que buscadores y vistas previas de
 * enlaces la traten como una página aparte. Se genera desde el index.html ya
 * compilado: el cuerpo es el mismo y la app elige el idioma por la ruta.
 */
function paginaEnIngles(): Plugin {
  return {
    name: 'pagina-en-ingles',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const index = bundle['index.html'];
      if (index?.type !== 'asset') throw new Error('No se encontró index.html en el build');
      const escapar = (texto: string) => texto.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
      const titulo = escapar(contenido.en.meta.titulo);
      const descripcion = escapar(contenido.en.meta.descripcion);
      const cambios: [RegExp, string][] = [
        [/<html lang="es"/, '<html lang="en"'],
        [/<title>[^<]*<\/title>/, `<title>${titulo}</title>`],
        [/(name="description"\s+content=")[^"]*/, `$1${descripcion}`],
        [/(property="og:title" content=")[^"]*/, `$1${titulo}`],
        [/(property="og:description"\s+content=")[^"]*/, `$1${descripcion}`],
        [/(property="og:image:alt" content=")[^"]*/, `$1${titulo}`],
        [/(property="og:url" content=")[^"]*/, `$1${SITIO}/en/`],
        [/(rel="canonical" href=")[^"]*/, `$1${SITIO}/en/`],
        [/(property="og:locale" content=")[^"]*/, '$1en_US'],
        [/(property="og:locale:alternate" content=")[^"]*/, '$1es_CR'],
      ];
      let html = String(index.source);
      for (const [patron, reemplazo] of cambios) {
        if (!patron.test(html)) throw new Error(`index.html ya no tiene ${patron}: actualiza paginaEnIngles`);
        html = html.replace(patron, reemplazo);
      }
      this.emitFile({ type: 'asset', fileName: 'en/index.html', source: html });
    },
  };
}

export default defineConfig({
  // Repo <usuario>.github.io: se sirve en la raíz del dominio.
  base: '/',
  plugins: [react(), tailwindcss(), paginaEnIngles()],
});
