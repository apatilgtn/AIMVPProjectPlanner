import { DiagramsResponse } from '@/types/ai';

export const transformDiagramsResponse = (response: DiagramsResponse) => {
  const extractExplanation = (fullExplanation: string, diagramType: string): string => {
    const sections = fullExplanation.split('\n\n');
    for (const section of sections) {
      if (section.toLowerCase().includes(diagramType.toLowerCase())) {
        return section;
      }
    }
    return `This diagram shows the ${diagramType}.`;
  };

  return {
    userFlow: {
      diagram: response.userFlowDiagram,
      explanation: extractExplanation(response.explanation, 'User Flow')
    },
    dataFlow: {
      diagram: response.dataFlowDiagram,
      explanation: extractExplanation(response.explanation, 'Data Flow')
    },
    systemArchitecture: {
      diagram: response.systemArchitectureDiagram,
      explanation: extractExplanation(response.explanation, 'System Architecture')
    }
  };
};
