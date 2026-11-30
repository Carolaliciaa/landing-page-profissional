
import { trajetoria } from "../dados";

function Trajetoria() {
  return (
    <section id="trajetoria" className="secao">
      <h2 className="titulo">Minha trajetória</h2>

      <div className="linha-tempo">
        {trajetoria.map((etapa) => (
          <div className="etapa" key={etapa.id}>
            <span>{etapa.ano}</span>

            <h3>{etapa.titulo}</h3>

            <p>{etapa.descricao}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Trajetoria;
