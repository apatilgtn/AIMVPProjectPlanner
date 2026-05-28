import { DiagramsResponse } from '@/types/ai';

export interface TransformedDiagramsResponse {
  userFlow?: {
    diagram?: string;
    explanation: string;
  };
  dataFlow?: {
    diagram?: string;
    explanation: string;
  };
  systemArchitecture?: {
    diagram?: string;
    explanation: string;
  };
}

export function transformDiagramsResponse(response?: DiagramsResponse): TransformedDiagramsResponse {
  if (!response) return {};

  return {
    userFlow: {
      diagram: response.userFlowDiagram,
      explanation: response.explanation || 'User flow diagram showing how users interact with the system.',
    },
    dataFlow: {
      diagram: response.dataFlowDiagram,
      explanation: response.explanation || 'Data flow diagram showing how data moves through the system.',
    },
    systemArchitecture: {
      diagram: response.systemArchitectureDiagram,
      explanation: response.explanation || 'System architecture diagram showing the high-level technical components.',
    },
  };
}
