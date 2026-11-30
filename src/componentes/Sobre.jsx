
import { sobreMim } from "../dados";

function Sobre() {
  return (
    <section id="sobre" className="secao">
      <h2 className="titulo">Sobre mim</h2>

      <div className="sobre-conteudo">
        <p>{sobreMim.descricao}</p>

        <p>
          <strong>Formação:</strong> {sobreMim.formacao}
        </p>

        <p>
          <strong>Cidade:</strong> {sobreMim.cidade}
        </p>

        <p>
          Meu objetivo é continuar desenvolvendo minhas
          habilidades na área de tecnologia.
        </p>
      </div>
    </section>
  );
}

export default Sobre;
