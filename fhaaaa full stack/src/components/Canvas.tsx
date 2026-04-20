import React, { useCallback, useRef } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  MiniMap, 
  ReactFlowProvider,
  Panel,
  type Connection,
  type Edge,
  type XYPosition
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useWorkflowStore, type NodeType } from '../store/useWorkflowStore';
import { nodeTypes } from '../nodes';

const Canvas: React.FC = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const { 
    nodes, 
    edges, 
    onNodesChange, 
    onEdgesChange, 
    onConnect, 
    setNodes 
  } = useWorkflowStore();

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      if (!reactFlowWrapper.current) return;

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      const type = event.dataTransfer.getData('application/reactflow') as NodeType;

      if (typeof type === 'undefined' || !type) {
        return;
      }

      const position: XYPosition = {
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      };

      const newNode = {
        id: `${type}-${Date.now()}`,
        type,
        position,
        data: { 
          label: `${type.charAt(0).toUpperCase() + type.slice(1)} Node`, 
          type, 
          config: {} 
        },
      };

      setNodes([...nodes, newNode]);
    },
    [nodes, setNodes]
  );

  return (
    <div className="flex-1 relative h-full" ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        nodeTypes={nodeTypes}
        fitView
        className="bg-transparent"
      >
        <Background color="#ffffff" gap={20} size={1} opacity={0.05} />
        <Controls 
          className="!bg-white/5 !border-white/10 !fill-white" 
          showInteractive={false}
        />
        <MiniMap 
          className="!bg-white/5 !border-white/10" 
          maskColor="rgba(0, 0, 0, 0.3)"
          nodeColor={(n) => {
            if (n.type === 'start') return '#10b981';
            if (n.type === 'end') return '#f43f5e';
            return '#3b82f6';
          }}
        />
        
        <Panel position="top-right" className="flex gap-2">
          {/* Actions can go here if needed, but we have a Topbar */}
        </Panel>
      </ReactFlow>
    </div>
  );
};

export default function CanvasWrapper() {
  return (
    <ReactFlowProvider>
      <Canvas />
    </ReactFlowProvider>
  );
}
