import { DiagramsResponse } from '@/types/ai';
import { DiagramsResponseView } from '@/components/SimpleDiagramsView';

export function transformDiagramsResponse(response: DiagramsResponse): DiagramsResponseView {
  return {
    userFlow: { diagram: response.userFlowDiagram, explanation: response.explanation },
    dataFlow: { diagram: response.dataFlowDiagram, explanation: response.explanation },
    systemArchitecture: { diagram: response.systemArchitectureDiagram, explanation: response.explanation }
  };
}