import { useState, useEffect } from 'react';
import { readingLimitService } from '../services/readingLimitService';
import './ReadingLimitModal.css';

const ReadingLimitModal = ({ isOpen, onClose, limitInfo }) => {
  const [timeRemaining, setTimeRemaining] = useState(0);

  useEffect(() => {
    if (!isOpen) return;

    const updateTime = () => {
      const timeLeft = readingLimitService.getTimeUntilNextPeriod();
      setTimeRemaining(timeLeft);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  const getMessage = () => {
    switch (limitInfo.reason) {
      case 'event_ended':
        return {
          title: 'Sorteo Finalizado',
          message: 'El sorteo ha terminado. Gracias por participar.',
          icon: '🏁'
        };
      case 'total_limit_reached':
        return {
          title: 'Servicio Temporalmente Saturado',
          message: 'En este momento el servicio se encuentra saturado por exceso de visualizaciones. Intente más tarde. Gracias.',
          icon: '📊'
        };
      case 'period_limit_reached':
        return {
          title: 'Servicio Temporalmente Saturado',
          message: 'En este momento el servicio se encuentra saturado por exceso de visualizaciones. Intente más tarde. Gracias.',
          icon: '⏰'
        };
      case 'waiting_period':
        return {
          title: 'Servicio Temporalmente Saturado',
          message: 'En este momento el servicio se encuentra saturado por exceso de visualizaciones. Intente más tarde. Gracias.',
          icon: '⏳'
        };
      default:
        return {
          title: 'Acceso Limitado',
          message: 'El acceso está temporalmente limitado.',
          icon: '🔒'
        };
    }
  };

  const messageInfo = getMessage();

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <div className="modal-icon">{messageInfo.icon}</div>
          <h3>{messageInfo.title}</h3>
        </div>
        
        <div className="modal-body">
          <p>{messageInfo.message}</p>
          
          {timeRemaining > 0 && (
            <div className="countdown">
              <div className="countdown-label">Próximo período en:</div>
              <div className="countdown-time">
                {readingLimitService.formatTimeRemaining(timeRemaining)}
              </div>
            </div>
          )}
          
          <div className="limit-details">
            <h4>Límites del Plan Gratuito:</h4>
            <ul>
              <li>📅 <strong>Total del día:</strong> 1,300,000 lecturas</li>
              <li>🌅 <strong>Período matutino (10:00-13:00):</strong> 300,000 lecturas</li>
              <li>🌆 <strong>Período vespertino (13:00-16:00):</strong> 700,000 lecturas</li>
            </ul>
          </div>
        </div>
        
        <div className="modal-footer">
          <button onClick={onClose} className="close-button">
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReadingLimitModal;
