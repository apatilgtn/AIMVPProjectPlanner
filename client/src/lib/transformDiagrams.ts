import { DiagramsResponse } from '@/types/ai';
import { DiagramsResponse as SimpleDiagramsResponse } from '@/components/SimpleDiagramsView';

export const extractExplanation = (fullExplanation: string, diagramType: string): string => {
  if (!fullExplanation) return `This diagram shows the ${diagramType}.`;

  const sections = fullExplanation.split('\n\n');
  for (const section of sections) {
    if (section.toLowerCase().includes(diagramType.toLowerCase())) {
      return section;
    }
  }
  return `This diagram shows the ${diagramType}.`;
};

export const transformDiagramsResponse = (raw: DiagramsResponse): SimpleDiagramsResponse => {
  return {
    userFlow: {
      diagram: raw.userFlowDiagram,
      explanation: extractExplanation(raw.explanation, 'User Flow')
    },
    dataFlow: {
      diagram: raw.dataFlowDiagram,
      explanation: extractExplanation(raw.explanation, 'Data Flow')
    },
    systemArchitecture: {
      diagram: raw.systemArchitectureDiagram,
      explanation: extractExplanation(raw.explanation, 'System Architecture')
    }
  };
};
