function ResourceTag({ resource }) {
  const colores = {
    'VS Code': '#007ACC',
    'Postman': '#FF6C37',
    'GitHub': '#24292e',
    'Node.js': '#68A063',
    'React': '#61DAFB',
    'MongoDB': '#47A248'
  };

  const color = colores[resource] || '#6c757d';

  return (
    <span
      style={{
        backgroundColor: color,
        color: '#fff',
        display: 'inline-flex',
        alignItems: 'center',
        padding: '4px 10px',
        borderRadius: '999px',
        fontSize: '0.75rem',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.15)',
        transition: 'all 0.2s ease',
        cursor: 'default'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-1px)';
        e.currentTarget.style.boxShadow = '0 3px 6px rgba(0,0,0,0.2)';
        e.currentTarget.style.filter = 'brightness(1.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = '';
        e.currentTarget.style.boxShadow = '';
        e.currentTarget.style.filter = '';
      }}
    >
      {resource}
    </span>
  );
}

export default ResourceTag;