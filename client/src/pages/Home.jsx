import { useState, useEffect } from 'react';
import Header from '../components/Header.jsx';
import PracticeForm from '../components/PracticeForm.jsx';
import PracticeList from '../components/PracticeList.jsx';
import Chat from '../components/Chat.jsx';
import Modal from '../components/Modal.jsx';

function Home() {
  const [practicas, setPracticas] = useState(() => {
    const guardadas = localStorage.getItem('practicas');
    return guardadas ? JSON.parse(guardadas) : [];
  });

  const [vista, setVista] = useState('practicas'); // 'practicas' | 'chat'
  const [modal, setModal] = useState({
    isOpen: false,
    title: '',
    message: '',
    type: 'info'
  });

  // Persistir prácticas
  useEffect(() => {
    localStorage.setItem('practicas', JSON.stringify(practicas));
  }, [practicas]);

  const agregarPractica = (nueva) => {
    setPracticas([...practicas, nueva]);
    setModal({
      isOpen: true,
      title: 'Práctica registrada',
      message: `"${nueva.nombre}" se guardó correctamente.`,
      type: 'success'
    });
  };

  const eliminarPractica = (id) => {
    setPracticas(practicas.filter((p) => p.id !== id));
    setModal({
      isOpen: true,
      title: 'Práctica eliminada',
      message: 'La práctica fue removida del listado.',
      type: 'info'
    });
  };

  const mostrarErrorValidacion = (mensaje) => {
    setModal({
      isOpen: true,
      title: 'Datos incompletos',
      message: mensaje,
      type: 'warning'
    });
  };

  const cerrarModal = () => {
    setModal({ ...modal, isOpen: false });
  };

  return (
    <div className="app-container">
      <Header />

      <nav className="nav-tabs">
        <button
          className={vista === 'practicas' ? 'tab active' : 'tab'}
          onClick={() => setVista('practicas')}
        >
          📋 Prácticas
        </button>
        <button
          className={vista === 'chat' ? 'tab active' : 'tab'}
          onClick={() => setVista('chat')}
        >
          💬 Chat
        </button>
      </nav>

      <main className="main-content">
        {vista === 'practicas' && (
          <>
            <PracticeForm
              onAdd={agregarPractica}
              onValidationError={mostrarErrorValidacion}
            />
            <PracticeList
              practicas={practicas}
              onDelete={eliminarPractica}
            />
          </>
        )}

        {vista === 'chat' && <Chat />}
      </main>

      <Modal
        isOpen={modal.isOpen}
        onClose={cerrarModal}
        title={modal.title}
        message={modal.message}
        type={modal.type}
      />
    </div>
  );
}

export default Home;
