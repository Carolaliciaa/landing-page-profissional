
import { servicos } from "../dados";

function Servicos() {
  return (
    <section id="servicos" className="secao">
      <h2 className="titulo">Serviços</h2>

      <p className="subtitulo">
        Algumas áreas em que posso atuar.
      </p>

      <div className="grade">
        {servicos.map((servico) => (
          <div className="card" key={servico.id}>
            <h3>{servico.nome}</h3>
            <p>{servico.descricao}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Servicos;
