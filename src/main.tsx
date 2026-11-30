import { LocaleProvider } from '@frantsiles/components';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { PreferenciasProvider, usePreferencias } from './preferencias';
// JetBrains Mono servida desde el propio sitio (sin pedir nada a terceros): solo los pesos de los títulos
import '@fontsource/jetbrains-mono/latin-600.css';
import '@fontsource/jetbrains-mono/latin-700.css';
import './index.css';

function Raiz() {
  const { idioma } = usePreferencias();
  return (
    <LocaleProvider locale={idioma}>
      <App />
    </LocaleProvider>
  );
}

const root = document.getElementById('root');
if (!root) throw new Error('Falta #root en index.html');

createRoot(root).render(
  <StrictMode>
    <PreferenciasProvider>
      <Raiz />
    </PreferenciasProvider>
  </StrictMode>,
);
