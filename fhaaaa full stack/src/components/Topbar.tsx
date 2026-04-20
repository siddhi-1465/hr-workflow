import React from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw, Save, Activity } from 'lucide-react';
import { useWorkflowStore } from '../store/useWorkflowStore';
import { mockApi } from '../api/mockApi';

const Topbar: React.FC = () => {
  const { 
    nodes, 
    edges, 
    resetWorkflow, 
    setIsSimulating, 
    setSimulationResults 
  } = useWorkflowStore();

  const handleSimulate = async () => {
    try {
      setIsSimulating(true);
      const steps = await mockApi.simulateWorkflow(nodes, edges);
      setSimulationResults(steps);
    } catch (error: any) {
      alert(error.message);
      setIsSimulating(false);
    }
  };

  return (
    <header className="h-16 glass border-b border-white/5 flex items-center justify-between px-8 z-30">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center shadow-lg shadow-neon-blue/20">
          <Activity size={24} className="text-white" />
        </div>
        <div className="flex flex-col">
          <h1 className="text-lg font-bold leading-none tracking-tight">Antigravity HR</h1>
          <span className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-medium">Internal Workflow Console</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={resetWorkflow}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 transition-colors text-sm font-medium"
        >
          <RotateCcw size={16} />
          Reset
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 transition-colors text-sm font-medium"
        >
          <Save size={16} />
          Save Draft
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(0, 210, 255, 0.3)' }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSimulate}
          className="flex items-center gap-2 px-6 py-2 rounded-lg bg-gradient-to-r from-neon-blue to-neon-purple text-white text-sm font-bold shadow-lg transition-all"
        >
          <Play size={16} fill="white" />
          Simulate Engine
        </motion.button>
      </div>
    </header>
  );
};

export default Topbar;
