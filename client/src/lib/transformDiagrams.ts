import { DiagramsResponse as ApiDiagramsResponse } from '@/types/ai';
import { DiagramsResponse as ComponentDiagramsResponse } from '@/components/SimpleDiagramsView';

export function transformDiagramsResponse(apiResponse: ApiDiagramsResponse): ComponentDiagramsResponse {
  return {
    userFlow: {
      diagram: apiResponse.userFlowDiagram,
      explanation: apiResponse.explanation || "User flow diagram showing the steps a user takes through the application.",
    },
    dataFlow: {
      diagram: apiResponse.dataFlowDiagram,
      explanation: "Data flow diagram illustrating how data moves through the system.",
    },
    systemArchitecture: {
      diagram: apiResponse.systemArchitectureDiagram,
      explanation: "System architecture diagram outlining the technical structure.",
    }
  };
}
