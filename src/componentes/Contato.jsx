
import { contatos } from "../dados";

function Contato() {
  return (
    <section id="contato" className="secao contato">
      <h2 className="titulo">Vamos conversar?</h2>

      <p>
        Entre em contato comigo ou conheça meus projetos
        através dos meus perfis profissionais.
      </p>

      <div className="contatos-links">
        <a href={`mailto:${contatos.email}`}>
          E-mail
        </a>

        <a
          href={contatos.github}
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>

        {contatos.linkedin && (
          <a
            href={contatos.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        )}
      </div>
    </section>
  );
}

export default Contato;
