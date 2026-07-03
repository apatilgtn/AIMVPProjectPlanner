import { DiagramsResponse } from '@/types/ai';

export const transformDiagramsResponse = (diagrams: DiagramsResponse) => {
  return {
    userFlow: {
      diagram: diagrams.userFlowDiagram,
      explanation: diagrams.explanation, // Ideally, extract user flow explanation
    },
    dataFlow: {
      diagram: diagrams.dataFlowDiagram,
      explanation: diagrams.explanation, // Ideally, extract data flow explanation
    },
    systemArchitecture: {
      diagram: diagrams.systemArchitectureDiagram,
      explanation: diagrams.explanation, // Ideally, extract system architecture explanation
    },
  };
};
