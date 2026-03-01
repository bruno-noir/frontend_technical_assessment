import { Handle } from 'reactflow';
import { useStore } from '../store';

export const BaseNode = ({ id, label, children, handles = [], style = {} }) => {
  const deleteNode = useStore(state => state.deleteNode);

  return (
    <div style={{
      minWidth: 200, 
      background: '#fff',
      border: '1px solid #4f46e5', 
      borderRadius: 8, 
      padding: 15, 
      position: 'relative', 
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)', 
      ...style
    }}>
      <button 
        onClick={() => deleteNode(id)}
        style={{
          position: 'absolute',
          top: 8,
          right: 8,
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          color: '#9ca3af',
          fontSize: 18,
          lineHeight: 1
        }}
        title="Delete Node"
        onMouseEnter={(e) => e.target.style.color = '#ef4444'} // turns red on hover
        onMouseLeave={(e) => e.target.style.color = '#9ca3af'}
      >
        ×
      </button>

      <div style={{ 
        fontWeight: 600, 
        borderBottom: '1px solid #eee', 
        paddingBottom: 8, 
        marginBottom: 12, 
        color: '#1f2937',
        fontSize: 14
      }}>
        {label}
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13, color: '#4b5563' }}>
        {children}
      </div>

      {handles.map((h) => (
        <Handle
          key={`${id}-${h.id}`}
          type={h.type}
          position={h.position}
          id={h.id}
          style={h.style}
        />
      ))}
    </div>
  );
};