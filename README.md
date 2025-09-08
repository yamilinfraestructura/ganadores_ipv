# Sorteo IPV - Visualizador en Tiempo Real

Un proyecto React para visualizar ganadores de un sorteo en tiempo real desde Firebase Firestore.

## 🚀 Características

- **Autenticación por DNI**: Verificación de participantes registrados con formato automático
- **Tiempo Real**: Actualización automática de ganadores desde Firebase
- **Filtros Avanzados**: Por barrio y grupo con selectores dinámicos
- **Discriminación Visual**: Colores únicos por barrio y badges informativos
- **Estadísticas Optimizadas**: Contadores de ganadores, barrios y grupos
- **Control de Límites**: Sistema inteligente para gestionar lecturas del plan gratuito
- **Límite de Intentos**: Máximo 50,000 intentos de DNI por día por usuario
- **Rendimiento Optimizado**: Memoización y cache para lecturas eficientes
- **Diseño Responsive**: Optimizado para móviles y desktop
- **Animaciones Suaves**: Transiciones y efectos visuales modernos
- **Colores Corporativos**: Naranja (#FF6B35) y azul (#004E89)

## 🛠️ Tecnologías

- React 18 + Vite
- Firebase v9+ (modular SDK)
- CSS puro (sin frameworks)
- JavaScript (no TypeScript)

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── Login.jsx              # Componente de autenticación
│   ├── Login.css
│   ├── GanadoresList.jsx      # Lista principal de ganadores
│   ├── GanadoresList.css
│   ├── GanadorCard.jsx        # Tarjeta individual de ganador
│   ├── GanadorCard.css
│   ├── Filters.jsx            # Componente de filtros
│   ├── Filters.css
│   ├── ReadingLimitStatus.jsx # Estado de límites de lectura
│   ├── ReadingLimitStatus.css
│   ├── ReadingLimitModal.jsx  # Modal de límites alcanzados
│   └── ReadingLimitModal.css
├── services/
│   ├── firebase.js            # Configuración de Firebase
│   ├── authService.js         # Servicios de autenticación
│   ├── ganadoresService.js    # Servicios de ganadores
│   ├── readingLimitService.js # Control de límites de lectura
│   └── attemptLimitService.js # Control de intentos de DNI
├── styles/
│   └── main.css          # Estilos globales
├── utils/
│   └── dniUtils.js       # Utilidades para manejo de DNI
├── App.jsx               # Componente principal
└── main.jsx             # Punto de entrada
```

## 🔧 Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd ganadores_ipv
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Firebase Configurado**
   - ✅ Las credenciales del proyecto "sorteo-ipv" ya están configuradas
   - ✅ Firestore y Analytics inicializados

4. **Ejecutar en desarrollo**
   ```bash
   npm run dev
   ```

## 🔥 Configuración de Firebase

### Estructura de Datos

**Colección: `participantes`**
```javascript
{
  fullName: "Juan Pérez",
  document: "12345678",
  neighborhood: "Centro",
  createdAt: timestamp
}
```

**Colección: `ganadores`**
```javascript
{
  barrio: "Centro",
  grupo: "A",
  orderNumber: 1,
  fullName: "Juan Pérez",
  document: "12345678",
  position: 1,
  fecha: timestamp,
  timestamp: timestamp
}
```

### Reglas de Seguridad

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

**⚠️ Importante**: Configura estas reglas en Firebase Console → Firestore → Rules

### Índices Recomendados

**Configurar en Firebase Console → Firestore → Indexes:**

1. **Colección `ganadores`**:
   - Campo: `timestamp` (descendente)
   - Campo: `barrio` (ascendente) + `timestamp` (descendente)
   - Campo: `grupo` (ascendente) + `timestamp` (descendente)

2. **Colección `participantes`**:
   - Campo: `document` (ascendente)

## 🎨 Personalización

### Colores
- **Primario**: #004E89 (Azul)
- **Secundario**: #FF6B35 (Naranja)
- **Texto**: #333333
- **Fondo**: Gradiente azul-naranja

### Fuentes
- **Principal**: Roboto (Google Fonts)

## 📱 Funcionalidades

### Pantalla de Login
- Campo de entrada para DNI con formato automático (14.696.561)
- Validación en tiempo real de longitud (7-8 dígitos)
- Búsqueda flexible: acepta DNI con o sin puntos
- **Límite de 50,000 intentos por día** con contador visual
- Mensajes de error personalizados
- Animaciones de carga

### Pantalla Principal
- Lista de ganadores en tiempo real
- **Filtros por barrio y grupo** con selectores dinámicos
- **Estadísticas optimizadas**: ganadores totales, barrios y grupos
- **Discriminación visual** por barrio con colores únicos
- **Control de límites**: Monitoreo en tiempo real de lecturas
- Información del usuario logueado
- Botón de cerrar sesión
- Estados de carga y error
- **Optimización de rendimiento** con memoización

### Tarjetas de Ganadores
- Posición destacada con colores especiales (oro, plata, bronce)
- **Badges de barrio y grupo** con colores únicos
- Información completa del ganador
- Animaciones de entrada para nuevos ganadores
- Diseño responsive optimizado

## 🚀 Despliegue

### Vercel (Recomendado)
```bash
npm run build
# Subir carpeta dist a Vercel
```

### Netlify
```bash
npm run build
# Subir carpeta dist a Netlify
```

### Firebase Hosting
```bash
npm run build
firebase deploy
```

## 🔍 Desarrollo

### Scripts Disponibles
- `npm run dev` - Servidor de desarrollo
- `npm run build` - Build de producción
- `npm run preview` - Preview del build
- `npm run lint` - Linter (si está configurado)

### Estructura de Componentes

Todos los componentes siguen el patrón:
- Archivo `.jsx` con la lógica
- Archivo `.css` con los estilos
- Props tipadas con JSDoc (opcional)
- Manejo de estados de carga y error

## 📞 Soporte

Para soporte técnico o consultas sobre el proyecto, contactar al equipo de desarrollo.

## 📄 Licencia

Este proyecto es privado y confidencial. Todos los derechos reservados.