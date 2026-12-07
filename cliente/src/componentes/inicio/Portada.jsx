import { BuscadorCertificado } from '../producto/BuscadorCertificado.jsx';
import { Icono } from '../ui/Icono.jsx';
import { VisorSlab3D } from '../visor3d/VisorSlab3D.jsx';

/** Slab de ejemplo de la portada: 10 PRISTINE por delante y el QR de verificación por detrás. */
const SLAB_EJEMPLO = Object.freeze({
  frontal: '/ejemplos/slab-frontal.webp',
  trasera: '/ejemplos/slab-trasera.webp',
});

/** Bloque principal de la página de inicio. */
export function Portada({ alBuscar }) {
  return (
    <section className="portada">
      <div className="contenedor">
        <div className="portada-contenido">
          <h1>Certificamos el estado real de tus coleccionables</h1>
          <p className="portada-texto">
            Envíanos tus cartas y productos, los evaluamos, los encapsulamos y publicamos su ficha.
            Cualquiera puede verificarla con su ID para comprar y vender con seguridad.
          </p>
          <BuscadorCertificado variante="portada" alBuscar={alBuscar} />
          <p className="portada-garantia"><Icono nombre="reloj" tamano={18} /> Plazo garantizado de 14 días</p>
        </div>
        <div className="portada-visual">
          <VisorSlab3D
            variante="portada" balanceo frontal={SLAB_EJEMPLO.frontal} trasera={SLAB_EJEMPLO.trasera}
            textoFrontal="Slab de IGS por delante: Marshadow & Machamp GX, Double Blaze 2019, grado 10 PRISTINE"
            textoTrasera="Slab de IGS por detrás, con el código QR que abre la ficha del certificado"
          />
        </div>
      </div>
    </section>
  );
}
