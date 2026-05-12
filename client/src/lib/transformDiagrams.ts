import { DiagramsResponse as AiDiagramsResponse } from '../types/ai';
import { DiagramsResponse as ViewDiagramsResponse } from '../components/SimpleDiagramsView';

export const transformDiagramsResponse = (aiDiagrams: AiDiagramsResponse): ViewDiagramsResponse => {
  const extractExplanation = (fullExplanation: string, diagramType: string): string => {
    if (!fullExplanation) return "Explanation not available";
    const sections = fullExplanation.split('\n\n');
    for (const section of sections) {
      if (section.toLowerCase().includes(diagramType.toLowerCase())) {
        return section;
      }
    }
    return fullExplanation; // Fallback
  };

  return {
    userFlow: {
      diagram: aiDiagrams.userFlowDiagram,
      explanation: extractExplanation(aiDiagrams.explanation, 'User Flow')
    },
    dataFlow: {
      diagram: aiDiagrams.dataFlowDiagram,
      explanation: extractExplanation(aiDiagrams.explanation, 'Data Flow')
    },
    systemArchitecture: {
      diagram: aiDiagrams.systemArchitectureDiagram,
      explanation: extractExplanation(aiDiagrams.explanation, 'System Architecture')
    }
  };
};
