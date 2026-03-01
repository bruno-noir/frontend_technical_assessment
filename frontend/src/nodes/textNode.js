import { useState, useRef, useEffect } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '{{input}}');
  const [vars, setVars] = useState([]);
  const textRef = useRef(null);

  useEffect(() => {
    if (textRef.current) {
      textRef.current.style.height = '0px'; 
      textRef.current.style.height = `${textRef.current.scrollHeight}px`; 
    }

    const re = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const found = [...text.matchAll(re)].map(m => m[1]);
    
    setVars([...new Set(found)]); 
  }, [text]);

  const handles = [
    { type: 'source', position: Position.Right, id: `${id}-output` },
    ...vars.map((v, i) => ({
      type: 'target',
      position: Position.Left,
      id: `${id}-${v}`,
      style: { top: `${((i + 1) * 100) / (vars.length + 1)}%` } 
    }))
  ];

  return (
    <BaseNode id={id} label="Text Input" handles={handles} style={{ minWidth: 250 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span>Text:</span>
        <textarea 
          ref={textRef}
          value={text} 
          onChange={(e) => setText(e.target.value)} 
          className="nodrag"
          style={{ 
            width: '100%', 
            resize: 'none', 
            overflow: 'hidden', 
            padding: '6px',
            borderRadius: '6px',
            border: '1px solid #d1d5db',
            minHeight: '40px',
            outline: 'none'
          }} 
        />
      </div>
    </BaseNode>
  );
}