import { useState, useEffect } from 'react';

// Fecha mínima permitida: 11 de mayo de 2026 (formato ISO)
const FECHA_MINIMA = '2026-05-11';

function PracticeForm({ onAdd, onEdit, onValidationError, practiceToEdit }) {
  const [form, setForm] = useState({
    nombre: '',
    tema: '',
    objetivo: '',
    herramientas: '',
    evidencia: '',
    fecha: '',
    dificultad: 'Básico'
  });

  const [isEditing, setIsEditing] = useState(false);

  // Cargar práctica cuando practiceToEdit cambie
  useEffect(() => {
    if (practiceToEdit) {
      setForm({
        nombre: practiceToEdit.nombre || '',
        tema: practiceToEdit.tema || '',
        objetivo: practiceToEdit.objetivo || '',
        herramientas: Array.isArray(practiceToEdit.herramientas) 
          ? practiceToEdit.herramientas.join(', ') 
          : practiceToEdit.herramientas || '',
        evidencia: practiceToEdit.evidencia || '',
        fecha: practiceToEdit.fecha || '',
        dificultad: practiceToEdit.dificultad || 'Básico'
      });
      setIsEditing(true);
    } else {
      // Resetear si no hay práctica para editar
      resetForm();
    }
  }, [practiceToEdit]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({
      nombre: '',
      tema: '',
      objetivo: '',
      herramientas: '',
      evidencia: '',
      fecha: '',
      dificultad: 'Básico'
    });
    setIsEditing(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validación de campos obligatorios
    if (!form.nombre || !form.tema || !form.objetivo || !form.fecha) {
      onValidationError('Completa los campos obligatorios: nombre, tema, objetivo y fecha.');
      return;
    }

    // 🔒 Validación: la fecha debe ser >= 11/05/2026
    if (form.fecha < FECHA_MINIMA) {
      onValidationError('La fecha debe ser del 11/05/2026 en adelante.');
      return;
    }

    const practiceData = {
      ...form,
      id: isEditing ? practiceToEdit.id : Date.now(),
      herramientas: form.herramientas.split(',').map((h) => h.trim()).filter(Boolean)
    };

    // Llamar a onEdit si estamos editando, sino a onAdd
    if (isEditing && onEdit) {
      onEdit(practiceData);
    } else {
      onAdd(practiceData);
    }

    // Reset del formulario
    resetForm();
  };

  return (
    <form className="practice-form" onSubmit={handleSubmit}>
      <h2>{isEditing ? '✏️ Editar práctica' : '📝 Registrar nueva práctica'}</h2>

      <div className="form-group">
        <label>Nombre de la práctica *</label>
        <input
          type="text"
          name="nombre"
          value={form.nombre}
          onChange={handleChange}
          placeholder="Ej. Práctica de APIs REST"
        />
      </div>

      <div className="form-group">
        <label>Tema *</label>
        <input
          type="text"
          name="tema"
          value={form.tema}
          onChange={handleChange}
          placeholder="Ej. Desarrollo Web"
        />
      </div>

      <div className="form-group">
        <label>Objetivo *</label>
        <textarea
          name="objetivo"
          value={form.objetivo}
          onChange={handleChange}
          placeholder="Lo que se espera lograr..."
          rows="3"
        />
      </div>

      <div className="form-group">
        <label>Herramientas requeridas (separadas por coma)</label>
        <input
          type="text"
          name="herramientas"
          value={form.herramientas}
          onChange={handleChange}
          placeholder="VS Code, Postman, GitHub"
        />
      </div>

      <div className="form-group">
        <label>Evidencia esperada</label>
        <input
          type="text"
          name="evidencia"
          value={form.evidencia}
          onChange={handleChange}
          placeholder="Ej. Reporte PDF + capturas"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Fecha de realización *</label>
          <input
            type="date"
            name="fecha"
            value={form.fecha}
            onChange={handleChange}
            min={FECHA_MINIMA}
          />
        </div>

        <div className="form-group">
          <label>Nivel de dificultad</label>
          <select name="dificultad" value={form.dificultad} onChange={handleChange}>
            <option value="Básico">Básico</option>
            <option value="Intermedio">Intermedio</option>
            <option value="Avanzado">Avanzado</option>
          </select>
        </div>
      </div>

      <div className="form-actions" style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
        <button type="submit" className="btn-primary">
          {isEditing ? '💾 Actualizar práctica' : '✅ Guardar práctica'}
        </button>
        
        {isEditing && (
          <button 
            type="button" 
            className="btn-secondary"
            onClick={resetForm}
            style={{
              background: '#6c757d',
              color: 'white',
              padding: '14px 28px',
              border: 'none',
              borderRadius: '12px',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: '600',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.background = '#5a6268'}
            onMouseLeave={(e) => e.target.style.background = '#6c757d'}
          >
            ❌ Cancelar edición
          </button>
        )}
      </div>
    </form>
  );
}

export default PracticeForm;