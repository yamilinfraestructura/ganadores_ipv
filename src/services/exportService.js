// Servicio para exportar ganadores a PDF
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

class ExportService {
  constructor() {
    this.targetGanadores = 2; // Número total de ganadores esperados (cambiar a 344 para producción)
  }

  // Verificar si el sorteo está completo
  isSorteoComplete(ganadores) {
    return ganadores.length >= this.targetGanadores;
  }

  // Agrupar ganadores por barrio y grupo
  groupGanadoresByBarrioAndGrupo(ganadores) {
    const grouped = {};
    
    // Ordenar ganadores por timestamp ASCENDENTE (primer ganador primero)
    const ganadoresOrdenados = [...ganadores].sort((a, b) => {
      const timestampA = a.timestamp?.toDate ? a.timestamp.toDate() : new Date(a.timestamp);
      const timestampB = b.timestamp?.toDate ? b.timestamp.toDate() : new Date(b.timestamp);
      return timestampA - timestampB; // Orden ascendente
    });
    
    ganadoresOrdenados.forEach(ganador => {
      const barrio = ganador.barrio || 'Sin barrio';
      const grupo = ganador.grupo || 'Sin grupo';
      
      if (!grouped[barrio]) {
        grouped[barrio] = {};
      }
      
      if (!grouped[barrio][grupo]) {
        grouped[barrio][grupo] = [];
      }
      
      grouped[barrio][grupo].push(ganador);
    });

    return grouped;
  }

  // Generar PDF con la lista de ganadores
  async generatePDF(ganadores) {
    const doc = new jsPDF();
    const groupedGanadores = this.groupGanadoresByBarrioAndGrupo(ganadores);
    
    // Agregar logo (si está disponible) - Con object-fit: contain
    try {
      // Intentar cargar el logo desde la URL del navegador
      const logoUrl = '/src/assets/logo_ipv.png';
      const response = await fetch(logoUrl);
      if (response.ok) {
        const logoBlob = await response.blob();
        const logoBase64 = await this.blobToBase64(logoBlob);
        
        // Crear un contenedor con márgenes para el logo
        const containerWidth = 80;
        const containerHeight = 40;
        const containerX = 65;
        const containerY = 20;
        
        // Usar la función helper para object-fit: contain
        await this.addImageWithContain(doc, logoBase64, containerX, containerY, containerWidth, containerHeight);
        
        // Opcional: dibujar un borde del contenedor para debug
        // doc.setDrawColor(200, 200, 200);
        // doc.setLineWidth(0.5);
        // doc.rect(containerX, containerY, containerWidth, containerHeight);
        
      } else {
        throw new Error('Logo no encontrado');
      }
    } catch (error) {
      console.log('Logo no disponible, usando texto');
      doc.setFontSize(24);
      doc.setFont('helvetica', 'bold');
      doc.text('🏛️ IPV', 105, 35, { align: 'center' });
    }
    
    // Leyenda institucional - MUCHO más espacio entre elementos
    doc.setFontSize(10);
    doc.setFont('helvetica', 'italic');
    doc.text('Dirección de TICs - Subsecretaría de Innovación y Comunicación', 105, 70, { align: 'center' });
    doc.text('San Juan Gobierno', 105, 78, { align: 'center' });
    
    // Línea separadora - MUCHO más abajo
    doc.setDrawColor(255, 107, 53);
    doc.setLineWidth(0.5);
    doc.line(20, 90, 190, 90);
    
    // Título del sorteo - MUCHO más espacio
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text('SORTEO IPV - SAN JUAN - SEPTIEMBRE 2025', 105, 110, { align: 'center' });
    
    doc.setFontSize(16);
    doc.setFont('helvetica', 'normal');
    doc.text('Lista de Ganadores por Barrio y Grupo', 105, 122, { align: 'center' });
    
    doc.setFontSize(12);
    doc.text(`Total de Ganadores: ${ganadores.length}`, 105, 135, { align: 'center' });
    doc.text(`Fecha de Exportación: ${new Date().toLocaleDateString('es-AR')}`, 105, 145, { align: 'center' });
    
    let yPosition = 165;
    
    // Iterar por barrios
    Object.keys(groupedGanadores).sort().forEach(barrio => {
      const grupos = groupedGanadores[barrio];
      
      // Título del barrio
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text(`BARRIO: ${barrio.toUpperCase()}`, 20, yPosition);
      yPosition += 10;
      
      // Iterar por grupos dentro del barrio
      Object.keys(grupos).sort().forEach(grupo => {
        const ganadoresGrupo = grupos[grupo];
        
        // Título del grupo
        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        doc.text(`Grupo: ${grupo} (${ganadoresGrupo.length} ganadores)`, 25, yPosition);
        yPosition += 8;
        
        // Preparar datos para la tabla (ya están ordenados por timestamp ascendente)
        const tableData = ganadoresGrupo.map((ganador, index) => [
          ganador.orderNumber || ganador.position || (index + 1),
          ganador.fullName || 'Sin nombre',
          ganador.document || 'Sin DNI',
          ganador.position || 'Sin posición'
        ]);
        
        // Crear tabla
        autoTable(doc, {
          startY: yPosition,
          head: [['Orden', 'Nombre Completo', 'DNI', 'Posición']],
          body: tableData,
          theme: 'grid',
          headStyles: {
            fillColor: [255, 107, 53], // Naranja IPV
            textColor: [255, 255, 255],
            fontStyle: 'bold'
          },
          alternateRowStyles: {
            fillColor: [240, 240, 240]
          },
          margin: { left: 25, right: 20 },
          styles: {
            fontSize: 8,
            cellPadding: 3
          }
        });
        
        yPosition = doc.lastAutoTable.finalY + 10;
        
        // Verificar si necesitamos una nueva página
        if (yPosition > 250) {
          doc.addPage();
          yPosition = 20;
        }
      });
      
      yPosition += 5;
    });
    
    // Pie de página - MUCHO más espacio
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      
      // Línea separadora en el pie - MUCHO más espacio
      doc.setDrawColor(255, 107, 53);
      doc.setLineWidth(0.3);
      doc.line(20, 275, 190, 275);
      
      // Leyenda institucional - MUCHO más espacio
      doc.setFontSize(9);
      doc.setFont('helvetica', 'italic');
      doc.text('Dirección de TICs - Subsecretaría de Innovación y Comunicación', 105, 283, { align: 'center' });
      doc.text('San Juan Gobierno', 105, 290, { align: 'center' });
      
      // Número de página - MUCHO más espacio
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.text(`Página ${i} de ${pageCount}`, 105, 297, { align: 'center' });
    }
    
