// BaseNode.js - Abstract base component for all nodes

import { Handle, Position } from 'reactflow';
import './BaseNode.css';

/**
 * BaseNode - A reusable abstraction for creating nodes
 * 
 * @param {Object} props
 * @param {string} props.id - Node ID
 * @param {Object} props.data - Node data
 * @param {string} props.title - Node title/header
 * @param {React.ReactNode} props.children - Content to render inside the node
 * @param {Array} props.inputHandles - Array of input handle configs: [{id, label, position, style}]
 * @param {Array} props.outputHandles - Array of output handle configs: [{id, label, position, style}]
 * @param {Object} props.style - Additional inline styles for the node container
 * @param {string} props.className - Additional CSS classes
 */
export const BaseNode = ({ 
  id, 
  data, 
  title, 
  children, 
  inputHandles = [], 
  outputHandles = [],
  style = {},
  className = ''
}) => {
  return (
    <div 
      className={`base-node ${className}`}
      style={style}
    >
      {/* Input Handles */}
      {inputHandles.map((handle, index) => (
        <Handle
          key={`input-${handle.id || index}`}
          type="target"
          position={handle.position || Position.Left}
          id={handle.id}
          style={handle.style || {}}
          className="node-handle"
        />
      ))}

      {/* Node Header */}
      {title && (
        <div className="node-header">
          <span className="node-title">{title}</span>
        </div>
      )}

      {/* Node Content */}
      <div className="node-content">
        {children}
      </div>

      {/* Output Handles */}
      {outputHandles.map((handle, index) => (
        <Handle
          key={`output-${handle.id || index}`}
          type="source"
          position={handle.position || Position.Right}
          id={handle.id}
          style={handle.style || {}}
          className="node-handle"
        />
      ))}
    </div>
  );
};
