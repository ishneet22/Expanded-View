import React, { memo } from 'react';
import { Handle, Position } from 'reactflow';
import { FileText, MapPin, CheckCircle, Smartphone, Database, HardDrive, Cpu, AlertCircle } from 'lucide-react';

// Map labels to specific icons to match the original image
const getIcon = (label: string) => {
  if (label.includes('Beacon')) return MapPin;
  if (label.includes('Meta')) return CheckCircle;
  if (label.includes('Speaker')) return Smartphone;
  if (label.includes('Pipe')) return Database;
  if (label.includes('Elec')) return Cpu;
  if (label.includes('Backup')) return HardDrive;
  return FileText;
};

interface SquareNodeProps {
  data: {
    label: string;
    status: string;
    isParent?: boolean;
    onToggle?: () => void;
    expanded?: boolean;
  };
}

export default function SquareNode({ data }: SquareNodeProps) {
  const isFail = data.status === 'fail';
  const isParent = data.isParent === true;

  // Colors
  const mainColor = isFail ? '#dc2626' : '#16a34a'; // Red or Green for status indicators
  const borderColor = '#000000'; // Nodes mostly have black borders in the image, except maybe failed ones? 
  // Actually in the image, most nodes have black borders. 401984(SHG) has a RED border.
  // Let's use black by default, red if fail.
  const finalBorderColor = isFail ? '#dc2626' : '#000000';


  return (
    <div style={{ width: 90, position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>


      {/* Main Card */}
      <div style={{
        width: 48,
        height: 52, // Slightly taller rectangular aspect
        borderRadius: 8,
        border: `1.5px solid ${finalBorderColor}`,
        background: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 6,
        position: 'relative',
      }}>
        {React.createElement(getIcon(data.label), { size: 24, color: finalBorderColor, strokeWidth: 1.5 })}

        {/* Status Badge (Small dot/icon on top-right of the ICON container) */}
        {!isFail && (
          <div style={{
            position: 'absolute',
            top: 4,
            right: 4,
            width: 8,
            height: 8,
            // background: '#4ade80', // bright green
            borderRadius: '50%',
            border: '1px solid #ffffff'
          }} />
        )}

        <Handle type="target" position={Position.Left} style={{ background: finalBorderColor, width: 4, height: 4, border: 'none', left: -2.5 }} />
        <Handle type="source" position={Position.Right} style={{ background: finalBorderColor, width: 4, height: 4, border: 'none', right: -2.5 }} />
      </div>

      {/* Label */}
      <div style={{
        fontSize: 20,
        fontWeight: 400,
        color: '#0f172a',
        textAlign: 'center',
        lineHeight: '1.2em',
        whiteSpace: 'pre-wrap',
        maxWidth: '120%'
      }}>
        {data.label}
      </div>
    </div>
  );
}