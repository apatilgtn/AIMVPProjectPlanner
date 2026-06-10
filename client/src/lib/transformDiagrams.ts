import { DiagramsResponse } from '@/types/ai';
import { DiagramsResponseView } from '@/components/SimpleDiagramsView';

export function transformDiagramsResponse(response: DiagramsResponse | undefined | null): DiagramsResponseView {
  if (!response) {
    return {};
  }
  return {
    userFlow: {
      diagram: response.userFlowDiagram,
      explanation: response.explanation, // Depending on actual implementation, may extract specific explanation
    },
    dataFlow: {
      diagram: response.dataFlowDiagram,
      explanation: response.explanation,
    },
    systemArchitecture: {
      diagram: response.systemArchitectureDiagram,
      explanation: response.explanation,
    },
  };
}
