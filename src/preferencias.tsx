import { createContext, use, useEffect, useState, type ReactNode } from 'react';
import type { Idioma } from './contenido';

export type Tema = 'light' | 'dark';

interface Preferencias {
  tema: Tema;
  idioma: Idioma;
  setTema: (tema: Tema) => void;
  setIdioma: (idioma: Idioma) => void;
}

const PreferenciasContext = createContext<Preferencias | null>(null);

function leer(clave: string): string | null {
  try {
    return localStorage.getItem(clave);
  } catch {
    return null;
  }
}

function guardar(clave: string, valor: string) {
  try {
    localStorage.setItem(clave, valor);
  } catch {
    // Sin almacenamiento (modo privado): la preferencia dura hasta recargar
  }
}

/** Cada idioma tiene su URL: / en español y /en/ en inglés. */
export const rutas: Record<Idioma, string> = { es: '/', en: '/en/' };

function idiomaDeLaRuta(): Idioma {
  return /^\/en(\/|$)/.test(window.location.pathname) ? 'en' : 'es';
}

function idiomaInicial(): Idioma {
  // Enlaces viejos con ?lang=en: se pasan a la ruta nueva sin recargar
  const param = new URLSearchParams(window.location.search).get('lang');
  if (param === 'es' || param === 'en') {
    window.history.replaceState(null, '', rutas[param] + window.location.hash);
    return param;
  }
  // Quien ya eligió inglés antes vuelve a /en/. Sin preferencia guardada (como un
  // buscador) la URL manda, para que / siempre sea la página en español.
  if (idiomaDeLaRuta() === 'es' && leer('portafolio:idioma') === 'en') {
    window.history.replaceState(null, '', rutas.en + window.location.hash);
    return 'en';
  }
  return idiomaDeLaRuta();
}

function temaInicial(): Tema {
  // index.html ya puso data-theme antes de pintar; aquí solo se lee
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

/** Tema e idioma de la página, recordados en el navegador. */
export function PreferenciasProvider({ children }: { children: ReactNode }) {
  const [tema, setTema] = useState<Tema>(temaInicial);
  const [idioma, setIdioma] = useState<Idioma>(idiomaInicial);

  useEffect(() => {
    // El kit lee el tema de data-theme en <html> (sin atributo = claro)
    const root = document.documentElement;
    if (tema === 'light') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', tema);
  }, [tema]);

  useEffect(() => {
    document.documentElement.lang = idioma;
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', new URL(rutas[idioma], window.location.origin).href);
  }, [idioma]);

  useEffect(() => {
    // Atrás y adelante del navegador cambian de idioma
    const alNavegar = () => setIdioma(idiomaDeLaRuta());
    window.addEventListener('popstate', alNavegar);
    return () => window.removeEventListener('popstate', alNavegar);
  }, []);

  return (
    <PreferenciasContext
      value={{
        tema,
        idioma,
        setTema: (nuevo) => {
          setTema(nuevo);
          guardar('portafolio:tema', nuevo);
        },
        setIdioma: (nuevo) => {
          setIdioma(nuevo);
          guardar('portafolio:idioma', nuevo);
          if (window.location.pathname !== rutas[nuevo]) {
            window.history.pushState(null, '', rutas[nuevo] + window.location.hash);
          }
        },
      }}
    >
      {children}
    </PreferenciasContext>
  );
}

export function usePreferencias(): Preferencias {
  const contexto = use(PreferenciasContext);
  if (!contexto) throw new Error('usePreferencias va dentro de PreferenciasProvider');
  return contexto;
}
