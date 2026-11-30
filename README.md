# frantsiles.github.io

Página personal de **Francisco Torres Siles**: Tech Lead y arquitecto .NET / Azure.

**En vivo:** https://frantsiles.github.io/

Está hecha solo con mi UI kit accesible [`@frantsiles/components`](https://www.npmjs.com/package/@frantsiles/components),
igual que la [demo del kit](https://github.com/frantsiles/react-ui-kit-demo): sirve de
portafolio y de prueba real del kit. Lo que el kit no tenía está en [FALTANTES.md](FALTANTES.md).

- Español e inglés (`/` en español y `/en/` en inglés, cada una con su `hreflang`), tema claro y oscuro.
- Todo el texto vive en [`src/contenido.ts`](src/contenido.ts), en los dos idiomas.

## Desarrollo

Node 24.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tipa y compila en dist/
```

## Vista previa al compartir

`public/og.png` sale de [`tools/og.html`](tools/og.html). Para regenerarla con Chromium:

```bash
chromium --headless=new --hide-scrollbars --window-size=1200,630 --screenshot=public/og.png "file://$PWD/tools/og.html"
```

## CV en PDF

`public/cv/Francisco-Torres-Siles-CV-ES.pdf` y `-EN.pdf` salen de `src/contenido.ts` con [`tools/cv.ts`](tools/cv.ts) (Node 24, sin dependencias; el teléfono no se incluye). Si cambias el contenido, regenéralos y haz commit:

```bash
npm run cv   # usa CHROME=/ruta/a/chrome si no encuentra chrome-headless-shell
```

## Publicación

Cada push a `main` compila y publica en GitHub Pages
([`.github/workflows/pages.yml`](.github/workflows/pages.yml)). En el repo, *Settings → Pages →
Source* debe estar en **GitHub Actions**.

## Licencia

Código MIT. El contenido (textos sobre mi experiencia) es mío.
