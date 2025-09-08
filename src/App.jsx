import { useState } from 'react';
import Login from './components/Login';
import GanadoresList from './components/GanadoresList';
import './styles/main.css';

function App() {
  const [participante, setParticipante] = useState(null);

  const handleLoginSuccess = (participanteData) => {
    setParticipante(participanteData);
  };

  const handleLogout = () => {
    setParticipante(null);
  };

  return (
    <div className="App">
      {participante ? (
        <GanadoresList 
          participante={participante} 
          onLogout={handleLogout}
        />
      ) : (
        <Login onLoginSuccess={handleLoginSuccess} />
      )}
    </div>
  );
}

export default App;
