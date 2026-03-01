// submit.js
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const selector = (state) => ({
    nodes: state.nodes,
    edges: state.edges,
});

export const SubmitButton = () => {
    const { nodes, edges } = useStore(selector, shallow);

    const submitGraph = async () => {
        const payload = new FormData();
        payload.append('pipeline', JSON.stringify({ nodes, edges }));

        try {
            const res = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST', 
                body: payload
            });
            const data = await res.json();
            
            alert(`Nodes: ${data.num_nodes}\nEdges: ${data.num_edges}\nIs a DAG: ${data.is_dag}`);
        } catch (err) {
            console.error("Failed to parse pipeline:", err);
            alert("Something went wrong. Check console.");
        }
    };

    return (
        <div style={{ padding: '15px', display: 'flex', justifyContent: 'center' }}>
            <button onClick={submitGraph} style={{
                padding: '8px 16px', 
                background: '#4f46e5', 
                color: 'white', 
                border: 'none', 
                borderRadius: '6px', 
                cursor: 'pointer',
                fontWeight: 500
            }}>
                Submit Pipeline
            </button>
        </div>
    );
}