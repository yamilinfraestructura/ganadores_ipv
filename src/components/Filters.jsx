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

  // Manejar cambio de barrio
  const handleBarrioChange = (barrio) => {
    onBarrioChange(barrio);
    // Solo resetear grupo si se deselecciona el barrio (Ver en VIVO)
    if (!barrio) {
      onGrupoChange('');
    }
  };

  // Manejar cambio de grupo
  const handleGrupoChange = (grupo) => {
    onGrupoChange(grupo);
    // Solo resetear barrio si se deselecciona el grupo (Ver en VIVO)
    if (!grupo) {
      onBarrioChange('');
    }
  };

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
            onChange={(e) => handleBarrioChange(e.target.value)}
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
            onChange={(e) => handleGrupoChange(e.target.value)}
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
      
      {/* Mensaje cuando solo se selecciona un filtro */}
      {((selectedBarrio && !selectedGrupo) || (!selectedBarrio && selectedGrupo)) && (
        <div className="filter-warning">
          <div className="warning-icon">⚠️</div>
          <span>Selecciona TANTO barrio COMO grupo para ver los ganadores filtrados</span>
        </div>
      )}
    </div>
  );
};

export default Filters;
