// Servicio de caché para optimizar lecturas de Firebase
class CacheService {
  constructor() {
    this.cache = new Map();
    this.cacheExpiry = new Map();
    this.defaultTTL = 5 * 60 * 1000; // 5 minutos por defecto
  }

  // Generar clave de caché
  generateKey(collection, filters = {}) {
    const filterString = Object.keys(filters)
      .sort()
      .map(key => `${key}:${filters[key]}`)
      .join('|');
    return `${collection}${filterString ? `|${filterString}` : ''}`;
  }

  // Verificar si el caché es válido
  isValid(key) {
    const expiry = this.cacheExpiry.get(key);
    return expiry && Date.now() < expiry;
  }

  // Obtener datos del caché
  get(key) {
    if (this.isValid(key)) {
      return this.cache.get(key);
    }
    return null;
  }

  // Guardar datos en caché
  set(key, data, ttl = this.defaultTTL) {
    this.cache.set(key, data);
    this.cacheExpiry.set(key, Date.now() + ttl);
  }

  // Limpiar caché expirado
  cleanExpired() {
    const now = Date.now();
    for (const [key, expiry] of this.cacheExpiry.entries()) {
      if (now >= expiry) {
        this.cache.delete(key);
        this.cacheExpiry.delete(key);
      }
    }
  }

  // Limpiar todo el caché
  clear() {
    this.cache.clear();
    this.cacheExpiry.clear();
  }

  // Obtener estadísticas del caché
  getStats() {
    return {
      size: this.cache.size,
      keys: Array.from(this.cache.keys()),
      memoryUsage: this.estimateMemoryUsage()
    };
  }

  // Estimar uso de memoria
  estimateMemoryUsage() {
    let totalSize = 0;
    for (const [key, value] of this.cache.entries()) {
      totalSize += key.length * 2; // Unicode characters
      totalSize += JSON.stringify(value).length * 2;
    }
    return totalSize;
  }
}

// Instancia singleton
export const cacheService = new CacheService();

// Limpiar caché cada 10 minutos
setInterval(() => {
  cacheService.cleanExpired();
}, 10 * 60 * 1000);

export default cacheService;
