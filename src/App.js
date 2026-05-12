import './App.css';
import Mensagem from './components/Mensagem';

function App() {
  return (
    <div className="container">
      <h1>Atividade de Componentes React</h1>

      <p>
        Esta aplicação demonstra a criação e reutilização de componentes
        utilizando React.
      </p>

      <Mensagem />
    </div>
  );
}

export default App;