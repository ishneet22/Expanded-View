import React from 'react';
import { Handle, Position } from 'reactflow';


export default function MergeNode({ data }: any) {
    return (
        <div style={{ width: 1, height: 1, background: 'transparent' }}>
            <Handle
                type="target"
                position={Position.Left}
                style={{ background: 'transparent', border: 'none', left: 0 }}
            />
            <Handle
                type="source"
                position={Position.Right}
                style={{ background: 'transparent', border: 'none', right: 0 }}
            />
        </div>
    );
}
