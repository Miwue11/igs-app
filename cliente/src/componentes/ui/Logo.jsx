import { Enlace } from '../../enrutador/Enlace.jsx';
import { RUTAS } from '../../constantes/rutas.js';
import { LogoIGS } from './LogoIGS.jsx';

export function Logo({ titulo, subtitulo, pequeno }) {
  return (
    <Enlace href={RUTAS.INICIO} className="marca" aria-label={titulo ? undefined : 'IGS, Iberian Grading Services: ir al inicio'}>
      <LogoIGS alto={pequeno ? 40 : 56} titulo="IGS" />
      {titulo && <span className="marca-texto"><strong>{titulo}</strong>{subtitulo && <span>{subtitulo}</span>}</span>}
    </Enlace>
  );
}
