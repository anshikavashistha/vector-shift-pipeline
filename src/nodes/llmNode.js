// llmNode.js

import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="LLM"
      inputHandles={[
        { id: `${id}-system`, position: Position.Left, style: { top: `${100/3}%` } },
        { id: `${id}-prompt`, position: Position.Left, style: { top: `${200/3}%` } }
      ]}
      outputHandles={[
        { id: `${id}-response`, position: Position.Right }
      ]}
    >
      <span style={{ color: '#64748b', fontSize: '13px' }}>This is a LLM.</span>
    </BaseNode>
  );
}
