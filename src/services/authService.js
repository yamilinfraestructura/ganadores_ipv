import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from './firebase';
import { formatDNIWithDots, cleanDNI } from '../utils/dniUtils';
import { readingLimitService } from './readingLimitService';

// Función para verificar si un DNI existe en la colección de participantes
export const verificarDNI = async (dni) => {
  try {
    // Verificar límites de lectura antes de hacer la consulta
    const limitCheck = readingLimitService.canRead();
    
    if (!limitCheck.allowed) {
      // Para la verificación de DNI, usar un error más específico
      const error = new Error('Límite de lecturas alcanzado');
      error.limitInfo = limitCheck;
      throw error;
    }

    const participantesRef = collection(db, 'participantes');
    
    // Buscar tanto con formato con puntos como sin puntos
    const dniWithDots = formatDNIWithDots(dni);
    const dniWithoutDots = cleanDNI(dni);
    
    // Crear queries para ambos formatos
    const q1 = query(participantesRef, where('document', '==', dniWithDots));
    const q2 = query(participantesRef, where('document', '==', dniWithoutDots));
    
    // Ejecutar ambas búsquedas
    const [querySnapshot1, querySnapshot2] = await Promise.all([
      getDocs(q1),
      getDocs(q2)
    ]);
    
    // Registrar las lecturas (2 consultas)
    readingLimitService.recordReading();
    readingLimitService.recordReading();
    
    // Verificar si encontramos el DNI en cualquiera de los formatos
    let foundDoc = null;
    
    if (!querySnapshot1.empty) {
      foundDoc = querySnapshot1.docs[0];
    } else if (!querySnapshot2.empty) {
      foundDoc = querySnapshot2.docs[0];
    }
    
    if (foundDoc) {
      // Si encontramos el DNI, devolvemos los datos del participante
      return {
        id: foundDoc.id,
        ...foundDoc.data()
      };
    } else {
      return null; // DNI no encontrado
    }
  } catch (error) {
    console.error('Error verificando DNI:', error);
    throw error;
  }
};
