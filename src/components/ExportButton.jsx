import React, { useState } from 'react';
import { exportService } from '../services/exportService';
import './ExportButton.css';

const ExportButton = ({ ganadores }) => {
  const [isExporting, setIsExporting] = useState(false);
  const [exportMessage, setExportMessage] = useState('');

  const stats = exportService.getExportStats(ganadores);

  const handleExport = async () => {
    setIsExporting(true);
    setExportMessage('');

    try {
      const result = await exportService.downloadPDF(ganadores);
      
      if (result.success) {
        setExportMessage('✅ PDF descargado exitosamente');
      } else {
        setExportMessage(`❌ ${result.message}`);
      }
    } catch (error) {
      setExportMessage('❌ Error inesperado al generar el PDF');
      console.error('Error en exportación:', error);
    } finally {
      setIsExporting(false);
      // Limpiar mensaje después de 3 segundos
      setTimeout(() => setExportMessage(''), 3000);
    }
  };

  if (!stats.isComplete) {
    return (
      <div className="export-progress">
        <div className="progress-info">
          <h3>📊 Progreso del Sorteo</h3>
          <div className="progress-stats">
            <span className="current-count">{stats.total}</span>
            <span className="separator">/</span>
            <span className="target-count">{stats.target}</span>
            <span className="ganadores-text">ganadores</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${stats.progress}%` }}
            ></div>
          </div>
          <p className="remaining-text">
            Faltan {stats.remaining} ganadores para completar el sorteo
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="export-section">
      <div className="export-complete">
        <h3>🎉 ¡Sorteo Completado!</h3>
        <p>Se han registrado {stats.total} ganadores. Ya puedes descargar la lista completa.</p>
        
        <button 
          className="export-button"
          onClick={handleExport}
          disabled={isExporting}
        >
          {isExporting ? (
            <>
              <span className="loading-spinner"></span>
              Generando PDF...
            </>
          ) : (
            <>
              📄 Descargar Lista de Ganadores
            </>
          )}
        </button>
        
        {exportMessage && (
          <div className={`export-message ${exportMessage.includes('✅') ? 'success' : 'error'}`}>
            {exportMessage}
          </div>
        )}
      </div>
    </div>
  );
};

export default ExportButton;
