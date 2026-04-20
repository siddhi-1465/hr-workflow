import { create } from 'zustand';
import { 
  addEdge, 
  applyNodeChanges, 
  applyEdgeChanges,
  type Connection, 
  type Edge, 
  type EdgeChange, 
  type Node, 
  type NodeChange, 
} from 'reactflow';

export type NodeType = 'start' | 'task' | 'approval' | 'automated' | 'end';

export interface NodeData {
  label: string;
  type: NodeType;
  config: Record<string, any>;
  description?: string;
}

interface WorkflowState {
  nodes: Node<NodeData>[];
  edges: Edge[];
  selectedNode: Node<NodeData> | null;
  isSimulating: boolean;
  simulationResults: any[] | null;
  
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  setNodes: (nodes: Node<NodeData>[]) => void;
  setEdges: (edges: Edge[]) => void;
  setSelectedNode: (node: Node<NodeData> | null) => void;
  updateNodeData: (nodeId: string, data: Partial<NodeData>) => void;
  setIsSimulating: (isSimulating: boolean) => void;
  setSimulationResults: (results: any[] | null) => void;
  resetWorkflow: () => void;
}

const initialNodes: Node<NodeData>[] = [
  {
    id: 'start-1',
    type: 'start',
    position: { x: 250, y: 100 },
    data: { label: 'Start Process', type: 'start', config: {} },
  },
];

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  nodes: initialNodes,
  edges: [],
  selectedNode: null,
  isSimulating: false,
  simulationResults: null,

  onNodesChange: (changes: NodeChange[]) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },

  onEdgesChange: (changes: EdgeChange[]) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },

  onConnect: (connection: Connection) => {
    set({
      edges: addEdge({ ...connection, animated: true, style: { stroke: '#00d2ff' } }, get().edges),
    });
  },

  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),
  
  setSelectedNode: (node) => set({ selectedNode: node }),

  updateNodeData: (nodeId, data) => {
    const nodes = get().nodes.map((node) => {
      if (node.id === nodeId) {
        return { ...node, data: { ...node.data, ...data } };
      }
      return node;
    });

    const selectedNode = get().selectedNode;
    const updatedSelectedNode = selectedNode?.id === nodeId 
      ? nodes.find(n => n.id === nodeId) || null 
      : selectedNode;

    set({ nodes, selectedNode: updatedSelectedNode });
  },

  setIsSimulating: (isSimulating) => set({ isSimulating }),
  setSimulationResults: (results) => set({ simulationResults: results }),

  resetWorkflow: () => {
    set({
      nodes: initialNodes,
      edges: [],
      selectedNode: null,
      isSimulating: false,
      simulationResults: null,
    });
  },
}));
