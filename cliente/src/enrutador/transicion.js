import { flushSync } from 'react-dom';

const prefiereMenosMovimiento = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Ejecuta un cambio de página con la View Transitions API si el navegador la tiene; si no, lo hace al momento. */
export function conTransicion(cambio) {
  if (!document.startViewTransition || prefiereMenosMovimiento()) {
    cambio();
    return;
  }
  document.startViewTransition(() => flushSync(cambio));
}
