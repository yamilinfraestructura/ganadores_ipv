// Hook personalizado para manejo optimizado de ganadores
import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { optimizedQueriesService } from '../services/optimizedQueriesService';
import { cacheService } from '../services/cacheService';
import { offlineService } from '../services/offlineService';

export const useOptimizedGanadores = (options = {}) => {
  const {
    maxResults = 100,
    debounceMs = 1000,
    useCache = true,
    enableOffline = true
  } = options;

  const [ganadores, setGanadores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isOnline, setIsOnline] = useState(offlineService.isConnected());
  
  const unsubscribeRef = useRef(null);
  const lastUpdateRef = useRef(0);

  // Memoizar configuración de la consulta
  const queryConfig = useMemo(() => ({
    maxResults,
    debounceMs,
    useCache
  }), [maxResults, debounceMs, useCache]);

  // Función optimizada para actualizar ganadores
  const updateGanadores = useCallback((newGanadores, errorInfo) => {
    const now = Date.now();
    
    // Evitar actualizaciones muy frecuentes
    if (now - lastUpdateRef.current < 500) {
      return;
    }
    
    lastUpdateRef.current = now;

    if (errorInfo && errorInfo.error) {
      setError(errorInfo.message || 'Error de conexión');
      setLoading(false);
      return;
    }

    setGanadores(newGanadores);
    setLoading(false);
    setError('');

    // Guardar datos offline si está habilitado
    if (enableOffline && !offlineService.isConnected()) {
      offlineService.saveOfflineData('ganadores', newGanadores);
    }
  }, [enableOffline]);

  // Cargar datos offline al inicio
  useEffect(() => {
    if (enableOffline && !isOnline) {
      const offlineData = offlineService.getOfflineDataByKey('ganadores');
      if (offlineData && offlineData.data) {
        setGanadores(offlineData.data);
        setLoading(false);
        console.log('📱 Datos cargados desde caché offline');
      }
    }
  }, [enableOffline, isOnline]);

  // Configurar listener optimizado
  useEffect(() => {
    if (!isOnline && enableOffline) {
      return; // No hacer consultas si está offline
    }

    setLoading(true);
    setError('');

    const unsubscribe = optimizedQueriesService.subscribeToGanadores(
      updateGanadores,
      queryConfig
    );

    unsubscribeRef.current = unsubscribe;

    return () => {
      if (unsubscribeRef.current) {
        unsubscribeRef.current();
        unsubscribeRef.current = null;
      }
    };
  }, [queryConfig, updateGanadores, isOnline, enableOffline]);

  // Limpiar al desmontar
  useEffect(() => {
    return () => {
      if (unsubscribeRef.current) {
        unsubscribeRef.current();
      }
    };
  }, []);

  // Estadísticas optimizadas
  const estadisticas = useMemo(() => {
    const total = ganadores.length;
    const porBarrio = ganadores.reduce((acc, ganador) => {
      if (ganador.barrio) {
        acc[ganador.barrio] = (acc[ganador.barrio] || 0) + 1;
      }
      return acc;
    }, {});
    
    const porGrupo = ganadores.reduce((acc, ganador) => {
      if (ganador.grupo) {
        acc[ganador.grupo] = (acc[ganador.grupo] || 0) + 1;
      }
      return acc;
    }, {});

    return { total, porBarrio, porGrupo };
  }, [ganadores]);

  // Función para limpiar caché
  const clearCache = useCallback(() => {
    cacheService.clear();
    console.log('🗑️ Caché limpiado');
  }, []);

  // Función para obtener estadísticas del sistema
  const getSystemStats = useCallback(() => {
    return {
      ganadores: estadisticas,
      cache: cacheService.getStats(),
      offline: offlineService.getOfflineStats(),
      queries: optimizedQueriesService.getStats()
    };
  }, [estadisticas]);

  return {
    ganadores,
    loading,
    error,
    isOnline,
    estadisticas,
    clearCache,
    getSystemStats
  };
};
