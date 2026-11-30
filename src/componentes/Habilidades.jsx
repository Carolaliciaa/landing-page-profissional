
import { habilidades } from "../dados";

function Habilidades() {
  return (
    <section id="habilidades" className="secao">
      <h2 className="titulo">Minhas habilidades</h2>

      <div className="grade">
        {habilidades.map((grupo) => (
          <div className="card" key={grupo.id}>
            <h3>{grupo.grupo}</h3>

            <ul>
              {grupo.itens.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Habilidades;
