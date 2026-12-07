/** Cálculos del visor 3D del slab. Funciones puras: reciben números y devuelven números. */

export const INCLINACION_MAXIMA = 32;
export const ZOOM_MINIMO = 1;
export const ZOOM_MAXIMO = 2.4;
export const PASO_ZOOM = 0.35;
const SENSIBILIDAD = 0.45;
const ROZAMIENTO = 0.94;
const VELOCIDAD_MINIMA = 0.05;

export const limitar = (valor, minimo, maximo) => Math.min(Math.max(valor, minimo), maximo);

export const limitarZoom = (zoom) => limitar(zoom, ZOOM_MINIMO, ZOOM_MAXIMO);

/** Convierte un desplazamiento del puntero (px) en grados: horizontal gira, vertical inclina. */
export const giroPorArrastre = (giro, dx, dy) => ({
  x: limitar(giro.x - dy * SENSIBILIDAD, -INCLINACION_MAXIMA, INCLINACION_MAXIMA),
  y: giro.y + dx * SENSIBILIDAD,
});

/** Velocidad en grados por fotograma a partir del último movimiento. */
export const velocidadPorArrastre = (dx, dy) => ({ x: -dy * SENSIBILIDAD, y: dx * SENSIBILIDAD });

/** Un fotograma de inercia: la velocidad se frena poco a poco. */
export const frenar = (velocidad) => ({ x: velocidad.x * ROZAMIENTO, y: velocidad.y * ROZAMIENTO });

export const estaQuieto = (velocidad) => Math.abs(velocidad.x) < VELOCIDAD_MINIMA && Math.abs(velocidad.y) < VELOCIDAD_MINIMA;

/** Ángulo (múltiplo de 180) de la cara que está más de frente. */
export const caraMasCercana = (y) => Math.round(y / 180) * 180;

/** Da media vuelta desde la cara que se ve ahora. */
export const voltear = (y) => caraMasCercana(y) + 180;

/** Qué cara mira al usuario con un giro dado. */
export const caraVisible = (y) => (Math.abs(caraMasCercana(y) / 180) % 2 === 0 ? 'frontal' : 'trasera');

/** Posición del reflejo (-1 a 1) según el giro: la luz se desliza por el plástico al girarlo. */
export const posicionLuz = (giro) => Math.sin((giro.y * Math.PI) / 180) * 0.8 + giro.x / 90;

/** Ancho relativo de la sombra en el suelo: más estrecha cuando el slab se ve de canto. */
export const anchoSombra = (y) => 0.35 + 0.65 * Math.abs(Math.cos((y * Math.PI) / 180));

/** Balanceo suave en reposo, para invitar a girarlo (t en milisegundos). */
export const giroBalanceo = (t) => ({ x: Math.sin(t / 2300) * 6, y: Math.sin(t / 1800) * 22 });

/** Distancia entre dos punteros (para el gesto de pellizcar). */
export const distancia = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
