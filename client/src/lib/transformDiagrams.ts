import { DiagramsResponse } from '@/types/ai';
import { DiagramsResponse as SimpleDiagramsResponse } from '@/components/SimpleDiagramsView';

export function transformDiagramsResponse(response: DiagramsResponse): SimpleDiagramsResponse {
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
