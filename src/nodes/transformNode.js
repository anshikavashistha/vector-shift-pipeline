// transformNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const TransformNode = ({ id, data }) => {
  const [transformType, setTransformType] = useState(data?.transformType || 'uppercase');
  const [customFunction, setCustomFunction] = useState(data?.customFunction || '');

  return (
    <BaseNode
      id={id}
      data={data}
      title="Transform"
      inputHandles={[
        { id: `${id}-input`, position: Position.Left }
      ]}
      outputHandles={[
        { id: `${id}-output`, position: Position.Right }
      ]}
      className="transform-node"
    >
      <label>
        Transform Type:
        <select value={transformType} onChange={(e) => setTransformType(e.target.value)}>
          <option value="uppercase">Uppercase</option>
          <option value="lowercase">Lowercase</option>
          <option value="trim">Trim</option>
          <option value="reverse">Reverse</option>
          <option value="custom">Custom</option>
        </select>
      </label>
      {transformType === 'custom' && (
        <label>
          Custom Function:
          <input 
            type="text" 
            value={customFunction} 
            onChange={(e) => setCustomFunction(e.target.value)}
            placeholder="function(x) { return x; }"
          />
        </label>
      )}
    </BaseNode>
  );
}
