import React from 'react';
import { Link } from 'react-router-dom';
import './Conocenos.css';

const Conocenos = () => {
  return (
    <div className="conocenos-container">
      <div className="conocenos-header">
        <div className="logo-container">
          <img src="https://tramite.sanjuan.gob.ar/tpf/img/logoshare.png" alt="Logo Gobierno de San Juan" className="logo-gobierno" />
          <div className="title-text">
            <h1>Dirección de TICs</h1>
            <h2>Ministerio de Infraestructura, Agua y Energía</h2>
          </div>
        </div>
        <Link to="/" className="back-button">
          ← Volver al Sorteo
        </Link>
      </div>

      <main className="conocenos-content">
        <div className="conocenos-card">
          <div className="card-header">
            <h3>¿Quiénes Somos?</h3>
          </div>
          
          <div className="card-body">
            <p className="intro-text">
              La Dirección de TICs es el área encargada de la transformación digital 
              y el desarrollo tecnológico del Ministerio de Infraestructura, Agua y Energía (MIAyE) 
              del Gobierno de San Juan, brindando soluciones innovadoras para modernizar los servicios públicos.
            </p>

            <div className="achievements-section">
              <h4 className="section-title">Nuestros Logros Recientes</h4>
              
              <div className="achievement-item">
                <div className="achievement-icon">🏠</div>
                <div className="achievement-content">
                  <h5>Desarrollos para el Instituto Provincial de la Vivienda</h5>
                  <p className="achievement-period">Últimos 6 meses</p>
                  <ul className="achievement-list">
                    <li><strong>Nuevo Sistema de Registro de Ganadores:</strong> Plataforma digital para gestión transparente de participantes</li>
                    <li><strong>Sorteador Digital de Posiciones:</strong> Herramienta que garantiza transparencia total en los sorteos</li>
                    <li><strong>Datos de Sorteos en Tiempo Real:</strong> Visualización instantánea de resultados para mayor transparencia</li>
                  </ul>
                </div>
              </div>

              <div className="achievement-item">
                <div className="achievement-icon">🔧</div>
                <div className="achievement-content">
                  <h5>Mejoras Continuas en el Portal IPV</h5>
                  <p className="achievement-period">Soporte permanente</p>
                  <ul className="achievement-list">
                    <li>Optimización de la seguridad del portal</li>
                    <li>Mejoras en la experiencia de usuario</li>
                    <li>Actualizaciones constantes de funcionalidades</li>
                  </ul>
                </div>
              </div>

              <div className="achievement-item">
                <div className="achievement-icon">🌐</div>
                <div className="achievement-content">
                  <h5>Integración con CIDI (Ciudadano Digital)</h5>
                  <p className="achievement-period">Nuevas integraciones</p>
                  <ul className="achievement-list">
                    <li>Conectividad con la plataforma de Ciudadano Digital</li>
                    <li>Simplificación de trámites para los ciudadanos</li>
                    <li>Acceso unificado a servicios gubernamentales</li>
                  </ul>
                </div>
              </div>

              <div className="achievement-item">
                <div className="achievement-icon">💾</div>
                <div className="achievement-content">
                  <h5>Infraestructura de Datos Avanzada</h5>
                  <p className="achievement-period">Integración de servidores</p>
                  <ul className="achievement-list">
                    <li>Integración de Servidores NAS Synology para mayor seguridad</li>
                    <li>Implementación de servidores QNAP para administración de datos</li>
                    <li>Mejora en la gestión de datos de Obra Pública</li>
                  </ul>
                </div>
              </div>

              <div className="achievement-item">
                <div className="achievement-icon">⚙️</div>
                <div className="achievement-content">
                  <h5>Soporte Técnico Especializado</h5>
                  <p className="achievement-period">Soporte diario</p>
                  <ul className="achievement-list">
                    <li>Mantenimiento continuo de la infraestructura tecnológica</li>
                    <li>Soporte especializado al Ministerio de Infraestructura, Agua y Energía</li>
                    <li>Monitoreo 24/7 de sistemas críticos</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="technologies-section">
              <h4 className="tech-title">Tecnologías que Utilizamos</h4>
              <div className="tech-carousel-container">
                <div className="tech-carousel">
                <div className="tech-item">
                  <div className="tech-logo react-logo">⚛️</div>
                  <span className="tech-name">React</span>
                </div>
                <div className="tech-item">
                  <div className="tech-logo flutter-logo">
                    <img src="https://w7.pngwing.com/pngs/67/315/png-transparent-flutter-hd-logo-thumbnail.png" alt="Flutter" />
                  </div>
                  <span className="tech-name">Flutter</span>
                </div>
                <div className="tech-item">
                  <div className="tech-logo dart-logo">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Dart-logo-icon.svg/2048px-Dart-logo-icon.svg.png" alt="Dart" />
                  </div>
                  <span className="tech-name">Dart</span>
                </div>
                <div className="tech-item">
                  <div className="tech-logo node-logo">🟢</div>
                  <span className="tech-name">Node.js</span>
                </div>
                <div className="tech-item">
                  <div className="tech-logo js-logo">JS</div>
                  <span className="tech-name">JavaScript</span>
                </div>
                <div className="tech-item">
                  <div className="tech-logo sqlite-logo">🗄️</div>
                  <span className="tech-name">SQLite</span>
                </div>
                <div className="tech-item">
                  <div className="tech-logo mysql-logo">🐬</div>
                  <span className="tech-name">MySQL</span>
                </div>
                <div className="tech-item">
                  <div className="tech-logo supabase-logo">⚡</div>
                  <span className="tech-name">Supabase</span>
                </div>
                <div className="tech-item">
                  <div className="tech-logo firebase-logo">🔥</div>
                  <span className="tech-name">Firebase</span>
                </div>
                <div className="tech-item">
                  <div className="tech-logo synology-logo">Sy</div>
                  <span className="tech-name">Synology</span>
                </div>
                <div className="tech-item">
                  <div className="tech-logo qnap-logo">Q</div>
                  <span className="tech-name">QNAP</span>
                </div>
                </div>
                <div className="scroll-indicator">
                  <span className="scroll-text">Desliza para ver más</span>
                  <div className="scroll-arrow">→</div>
                </div>
              </div>
            </div>

            <div className="upcoming-projects-section">
              <h4 className="section-title">Próximos Proyectos</h4>
              
              <div className="project-item">
                <div className="project-icon">🌐</div>
                <div className="project-content">
                  <h5>Integración de datos en tiempo real de sorteadores de Caja de Acción Social</h5>
                  <p className="project-description">Internet de las Cosas (IoT) para modernizar los procesos de sorteo</p>
                </div>
              </div>

              <div className="project-item">
                <div className="project-icon">🏠</div>
                <div className="project-content">
                  <h5>Modernización del sistema de inscripciones de nuevos inscriptos en el IPV</h5>
                  <p className="project-description">Plataforma digital para agilizar y mejorar el proceso de inscripción</p>
                </div>
              </div>

              <div className="project-item">
                <div className="project-icon">🤝</div>
                <div className="project-content">
                  <h5>Coordinación de nuevas metodologías de trabajo en conjunto con Gobierno Digital</h5>
                  <p className="project-description">Implementación de mejores prácticas y estándares digitales</p>
                </div>
              </div>
            </div>

            <div className="contact-info">
              <h4>Contacto</h4>
              <p>📧 tics@sanjuangobierno.gob.ar</p>
              <p>📞 (0264) 4XX-XXXX</p>
              <p>📍 San Juan, Argentina</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Conocenos;
