import { DiagramsResponse } from '@/types/ai';

export const transformDiagramsResponse = (response: DiagramsResponse) => {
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
};
