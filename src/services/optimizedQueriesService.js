// Servicio de consultas optimizadas para Firebase
import { collection, query, orderBy, limit, where, getDocs, onSnapshot } from 'firebase/firestore';
import { db } from './firebase';
import { cacheService } from './cacheService';
import { readingLimitService } from './readingLimitService';

class OptimizedQueriesService {
  constructor() {
    this.activeListeners = new Map();
    this.queryCount = 0;
  }

  // Consulta optimizada con caché para participantes
  async getParticipantes(dni, useCache = true) {
    const cacheKey = cacheService.generateKey('participantes', { dni });
    
    // Verificar caché primero
    if (useCache) {
      const cached = cacheService.get(cacheKey);
      if (cached) {
        console.log('📦 Datos obtenidos del caché');
        return cached;
      }
    }

    // Verificar límites de lectura
    const limitCheck = readingLimitService.canRead();
    if (!limitCheck.allowed) {
      throw new Error('Límite de lecturas alcanzado');
    }

    try {
      const participantesRef = collection(db, 'participantes');
      
      // Consulta optimizada: solo buscar por DNI específico
      const q = query(
        participantesRef,
        where('document', '==', dni),
        limit(1) // Solo necesitamos 1 resultado
      );

      const querySnapshot = await getDocs(q);
      readingLimitService.recordReading();

      const participantes = [];
      querySnapshot.forEach((doc) => {
        participantes.push({
          id: doc.id,
          ...doc.data()
        });
      });

      // Guardar en caché por 10 minutos
      cacheService.set(cacheKey, participantes, 10 * 60 * 1000);
      
      console.log('🔥 Consulta a Firebase ejecutada');
      return participantes;

    } catch (error) {
      console.error('Error en consulta optimizada:', error);
      throw error;
    }
  }

  // Listener optimizado para ganadores con debouncing
  subscribeToGanadores(callback, options = {}) {
    const {
      maxResults = 100,
      debounceMs = 1000,
      useCache = true
    } = options;

    const cacheKey = cacheService.generateKey('ganadores', { maxResults });
    
    // Verificar caché inicial
    if (useCache) {
      const cached = cacheService.get(cacheKey);
      if (cached) {
        callback(cached);
      }
    }

    // Verificar límites
    const limitCheck = readingLimitService.canRead();
    if (!limitCheck.allowed) {
      callback([], { error: true, limitInfo: limitCheck });
      return () => {};
    }

    // Debouncing para evitar actualizaciones excesivas
    let debounceTimer = null;
    let lastData = null;

    const ganadoresRef = collection(db, 'ganadores');
    const q = query(
      ganadoresRef,
      orderBy('timestamp', 'desc'),
      limit(maxResults)
    );

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      // Cancelar timer anterior
      if (debounceTimer) {
        clearTimeout(debounceTimer);
      }

      // Debounce la actualización
      debounceTimer = setTimeout(() => {
        readingLimitService.recordReading();
        
        const ganadores = [];
        querySnapshot.forEach((doc) => {
          const data = doc.data();
          ganadores.push({
            id: doc.id,
            ...data,
            timestamp: data.timestamp || data.fecha || new Date()
          });
        });

        // Solo actualizar si hay cambios reales
        if (JSON.stringify(ganadores) !== JSON.stringify(lastData)) {
          lastData = ganadores;
          
          // Guardar en caché
          cacheService.set(cacheKey, ganadores, 2 * 60 * 1000); // 2 minutos
          
          callback(ganadores);
        }
      }, debounceMs);

    }, (error) => {
      console.error('Error en listener optimizado:', error);
      callback([], { error: true, message: 'Error de conexión' });
    });

    // Guardar listener para poder cancelarlo
    const listenerId = `ganadores_${Date.now()}`;
    this.activeListeners.set(listenerId, unsubscribe);

    return () => {
      if (debounceTimer) {
        clearTimeout(debounceTimer);
      }
      unsubscribe();
      this.activeListeners.delete(listenerId);
    };
  }

  // Consulta batch optimizada para múltiples DNIs
  async getParticipantesBatch(dnis, useCache = true) {
    const results = {};
    const uncachedDnis = [];

    // Verificar caché para cada DNI
    if (useCache) {
      for (const dni of dnis) {
        const cacheKey = cacheService.generateKey('participantes', { dni });
        const cached = cacheService.get(cacheKey);
        if (cached) {
          results[dni] = cached;
        } else {
          uncachedDnis.push(dni);
        }
      }
    } else {
      uncachedDnis.push(...dnis);
    }

    // Consultar solo los DNIs no cacheados
    if (uncachedDnis.length > 0) {
      const limitCheck = readingLimitService.canRead();
      if (!limitCheck.allowed) {
        throw new Error('Límite de lecturas alcanzado');
      }

      try {
        const participantesRef = collection(db, 'participantes');
        
        // Consulta optimizada con múltiples condiciones
        const q = query(
          participantesRef,
          where('document', 'in', uncachedDnis.slice(0, 10)), // Firebase limita a 10
          limit(uncachedDnis.length)
        );

        const querySnapshot = await getDocs(q);
        readingLimitService.recordReading();

        querySnapshot.forEach((doc) => {
          const data = doc.data();
          const dni = data.document;
          if (!results[dni]) {
            results[dni] = [];
          }
          results[dni].push({
            id: doc.id,
            ...data
          });
        });

        // Guardar en caché
        for (const dni of uncachedDnis) {
          const cacheKey = cacheService.generateKey('participantes', { dni });
          cacheService.set(cacheKey, results[dni] || [], 10 * 60 * 1000);
        }

      } catch (error) {
        console.error('Error en consulta batch:', error);
        throw error;
      }
    }

    return results;
  }

  // Limpiar todos los listeners activos
  cleanup() {
    for (const [id, unsubscribe] of this.activeListeners.entries()) {
      unsubscribe();
    }
    this.activeListeners.clear();
  }

  // Obtener estadísticas de consultas
  getStats() {
    return {
      activeListeners: this.activeListeners.size,
      queryCount: this.queryCount,
      cacheStats: cacheService.getStats()
    };
  }
}

// Instancia singleton
export const optimizedQueriesService = new OptimizedQueriesService();
export default optimizedQueriesService;