    return doc;
  }

  // Helper para convertir blob a base64
  blobToBase64(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  // Helper para agregar imagen con object-fit: contain
  addImageWithContain(doc, imageBase64, containerX, containerY, containerWidth, containerHeight) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        // Calcular el aspect ratio y ajustar para que quepa en el contenedor
        const aspectRatio = img.width / img.height;
        const containerAspectRatio = containerWidth / containerHeight;
        
        let finalWidth, finalHeight, finalX, finalY;
        
        if (aspectRatio > containerAspectRatio) {
          // La imagen es más ancha que el contenedor
          finalWidth = containerWidth;
          finalHeight = containerWidth / aspectRatio;
          finalX = containerX;
          finalY = containerY + (containerHeight - finalHeight) / 2;
        } else {
          // La imagen es más alta que el contenedor
          finalHeight = containerHeight;
          finalWidth = containerHeight * aspectRatio;
          finalX = containerX + (containerWidth - finalWidth) / 2;
          finalY = containerY;
        }
        
        // Agregar la imagen con las dimensiones calculadas (object-fit: contain)
        doc.addImage(imageBase64, 'PNG', finalX, finalY, finalWidth, finalHeight);
        resolve();
      };
      img.src = imageBase64;
    });
  }

  // Descargar PDF
  async downloadPDF(ganadores) {
    try {
      const doc = await this.generatePDF(ganadores);
      const fileName = `Sorteo_IPV_Septiembre_2025_Ganadores_${new Date().toISOString().slice(0, 10)}.pdf`;
      doc.save(fileName);
      return { success: true, message: 'PDF generado exitosamente' };
    } catch (error) {
      console.error('Error generando PDF:', error);
      return { success: false, message: 'Error al generar el PDF' };
    }
  }

  // Obtener estadísticas para el botón
  getExportStats(ganadores) {
    const total = ganadores.length;
    const isComplete = this.isSorteoComplete(ganadores);
    const remaining = Math.max(0, this.targetGanadores - total);
    
    return {
      total,
      target: this.targetGanadores,
      remaining,
      isComplete,
      progress: Math.min(100, (total / this.targetGanadores) * 100)
    };
  }
}

export const exportService = new ExportService();
