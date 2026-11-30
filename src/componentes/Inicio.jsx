
import { sobreMim } from "../dados";

function Inicio() {
  return (
    <section id="inicio" className="inicio">
      <div className="inicio-texto">
        <p className="destaque">OLÁ! SEJA BEM-VINDO(A)</p>

        <h1>
          Eu sou <span>{sobreMim.nome}</span>
        </h1>

        <h2>{sobreMim.profissao}</h2>

        <p>
          Tenho interesse em tecnologia e desenvolvimento web.
          Estou sempre buscando aprender coisas novas e colocar
          meus conhecimentos em prática através de projetos.
        </p>

        <div className="botoes">
          <a href="#projetos" className="botao">
            Ver meus projetos
          </a>

          <a href="#contato" className="botao botao-secundario">
            Entrar em contato
          </a>
        </div>
      </div>
    </section>
  );
}

export default Inicio;
