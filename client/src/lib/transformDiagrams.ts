import { DiagramsResponse } from '@/types/ai';

export const transformDiagramsResponse = (response: DiagramsResponse) => {
  return {
    userFlow: {
      explanation: response.explanation || "User flow explanation not provided",
      diagram: response.userFlowDiagram,
    },
    dataFlow: {
      explanation: response.explanation || "Data flow explanation not provided",
      diagram: response.dataFlowDiagram,
    },
    systemArchitecture: {
      explanation: response.explanation || "System architecture explanation not provided",
      diagram: response.systemArchitectureDiagram,
    }
  };
};
