import { DiagramsResponse } from '@/types/ai';

export interface DiagramsResponseView {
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

export function transformDiagramsResponse(response: DiagramsResponse | null | undefined): DiagramsResponseView | null {
  if (!response) return null;
  return {
    userFlow: {
      diagram: response.userFlowDiagram,
      explanation: response.explanation
    },
    dataFlow: {
      diagram: response.dataFlowDiagram,
      explanation: response.explanation
    },
    systemArchitecture: {
      diagram: response.systemArchitectureDiagram,
      explanation: response.explanation
    }
  };
}
