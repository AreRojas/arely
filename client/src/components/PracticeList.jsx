import { useState } from 'react';
import PracticeForm from './PracticeForm';
import PracticeCard from './PracticeCard';
import Chat from './Chat';

function PracticeList() {
  const [practicas, setPracticas] = useState([]);
  const [practicaEnEdicion, setPracticaEnEdicion] = useState(null);
  const [activeTab, setActiveTab] = useState('practices');

  const handleAdd = (nuevaPractica) => {
    setPracticas([...practicas, nuevaPractica]);
    setPracticaEnEdicion(null);
  };

  const handleEdit = (practicaActualizada) => {
    setPracticas(practicas.map(p => 
      p.id === practicaActualizada.id ? practicaActualizada : p
    ));
    setPracticaEnEdicion(null);
  };

  const handleDelete = (id) => {
    setPracticas(practicas.filter(p => p.id !== id));
  };

  const iniciarEdicion = (practica) => {
    setPracticaEnEdicion(practica);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showError = (mensaje) => {
    alert(mensaje);
  };

  return (
    <div>
      {/* Tabs */}
      <div style={{ 
        display: 'flex', 
        gap: '10px', 
        marginBottom: '20px',
        justifyContent: 'center'
      }}>
        <button
          onClick={() => setActiveTab('practices')}
          style={{
            padding: '12px 32px',
            border: 'none',
            background: activeTab === 'practices' ? '#2563eb' : 'white',
            color: activeTab === 'practices' ? 'white' : '#555',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          📚 Prácticas
        </button>
        <button
          onClick={() => setActiveTab('chat')}
          style={{
            padding: '12px 32px',
            border: 'none',
            background: activeTab === 'chat' ? '#2563eb' : 'white',
            color: activeTab === 'chat' ? 'white' : '#555',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          💬 Chat
        </button>
      </div>

      {/* Contenido */}
      {activeTab === 'practices' ? (
        <div>
          <PracticeForm 
            onAdd={handleAdd}
            onEdit={handleEdit}
            onValidationError={showError}
            practiceToEdit={practicaEnEdicion}
          />

          <section className="practice-list">
            <h2>Prácticas registradas ({practicas.length})</h2>
            
            {practicas.length === 0 ? (
              <div className="empty-state">
                <p>📋 No hay prácticas registradas todavía.</p>
                <p>Usa el formulario para añadir la primera.</p>
              </div>
            ) : (
              <div className="cards-grid">
                {practicas.map((p) => (
                  <PracticeCard 
                    key={p.id} 
                    practica={p} 
                    onDelete={handleDelete}
                    onEdit={iniciarEdicion}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      ) : (
        <Chat />
      )}
    </div>
  );
}

export default PracticeList;