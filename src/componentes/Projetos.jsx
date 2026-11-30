
import { projetos } from "../dados";
import CardProjeto from "./CardProjeto";

function Projetos() {
  return (
    <section id="projetos" className="secao">
      <h2 className="titulo">Meus projetos</h2>

      <p className="subtitulo">
        Alguns trabalhos que desenvolvi durante minha formação.
      </p>

      <div className="grade-projetos">
        {projetos.map((projeto) => (
          <CardProjeto
            key={projeto.id}
            projeto={projeto}
          />
        ))}
      </div>
    </section>
  );
}

export default Projetos;
