import { Enlace } from '../../enrutador/Enlace.jsx';
import { RUTAS } from '../../constantes/rutas.js';
import { LogoIGS } from './LogoIGS.jsx';

/** Logotipo que lleva al inicio. Con `titulo` añade un texto al lado (p. ej. en el panel interno). */
export function Logo({ titulo, subtitulo, pequeno }) {
  return (
    <Enlace href={RUTAS.INICIO} className="marca" aria-label={titulo ? undefined : 'IGS, Iberian Grading Services: ir al inicio'}>
      <LogoIGS alto={pequeno ? 40 : 56} titulo="IGS" />
      {titulo && <span className="marca-texto"><strong>{titulo}</strong>{subtitulo && <span>{subtitulo}</span>}</span>}
    </Enlace>
  );
}
