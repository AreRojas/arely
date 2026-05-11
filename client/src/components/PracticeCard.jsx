import ResourceTag from './ResourceTag.jsx';

function PracticeCard({ practica, onDelete, onEdit }) {
  const colorDificultad = {
    'Básico': '#28a745',
    'Intermedio': '#ffc107',
    'Avanzado': '#dc3545'
  };

  // Estilos base idénticos para ambos botones
  const btnStyle = {
    flex: '1 1 0%',        // 🔑 Divide el espacio exactamente a la mitad
    minWidth: 0,           // Evita desbordes
    padding: '12px 16px',
    borderRadius: '10px',
    border: 'none',
    fontSize: '0.95rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    whiteSpace: 'nowrap',  // 🔑 Evita que el texto cambie el alto/ancho
    boxSizing: 'border-box'
  };

  return (
    <article className="practice-card">
      <div className="card-header">
        <h3>{practica.nombre}</h3>
        <span
          className="badge-dificultad"
          style={{ backgroundColor: colorDificultad[practica.dificultad] }}
        >
          {practica.dificultad}
        </span>
      </div>

      <p><strong>Tema:</strong> {practica.tema}</p>
      <p><strong>Objetivo:</strong> {practica.objetivo}</p>
      {practica.evidencia && (
        <p><strong>Evidencia:</strong> {practica.evidencia}</p>
      )}
      <p><strong>Fecha:</strong> {practica.fecha}</p>

      {practica.herramientas?.length > 0 && (
        <div className="resources">
          <strong>Recursos:</strong>
          <div className="resource-tags">
            {practica.herramientas.map((h, i) => (
              <ResourceTag key={i} resource={h} />
            ))}
          </div>
        </div>
      )}

      {/* ✅ CONTENEDOR DE BOTONES */}
      <div style={{ 
        display: 'flex', 
        gap: '12px', 
        marginTop: '20px',
        paddingTop: '16px',
        borderTop: '1px dashed #e2e8f0',
        width: '100%'
      }}>
        <button 
          onClick={() => onEdit(practica)}
          style={{
            ...btnStyle,
            background: '#2563eb',
            color: '#ffffff'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#1e40af';
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(37, 99, 235, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#2563eb';
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          ️ Editar
        </button>

        <button 
          onClick={() => onDelete(practica.id)}
          style={{
            ...btnStyle,
            background: '#ef4444',
            color: '#ffffff'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#dc2626';
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(239, 68, 68, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#ef4444';
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          ️ Eliminar
        </button>
      </div>
    </article>
  );
}

export default PracticeCard;