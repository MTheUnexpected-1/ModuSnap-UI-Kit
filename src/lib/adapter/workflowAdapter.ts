type FlowNode = {
  id: string;
  data: Record<string, unknown>;
};

type FlowEdge = {
  source: string;
  target: string;
  sourceHandle?: string | null;
  targetHandle?: string | null;
};

export type ComfyPromptNode = {
  class_type: string;
  inputs: Record<string, unknown>;
};

export type ComfyPromptPayload = Record<string, ComfyPromptNode>;

export type DerivedPromptArtifact = {
  prompt: ComfyPromptPayload;
  stats: {
    nodeCount: number;
    edgeCount: number;
  };
};

export function toComfyPrompt(nodes: FlowNode[], edges: FlowEdge[]): DerivedPromptArtifact {
  const prompt: ComfyPromptPayload = {};

  for (const node of nodes) {
    const comfyNode: ComfyPromptNode = {
      class_type: (node.data as any).class_type || (node.data as any).label,
      inputs: {},
    };

    const widgets = Array.isArray((node.data as any).widgets) ? ((node.data as any).widgets as any[]) : [];
    for (const widget of widgets) {
      comfyNode.inputs[widget.name] = widget.value;
    }

    const incomingEdges = edges.filter((edge) => edge.target === node.id);
    for (const edge of incomingEdges) {
      const inputName = edge.targetHandle || 'input';
      const sourceNode = nodes.find((candidate) => candidate.id === edge.source);
      const sourceOutputs = (sourceNode?.data as any)?.outputs as Array<{ name: string }> | undefined;
      const outputIndex = Array.isArray(sourceOutputs)
        ? sourceOutputs.findIndex((output) => output.name === edge.sourceHandle)
        : -1;
      comfyNode.inputs[inputName] = [edge.source, outputIndex >= 0 ? outputIndex : 0];
    }

    prompt[node.id] = comfyNode;
  }

  return {
    prompt,
    stats: {
      nodeCount: nodes.length,
      edgeCount: edges.length,
    },
  };
}
