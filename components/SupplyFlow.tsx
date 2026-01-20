'use client';

import React, { useState } from 'react';
import ReactFlow, { Background, Controls, Edge } from 'reactflow';
import 'reactflow/dist/style.css';
import SquareNode from './SquareNode';

import MergeNode from './MergeNode';

const nodeTypes = { square: SquareNode, merge: MergeNode };

// Adjusted layout to be tighter and aligned
const X = { LEFT: 50, COMPONENT: 350, CHILD: 650, MERGE: 850, PRB: 1050, BETEST: 1250, OUTPUT: 1450 };

// Much larger gaps to accommodate taller nodes (120px height) and their stacks
const Y = { HGA: 150, MEDIA: 650, MECH: 1100, BACKUP: 1500, ELEC: 1900, NONHGA: 2300 };
// Vertical spacing between stacked children
const STACK = 150;

export default function SupplyDiagram() {
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    hga: true, media: true, mech: true, backup: true, elec: true,
  });

  const toggleGroup = (id: string) => {
    setExpandedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const initialNodes = [
    { id: 'demand', type: 'square', position: { x: X.LEFT, y: Y.MECH }, data: { label: 'Denver Beacon1\n90,000', status: 'ok' } },

    // Parents
    { id: 'hga', type: 'square', position: { x: X.COMPONENT, y: Y.HGA }, data: { label: 'H&A\nComponent', status: 'ok', isParent: true, onToggle: () => toggleGroup('hga'), expanded: expandedGroups.hga } },
    { id: 'media', type: 'square', position: { x: X.COMPONENT, y: Y.MEDIA }, data: { label: 'Meta\nComponent', status: 'ok', isParent: true, onToggle: () => toggleGroup('media'), expanded: expandedGroups.media } },
    { id: 'mech', type: 'square', position: { x: X.COMPONENT, y: Y.MECH }, data: { label: 'Mechanistic\nComponent', status: 'ok', isParent: true, onToggle: () => toggleGroup('mech'), expanded: expandedGroups.mech } },
    { id: 'backup', type: 'square', position: { x: X.COMPONENT, y: Y.BACKUP }, data: { label: 'Backup\nComponent', status: 'ok', isParent: true, onToggle: () => toggleGroup('backup'), expanded: expandedGroups.backup } },
    { id: 'elec', type: 'square', position: { x: X.COMPONENT, y: Y.ELEC }, data: { label: 'Electrical\nComponent', status: 'ok', isParent: true, onToggle: () => toggleGroup('elec'), expanded: expandedGroups.elec } },
    // { id: 'nonhga', type: 'square', position: { x: X.COMPONENT, y: Y.NONHGA }, data: { label: 'Non-H&A\nComponent', status: 'ok', isParent: true, onToggle: () => toggleGroup('nonhga'), expanded: expandedGroups.nonhga } },

    // Children
    { id: 'hga-thg', parent: 'hga', type: 'square', position: { x: X.CHILD, y: Y.HGA - STACK }, data: { label: '701251 (THG)', status: 'ok' } },
    { id: 'hga-phk', parent: 'hga', type: 'square', position: { x: X.CHILD, y: Y.HGA }, data: { label: '892433 (PHK)', status: 'ok' } },
    { id: 'hga-shd', parent: 'hga', type: 'square', position: { x: X.CHILD, y: Y.HGA + STACK }, data: { label: '456470 (SHD)', status: 'ok' } },
    { id: 'media-shg', parent: 'media', type: 'square', position: { x: X.CHILD, y: Y.MEDIA - STACK }, data: { label: '401984 (SHG)', status: 'fail' } },
    { id: 'media-dsn', parent: 'media', type: 'square', position: { x: X.CHILD, y: Y.MEDIA }, data: { label: '364459 (DSN)', status: 'ok' } },
    { id: 'media-ism', parent: 'media', type: 'square', position: { x: X.CHILD, y: Y.MEDIA + STACK }, data: { label: '4 (ISM)', status: 'ok' } },
    { id: 'mech-mbg', parent: 'mech', type: 'square', position: { x: X.CHILD, y: Y.MECH - STACK }, data: { label: '118,020 (MBG)', status: 'ok' } },
    { id: 'mech-spk', parent: 'mech', type: 'square', position: { x: X.CHILD, y: Y.MECH + STACK }, data: { label: '118,030 Speaker1', status: 'ok' } },
    { id: 'backup-spk', parent: 'backup', type: 'square', position: { x: X.CHILD, y: Y.BACKUP - STACK / 2 }, data: { label: '118,022 Speaker1', status: 'ok' } },
    { id: 'backup-bird', parent: 'backup', type: 'square', position: { x: X.CHILD, y: Y.BACKUP + STACK / 2 }, data: { label: '118,050 BartSs1', status: 'ok' } },
    { id: 'elec-inand', parent: 'elec', type: 'square', position: { x: X.CHILD, y: Y.ELEC - STACK }, data: { label: '110,000 (iNAND)', status: 'ok' } },
    { id: 'elec-soc', parent: 'elec', type: 'square', position: { x: X.CHILD, y: Y.ELEC + STACK }, data: { label: '110,000 (SoC)', status: 'ok' } },
    // { id: 'nonhga-pipe', parent: 'nonhga', type: 'square', position: { x: X.CHILD, y: Y.NONHGA - STACK }, data: { label: '118,100 Pipe Circuit', status: 'ok' } },
    // { id: 'nonhga-amp', parent: 'nonhga', type: 'square', position: { x: X.CHILD, y: Y.NONHGA + STACK }, data: { label: '118,100 Pipe Angel', status: 'ok' } },

    // Merge Nodes (Invisible points to create the closing bracket effect)
    // Using type 'merge' instead of 'square' to ensure they have 0 width and no gap
    { id: 'merge-hga', type: 'merge', position: { x: X.MERGE, y: Y.HGA }, data: { label: '', status: 'ok' } },
    { id: 'merge-media', type: 'merge', position: { x: X.MERGE, y: Y.MEDIA }, data: { label: '', status: 'fail' } },
    { id: 'merge-mech', type: 'merge', position: { x: X.MERGE, y: Y.MECH }, data: { label: '', status: 'ok' } },
    { id: 'merge-backup', type: 'merge', position: { x: X.MERGE, y: Y.BACKUP }, data: { label: '', status: 'ok' } },
    { id: 'merge-elec', type: 'merge', position: { x: X.MERGE, y: Y.ELEC }, data: { label: '', status: 'ok' } },



    // Final
    { id: 'prb', type: 'square', position: { x: X.PRB, y: Y.MECH }, data: { label: 'PB01 Classroom1\nTRAMP-HCO', status: 'ok' } },
    { id: 'betest', type: 'square', position: { x: X.BETEST, y: Y.MECH }, data: { label: 'The Hall\nTRAMP-HCO', status: 'ok' } },
    { id: 'output', type: 'square', position: { x: X.OUTPUT, y: Y.MECH }, data: { label: 'Outfall\n45,000 HCQ', status: 'fail' } },
  ];

  const visibleNodes = initialNodes.filter(node =>
    !node.parent || expandedGroups[node.parent] || node.id.startsWith('merge-')
  );

  const getParentId = (nodeId: string) => {
    const n = initialNodes.find(x => x.id === nodeId);
    return n?.parent;
  }

  const allEdges: Edge[] = [
    // Root to Parents
    { id: 'd-hga', source: 'demand', target: 'hga', type: 'smoothstep', style: { stroke: '#000', strokeWidth: 1.5 } },
    { id: 'd-media', source: 'demand', target: 'media', type: 'smoothstep', style: { stroke: '#000', strokeWidth: 1.5 } },
    { id: 'd-mech', source: 'demand', target: 'mech', type: 'smoothstep', style: { stroke: '#000', strokeWidth: 1.5 } },
    { id: 'd-backup', source: 'demand', target: 'backup', type: 'smoothstep', style: { stroke: '#000', strokeWidth: 1.5 } },
    { id: 'd-elec', source: 'demand', target: 'elec', type: 'smoothstep', style: { stroke: '#000', strokeWidth: 1.5 } },


    // Parent to Children (OPENING Bracket)
    ...initialNodes.filter(n => n.parent && expandedGroups[n.parent]).map(n => ({
      id: `e-open-${n.parent}-${n.id}`,
      source: n.parent!,
      target: n.id,
      type: 'smoothstep',
      pathOptions: { borderRadius: 20 },
      style: { stroke: '#000', strokeWidth: 1.5 }
    })),

    // Children to Merge Node (CLOSING Bracket)
    ...initialNodes.filter(n => n.parent && expandedGroups[n.parent]).map(n => {
      const isFail = n.data.status === 'fail';
      return {
        id: `e-close-${n.id}`,
        source: n.id,
        target: `merge-${n.parent}`,
        type: 'smoothstep',
        pathOptions: { borderRadius: 20 },
        style: { stroke: isFail ? '#ef4444' : '#000', strokeWidth: 1.5 }
      };
    }),

    // Parent to Merge Node (Direct connection if NOT expanded)
    ...Object.entries(expandedGroups).filter(([_, expanded]) => !expanded).map(([key]) => {
      const mergeNode = initialNodes.find(n => n.id === `merge-${key}`);
      const isFailMetadata = mergeNode?.data.status === 'fail'; // Check status of the merge node
      return {
        id: `e-direct-${key}`,
        source: key,
        target: `merge-${key}`,
        type: 'smoothstep',
        style: { stroke: isFailMetadata ? '#ef4444' : '#000', strokeWidth: 1.5 }
      };
    }),


    // Merge Nodes to Destination (Single Line)
    ...Object.keys(expandedGroups).map(key => {
      const mergeNode = initialNodes.find(n => n.id === `merge-${key}`);
      const isFailMetadata = mergeNode?.data.status === 'fail'; // Check status of the merge node
      return {
        id: `merge-out-${key}`,
        source: `merge-${key}`,
        target: 'prb',
        type: 'smoothstep',
        style: { stroke: isFailMetadata ? '#ef4444' : '#000', strokeWidth: 1.5 }
      };
    }),

    { id: 'prb-betest', source: 'prb', target: 'betest', type: 'smoothstep', style: { stroke: '#000', strokeWidth: 1.5 } },
    { id: 'betest-output', source: 'betest', target: 'output', type: 'smoothstep', style: { stroke: '#ef4444', strokeWidth: 1.5 } }
  ];

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#ffffff' }}>
      <ReactFlow nodes={visibleNodes} edges={allEdges} nodeTypes={nodeTypes} fitView minZoom={0.5} maxZoom={2}>
        <Background color="#eee" gap={20} />
        <Controls />
      </ReactFlow>
    </div>
  );
}