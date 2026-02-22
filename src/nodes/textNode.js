// textNode.js

import { useState, useEffect, useRef } from 'react';
import { Position } from 'reactflow';
import { useStore } from '../store';
import { BaseNode } from './BaseNode';
import './TextNode.css';

// Helper function to extract variables from text (e.g., "{{ variable }}" -> ["variable"])
const extractVariables = (text) => {
  const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
  const variables = [];
  let match;
  while ((match = regex.exec(text)) !== null) {
    const varName = match[1];
    if (!variables.includes(varName)) {
      variables.push(varName);
    }
  }
  return variables;
};

export const TextNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);
  const [variables, setVariables] = useState([]);

  // Initialize variables from existing text
  useEffect(() => {
    const extractedVars = extractVariables(currText);
    setVariables(extractedVars);
  }, []);

  const handleTextChange = (e) => {
    const newText = e.target.value;
    setCurrText(newText);
    
    // Extract variables from text
    const extractedVars = extractVariables(newText);
    setVariables(extractedVars);
    
    // Persist text to store
    updateNodeField(id, 'text', newText);
  };

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const scrollHeight = textareaRef.current.scrollHeight;
      textareaRef.current.style.height = `${Math.max(60, scrollHeight)}px`;
    }
  }, [currText]);

  // Calculate node dimensions based on content
  const nodeHeight = Math.max(120, 80 + (variables.length * 30) + (textareaRef.current?.scrollHeight || 60) - 60);
  const nodeWidth = Math.max(250, Math.min(400, currText.length * 8 + 50));

  // Generate input handles for each variable
  const inputHandles = variables.map((varName, index) => ({
    id: `${id}-${varName}`,
    position: Position.Left,
    style: { 
      top: `${20 + (index + 1) * (100 / (variables.length + 1))}%`,
      background: '#10b981',
      border: '2px solid #ffffff'
    }
  }));

  return (
    <BaseNode
      id={id}
      data={data}
      title="Text"
      inputHandles={inputHandles}
      outputHandles={[
        { id: `${id}-output`, position: Position.Right }
      ]}
      style={{
        width: `${nodeWidth}px`,
        minHeight: `${nodeHeight}px`
      }}
      className="text-node"
    >
      <label>
        Text:
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleTextChange}
          placeholder="Enter text with {{ variables }}"
          rows={3}
          style={{
            resize: 'vertical',
            minHeight: '60px',
            fontFamily: 'inherit'
          }}
        />
      </label>
      {variables.length > 0 && (
        <div className="variables-info">
          <span className="variables-label">Variables:</span>
          <div className="variables-list">
            {variables.map((varName) => (
              <span key={varName} className="variable-tag">
                {varName}
              </span>
            ))}
          </div>
        </div>
      )}
    </BaseNode>
  );
}
