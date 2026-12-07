import { PASOS_PROCESO } from '../../constantes/contenido.js';

export function PasosProceso() {
  return (
    <section className="seccion" aria-labelledby="titulo-pasos">
      <div className="contenedor">
        <h2 className="seccion-titulo" id="titulo-pasos">Cómo funciona</h2>
        <ol className="pasos">
          {PASOS_PROCESO.map((paso) => (
            <li className="paso" key={paso.numero}>
              <span className="paso-numero" aria-hidden="true">{paso.numero}</span>
              <h3>{paso.titulo}</h3>
              <p className="apagado">{paso.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
