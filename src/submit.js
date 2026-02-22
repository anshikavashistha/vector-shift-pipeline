// submit.js

import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import './SubmitButton.css';

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);

  const handleSubmit = async () => {
    try {
      const pipelineData = {
        nodes: nodes,
        edges: edges
      };

      const formData = new FormData();
      formData.append('pipeline', JSON.stringify(pipelineData));

      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      // Display alert with results
      const message = `Pipeline Analysis Results:\n\n` +
        `Number of Nodes: ${result.num_nodes}\n` +
        `Number of Edges: ${result.num_edges}\n` +
        `Is DAG: ${result.is_dag ? 'Yes ✓' : 'No ✗'}`;
      
      alert(message);
    } catch (error) {
      console.error('Error submitting pipeline:', error);
      alert(`Error submitting pipeline: ${error.message}`);
    }
  };

  return (
    <div className="submit-button-container">
      <button 
        type="button" 
        onClick={handleSubmit}
        className="submit-button"
      >
        Submit Pipeline
      </button>
    </div>
  );
}
