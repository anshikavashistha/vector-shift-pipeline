// splitNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const SplitNode = ({ id, data }) => {
  const [splitBy, setSplitBy] = useState(data?.splitBy || 'delimiter');
  const [delimiter, setDelimiter] = useState(data?.delimiter || ',');
  const [maxSplits, setMaxSplits] = useState(data?.maxSplits || '');

  return (
    <BaseNode
      id={id}
      data={data}
      title="Split"
      inputHandles={[
        { id: `${id}-input`, position: Position.Left }
      ]}
      outputHandles={[
        { id: `${id}-output1`, position: Position.Right, style: { top: '30%' } },
        { id: `${id}-output2`, position: Position.Right, style: { top: '70%' } }
      ]}
      className="split-node"
    >
      <label>
        Split By:
        <select value={splitBy} onChange={(e) => setSplitBy(e.target.value)}>
          <option value="delimiter">Delimiter</option>
          <option value="length">Fixed Length</option>
          <option value="regex">Regex</option>
          <option value="lines">Lines</option>
        </select>
      </label>
      {splitBy === 'delimiter' && (
        <label>
          Delimiter:
          <input 
            type="text" 
            value={delimiter} 
            onChange={(e) => setDelimiter(e.target.value)}
            placeholder=","
          />
        </label>
      )}
      {splitBy === 'length' && (
        <label>
          Length:
          <input 
            type="number" 
            value={maxSplits} 
            onChange={(e) => setMaxSplits(e.target.value)}
            placeholder="10"
          />
        </label>
      )}
    </BaseNode>
  );
}
