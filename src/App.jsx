import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import GanadoresList from './components/GanadoresList';
import Conocenos from './components/Conocenos';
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
    <Router>
      <div className="App">
        <Routes>
          <Route path="/conocenos" element={<Conocenos />} />
          <Route path="/" element={
            participante ? (
              <GanadoresList 
                participante={participante} 
                onLogout={handleLogout}
              />
            ) : (
              <Login onLoginSuccess={handleLoginSuccess} />
            )
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
