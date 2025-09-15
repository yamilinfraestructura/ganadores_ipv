import { formatDNIWithDots } from '../utils/dniUtils';
import './GanadorCard.css';

const GanadorCard = ({ ganador, index }) => {

  const formatFecha = (fecha) => {
    if (!fecha) return 'Fecha no disponible';
    
    try {
      // Si es un timestamp de Firebase
      if (fecha.seconds) {
        const date = new Date(fecha.seconds * 1000);
        return date.toLocaleDateString('es-AR', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        });
      }
      
      // Si es una fecha normal
      const date = new Date(fecha);
      return date.toLocaleDateString('es-AR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (error) {
      return 'Fecha no disponible';
    }
  };

  const getPositionColor = (position) => {
    switch (position) {
      case 1:
        return '#FFD700'; // Oro
      case 2:
        return '#C0C0C0'; // Plata
      case 3:
        return '#CD7F32'; // Bronce
      default:
        return '#004E89';
    }
  };

  const getBarrioColor = (barrio) => {
    // Generar un color consistente basado en el nombre del barrio
    const colors = [
      '#FF6B35', '#004E89', '#28a745', '#dc3545', '#ffc107', 
      '#17a2b8', '#6f42c1', '#e83e8c', '#20c997', '#fd7e14'
    ];
    
    if (!barrio) return '#6c757d';
    
    const hash = barrio.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0);
      return a & a;
    }, 0);
    
    return colors[Math.abs(hash) % colors.length];
  };

  return (
    <div className={`ganador-card ${index === 0 ? 'new-winner' : ''}`}>
      <div className="card-header">
        <div className="position-badge" style={{ backgroundColor: getPositionColor(ganador.position) }}>
          {ganador.position}°
        </div>
        <div className="winner-info">
          <h3 className="winner-name">{ganador.fullName}</h3>
          <p className="winner-dni">DNI: {formatDNIWithDots(ganador.document)}</p>
        </div>
        <div className="barrio-grupo-badges">
          {ganador.barrio && (
            <span 
              className="barrio-badge"
              style={{ backgroundColor: getBarrioColor(ganador.barrio) }}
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
        <div className="info-row">
          <span className="label">Barrio:</span>
          <span className="value">{ganador.barrio}</span>
        </div>
        
        {ganador.grupo && (
          <div className="info-row">
            <span className="label">Grupo:</span>
            <span className="value">{ganador.grupo}</span>
          </div>
        )}
        
        {ganador.orderNumber && (
          <div className="info-row">
            <span className="label">Número de Sorteo:</span>
            <span className="value">{ganador.orderNumber}</span>
          </div>
        )}
        
        <div className="info-row">
          <span className="label">Fecha:</span>
          <span className="value">{formatFecha(ganador.fecha || ganador.timestamp)}</span>
        </div>
      </div>
    </div>
  );
};

export default GanadorCard;
