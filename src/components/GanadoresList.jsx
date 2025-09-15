import { useState, useEffect, useMemo } from 'react';
import { suscribirseAGanadores } from '../services/ganadoresService';
import GanadorCard from './GanadorCard';
import Filters from './Filters';
// import ReadingLimitStatus from './ReadingLimitStatus';
import ReadingLimitModal from './ReadingLimitModal';
// import ExportButton from './ExportButton';
import CacheStats from './CacheStats';
import logoIPV from '../assets/logo_ipv.png';
import './GanadoresList.css';

const GanadoresList = ({ participante, onLogout }) => {
  const [ganadores, setGanadores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedBarrio, setSelectedBarrio] = useState('');
  const [selectedGrupo, setSelectedGrupo] = useState('');
  const [limitModal, setLimitModal] = useState({ isOpen: false, info: null });

  // Memoizar ganadores filtrados para optimizar rendimiento
  const ganadoresFiltrados = useMemo(() => {
    // Si no hay filtros seleccionados, mostrar todos (modo VIVO)
    if (!selectedBarrio && !selectedGrupo) {
      return ganadores;
    }
    
    // Si solo se selecciona barrio O grupo (pero no ambos), no mostrar nada
    if ((selectedBarrio && !selectedGrupo) || (!selectedBarrio && selectedGrupo)) {
      return [];
    }
    
    // Si se seleccionan ambos filtros, aplicar filtrado
    return ganadores.filter(ganador => {
      const barrioMatch = ganador.barrio === selectedBarrio;
      const grupoMatch = ganador.grupo === selectedGrupo;
      return barrioMatch && grupoMatch;
    });
  }, [ganadores, selectedBarrio, selectedGrupo]);

  // Estadísticas filtradas
  const estadisticas = useMemo(() => {
    const total = ganadoresFiltrados.length;
    const porBarrio = ganadoresFiltrados.reduce((acc, ganador) => {
      acc[ganador.barrio] = (acc[ganador.barrio] || 0) + 1;
      return acc;
    }, {});
    const porGrupo = ganadoresFiltrados.reduce((acc, ganador) => {
      acc[ganador.grupo] = (acc[ganador.grupo] || 0) + 1;
      return acc;
    }, {});
    
    return { total, porBarrio, porGrupo };
  }, [ganadoresFiltrados]);

  useEffect(() => {
    setLoading(true);
    
    const unsubscribe = suscribirseAGanadores((nuevosGanadores, errorInfo) => {
      if (errorInfo && errorInfo.error) {
        if (errorInfo.limitInfo) {
          // Mostrar modal de límite alcanzado
          setLimitModal({ isOpen: true, info: errorInfo.limitInfo });
        } else {
          setError(errorInfo.message || 'Error de conexión');
        }
        setLoading(false);
        return;
      }
      
      setGanadores(nuevosGanadores);
      setLoading(false);
      setError('');
    });

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  const handleLogout = () => {
    onLogout();
  };

  if (loading) {
    return (
      <div className="ganadores-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Cargando ganadores...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="ganadores-container">
        <div className="error-container">
          <p>Error al cargar los ganadores: {error}</p>
          <button onClick={() => window.location.reload()} className="retry-button">
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="ganadores-container">
      <header className="app-header">
        <div className="header-content">
          <div className="title-section">
            <div className="logo-container">
              <img src={logoIPV} alt="Logo IPV" className="logo-ipv" />
              <div className="title-text">
                <h1>Sorteo IPV</h1>
                <h2>San Juan - Septiembre 2025</h2>
              </div>
            </div>
            {/* <div className="institution-info">
              <p>Dirección de TICs - Subsecretaría de Innovación y Comunicación - San Juan Gobierno</p>
            </div> */}
          </div>
          
          <div className="user-section">
            <div className="user-info">
              <span className="user-name">Hola, {participante.fullName}</span>
              <span className="user-barrio">{participante.neighborhood}</span>
            </div>
            <button onClick={handleLogout} className="logout-button">
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">
        {/* <ReadingLimitStatus /> */}
        
        <div className="stats-section">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">{estadisticas.total}</div>
              <div className="stat-label">Ganadores {selectedBarrio || selectedGrupo ? 'Filtrados' : 'Totales'}</div>
            </div>
            {Object.keys(estadisticas.porBarrio).length > 0 && (
              <div className="stat-card">
                <div className="stat-number">{Object.keys(estadisticas.porBarrio).length}</div>
                <div className="stat-label">Barrios</div>
              </div>
            )}
            {Object.keys(estadisticas.porGrupo).length > 0 && (
              <div className="stat-card">
                <div className="stat-number">{Object.keys(estadisticas.porGrupo).length}</div>
                <div className="stat-label">Grupos</div>
              </div>
            )}
          </div>
        </div>

        {/* <ExportButton ganadores={ganadores} /> */}

        <div className="ganadores-section">
          <h3 className="section-title">Ganadores del Sorteo</h3>
          
          {ganadores.length >= 344 && (
            <div className="sorteo-completado-banner">
              <div className="banner-content">
                <div className="banner-icon">🎉</div>
                <div className="banner-text">
                  <h4>¡Sorteo Completado!</h4>
                  <p>Se han completado los 344 ganadores del sorteo</p>
                </div>
              </div>
            </div>
          )}
          
          {ganadores.length > 0 && (
            <Filters
              ganadores={ganadores}
              selectedBarrio={selectedBarrio}
              selectedGrupo={selectedGrupo}
              onBarrioChange={setSelectedBarrio}
              onGrupoChange={setSelectedGrupo}
            />
          )}
          
          {ganadores.length === 0 ? (
            <div className="no-winners">
              <div className="no-winners-icon">🏆</div>
              <p>Aún no hay ganadores</p>
              <p className="no-winners-subtitle">Los resultados aparecerán aquí en tiempo real</p>
            </div>
          ) : ganadoresFiltrados.length === 0 ? (
            <div className="no-results">
              <div className="no-results-icon">🔍</div>
              <p>No se encontraron ganadores con los filtros seleccionados</p>
              <button 
                onClick={() => {
                  setSelectedBarrio('');
                  setSelectedGrupo('');
                }}
                className="clear-filters-btn"
              >
                Limpiar Filtros
              </button>
            </div>
          ) : (
            <div className="ganadores-list">
              {ganadoresFiltrados.map((ganador, index) => (
                <GanadorCard 
                  key={ganador.id} 
                  ganador={ganador} 
                  index={index}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      <ReadingLimitModal 
        isOpen={limitModal.isOpen}
        onClose={() => setLimitModal({ isOpen: false, info: null })}
        limitInfo={limitModal.info}
      />
      
      <CacheStats />
    </div>
  );
};

export default GanadoresList;
