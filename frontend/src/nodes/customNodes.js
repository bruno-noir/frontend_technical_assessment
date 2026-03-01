import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const MathNode = ({ id }) => (
  <BaseNode id={id} label="Math Operation" handles={[
    { type: 'target', position: Position.Left, id: `${id}-a`, style: { top: '30%' } },
    { type: 'target', position: Position.Left, id: `${id}-b`, style: { top: '70%' } },
    { type: 'source', position: Position.Right, id: `${id}-out` }
  ]}>
    <div>Adds two inputs together</div>
  </BaseNode>
);

export const APINode = ({ id }) => (
  <BaseNode id={id} label="API Request" handles={[
    { type: 'target', position: Position.Left, id: `${id}-url` },
    { type: 'source', position: Position.Right, id: `${id}-response` }
  ]}>
    <input type="text" placeholder="https://api..." style={{ width: '100%', padding: '4px' }} />
  </BaseNode>
);

export const DelayNode = ({ id }) => (
  <BaseNode id={id} label="Delay Execution" handles={[
    { type: 'target', position: Position.Left, id: `${id}-in` },
    { type: 'source', position: Position.Right, id: `${id}-out` }
  ]}>
    <input type="number" placeholder="Milliseconds" style={{ width: '100%' }} />
  </BaseNode>
);

export const NoteNode = ({ id }) => (
  <BaseNode id={id} label="Sticky Note" style={{ backgroundColor: '#fef3c7', borderColor: '#f59e0b' }}>
    <textarea placeholder="Write a note..." style={{ background: 'transparent', border: 'none', resize: 'none' }} />
  </BaseNode>
);

export const FilterNode = ({ id }) => (
  <BaseNode id={id} label="Filter Logic" handles={[
    { type: 'target', position: Position.Left, id: `${id}-in` },
    { type: 'source', position: Position.Right, id: `${id}-true`, style: { top: '30%' } },
    { type: 'source', position: Position.Right, id: `${id}-false`, style: { top: '70%' } }
  ]}>
    <div>Routes data based on conditions.</div>
  </BaseNode>
);