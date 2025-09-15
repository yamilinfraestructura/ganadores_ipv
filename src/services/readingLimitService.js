// Servicio para controlar las lecturas a Firestore según horarios y límites

class ReadingLimitService {
  constructor() {
    this.limits = {
      // Límites por período - CONFIGURACIÓN DE PRODUCCIÓN
      morning: { limit: 800000, start: '08:00', end: '13:00' },
      afternoon: { limit: 500000, start: '13:00', end: '16:00' }
    };
    
    this.totalLimit = 1300000;
    this.eventDate = new Date('2025-09-25T17:00:00');
    
    // Claves para localStorage
    this.storageKeys = {
      readings: 'sorteo_ipv_readings',
      lastReset: 'sorteo_ipv_last_reset',
      currentPeriod: 'sorteo_ipv_current_period'
    };
    
    this.initializeCounters();
  }

  // Inicializar contadores
  initializeCounters() {
    const today = new Date().toDateString();
    const lastReset = localStorage.getItem(this.storageKeys.lastReset);
    
    // Si es un nuevo día, resetear contadores
    if (lastReset !== today) {
      this.resetCounters();
      localStorage.setItem(this.storageKeys.lastReset, today);
    }
  }

  // Resetear contadores
  resetCounters() {
    localStorage.setItem(this.storageKeys.readings, JSON.stringify({
      total: 0,
      morning: 0,
      afternoon: 0
    }));
    localStorage.setItem(this.storageKeys.currentPeriod, 'morning');
  }

  // Obtener contadores actuales
  getCounters() {
    const stored = localStorage.getItem(this.storageKeys.readings);
    return stored ? JSON.parse(stored) : { total: 0, morning: 0, afternoon: 0 };
  }

  // Obtener período actual
  getCurrentPeriod() {
    const now = new Date();
    const currentTime = now.toTimeString().slice(0, 5); // HH:MM
    
    if (currentTime >= this.limits.morning.start && currentTime < this.limits.morning.end) {
      return 'morning';
    } else if (currentTime >= this.limits.afternoon.start && currentTime < this.limits.afternoon.end) {
      return 'afternoon';
    } else {
      return 'waiting';
    }
  }

  // Verificar si se puede hacer una lectura
  canRead() {
    const now = new Date();
    
    // Verificar si el evento ya terminó
    if (now > this.eventDate) {
      return {
        allowed: false,
        reason: 'event_ended',
        message: 'El sorteo ha finalizado'
      };
    }

    const counters = this.getCounters();
    const currentPeriod = this.getCurrentPeriod();
    
    // Verificar límite total
    if (counters.total >= this.totalLimit) {
      return {
        allowed: false,
        reason: 'total_limit_reached',
        message: 'Se ha alcanzado el límite total de lecturas'
      };
    }

    // Verificar límite del período actual
    if (currentPeriod === 'waiting') {
      const nextPeriod = this.getNextPeriod();
      return {
        allowed: false,
        reason: 'waiting_period',
        message: `Esperando al período ${nextPeriod === 'morning' ? 'matutino (08:00)' : 'vespertino (13:00)'}`,
        nextPeriod: nextPeriod
      };
    }

    const periodLimit = this.limits[currentPeriod].limit;
    if (counters[currentPeriod] >= periodLimit) {
      const nextPeriod = this.getNextPeriod();
      return {
        allowed: false,
        reason: 'period_limit_reached',
        message: `Límite del período ${currentPeriod === 'morning' ? 'matutino' : 'vespertino'} alcanzado`,
        nextPeriod: nextPeriod
      };
    }

    return { allowed: true };
  }

  // Obtener el siguiente período
  getNextPeriod() {
    const currentPeriod = this.getCurrentPeriod();
    if (currentPeriod === 'waiting' || currentPeriod === 'morning') {
      return 'morning';
    }
    return 'afternoon';
  }

  // Registrar una lectura (o múltiples)
  recordReading(count = 1) {
    const counters = this.getCounters();
    const currentPeriod = this.getCurrentPeriod();
    
    if (currentPeriod !== 'waiting') {
      counters.total += count;
      counters[currentPeriod] += count;
      
      localStorage.setItem(this.storageKeys.readings, JSON.stringify(counters));
      localStorage.setItem(this.storageKeys.currentPeriod, currentPeriod);
      
      console.log(`📊 ${count} lectura(s) registrada(s). Total: ${counters.total}, ${currentPeriod}: ${counters[currentPeriod]}`);
    }
  }

  // Obtener estadísticas de lecturas
  getReadingStats() {
    const counters = this.getCounters();
    const currentPeriod = this.getCurrentPeriod();
    
    return {
      total: {
        used: counters.total,
        limit: this.totalLimit,
        remaining: this.totalLimit - counters.total
      },
      morning: {
        used: counters.morning,
        limit: this.limits.morning.limit,
        remaining: this.limits.morning.limit - counters.morning
      },
      afternoon: {
        used: counters.afternoon,
        limit: this.limits.afternoon.limit,
        remaining: this.limits.afternoon.limit - counters.afternoon
      },
      currentPeriod: currentPeriod,
      nextPeriod: this.getNextPeriod()
    };
  }

  // Obtener tiempo restante hasta el siguiente período
  getTimeUntilNextPeriod() {
    const now = new Date();
    const currentPeriod = this.getCurrentPeriod();
    
    if (currentPeriod === 'waiting') {
      const nextPeriod = this.getNextPeriod();
      const nextTime = nextPeriod === 'morning' ? '08:00' : '13:00';
      const nextDateTime = new Date(now.toDateString() + ' ' + nextTime);
      
      if (nextDateTime <= now) {
        nextDateTime.setDate(nextDateTime.getDate() + 1);
      }
      
      return nextDateTime - now;
    }
    
    return 0;
  }

  // Formatear tiempo restante
  formatTimeRemaining(milliseconds) {
    const hours = Math.floor(milliseconds / (1000 * 60 * 60));
    const minutes = Math.floor((milliseconds % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((milliseconds % (1000 * 60)) / 1000);
    
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }
}

// Instancia singleton
export const readingLimitService = new ReadingLimitService();
export default readingLimitService;
