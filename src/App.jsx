
import Cabecalho from "./componentes/Cabecalho";
import Inicio from "./componentes/Inicio";
import Sobre from "./componentes/Sobre";
import Servicos from "./componentes/Servicos";
import Habilidades from "./componentes/Habilidades";
import Projetos from "./componentes/Projetos";
import Trajetoria from "./componentes/Trajetoria";
import Contato from "./componentes/Contato";
import Rodape from "./componentes/Rodape";

import "./App.css";

function App() {
  return (
    <>
      <Cabecalho />
      <main>
        <Inicio />
        <Sobre />
        <Servicos />
        <Habilidades />
        <Projetos />
        <Trajetoria />
        <Contato />
      </main>
      <Rodape />
    </>
  );
}

export default App;
