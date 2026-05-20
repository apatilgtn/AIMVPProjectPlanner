import { DiagramsResponse as RawDiagramsResponse } from '@/types/ai';
import { DiagramsResponse as ViewDiagramsResponse } from '@/components/SimpleDiagramsView';

export function transformDiagramsResponse(raw: RawDiagramsResponse): ViewDiagramsResponse {
  const extractExplanation = (explanation: string, type: string) => {
    // Simple extraction logic. Could be improved based on the actual format.
    const lowerExplanation = explanation.toLowerCase();
    const startIndex = lowerExplanation.indexOf(type.toLowerCase());
    if (startIndex === -1) return explanation;

    const nextTypeIndex = lowerExplanation.indexOf('\n\n', startIndex);
    return nextTypeIndex === -1 ? explanation.substring(startIndex) : explanation.substring(startIndex, nextTypeIndex);
  };

  return {
    userFlow: {
      diagram: raw.userFlowDiagram,
      explanation: extractExplanation(raw.explanation, 'user flow')
    },
    dataFlow: {
      diagram: raw.dataFlowDiagram,
      explanation: extractExplanation(raw.explanation, 'data flow')
    },
    systemArchitecture: {
      diagram: raw.systemArchitectureDiagram,
      explanation: extractExplanation(raw.explanation, 'system architecture')
    }
  };
}
