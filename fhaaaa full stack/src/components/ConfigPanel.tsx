import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Settings, Database, MessageSquare, Info } from 'lucide-react';
import { useWorkflowStore } from '../store/useWorkflowStore';
import { mockApi, type Automation } from '../api/mockApi';

const ConfigPanel: React.FC = () => {
  const { selectedNode, setSelectedNode, updateNodeData } = useWorkflowStore();
  const [automations, setAutomations] = useState<Automation[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (selectedNode?.data.type === 'automated') {
      setIsLoading(true);
      mockApi.getAutomations().then(data => {
        setAutomations(data);
        setIsLoading(false);
      });
    }
  }, [selectedNode]);

  if (!selectedNode) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: 400, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 400, opacity: 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 100 }}
        className="fixed top-20 right-4 bottom-4 w-96 glass-card rounded-3xl border border-white/10 p-6 z-40 overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-white/5">
              <Settings size={20} className="text-neon-blue" />
            </div>
            <h2 className="text-lg font-bold">Node Settings</h2>
          </div>
          <button 
            onClick={() => setSelectedNode(null)}
            className="p-2 rounded-full hover:bg-white/10 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-6">
          {/* Basic Info */}
          <div>
            <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold mb-2 block">Display Label</label>
            <input 
              type="text" 
              value={selectedNode.data.label}
              onChange={(e) => updateNodeData(selectedNode.id, { label: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-neon-blue/50 transition-colors"
              placeholder="Enter node name..."
            />
          </div>

          <div>
            <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold mb-2 block">Description</label>
            <textarea 
              value={selectedNode.data.description || ''}
              onChange={(e) => updateNodeData(selectedNode.id, { description: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm h-24 resize-none focus:outline-none focus:border-neon-blue/50 transition-colors"
              placeholder="What does this step do?"
            />
          </div>

          {/* Dynamic Fields based on Node Type */}
          {selectedNode.data.type === 'automated' && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="pt-6 border-t border-white/5"
            >
              <div className="flex items-center gap-2 mb-4">
                <Database size={16} className="text-neon-purple" />
                <h3 className="text-sm font-bold uppercase tracking-tight">System Action</h3>
              </div>
              
              {isLoading ? (
                <div className="flex justify-center py-4">
                  <div className="w-6 h-6 border-2 border-neon-blue border-t-transparent rounded-full animate-spin" />
                </div>
              ) : (
                <div className="space-y-3">
                  {automations.map(auto => (
                    <button
                      key={auto.id}
                      onClick={() => updateNodeData(selectedNode.id, { config: { automationId: auto.id } })}
                      className={`w-full text-left p-3 rounded-xl border transition-all ${
                        selectedNode.data.config.automationId === auto.id
                          ? 'bg-neon-blue/10 border-neon-blue'
                          : 'bg-white/5 border-white/5 hover:border-white/20'
                      }`}
                    >
                      <p className="text-sm font-semibold">{auto.name}</p>
                      <p className="text-[10px] text-white/40">{auto.description}</p>
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {selectedNode.data.type === 'approval' && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="pt-6 border-t border-white/5"
            >
              <div className="flex items-center gap-2 mb-4">
                <MessageSquare size={16} className="text-neon-pink" />
                <h3 className="text-sm font-bold uppercase tracking-tight">Approval Logic</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] text-white/40 block mb-1">Assigned Role</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm appearance-none focus:outline-none">
                    <option>HR Manager</option>
                    <option>Department Head</option>
                    <option>Compliance Officer</option>
                  </select>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
                  <Info size={16} className="text-amber-500 shrink-0" />
                  <p className="text-[10px] text-amber-200/80 leading-snug">
                    Simulation will automatically generate a binary decision (Approve/Reject) for this gate.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ConfigPanel;
