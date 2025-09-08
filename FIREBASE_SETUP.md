# 🔥 Configuración de Firebase - Sorteo IPV

## ✅ Estado Actual
- **Firebase configurado**: ✅ Credenciales del proyecto "sorteo-ipv" integradas
- **Firestore**: ✅ Inicializado y listo para usar
- **Analytics**: ✅ Configurado para métricas

## 📊 Estructura de Datos

### Colección: `participantes`
```javascript
{
  fullName: "Juan Pérez",
  document: "14.696.561", // DNI con formato
  neighborhood: "Centro",
  createdAt: timestamp
}
```

### Colección: `ganadores`
```javascript
{
  barrio: "Centro",
  grupo: "A",
  orderNumber: 1,
  fullName: "Juan Pérez",
  document: "14.696.561",
  position: 1,
  fecha: timestamp,
  timestamp: timestamp
}
```

## 🔒 Reglas de Seguridad

### Firestore Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Permitir lectura de participantes para verificación
    match /participantes/{document} {
      allow read: if true;
    }
    
    // Permitir lectura de ganadores para visualización
    match /ganadores/{document} {
      allow read: if true;
    }
  }
}
```

**Configurar en**: Firebase Console → Firestore → Rules

## 📈 Índices Recomendados

### Colección `ganadores`
1. **Índice simple**:
   - Campo: `timestamp` (descendente)

2. **Índices compuestos** (para filtros):
   - Campo: `barrio` (ascendente) + `timestamp` (descendente)
   - Campo: `grupo` (ascendente) + `timestamp` (descendente)

### Colección `participantes`
1. **Índice simple**:
   - Campo: `document` (ascendente)

**Configurar en**: Firebase Console → Firestore → Indexes

## 🚀 Pasos para Activar

1. **Crear las colecciones**:
   - Ir a Firebase Console → Firestore → Data
   - Crear colección `participantes`
   - Crear colección `ganadores`

2. **Configurar reglas de seguridad**:
   - Ir a Firebase Console → Firestore → Rules
   - Copiar y pegar las reglas de arriba
   - Publicar cambios

3. **Crear índices**:
   - Ir a Firebase Console → Firestore → Indexes
   - Crear los índices recomendados
   - Esperar a que se construyan

4. **Agregar datos de prueba**:
   - Agregar algunos participantes en la colección `participantes`
   - Agregar algunos ganadores en la colección `ganadores`

## 📱 Funcionalidades Activas

- ✅ **Autenticación por DNI**: Verificación automática
- ✅ **Tiempo real**: Actualización automática de ganadores
- ✅ **Filtros**: Por barrio y grupo
- ✅ **Estadísticas**: Contadores dinámicos
- ✅ **Responsive**: Optimizado para móviles
- ✅ **Analytics**: Métricas de uso

## 🔧 Comandos Útiles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

## 📞 Soporte

Si tienes problemas con la configuración de Firebase, verifica:
1. Que las reglas de seguridad estén publicadas
2. Que los índices estén construidos
3. Que las colecciones tengan la estructura correcta
4. Que los datos de prueba estén agregados
