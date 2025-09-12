// Componente simple para mostrar estadísticas de caché (solo en desarrollo)
import React, { useState, useEffect } from 'react';
import { cacheService } from '../services/cacheService';

const CacheStats = () => {
  const [stats, setStats] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Solo mostrar en desarrollo
    if (process.env.NODE_ENV !== 'development') return;

    const updateStats = () => {
      setStats(cacheService.getStats());
    };

    updateStats();
    const interval = setInterval(updateStats, 5000);

    return () => clearInterval(interval);
  }, []);

  if (process.env.NODE_ENV !== 'development' || !stats) return null;

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  return (
    <div className="cache-stats">
      <button 
        className="cache-toggle"
        onClick={() => setIsVisible(!isVisible)}
      >
        📦 Caché: {stats.size} items
      </button>
      
      {isVisible && (
        <div className="cache-details">
          <div className="cache-item">
            <span>Elementos:</span>
            <span>{stats.size}</span>
          </div>
          <div className="cache-item">
            <span>Memoria:</span>
            <span>{formatBytes(stats.memoryUsage)}</span>
          </div>
          <button 
            onClick={() => {
              cacheService.clear();
              setStats(cacheService.getStats());
            }}
            className="clear-cache-btn"
          >
            🗑️ Limpiar
          </button>
        </div>
      )}
      
      <style jsx>{`
        .cache-stats {
          position: fixed;
          bottom: 20px;
          left: 20px;
          z-index: 1000;
          background: rgba(0, 0, 0, 0.8);
          color: white;
          border-radius: 8px;
          padding: 8px;
          font-size: 0.8rem;
        }
        
        .cache-toggle {
          background: none;
          border: none;
          color: white;
          cursor: pointer;
          padding: 4px 8px;
          border-radius: 4px;
          transition: background 0.2s;
        }
        
        .cache-toggle:hover {
          background: rgba(255, 255, 255, 0.1);
        }
        
        .cache-details {
          margin-top: 8px;
          padding: 8px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 4px;
        }
        
        .cache-item {
          display: flex;
          justify-content: space-between;
          margin-bottom: 4px;
        }
        
        .clear-cache-btn {
          background: #dc3545;
          color: white;
          border: none;
          padding: 4px 8px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 0.7rem;
          margin-top: 4px;
        }
        
        .clear-cache-btn:hover {
          background: #c82333;
        }
      `}</style>
    </div>
  );
};

export default CacheStats;
