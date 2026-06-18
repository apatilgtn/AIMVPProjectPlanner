import { DiagramsResponse } from '@/types/ai';

export function transformDiagramsResponse(raw: DiagramsResponse) {
  return {
    userFlow: {
      diagram: raw.userFlowDiagram,
      explanation: raw.explanation
    },
    dataFlow: {
      diagram: raw.dataFlowDiagram,
      explanation: raw.explanation
    },
    systemArchitecture: {
      diagram: raw.systemArchitectureDiagram,
      explanation: raw.explanation
    }
  };
}
