import { useId } from 'react';
import { useGiro3D } from '../../hooks/useGiro3D.js';
import { ZOOM_MAXIMO, ZOOM_MINIMO } from '../../utilidades/giro3d.js';
import { clases } from '../../utilidades/clases.js';
import { rutaImagen } from '../ui/Foto.jsx';
import { Icono } from '../ui/Icono.jsx';

const CANTOS = ['izquierda', 'derecha', 'arriba', 'abajo'];
const TEXTO_CARA = { frontal: 'Mostrando la parte delantera del slab', trasera: 'Mostrando la parte trasera del slab' };

/** Una cara del slab: la foto y, encima, un reflejo recortado con la forma de la propia foto. */
function CaraSlab({ lado, src, texto }) {
  const ruta = rutaImagen(src);
  return (
    <div className={`visor3d-cara visor3d-cara--${lado}`} style={{ '--mascara': `url("${ruta}")` }}>
      <img src={ruta} alt={texto} draggable="false" />
      <span className="visor3d-reflejo" aria-hidden="true" />
    </div>
  );
}

function BotonVisor({ icono, texto, ...props }) {
  return (
    <button type="button" className="visor3d-boton" aria-label={texto} title={texto} {...props}>
      <Icono nombre={icono} tamano={18} />
    </button>
  );
}

function ControlesVisor({ zoom, voltear, acercar, alejar, restablecer }) {
  return (
    <div className="visor3d-controles" role="toolbar" aria-label="Controles del visor 3D">
      <BotonVisor icono="voltear" texto="Dar la vuelta" onClick={voltear} />
      <BotonVisor icono="menos" texto="Alejar" onClick={alejar} disabled={zoom <= ZOOM_MINIMO} />
      <span className="visor3d-zoom-valor mono" aria-live="polite">{Math.round(zoom * 100)} %</span>
      <BotonVisor icono="mas" texto="Acercar" onClick={acercar} disabled={zoom >= ZOOM_MAXIMO} />
      <BotonVisor icono="centrar" texto="Restablecer la vista" onClick={restablecer} />
    </div>
  );
}

/**
 * Slab en 3D que se gira con el ratón o el dedo, se voltea con doble clic y se acerca con el pellizco o los botones.
 * Se usa en la portada (con balanceo en reposo) y en la ficha de cada producto gradeado.
 */
export function VisorSlab3D({ frontal, trasera, textoFrontal, textoTrasera, variante = 'ficha', balanceo = false }) {
  const idAyuda = useId();
  const { refSlab, refEscenario, cara, zoom, manejadores, ...acciones } = useGiro3D({ balanceo });

  return (
    <figure className={clases('visor3d', `visor3d--${variante}`)}>
      <div
        ref={refEscenario} className="visor3d-escenario" tabIndex={0} role="group"
        aria-roledescription="visor 3D" aria-label="Slab en 3D" aria-describedby={idAyuda} {...manejadores}
      >
        <div className="visor3d-zoom" style={{ '--zoom': zoom }}>
          <div ref={refSlab} className="visor3d-slab">
            <CaraSlab lado="frontal" src={frontal} texto={textoFrontal} />
            <CaraSlab lado="trasera" src={trasera} texto={textoTrasera} />
            {CANTOS.map((canto) => <span key={canto} className={`visor3d-canto visor3d-canto--${canto}`} aria-hidden="true" />)}
          </div>
          <span className="visor3d-sombra" aria-hidden="true" />
        </div>
      </div>
      <figcaption className="visor3d-pie">
        <span id={idAyuda} className="visor3d-ayuda">
          <span className="visor3d-ayuda-raton">Arrástralo para girarlo · doble clic para darle la vuelta</span>
          <span className="visor3d-ayuda-tactil">Desliza para girarlo · pellizca para acercarlo</span>
          <span className="solo-lectores">. Con el teclado: flechas para girar, V para dar la vuelta, + y − para el zoom, 0 para restablecer.</span>
        </span>
        <span className="solo-lectores" aria-live="polite">{TEXTO_CARA[cara]}</span>
        <ControlesVisor zoom={zoom} {...acciones} />
      </figcaption>
    </figure>
  );
}
