import React from 'react';
import { motion } from 'framer-motion';
import { 
  Play, 
  CheckSquare, 
  FileCheck, 
  Cpu, 
  Flag,
  Info
} from 'lucide-react';
import type { NodeType } from '../store/useWorkflowStore';

interface SidebarItemProps {
  type: NodeType;
  label: string;
  icon: React.ReactNode;
  color: string;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ type, label, icon, color }) => {
  const onDragStart = (event: React.DragEvent, nodeType: NodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05, x: 5 }}
      whileTap={{ scale: 0.95 }}
      draggable
      onDragStart={(e) => onDragStart(e, type)}
      className="glass-card mb-4 p-4 rounded-xl cursor-grab active:cursor-grabbing group transition-all duration-300 hover:border-white/20"
    >
      <div className="flex items-center gap-4">
        <div className={`p-2 rounded-lg bg-gradient-to-br ${color} shadow-lg shadow-${color.split('-')[1]}/20 group-hover:scale-110 transition-transform`}>
          {icon}
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white/90">{label}</h4>
          <p className="text-[10px] text-white/40 uppercase tracking-wider">{type}</p>
        </div>
      </div>
    </motion.div>
  );
};

const Sidebar: React.FC = () => {
  return (
    <aside className="w-72 glass border-r border-white/5 p-6 flex flex-col h-full z-30">
      <div className="mb-8">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent">
          Architect
        </h2>
        <p className="text-xs text-white/40 mt-1 uppercase tracking-widest font-medium">Workflow Designer</p>
      </div>

      <div className="flex-1 overflow-y-auto pr-2">
        <div className="mb-6">
          <h3 className="text-xs font-bold text-white/30 uppercase tracking-tighter mb-4 px-1">Trigger Nodes</h3>
          <SidebarItem 
            type="start" 
            label="Workflow Start" 
            icon={<Play size={18} />} 
            color="from-emerald-400 to-cyan-500" 
          />
        </div>

        <div className="mb-6">
          <h3 className="text-xs font-bold text-white/30 uppercase tracking-tighter mb-4 px-1">Logic & Actions</h3>
          <SidebarItem 
            type="task" 
            label="Manual Task" 
            icon={<CheckSquare size={18} />} 
            color="from-blue-500 to-indigo-600" 
          />
          <SidebarItem 
            type="approval" 
            label="Approval Gate" 
            icon={<FileCheck size={18} />} 
            color="from-purple-500 to-fuchsia-600" 
          />
          <SidebarItem 
            type="automated" 
            label="Automation" 
            icon={<Cpu size={18} />} 
            color="from-pink-500 to-rose-600" 
          />
        </div>

        <div className="mb-6">
          <h3 className="text-xs font-bold text-white/30 uppercase tracking-tighter mb-4 px-1">Termination</h3>
          <SidebarItem 
            type="end" 
            label="Process End" 
            icon={<Flag size={18} />} 
            color="from-orange-400 to-red-500" 
          />
        </div>
      </div>

      <div className="pt-6 border-t border-white/5 mt-auto">
        <div className="glass-card p-3 rounded-lg flex items-center gap-3 bg-white/5 border-none">
          <Info size={16} className="text-neon-blue" />
          <p className="text-[10px] text-white/50 leading-tight">
            Drag nodes onto the canvas to begin designing your HR workflow.
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
