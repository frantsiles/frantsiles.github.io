# Lo que le faltó al UI kit

Este portafolio usa solo los paquetes publicados de `@frantsiles/*`. Lo que el kit no
tenía se resolvió aquí con una alternativa; cada punto es candidato para la hoja de ruta
del kit (`docs/ROADMAP.md`).

| Falta | Alternativa usada aquí | Propuesta para el kit |
| --- | --- | --- |
| Botón que navega (`<a>` con aspecto de `Button`) | `botonEnlace()` en `src/App.tsx` copia las clases de `Button` | `LinkButton`, o `Button` con `href` que renderice `<a>` (un enlace no debe ser `<button>`) |
| Íconos de marcas (GitHub, LinkedIn) | Texto + `IconExternalLink` | Lucide ya no trae marcas: decidir en un ADR si se agregan desde Simple Icons o se dejan fuera |
| Sección de página con título y fondo alterno | Componente local `Seccion` | Evaluar un `Section` en layout (id enlazable, `aria-labelledby`, fondo `muted`) |
| Navegación por anclas con sección actual | Hook local `useSeccionActiva` (IntersectionObserver) + `current` de `NavBarLink` | Hook o prop en `NavBar` para secciones; en ese caso `aria-current` debería ser `location`, no `page` |
