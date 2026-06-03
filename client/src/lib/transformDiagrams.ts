import { DiagramsResponse as ApiDiagramsResponse } from '@/types/ai';

export interface ViewDiagramsResponse {
  userFlow?: {
    diagram?: string;
    explanation: string;
  };
  dataFlow?: {
    diagram?: string;
    explanation: string;
  };
  systemArchitecture?: {
    diagram?: string;
    explanation: string;
  };
}

export function transformDiagramsResponse(data: ApiDiagramsResponse | null | undefined): ViewDiagramsResponse {
  if (!data) return {};

  return {
    userFlow: {
      diagram: data.userFlowDiagram,
      explanation: extractExplanation(data.explanation, 'User Flow')
    },
    dataFlow: {
      diagram: data.dataFlowDiagram,
      explanation: extractExplanation(data.explanation, 'Data Flow')
    },
    systemArchitecture: {
      diagram: data.systemArchitectureDiagram,
      explanation: extractExplanation(data.explanation, 'System Architecture')
    }
  };
}

function extractExplanation(fullExplanation: string, type: string): string {
  if (!fullExplanation) return '';
  // Simple extraction based on convention in the ai generated explanation
  // Look for sections starting with the type name
  const regex = new RegExp(`${type}:?\\s*(.*?)(?=(?:User Flow|Data Flow|System Architecture):|$)`, 'is');
  const match = fullExplanation.match(regex);
  return match ? match[1].trim() : fullExplanation;
}
