// mergeNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const MergeNode = ({ id, data }) => {
  const [mergeStrategy, setMergeStrategy] = useState(data?.mergeStrategy || 'concat');
  const [separator, setSeparator] = useState(data?.separator || ', ');

  return (
    <BaseNode
      id={id}
      data={data}
      title="Merge"
      inputHandles={[
        { id: `${id}-input1`, position: Position.Left, style: { top: '30%' } },
        { id: `${id}-input2`, position: Position.Left, style: { top: '70%' } }
      ]}
      outputHandles={[
        { id: `${id}-output`, position: Position.Right }
      ]}
      className="merge-node"
    >
      <label>
        Merge Strategy:
        <select value={mergeStrategy} onChange={(e) => setMergeStrategy(e.target.value)}>
          <option value="concat">Concatenate</option>
          <option value="join">Join with Separator</option>
          <option value="zip">Zip Together</option>
          <option value="union">Union</option>
        </select>
      </label>
      {mergeStrategy === 'join' && (
        <label>
          Separator:
          <input 
            type="text" 
            value={separator} 
            onChange={(e) => setSeparator(e.target.value)}
            placeholder=", "
          />
        </label>
      )}
    </BaseNode>
  );
}
