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

  return (
    <div className="filters-container">
      <div className="filters-header">
        <h4>Filtros</h4>
        <button 
          onClick={() => {
            onBarrioChange('');
            onGrupoChange('');
          }}
          className="clear-filters-btn"
        >
          Limpiar Filtros
        </button>
      </div>
      
      <div className="filters-row">
        <div className="filter-group">
          <label htmlFor="barrio-filter">Barrio:</label>
          <select
            id="barrio-filter"
            value={selectedBarrio}
            onChange={(e) => onBarrioChange(e.target.value)}
            className="filter-select"
          >
            <option value="">Todos los barrios</option>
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
            className="filter-select"
          >
            <option value="">Todos los grupos</option>
            {grupos.map(grupo => (
              <option key={grupo} value={grupo}>
                Grupo {grupo}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default Filters;
