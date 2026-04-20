import { type Node, type Edge } from 'reactflow';
import type { NodeData } from '../store/useWorkflowStore';

export interface Automation {
  id: string;
  name: string;
  description: string;
}

export interface SimulationStep {
  nodeId: string;
  status: 'pending' | 'success' | 'failed';
  message: string;
  timestamp: string;
  data?: any;
}

const AUTOMATIONS: Automation[] = [
  { id: 'send_email', name: 'Send Email', description: 'Sends a notification email to the user.' },
  { id: 'generate_doc', name: 'Generate Document', description: 'Generates a PDF contract or offer letter.' },
  { id: 'slack_notify', name: 'Slack Notification', description: 'Posts a message to a Slack channel.' },
  { id: 'update_crm', name: 'Update CRM', description: 'Syncs data with the HR management system.' },
];

export const mockApi = {
  getAutomations: async (): Promise<Automation[]> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    return AUTOMATIONS;
  },

  simulateWorkflow: async (nodes: Node<NodeData>[], edges: Edge[]): Promise<SimulationStep[]> => {
    await new Promise(resolve => setTimeout(resolve, 1500));

    const steps: SimulationStep[] = [];
    const startNode = nodes.find(n => n.data.type === 'start');
    
    if (!startNode) {
      throw new Error('Workflow must have a Start node');
    }

    const endNode = nodes.find(n => n.data.type === 'end');
    if (!endNode) {
      throw new Error('Workflow must have an End node');
    }

    // Simple BFS simulation
    let currentNodeId = startNode.id;
    const visited = new Set<string>();

    while (currentNodeId) {
      if (visited.has(currentNodeId)) break;
      visited.add(currentNodeId);

      const node = nodes.find(n => n.id === currentNodeId);
      if (!node) break;

      steps.push({
        nodeId: currentNodeId,
        status: 'success',
        message: `Executing ${node.data.label}...`,
        timestamp: new Date().toISOString(),
      });

      if (node.data.type === 'end') break;

      // Find next node via edge
      const edge = edges.find(e => e.source === currentNodeId);
      if (!edge) {
        if (node.data.type !== 'end') {
          steps.push({
            nodeId: currentNodeId,
            status: 'failed',
            message: 'Workflow stalled: No outgoing connection.',
            timestamp: new Date().toISOString(),
          });
        }
        break;
      }

      // Simulate logic for Approval
      if (node.data.type === 'approval') {
        const approved = Math.random() > 0.3; // 70% approval rate
        steps.push({
          nodeId: currentNodeId,
          status: 'success',
          message: approved ? 'Request Approved' : 'Request Rejected',
          timestamp: new Date().toISOString(),
          data: { approved }
        });
        
        // In a real app, we'd follow different paths. For this simulation, we just proceed.
      }

      currentNodeId = edge.target;
      await new Promise(resolve => setTimeout(resolve, 600));
    }

    return steps;
  }
};
