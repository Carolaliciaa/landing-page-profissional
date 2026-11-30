
function CardProjeto({ projeto }) {
  return (
    <div className="card-projeto">
      <img
        src={projeto.imagem}
        alt={projeto.alt}
      />

      <div className="card-projeto-conteudo">
        <h3>{projeto.nome}</h3>

        <p>{projeto.descricao}</p>

        <div className="tecnologias">
          {projeto.tecnologias.map((tecnologia) => (
            <span key={tecnologia}>
              {tecnologia}
            </span>
          ))}
        </div>

        <div className="links-projeto">
          <a
            href={projeto.github}
            target="_blank"
            rel="noreferrer"
          >
            Ver código no GitHub
          </a>

          {projeto.online && (
            <a
              href={projeto.online}
              target="_blank"
              rel="noreferrer"
            >
              Ver projeto online
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default CardProjeto;
