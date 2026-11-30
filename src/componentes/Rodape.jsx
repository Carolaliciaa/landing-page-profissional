
import { sobreMim } from "../dados";

function Rodape() {
  return (
    <footer className="rodape">
      <p>
        {sobreMim.nome} | {sobreMim.cidade}
      </p>

      <p>© 2026 - Todos os direitos reservados.</p>
    </footer>
  );
}

export default Rodape;
