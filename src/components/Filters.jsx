import './Filters.css';

const Filters = ({ 
  ganadores, 
  selectedBarrio, 
  selectedGrupo, 
  onBarrioChange, 
  onGrupoChange 
}) => {
  // Obtener barrios únicos de los ganadores
  const barrios = [...new Set(ganadores.map(g => g.barrio).filter(Boolean))].sort();
  
  // Obtener grupos únicos de los ganadores
  const grupos = [...new Set(ganadores.map(g => g.grupo).filter(Boolean))].sort();

  // Verificar si está viendo en vivo (sin filtros)
  const isViewingLive = !selectedBarrio && !selectedGrupo;

  return (
    <div className="filters-container">
      <div className="filters-header">
        <h4>Filtros</h4>
        {!isViewingLive && (
          <button 
            onClick={() => {
              onBarrioChange('');
              onGrupoChange('');
            }}
            className="clear-filters-btn"
          >
            🔄 Ver en VIVO
          </button>
        )}
      </div>
      
      <div className="filters-row">
        <div className="filter-group">
          <label htmlFor="barrio-filter">Barrio:</label>
          <select
            id="barrio-filter"
            value={selectedBarrio}
            onChange={(e) => onBarrioChange(e.target.value)}
            className={`filter-select ${isViewingLive ? 'live-mode' : ''}`}
          >
            <option value="" className="live-option">
              🔴 Ver en VIVO
            </option>
            {barrios.map(barrio => (
              <option key={barrio} value={barrio}>
                {barrio}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="grupo-filter">Grupo:</label>
          <select
            id="grupo-filter"
            value={selectedGrupo}
            onChange={(e) => onGrupoChange(e.target.value)}
            className={`filter-select ${isViewingLive ? 'live-mode' : ''}`}
          >
            <option value="" className="live-option">
              🔴 Ver en VIVO
            </option>
            {grupos.map(grupo => (
              <option key={grupo} value={grupo}>
                Grupo {grupo}
              </option>
            ))}
          </select>
        </div>
      </div>
      
      {isViewingLive && (
        <div className="live-indicator">
          <div className="live-dot"></div>
          <span>Transmisión en VIVO - Todos los ganadores</span>
        </div>
      )}
    </div>
  );
};

export default Filters;
