// Componente optimizado con memoización
import React, { memo, useMemo } from 'react';
import { formatDNIWithDots } from '../utils/dniUtils';
import './GanadorCard.css';

const GanadorCard = memo(({ ganador, index }) => {
  // Memoizar funciones que no cambian
  const formatFecha = useMemo(() => {
    return (timestamp) => {
      if (!timestamp) return 'Fecha no disponible';
      
      const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
      return date.toLocaleString('es-AR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });
    };
  }, []);

  const getPositionColor = useMemo(() => {
    return (position) => {
      if (position === 1) return '#FFD700'; // Oro
      if (position === 2) return '#C0C0C0'; // Plata
      if (position === 3) return '#CD7F32'; // Bronce
      if (position <= 10) return '#4CAF50'; // Verde para top 10
      if (position <= 50) return '#2196F3'; // Azul para top 50
      return '#9E9E9E'; // Gris para el resto
    };
  }, []);

  const getBarrioColor = useMemo(() => {
    return (barrio) => {
      const colors = [
        '#FF6B35', '#004E89', '#28a745', '#ffc107', '#17a2b8',
        '#6f42c1', '#e83e8c', '#fd7e14', '#20c997', '#6c757d'
      ];
      if (!barrio) return '#6c757d';
      const hash = barrio.split('').reduce((a, b) => {
        a = ((a << 5) - a) + b.charCodeAt(0);
        return a & a;
      }, 0);
      return colors[Math.abs(hash) % colors.length];
    };
  }, []);

  // Memoizar valores calculados
  const formattedDNI = useMemo(() => 
    formatDNIWithDots(ganador.document), 
    [ganador.document]
  );

  const formattedDate = useMemo(() => 
    formatFecha(ganador.timestamp), 
    [ganador.timestamp, formatFecha]
  );

  const positionColor = useMemo(() => 
    getPositionColor(ganador.position), 
    [ganador.position, getPositionColor]
  );

  const barrioColor = useMemo(() => 
    getBarrioColor(ganador.barrio), 
    [ganador.barrio, getBarrioColor]
  );

  return (
    <div className={`ganador-card ${index === 0 ? 'new-winner' : ''}`}>
      <div className="card-header">
        <div 
          className="position-badge" 
          style={{ backgroundColor: positionColor }}
        >
          {ganador.position}°
        </div>
        <div className="winner-info">
          <h3 className="winner-name">{ganador.fullName}</h3>
          <p className="winner-dni">DNI: {formattedDNI}</p>
        </div>
        <div className="barrio-grupo-badges">
          {ganador.barrio && (
            <span
              className="barrio-badge"
              style={{ backgroundColor: barrioColor }}
            >
              {ganador.barrio}
            </span>
          )}
          {ganador.grupo && (
            <span className="grupo-badge">
              Grupo {ganador.grupo}
            </span>
          )}
        </div>
      </div>
      
      <div className="card-body">
        <div className="winner-details">
          <div className="detail-item">
            <span className="detail-label">Fecha:</span>
            <span className="detail-value">{formattedDate}</span>
          </div>
          {ganador.orderNumber && (
            <div className="detail-item">
              <span className="detail-label">Orden:</span>
              <span className="detail-value">#{ganador.orderNumber}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});

// Agregar displayName para debugging
OptimizedGanadorCard.displayName = 'OptimizedGanadorCard';

export default OptimizedGanadorCard;
