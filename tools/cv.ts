/**
 * Genera el CV en PDF (español e inglés) desde src/contenido.ts, para que diga
 * lo mismo que el sitio. No incluye el teléfono a propósito.
 *
 *   npm run cv
 *
 * Usa Chrome sin interfaz para imprimir. Toma la ruta de CHROME o busca
 * chrome-headless-shell de Playwright en ~/.cache/ms-playwright.
 * Escribe public/cv/Francisco-Torres-Siles-CV-ES.pdf y -EN.pdf: revísalos y haz commit.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { contenido, enlaces, type Contenido, type Idioma } from '../src/contenido.ts';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const salida = join(raiz, 'public', 'cv');

const etiquetas: Record<Idioma, { perfil: string; logros: string; sitio: string; certificado: string }> = {
  es: { perfil: 'Perfil', logros: 'Logros destacados', sitio: 'https://frantsiles.github.io/', certificado: 'certificado' },
  en: { perfil: 'Profile', logros: 'Selected achievements', sitio: 'https://frantsiles.github.io/en/', certificado: 'certificate' },
};

export const archivoCv = (idioma: Idioma) => `Francisco-Torres-Siles-CV-${idioma.toUpperCase()}.pdf`;

function e(texto: string): string {
  return texto.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const sinProtocolo = (url: string) => url.replace(/^(https?:\/\/|mailto:)(www\.)?/, '').replace(/\/$/, '');

function html(t: Contenido, idioma: Idioma): string {
  const l = etiquetas[idioma];
  const contacto = [enlaces.correo, enlaces.linkedin, enlaces.github, l.sitio]
    .map((href) => `<a href="${e(href)}">${e(sinProtocolo(href))}</a>`)
    .join(' · ');

  const experiencia = t.experiencia.items
    .map((p) => {
      const [unico] = p.roles;
      if (p.roles.length === 1 && unico) {
        return `<div class="item">
  <div class="fila"><h3>${e(unico.cargo)} · <span class="empresa">${e(p.empresa)}</span></h3><span class="fecha">${e(unico.periodo)}</span></div>
  <p>${e(unico.resumen)}</p>
</div>`;
      }
      const roles = p.roles
        .map(
          (r) => `<div class="rol">
    <div class="fila"><h4>${e(r.cargo)}</h4><span class="fecha">${e(r.periodo)}</span></div>
    <p>${e(r.resumen)}</p>
  </div>`,
        )
        .join('\n');
      return `<div class="item">
  <div class="fila"><h3 class="empresa">${e(p.empresa)}</h3><span class="fecha">${e(p.periodo)}</span></div>
  ${roles}
</div>`;
    })
    .join('\n');

  const ofrezco = t.ofrezco.items.map((o) => `<li><strong>${e(o.titulo)}:</strong> ${e(o.texto)}</li>`).join('\n');

  const logros = t.casos.items
    .map((c) => `<li><strong>${e(c.titulo)}</strong> <span class="suave">(${e(c.cliente)})</span>. ${e(c.resultado)}</li>`)
    .join('\n');

  const propios = t.propios.items
    .map((p) => {
      const enlace = p.enlaces[0];
      const ref = enlace ? ` <a href="${e(enlace.href)}">${e(sinProtocolo(enlace.href))}</a>` : '';
      return `<li><strong>${e(p.titulo)}</strong>. ${e(p.descripcion)}${ref}</li>`;
    })
    .join('\n');

  const stack = t.stack.grupos.map((g) => `<li><strong>${e(g.titulo)}:</strong> ${e(g.items.join(', '))}</li>`).join('\n');

  const estudios = t.formacion.estudios
    .map((s) => `<li><strong>${e(s.titulo)}</strong>, ${e(s.lugar)} <span class="fecha">${e(s.periodo)}</span></li>`)
    .join('\n');

  return `<!doctype html>
<html lang="${idioma}">
<head>
<meta charset="utf-8">
<title>${e(t.hero.nombre)} · CV</title>
<style>
  @page { size: Letter; margin: 12mm 15mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font: 9.5pt/1.38 "Inter", "Helvetica Neue", Arial, sans-serif; color: #1f2937; }
  a { color: #0e7490; text-decoration: none; }
  h1 { font-size: 20pt; line-height: 1.1; margin: 0; color: #111827; letter-spacing: -0.01em; }
  .rol-titular { font-size: 11.5pt; color: #0e7490; font-weight: 600; margin: 2pt 0 4pt; }
  .contacto { font-size: 9pt; color: #4b5563; }
  h2 { font-size: 10.5pt; text-transform: uppercase; letter-spacing: 0.06em; color: #0e7490; margin: 9pt 0 3pt; padding-bottom: 2pt; border-bottom: 0.75pt solid #d1d5db; break-after: avoid; }
  h3, h4 { margin: 0; font-size: 10pt; }
  h4 { font-weight: 600; }
  p { margin: 1pt 0 0; }
  ul { margin: 0; padding-inline-start: 13pt; }
  li { margin: 0 0 2.5pt; }
  .junto { break-inside: avoid; }
  .item { margin: 0 0 6pt; break-inside: avoid; }
  .rol { margin: 3pt 0 0 9pt; padding-inline-start: 7pt; border-inline-start: 1.5pt solid #e5e7eb; }
  .fila { display: flex; justify-content: space-between; gap: 10pt; align-items: baseline; }
  .fecha { white-space: nowrap; color: #6b7280; font-size: 9pt; }
  .empresa { color: #111827; }
  .suave { color: #4b5563; }
</style>
</head>
<body>
<header>
  <h1>${e(t.hero.nombre)}</h1>
  <p class="rol-titular">${e(t.hero.rol)}</p>
  <p class="contacto">${e(t.hero.ubicacion)} · ${e(t.hero.disponible)}</p>
  <p class="contacto">${contacto}</p>
</header>

<h2>${e(l.perfil)}</h2>
<p>${e(t.hero.resumen)}</p>

<h2>${e(t.ofrezco.titulo)}</h2>
<ul>${ofrezco}</ul>

<h2>${e(l.logros)}</h2>
<ul>${logros}</ul>

<h2>${e(t.experiencia.titulo)}</h2>
${experiencia}

<section class="junto">
<h2>${e(t.stack.titulo)}</h2>
<ul>${stack}</ul>
</section>

<h2>${e(t.propios.titulo)}</h2>
<ul>${propios}</ul>

<h2>${e(t.formacion.titulo)}</h2>
<ul>${estudios}</ul>

<h2>${e(t.formacion.certificacionesTitulo)}</h2>
<p>${e(t.formacion.certificaciones.join(' · '))}</p>

<h2>${e(t.formacion.idiomasTitulo)}</h2>
<p>${e(t.formacion.idiomas)} (<a href="${e(enlaces.efset)}">${e(l.certificado)}</a>)</p>
</body>
</html>`;
}

function buscarChrome(): string {
  if (process.env.CHROME) return process.env.CHROME;
  const base = join(homedir(), '.cache', 'ms-playwright');
  if (existsSync(base)) {
    for (const dir of readdirSync(base).filter((d) => d.startsWith('chromium_headless_shell')).sort().reverse()) {
      for (const sub of readdirSync(join(base, dir))) {
        const ruta = join(base, dir, sub, 'chrome-headless-shell');
        if (existsSync(ruta)) return ruta;
      }
    }
  }
  throw new Error('No encontré Chrome. Indica la ruta con CHROME=/ruta/a/chrome npm run cv');
}

const chrome = buscarChrome();
const temporal = mkdtempSync(join(tmpdir(), 'cv-'));
mkdirSync(salida, { recursive: true });
try {
  for (const idioma of ['es', 'en'] as const) {
    const pagina = join(temporal, `cv-${idioma}.html`);
    writeFileSync(pagina, html(contenido[idioma], idioma));
    const pdf = join(salida, archivoCv(idioma));
    execFileSync(chrome, ['--headless', '--no-pdf-header-footer', `--print-to-pdf=${pdf}`, pathToFileURL(pagina).href], {
      stdio: 'ignore',
    });
    console.log(`✓ ${pdf}`);
  }
} finally {
  rmSync(temporal, { recursive: true, force: true });
}
