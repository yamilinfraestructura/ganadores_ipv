// Servicio para manejo offline y persistencia local
class OfflineService {
  constructor() {
    this.storageKey = 'sorteo_ipv_offline_data';
    this.isOnline = navigator.onLine;
    this.setupEventListeners();
  }

  // Configurar listeners de conectividad
  setupEventListeners() {
    window.addEventListener('online', () => {
      this.isOnline = true;
      console.log('🌐 Conexión restaurada');
      this.syncPendingData();
    });

    window.addEventListener('offline', () => {
      this.isOnline = false;
      console.log('📴 Modo offline activado');
    });
  }

  // Verificar estado de conexión
  isConnected() {
    return this.isOnline;
  }

  // Guardar datos offline
  saveOfflineData(key, data) {
    try {
      const offlineData = this.getOfflineData();
      offlineData[key] = {
        data,
        timestamp: Date.now(),
        synced: false
      };
      localStorage.setItem(this.storageKey, JSON.stringify(offlineData));
      return true;
    } catch (error) {
      console.error('Error guardando datos offline:', error);
      return false;
    }
  }

  // Obtener datos offline
  getOfflineData() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      return stored ? JSON.parse(stored) : {};
    } catch (error) {
      console.error('Error obteniendo datos offline:', error);
      return {};
    }
  }

  // Obtener datos específicos offline
  getOfflineDataByKey(key) {
    const offlineData = this.getOfflineData();
    return offlineData[key] || null;
  }

  // Marcar datos como sincronizados
  markAsSynced(key) {
    try {
      const offlineData = this.getOfflineData();
      if (offlineData[key]) {
        offlineData[key].synced = true;
        localStorage.setItem(this.storageKey, JSON.stringify(offlineData));
      }
    } catch (error) {
      console.error('Error marcando como sincronizado:', error);
    }
  }

  // Sincronizar datos pendientes
  async syncPendingData() {
    const offlineData = this.getOfflineData();
    const pendingKeys = Object.keys(offlineData).filter(
      key => !offlineData[key].synced
    );

    console.log(`🔄 Sincronizando ${pendingKeys.length} elementos pendientes`);

    for (const key of pendingKeys) {
      try {
        // Aquí implementarías la lógica de sincronización
        // Por ejemplo, enviar datos a Firebase
        console.log(`Sincronizando: ${key}`);
        this.markAsSynced(key);
      } catch (error) {
        console.error(`Error sincronizando ${key}:`, error);
      }
    }
  }

  // Limpiar datos antiguos (más de 7 días)
  cleanOldData() {
    const offlineData = this.getOfflineData();
    const sevenDaysAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
    
    Object.keys(offlineData).forEach(key => {
      if (offlineData[key].timestamp < sevenDaysAgo) {
        delete offlineData[key];
      }
    });

    localStorage.setItem(this.storageKey, JSON.stringify(offlineData));
  }

  // Obtener estadísticas offline
  getOfflineStats() {
    const offlineData = this.getOfflineData();
    const total = Object.keys(offlineData).length;
    const pending = Object.values(offlineData).filter(item => !item.synced).length;
    
    return {
      total,
      pending,
      synced: total - pending,
      isOnline: this.isOnline
    };
  }

  // Limpiar todos los datos offline
  clearAll() {
    localStorage.removeItem(this.storageKey);
  }
}

// Instancia singleton
export const offlineService = new OfflineService();

// Limpiar datos antiguos cada día
setInterval(() => {
  offlineService.cleanOldData();
}, 24 * 60 * 60 * 1000);

export default offlineService;
