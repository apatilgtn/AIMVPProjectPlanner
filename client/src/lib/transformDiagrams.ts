import { DiagramsResponse as ApiDiagramsResponse } from '@/types/ai';
import { DiagramsResponse as ViewDiagramsResponse } from '@/components/SimpleDiagramsView';

export const transformDiagramsResponse = (apiResponse: ApiDiagramsResponse | null | undefined): ViewDiagramsResponse | null => {
  if (!apiResponse) {
    return null;
  }

  // Extract specific explanations using existing logic if possible,
  // or fall back to the full explanation string
  const getExplanation = (type: string) => {
    if (!apiResponse.explanation) return `Diagram showing ${type}.`;

    // We can use the extractExplanation logic from documentUtils if it were exported,
    // but since documentUtils might not export it or have a different format, we'll write a simple one.
    const sections = apiResponse.explanation.split('\n\n');
    for (const section of sections) {
      if (section.toLowerCase().includes(type.toLowerCase())) {
        return section;
      }
    }
    return apiResponse.explanation; // Fallback to full explanation if specific section not found
  };

  return {
    userFlow: {
      diagram: apiResponse.userFlowDiagram,
      explanation: getExplanation('User Flow'),
    },
    dataFlow: {
      diagram: apiResponse.dataFlowDiagram,
      explanation: getExplanation('Data Flow'),
    },
    systemArchitecture: {
      diagram: apiResponse.systemArchitectureDiagram,
      explanation: getExplanation('System Architecture'),
    }
  };
};
