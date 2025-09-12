// Componente para mostrar estadísticas de rendimiento
import React, { useState, useEffect } from 'react';
import { cacheService } from '../services/cacheService';
import { offlineService } from '../services/offlineService';
import { optimizedQueriesService } from '../services/optimizedQueriesService';
import './PerformanceStats.css';

const PerformanceStats = ({ isVisible = false }) => {
  const [stats, setStats] = useState(null);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    if (!isVisible) return;

    const updateStats = () => {
      const cacheStats = cacheService.getStats();
      const offlineStats = offlineService.getOfflineStats();
      const queryStats = optimizedQueriesService.getStats();

      setStats({
        cache: cacheStats,
        offline: offlineStats,
        queries: queryStats
      });
    };

    updateStats();
    const interval = setInterval(updateStats, 5000); // Actualizar cada 5 segundos

    return () => clearInterval(interval);
  }, [isVisible]);

  if (!isVisible || !stats) return null;

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className={`performance-stats ${isExpanded ? 'expanded' : ''}`}>
      <button 
        className="stats-toggle"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        📊 Rendimiento {isExpanded ? '▼' : '▶'}
      </button>
      
      {isExpanded && (
        <div className="stats-content">
          <div className="stats-section">
            <h4>🗄️ Caché</h4>
            <div className="stat-item">
              <span>Elementos:</span>
              <span>{stats.cache.size}</span>
            </div>
            <div className="stat-item">
              <span>Memoria:</span>
              <span>{formatBytes(stats.cache.memoryUsage)}</span>
            </div>
          </div>

          <div className="stats-section">
            <h4>🌐 Conexión</h4>
            <div className="stat-item">
              <span>Estado:</span>
              <span className={stats.offline.isOnline ? 'online' : 'offline'}>
                {stats.offline.isOnline ? '🟢 Online' : '🔴 Offline'}
              </span>
            </div>
            <div className="stat-item">
              <span>Datos offline:</span>
              <span>{stats.offline.total}</span>
            </div>
          </div>

          <div className="stats-section">
            <h4>🔍 Consultas</h4>
            <div className="stat-item">
              <span>Listeners activos:</span>
              <span>{stats.queries.activeListeners}</span>
            </div>
            <div className="stat-item">
              <span>Consultas totales:</span>
              <span>{stats.queries.queryCount}</span>
            </div>
          </div>

          <div className="stats-actions">
            <button 
              onClick={() => cacheService.clear()}
              className="action-btn clear-cache"
            >
              🗑️ Limpiar Caché
            </button>
            <button 
              onClick={() => window.location.reload()}
              className="action-btn refresh"
            >
              🔄 Recargar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PerformanceStats;
