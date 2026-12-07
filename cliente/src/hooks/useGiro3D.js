import { useCallback, useEffect, useRef, useState } from 'react';
import {
  anchoSombra, caraVisible, distancia, estaQuieto, frenar, giroBalanceo, giroPorArrastre,
  limitar, limitarZoom, PASO_ZOOM, posicionLuz, velocidadPorArrastre, voltear as mediaVuelta,
  INCLINACION_MAXIMA,
} from '../utilidades/giro3d.js';

const PASO_TECLADO = 15;
const GIRO_INICIAL = Object.freeze({ x: 0, y: 0 });

const prefiereMenosMovimiento = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

/**
 * Giro del visor 3D con ratón, dedo, teclado y pellizco.
 * El ángulo cambia hasta 60 veces por segundo, así que se escribe en variables CSS del slab
 * (sin pasar por el estado de React). React solo pinta lo que cambia de vez en cuando:
 * la cara visible (para los lectores de pantalla) y el zoom (para los botones).
 */
export function useGiro3D({ balanceo = false } = {}) {
  const refSlab = useRef(null);
  const refEscenario = useRef(null);
  const giro = useRef({ ...GIRO_INICIAL });
  const velocidad = useRef({ x: 0, y: 0 });
  const punteros = useRef(new Map());
  const pellizco = useRef(null);
  const animacion = useRef(0);
  const tocado = useRef(false);
  const [cara, setCara] = useState('frontal');
  const [zoom, setZoom] = useState(1);

  const pintar = useCallback(() => {
    const slab = refSlab.current;
    if (!slab) return;
    const { x, y } = giro.current;
    slab.style.setProperty('--giro-x', `${x}deg`);
    slab.style.setProperty('--giro-y', `${y}deg`);
    slab.style.setProperty('--luz', posicionLuz(giro.current).toFixed(3));
    slab.parentElement?.style.setProperty('--sombra', anchoSombra(y).toFixed(3));
    setCara(caraVisible(y));
  }, []);

  const pararAnimacion = useCallback(() => cancelAnimationFrame(animacion.current), []);

  /** Mueve el slab a un giro concreto con una transición CSS (voltear, restablecer, teclado). */
  const irA = useCallback((destino) => {
    pararAnimacion();
    tocado.current = true;
    refSlab.current?.classList.add('visor3d-slab--suave');
    giro.current = destino;
    pintar();
  }, [pararAnimacion, pintar]);

  const inercia = useCallback(() => {
    velocidad.current = frenar(velocidad.current);
    if (estaQuieto(velocidad.current)) return;
    giro.current = {
      x: limitar(giro.current.x + velocidad.current.x, -INCLINACION_MAXIMA, INCLINACION_MAXIMA),
      y: giro.current.y + velocidad.current.y,
    };
    pintar();
    animacion.current = requestAnimationFrame(inercia);
  }, [pintar]);

  // Balanceo en reposo hasta que alguien lo toca (nunca con «reducir movimiento»)
  useEffect(() => {
    pintar();
    if (!balanceo || prefiereMenosMovimiento()) return undefined;
    const inicio = performance.now();
    const paso = (ahora) => {
      if (tocado.current) return;
      giro.current = giroBalanceo(ahora - inicio);
      pintar();
      animacion.current = requestAnimationFrame(paso);
    };
    // Solo se balancea mientras se ve: fuera de pantalla no gasta fotogramas
    const observador = new IntersectionObserver(([entrada]) => {
      pararAnimacion();
      if (entrada.isIntersecting && !tocado.current) animacion.current = requestAnimationFrame(paso);
    });
    if (refEscenario.current) observador.observe(refEscenario.current);
    return () => { observador.disconnect(); pararAnimacion(); };
  }, [balanceo, pintar, pararAnimacion]);

  const alPulsar = useCallback((e) => {
    pararAnimacion();
    tocado.current = true;
    refSlab.current?.classList.remove('visor3d-slab--suave');
    e.currentTarget.setPointerCapture?.(e.pointerId);
    punteros.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    velocidad.current = { x: 0, y: 0 };
    if (punteros.current.size === 2) {
      const [a, b] = [...punteros.current.values()];
      pellizco.current = { distancia: distancia(a, b), zoom };
    }
  }, [pararAnimacion, zoom]);

  const alMover = useCallback((e) => {
    const anterior = punteros.current.get(e.pointerId);
    if (!anterior) return;
    const actual = { x: e.clientX, y: e.clientY };
    punteros.current.set(e.pointerId, actual);
    if (punteros.current.size === 2 && pellizco.current) {
      const [a, b] = [...punteros.current.values()];
      setZoom(limitarZoom(pellizco.current.zoom * (distancia(a, b) / pellizco.current.distancia)));
      return;
    }
    const dx = actual.x - anterior.x;
    const dy = actual.y - anterior.y;
    giro.current = giroPorArrastre(giro.current, dx, dy);
    velocidad.current = velocidadPorArrastre(dx, dy);
    pintar();
  }, [pintar]);

  const alSoltar = useCallback((e) => {
    punteros.current.delete(e.pointerId);
    if (punteros.current.size < 2) pellizco.current = null;
    if (punteros.current.size === 0 && !prefiereMenosMovimiento()) animacion.current = requestAnimationFrame(inercia);
  }, [inercia]);

  const voltear = useCallback(() => irA({ x: 0, y: mediaVuelta(giro.current.y) }), [irA]);
  const restablecer = useCallback(() => { irA({ ...GIRO_INICIAL }); setZoom(1); }, [irA]);
  const acercar = useCallback(() => setZoom((z) => limitarZoom(z + PASO_ZOOM)), []);
  const alejar = useCallback(() => setZoom((z) => limitarZoom(z - PASO_ZOOM)), []);

  const alTeclear = useCallback((e) => {
    const { x, y } = giro.current;
    const acciones = {
      ArrowLeft: () => irA({ x, y: y - PASO_TECLADO }),
      ArrowRight: () => irA({ x, y: y + PASO_TECLADO }),
      ArrowUp: () => irA({ x: limitar(x + PASO_TECLADO, -INCLINACION_MAXIMA, INCLINACION_MAXIMA), y }),
      ArrowDown: () => irA({ x: limitar(x - PASO_TECLADO, -INCLINACION_MAXIMA, INCLINACION_MAXIMA), y }),
      v: voltear, V: voltear, '+': acercar, '=': acercar, '-': alejar, 0: restablecer,
    };
    const accion = acciones[e.key];
    if (!accion) return;
    e.preventDefault();
    accion();
  }, [irA, voltear, acercar, alejar, restablecer]);

  // Pellizco del trackpad (llega como rueda con Ctrl): el listener no puede ser pasivo para evitar el zoom de la página
  useEffect(() => {
    const escenario = refEscenario.current;
    if (!escenario) return undefined;
    const alRodar = (e) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      setZoom((z) => limitarZoom(z - e.deltaY * 0.01));
    };
    escenario.addEventListener('wheel', alRodar, { passive: false });
    return () => escenario.removeEventListener('wheel', alRodar);
  }, []);

  return {
    refSlab, refEscenario, cara, zoom, voltear, acercar, alejar, restablecer,
    manejadores: {
      onPointerDown: alPulsar, onPointerMove: alMover, onPointerUp: alSoltar, onPointerCancel: alSoltar,
      onDoubleClick: voltear, onKeyDown: alTeclear,
    },
  };
}
