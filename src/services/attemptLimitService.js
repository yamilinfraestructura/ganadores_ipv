// Servicio para controlar los intentos de DNI por sesión
class AttemptLimitService {
  constructor() {
    this.maxAttempts = 100000;
    this.storageKey = 'sorteo_ipv_attempts';
    this.sessionKey = 'sorteo_ipv_session';
    
    this.initializeSession();
  }

  // Inicializar sesión
  initializeSession() {
    const today = new Date().toDateString();
    const lastSession = localStorage.getItem(this.sessionKey);
    
    // Si es un nuevo día, resetear intentos
    if (lastSession !== today) {
      this.resetAttempts();
      localStorage.setItem(this.sessionKey, today);
    }
  }

  // Obtener intentos actuales
  getAttempts() {
    const stored = localStorage.getItem(this.storageKey);
    return stored ? parseInt(stored) : 0;
  }

  // Registrar un intento
  recordAttempt() {
    const currentAttempts = this.getAttempts();
    const newAttempts = currentAttempts + 1;
    localStorage.setItem(this.storageKey, newAttempts.toString());
    return newAttempts;
  }

  // Verificar si se puede hacer un intento
  canAttempt() {
    const currentAttempts = this.getAttempts();
    return currentAttempts < this.maxAttempts;
  }

  // Obtener intentos restantes
  getRemainingAttempts() {
    const currentAttempts = this.getAttempts();
    return Math.max(0, this.maxAttempts - currentAttempts);
  }

  // Resetear intentos (para pruebas o nuevo día)
  resetAttempts() {
    localStorage.setItem(this.storageKey, '0');
  }

  // Obtener estadísticas
  getStats() {
    const currentAttempts = this.getAttempts();
    const remaining = this.getRemainingAttempts();
    
    return {
      current: currentAttempts,
      max: this.maxAttempts,
      remaining: remaining,
      canAttempt: this.canAttempt()
    };
  }

  // Verificar si se ha alcanzado el límite
  isLimitReached() {
    return !this.canAttempt();
  }

  // Obtener mensaje de error
  getLimitMessage() {
    const stats = this.getStats();
    
    if (stats.remaining === 0) {
      return {
        title: 'Límite de Intentos Alcanzado',
        message: 'Has alcanzado el límite máximo de 100,000 intentos por día. Intenta nuevamente mañana.',
        icon: '🚫'
      };
    }
    
    return null;
  }
}

// Instancia singleton
export const attemptLimitService = new AttemptLimitService();
export default attemptLimitService;
