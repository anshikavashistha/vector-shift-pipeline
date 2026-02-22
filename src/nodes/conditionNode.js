// conditionNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const ConditionNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || 'equals');
  const [value, setValue] = useState(data?.value || '');

  return (
    <BaseNode
      id={id}
      data={data}
      title="Condition"
      inputHandles={[
        { id: `${id}-input`, position: Position.Left }
      ]}
      outputHandles={[
        { id: `${id}-true`, position: Position.Right, style: { top: '30%', background: '#10b981' } },
        { id: `${id}-false`, position: Position.Right, style: { top: '70%', background: '#ef4444' } }
      ]}
      className="condition-node"
    >
      <label>
        Condition:
        <select value={condition} onChange={(e) => setCondition(e.target.value)}>
          <option value="equals">Equals</option>
          <option value="contains">Contains</option>
          <option value="greater">Greater Than</option>
          <option value="less">Less Than</option>
        </select>
      </label>
      <label>
        Value:
        <input 
          type="text" 
          value={value} 
          onChange={(e) => setValue(e.target.value)}
          placeholder="Compare value"
        />
      </label>
    </BaseNode>
  );
}
