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

function idiomaInicial(): Idioma {
  // ?lang=en permite compartir el enlace directo a la versión en inglés
  const param = new URLSearchParams(window.location.search).get('lang');
  if (param === 'es' || param === 'en') return param;
  const guardado = leer('portafolio:idioma');
  if (guardado === 'es' || guardado === 'en') return guardado;
  return navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en';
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
  }, [idioma]);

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
