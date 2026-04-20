import React from 'react';
import { type NodeProps } from 'reactflow';
import BaseNode from './BaseNode';
import { 
  Play, 
  CheckSquare, 
  FileCheck, 
  Cpu, 
  Flag 
} from 'lucide-react';
import type { NodeData } from '../store/useWorkflowStore';

export const StartNode = (props: NodeProps<NodeData>) => (
  <BaseNode {...props} icon={<Play size={16} />} colorClass="from-emerald-400 to-cyan-500" />
);

export const TaskNode = (props: NodeProps<NodeData>) => (
  <BaseNode {...props} icon={<CheckSquare size={16} />} colorClass="from-blue-500 to-indigo-600" />
);

export const ApprovalNode = (props: NodeProps<NodeData>) => (
  <BaseNode {...props} icon={<FileCheck size={16} />} colorClass="from-purple-500 to-fuchsia-600" />
);

export const AutomatedNode = (props: NodeProps<NodeData>) => (
  <BaseNode {...props} icon={<Cpu size={16} />} colorClass="from-pink-500 to-rose-600" />
);

export const EndNode = (props: NodeProps<NodeData>) => (
  <BaseNode {...props} icon={<Flag size={16} />} colorClass="from-orange-400 to-red-500" />
);

export const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedNode,
  end: EndNode,
};
