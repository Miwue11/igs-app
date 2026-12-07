import { BuscadorCertificado } from '../producto/BuscadorCertificado.jsx';
import { Icono } from '../ui/Icono.jsx';
import { Losa } from './Losa.jsx';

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
        <Losa />
      </div>
    </section>
  );
}
