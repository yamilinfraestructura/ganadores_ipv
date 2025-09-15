import { useState } from 'react';
import { verificarDNI } from '../services/authService';
import { formatDNIWithDots, cleanDNI, validateDNI } from '../utils/dniUtils';
import { attemptLimitService } from '../services/attemptLimitService';
import logoIPV from '../assets/logo_ipv.png';
import './Login.css';

const Login = ({ onLoginSuccess }) => {
  const [dni, setDni] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [attemptStats, setAttemptStats] = useState(attemptLimitService.getStats());


  const handleDNIChange = (e) => {
    const formattedValue = formatDNIWithDots(e.target.value);
    setDni(formattedValue);
    
    // Limpiar error cuando el usuario empiece a escribir
    if (error) {
      setError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Verificar límite de intentos primero
    if (!attemptLimitService.canAttempt()) {
      const limitMessage = attemptLimitService.getLimitMessage();
      setError(`${limitMessage.title}: ${limitMessage.message}`);
      return;
    }
    
    // Validar formato del DNI
    const validation = validateDNI(dni);
    if (!validation.isValid) {
      setError(validation.error);
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Registrar intento
      const newAttempts = attemptLimitService.recordAttempt();
      setAttemptStats(attemptLimitService.getStats());
      
      // Remover puntos para enviar solo números a Firebase
      const dniNumbers = cleanDNI(dni);
      const participante = await verificarDNI(dniNumbers);
      
      if (participante) {
        onLoginSuccess(participante);
      } else {
        setError('DNI no registrado en el sorteo');
      }
    } catch (error) {
      if (error.limitInfo) {
        // Si es un error de límite de lecturas
        setError('Servicio temporalmente saturado por exceso de visualizaciones');
      } else {
        setError('Error al verificar el DNI. Intenta nuevamente.');
      }
      console.error('Error en login:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="logo-container">
            <img src={logoIPV} alt="Logo IPV" className="logo-ipv" />
            <div className="title-text">
              <h1>Sorteo IPV</h1>
              <h2>San Juan - Septiembre 2025</h2>
            </div>
          </div>
          {/* <div className="institution-info">
            <p>Servicio Desarrollado por la Dirección de TICs - Ministerio de Infraestructura, Agua y Energía</p>
          </div> */}
        </div>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <label htmlFor="dni">Ingresa tu DNI:</label>
            <input
              type="text"
              id="dni"
              value={dni}
              onChange={handleDNIChange}
              placeholder="Ej: 14.696.561"
              maxLength="10"
              disabled={loading}
              className={error ? 'error' : ''}
            />
          </div>
          
          {error && <div className="error-message">{error}</div>}
          
          {/* <div className="attempts-info">
            <small>
              Intentos restantes: {attemptStats.remaining} de {attemptStats.max}
            </small>
          </div> */}
          
          <button 
            type="submit" 
            disabled={loading || !attemptStats.canAttempt}
            className="login-button"
          >
            {loading ? 'Verificando...' : 'Acceder al Sorteo'}
          </button>
          
          <div className="tics-promo">
            <p>
              Este servicio es brindado por la dirección de TICs - 
              <a href="/conocenos" className="conocenos-link">Conócenos</a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
