import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, AlertCircle, Clock, Terminal } from 'lucide-react';
import { useWorkflowStore } from '../store/useWorkflowStore';
import type { SimulationStep } from '../api/mockApi';

const SimulationOverlay: React.FC = () => {
  const { simulationResults, isSimulating, setIsSimulating, setSimulationResults } = useWorkflowStore();

  const handleClose = () => {
    setIsSimulating(false);
    setSimulationResults(null);
  };

  if (!isSimulating && !simulationResults) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-2xl glass-card rounded-[2rem] border border-white/10 overflow-hidden shadow-2xl"
        >
          <div className="flex items-center justify-between p-6 border-b border-white/5 bg-white/5">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-neon-blue/20">
                <Terminal size={20} className="text-neon-blue" />
              </div>
              <h2 className="text-xl font-bold">Execution Simulation</h2>
            </div>
            <button 
              onClick={handleClose}
              className="p-2 rounded-full hover:bg-white/10 transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          <div className="p-8 max-h-[60vh] overflow-y-auto">
            {!simulationResults ? (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="w-16 h-16 border-4 border-neon-blue border-t-transparent rounded-full animate-spin mb-6" />
                <p className="text-lg font-medium text-white/60 animate-pulse">Processing Workflow Graph...</p>
              </div>
            ) : (
              <div className="space-y-6">
                {simulationResults.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4 relative"
                  >
                    {/* Timeline Line */}
                    {index < simulationResults.length - 1 && (
                      <div className="absolute left-[15px] top-[30px] bottom-[-30px] w-px bg-white/10" />
                    )}

                    <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center z-10 ${
                      step.status === 'success' ? 'bg-emerald-500/20 text-emerald-500' : 'bg-rose-500/20 text-rose-500'
                    }`}>
                      {step.status === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                    </div>

                    <div className="flex-1 pb-4">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-bold text-white/90">{step.message}</h4>
                        <div className="flex items-center gap-1 text-[10px] text-white/30 uppercase">
                          <Clock size={10} />
                          {new Date(step.timestamp).toLocaleTimeString()}
                        </div>
                      </div>
                      {step.data && (
                        <div className="mt-2 p-3 rounded-xl bg-white/5 border border-white/5 text-[11px] font-mono text-white/50">
                          {JSON.stringify(step.data, null, 2)}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          <div className="p-6 bg-white/5 border-t border-white/5 flex justify-end">
            <button
              onClick={handleClose}
              className="px-8 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors text-sm font-bold"
            >
              Close Results
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default SimulationOverlay;
