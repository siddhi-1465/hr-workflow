import React from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import { motion } from 'framer-motion';
import type { NodeData } from '../store/useWorkflowStore';
import { useWorkflowStore } from '../store/useWorkflowStore';

interface BaseNodeProps extends NodeProps<NodeData> {
  icon: React.ReactNode;
  colorClass: string;
}

const BaseNode: React.FC<BaseNodeProps> = ({ id, data, selected, icon, colorClass }) => {
  const setSelectedNode = useWorkflowStore(state => state.setSelectedNode);
  const nodes = useWorkflowStore(state => state.nodes);

  const handleClick = () => {
    const node = nodes.find(n => n.id === id);
    if (node) setSelectedNode(node);
  };

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.02 }}
      onClick={handleClick}
      className={`relative group px-4 py-3 rounded-2xl glass-card transition-all duration-300 ${
        selected ? 'border-white/40 ring-2 ring-white/10 shadow-[0_0_20px_rgba(255,255,255,0.1)]' : 'hover:border-white/20'
      }`}
    >
      {/* Background glow */}
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${colorClass} opacity-0 group-hover:opacity-5 transition-opacity blur-xl`} />
      
      <div className="flex items-center gap-3 relative z-10">
        <div className={`p-2 rounded-xl bg-gradient-to-br ${colorClass} shadow-lg shadow-black/20`}>
          {icon}
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] text-white/30 uppercase tracking-widest font-bold leading-none mb-1">
            {data.type}
          </span>
          <span className="text-sm font-semibold text-white/90 truncate max-w-[120px]">
            {data.label}
          </span>
        </div>
      </div>

      {/* Handles */}
      {data.type !== 'start' && (
        <Handle
          type="target"
          position={Position.Left}
          className="!w-2 !h-2 !bg-white/40 !border-none hover:!bg-neon-blue transition-colors"
        />
      )}
      {data.type !== 'end' && (
        <Handle
          type="source"
          position={Position.Right}
          className="!w-2 !h-2 !bg-white/40 !border-none hover:!bg-neon-blue transition-colors"
        />
      )}
    </motion.div>
  );
};

export default BaseNode;
