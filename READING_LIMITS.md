# 📊 Sistema de Control de Límites de Lectura

## 🎯 Objetivo
Gestionar eficientemente las lecturas del plan gratuito de Firebase (1.3M lecturas/día) distribuyendo el uso en períodos específicos del 25 de septiembre de 2025.

## ⏰ Distribución de Límites

### 📅 25 de Septiembre 2025
- **Total del día**: 1,300,000 lecturas
- **Período matutino (10:00 - 13:00)**: 300,000 lecturas
- **Período vespertino (13:00 - 16:00)**: 700,000 lecturas
- **Evento finaliza**: 16:00

## 🔧 Funcionamiento

### 1. **Control Automático**
- Verificación antes de cada lectura a Firestore
- Bloqueo automático cuando se alcanzan los límites
- Reinicio diario de contadores

### 2. **Límite de Intentos de DNI**
- **Máximo 50,000 intentos por día** por usuario
- Contador visual en el formulario de login
- Reset diario automático
- Persistencia entre sesiones

### 2. **Períodos de Espera**
- **Antes de 10:00**: Sistema en espera
- **10:00 - 13:00**: Período matutino activo
- **13:00 - 16:00**: Período vespertino activo
- **Después de 16:00**: Evento finalizado

### 3. **Estados del Sistema**
- ✅ **Activo**: Lecturas permitidas
- ⏳ **Esperando**: En espera del próximo período
- 🚫 **Límite alcanzado**: Período agotado
- 🏁 **Evento finalizado**: Sorteo terminado

## 📱 Interfaz de Usuario

### **Panel de Estado**
- Contador en tiempo real de lecturas
- Barras de progreso por período
- Tiempo restante hasta próximo período
- Estado actual del sistema

### **Modal de Límite Alcanzado**
- Mensaje explicativo del estado
- Countdown hasta próximo período
- Información de límites del plan gratuito
- Botón de confirmación

## 🛠️ Implementación Técnica

### **Servicios**
- `readingLimitService.js`: Lógica de control de límites
- Integración en `authService.js` y `ganadoresService.js`
- Persistencia en localStorage

### **Componentes**
- `ReadingLimitStatus.jsx`: Panel de estado
- `ReadingLimitModal.jsx`: Modal de límites
- Integración en `GanadoresList.jsx`

### **Características**
- ✅ Verificación previa a cada lectura
- ✅ Registro automático de lecturas
- ✅ Persistencia entre sesiones
- ✅ Reinicio diario automático
- ✅ Countdown en tiempo real
- ✅ Mensajes informativos

## 📊 Monitoreo

### **Métricas Disponibles**
- Lecturas totales del día
- Lecturas por período
- Lecturas restantes
- Intentos de DNI utilizados (máximo 50,000)
- Tiempo hasta próximo período
- Estado actual del sistema

### **Almacenamiento**
- **localStorage**: Contadores y estado
- **Reset diario**: Automático a las 00:00
- **Persistencia**: Entre sesiones del navegador

## 🚀 Beneficios

### **Para el Plan Gratuito**
- ✅ Uso eficiente de las 1.3M lecturas
- ✅ Distribución controlada por períodos
- ✅ Prevención de sobrecarga
- ✅ Optimización de costos

### **Para los Usuarios**
- ✅ Transparencia total del sistema
- ✅ Información en tiempo real
- ✅ Experiencia fluida
- ✅ Comunicación clara de límites

### **Para el Evento**
- ✅ Control total del tráfico
- ✅ Gestión predecible de recursos
- ✅ Monitoreo en tiempo real
- ✅ Prevención de interrupciones

## 🔄 Flujo de Funcionamiento

1. **Usuario accede** → Verificación de límites
2. **Lectura permitida** → Ejecutar consulta + Registrar lectura
3. **Límite alcanzado** → Mostrar modal + Bloquear acceso
4. **Nuevo período** → Reiniciar contador + Habilitar acceso
5. **Evento finalizado** → Bloquear completamente

## 📈 Escalabilidad

### **Futuras Mejoras**
- Configuración dinámica de límites
- Múltiples eventos por día
- Límites por usuario
- Analytics avanzados
- Notificaciones push

### **Personalización**
- Horarios configurables
- Límites ajustables
- Mensajes personalizables
- Temas visuales

## 🎯 Resultado Final

Un sistema robusto que permite:
- ✅ Utilizar eficientemente el plan gratuito de Firebase
- ✅ Distribuir el tráfico en períodos controlados
- ✅ Proporcionar transparencia total a los usuarios
- ✅ Mantener la experiencia fluida durante el evento
- ✅ Prevenir sobrecargas y costos inesperados
