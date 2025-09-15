import { collection, query, orderBy, onSnapshot, limit, getDocs } from 'firebase/firestore';
import { db } from './firebase';
import { readingLimitService } from './readingLimitService';
import { cacheService } from './cacheService';

// Cache para evitar re-renderizados innecesarios
let lastGanadores = [];
let lastCallback = null;
let isSubscribed = false;
let subscriptionUnsubscribe = null;

// Debounce para evitar lecturas excesivas
let readingTimeout = null;
let lastReadingTime = 0;
const MIN_READING_INTERVAL = 10000; // 10 segundos mínimo entre lecturas

// Función para obtener ganadores en tiempo real con optimizaciones y control de límites
export const suscribirseAGanadores = (callback, maxResults = 100) => {
  try {
    // Verificar caché primero
    const cacheKey = cacheService.generateKey('ganadores', { maxResults });
    const cachedData = cacheService.get(cacheKey);
    
    if (cachedData) {
      console.log('📦 Datos obtenidos del caché');
      callback(cachedData);
    }

    // Si ya hay una suscripción activa, no crear otra
    if (isSubscribed) {
      console.log('🔄 Reutilizando suscripción existente');
      return () => {};
    }

    // Verificar límites de lectura antes de hacer la consulta
    const limitCheck = readingLimitService.canRead();
    
    if (!limitCheck.allowed) {
      // Si no se puede leer, devolver error con información del límite
      callback([], { error: true, limitInfo: limitCheck });
      return () => {};
    }

    const ganadoresRef = collection(db, 'ganadores');
    // Limitar resultados para mejorar performance
    const q = query(
      ganadoresRef, 
      orderBy('timestamp', 'desc'),
      limit(maxResults)
    );
    
    isSubscribed = true;
    
    subscriptionUnsubscribe = onSnapshot(q, (querySnapshot) => {
      const now = Date.now();
      
      // Solo procesar si ha pasado el tiempo mínimo desde la última lectura
      if (now - lastReadingTime < MIN_READING_INTERVAL) {
        console.log('⏱️ Lectura omitida - muy frecuente');
        return;
      }
      
      // Debounce: solo procesar lecturas cada 5 segundos
      if (readingTimeout) {
        clearTimeout(readingTimeout);
      }
      
      readingTimeout = setTimeout(() => {
        lastReadingTime = Date.now();
        
        // Registrar la lectura solo una vez por lote (simulando 1 lectura por actualización)
        readingLimitService.recordReading(1);
        
        const ganadores = [];
        querySnapshot.forEach((doc) => {
          const data = doc.data();
          ganadores.push({
            id: doc.id,
            ...data,
            // Asegurar que timestamp esté disponible
            timestamp: data.timestamp || data.fecha || new Date()
          });
        });
        
        // Solo actualizar si hay cambios reales
        if (JSON.stringify(ganadores) !== JSON.stringify(lastGanadores)) {
          lastGanadores = ganadores;
          lastCallback = callback;
          
          // Guardar en caché por 5 minutos (aumentado de 2)
          cacheService.set(cacheKey, ganadores, 5 * 60 * 1000);
          
          callback(ganadores);
        }
      }, 5000); // 5 segundos de debounce
    }, (error) => {
      console.error('Error obteniendo ganadores:', error);
      callback([], { error: true, message: 'Error de conexión' });
    });

    return () => {
      if (readingTimeout) {
        clearTimeout(readingTimeout);
      }
      isSubscribed = false;
      if (subscriptionUnsubscribe) {
        subscriptionUnsubscribe();
        subscriptionUnsubscribe = null;
      }
    };
  } catch (error) {
    console.error('Error suscribiéndose a ganadores:', error);
    return () => {};
  }
};

// Función para obtener ganadores por barrio (optimizada)
export const suscribirseAGanadoresPorBarrio = (barrio, callback) => {
  try {
    const ganadoresRef = collection(db, 'ganadores');
    const q = query(
      ganadoresRef, 
      orderBy('timestamp', 'desc'),
      limit(50) // Limitar para mejor performance
    );
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const ganadores = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        if (data.barrio === barrio) {
          ganadores.push({
            id: doc.id,
            ...data,
            timestamp: data.timestamp || data.fecha || new Date()
          });
        }
      });
      callback(ganadores);
    }, (error) => {
      console.error('Error obteniendo ganadores por barrio:', error);
      callback([]);
    });

    return unsubscribe;
  } catch (error) {
    console.error('Error suscribiéndose a ganadores por barrio:', error);
    return () => {};
  }
};

// Función para obtener estadísticas de ganadores (una sola vez)
export const obtenerEstadisticasGanadores = async () => {
  try {
    const ganadoresRef = collection(db, 'ganadores');
    const q = query(ganadoresRef, orderBy('timestamp', 'desc'), limit(100));
    
    const querySnapshot = await getDocs(q);
    const estadisticas = {
      total: 0,
      porBarrio: {},
      porGrupo: {},
      ultimoGanador: null
    };
    
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      estadisticas.total++;
      
      // Contar por barrio
      if (data.barrio) {
        estadisticas.porBarrio[data.barrio] = (estadisticas.porBarrio[data.barrio] || 0) + 1;
      }
      
      // Contar por grupo
      if (data.grupo) {
        estadisticas.porGrupo[data.grupo] = (estadisticas.porGrupo[data.grupo] || 0) + 1;
      }
      
      // Último ganador
      if (!estadisticas.ultimoGanador) {
        estadisticas.ultimoGanador = {
          id: doc.id,
          ...data
        };
      }
    });
    
    return estadisticas;
  } catch (error) {
    console.error('Error obteniendo estadísticas:', error);
    return {
      total: 0,
      porBarrio: {},
      porGrupo: {},
      ultimoGanador: null
    };
  }
};
