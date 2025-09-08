// Utilidades para el manejo de DNI

/**
 * Formatea un DNI agregando puntos cada 3 dígitos desde la derecha
 * @param {string|number} dni - El DNI a formatear
 * @returns {string} - DNI formateado con puntos (ej: "14.696.561")
 */
export const formatDNIWithDots = (dni) => {
  if (!dni) return '';
  
  const numbers = dni.toString().replace(/\D/g, '');
  
  if (numbers.length <= 3) {
    return numbers;
  } else if (numbers.length <= 6) {
    return numbers.slice(0, -3) + '.' + numbers.slice(-3);
  } else {
    return numbers.slice(0, -6) + '.' + numbers.slice(-6, -3) + '.' + numbers.slice(-3);
  }
};

/**
 * Remueve todos los caracteres no numéricos de un DNI
 * @param {string} dni - El DNI a limpiar
 * @returns {string} - DNI solo con números
 */
export const cleanDNI = (dni) => {
  if (!dni) return '';
  return dni.toString().replace(/\D/g, '');
};

/**
 * Valida el formato y longitud de un DNI
 * @param {string} dni - El DNI a validar
 * @returns {object} - { isValid: boolean, error: string|null }
 */
export const validateDNI = (dni) => {
  const numbers = cleanDNI(dni);
  
  if (numbers.length === 0) {
    return { isValid: false, error: 'Por favor ingresa tu DNI' };
  }
  
  if (numbers.length < 7) {
    return { isValid: false, error: 'El DNI debe tener al menos 7 dígitos' };
  }
  
  if (numbers.length > 8) {
    return { isValid: false, error: 'El DNI no puede tener más de 8 dígitos' };
  }
  
  return { isValid: true, error: null };
};
