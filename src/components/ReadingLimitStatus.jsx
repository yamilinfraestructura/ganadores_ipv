import { useState, useEffect } from 'react';
import { readingLimitService } from '../services/readingLimitService';
import { attemptLimitService } from '../services/attemptLimitService';
import './ReadingLimitStatus.css';

const ReadingLimitStatus = () => {
  const [stats, setStats] = useState(null);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [attemptStats, setAttemptStats] = useState(attemptLimitService.getStats());

  useEffect(() => {
    const updateStats = () => {
      const newStats = readingLimitService.getReadingStats();
      setStats(newStats);
      
      const timeLeft = readingLimitService.getTimeUntilNextPeriod();
      setTimeRemaining(timeLeft);
      
      const newAttemptStats = attemptLimitService.getStats();
      setAttemptStats(newAttemptStats);
    };

    // Actualizar inmediatamente
    updateStats();

    // Actualizar cada segundo
    const interval = setInterval(updateStats, 1000);

    return () => clearInterval(interval);
  }, []);

  if (!stats) return null;

  const getPeriodName = (period) => {
    switch (period) {
      case 'morning': return 'Matutino (10:00 - 13:00)';
      case 'afternoon': return 'Vespertino (13:00 - 16:00)';
      case 'waiting': return 'En espera';
      default: return period;
    }
  };

  const getPeriodColor = (period) => {
    switch (period) {
      case 'morning': return '#28a745';
      case 'afternoon': return '#ffc107';
      case 'waiting': return '#6c757d';
      default: return '#004E89';
    }
  };

  const formatNumber = (num) => {
    return num.toLocaleString('es-AR');
  };

  return (
    <div className="reading-limit-status">
      <div className="status-header">
        <h4>Estado de Lecturas - 25 de Septiembre 2025</h4>
        <div className="current-period" style={{ color: getPeriodColor(stats.currentPeriod) }}>
          {getPeriodName(stats.currentPeriod)}
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-item total">
          <div className="stat-label">Total del Día</div>
          <div className="stat-bar">
            <div 
              className="stat-fill" 
              style={{ 
                width: `${(stats.total.used / stats.total.limit) * 100}%`,
                backgroundColor: stats.total.remaining > 0 ? '#004E89' : '#dc3545'
              }}
            ></div>
          </div>
          <div className="stat-numbers">
            {formatNumber(stats.total.used)} / {formatNumber(stats.total.limit)}
          </div>
        </div>

        <div className="stat-item morning">
          <div className="stat-label">Período Matutino</div>
          <div className="stat-bar">
            <div 
              className="stat-fill" 
              style={{ 
                width: `${(stats.morning.used / stats.morning.limit) * 100}%`,
                backgroundColor: stats.morning.remaining > 0 ? '#28a745' : '#dc3545'
              }}
            ></div>
          </div>
          <div className="stat-numbers">
            {formatNumber(stats.morning.used)} / {formatNumber(stats.morning.limit)}
          </div>
        </div>

        <div className="stat-item afternoon">
          <div className="stat-label">Período Vespertino</div>
          <div className="stat-bar">
            <div 
              className="stat-fill" 
              style={{ 
                width: `${(stats.afternoon.used / stats.afternoon.limit) * 100}%`,
                backgroundColor: stats.afternoon.remaining > 0 ? '#ffc107' : '#dc3545'
              }}
            ></div>
          </div>
          <div className="stat-numbers">
            {formatNumber(stats.afternoon.used)} / {formatNumber(stats.afternoon.limit)}
          </div>
        </div>
      </div>

      {timeRemaining > 0 && (
        <div className="time-remaining">
          <div className="time-label">Próximo período en:</div>
          <div className="time-value">
            {readingLimitService.formatTimeRemaining(timeRemaining)}
          </div>
        </div>
      )}

      <div className="limit-info">
        <small>
          Plan gratuito de Firebase: 1.3M lecturas/día
        </small>
        <div className="attempts-summary">
          <small>
            Intentos de DNI: {attemptStats.current}/{attemptStats.max} por día
          </small>
        </div>
      </div>
    </div>
  );
};

export default ReadingLimitStatus;
