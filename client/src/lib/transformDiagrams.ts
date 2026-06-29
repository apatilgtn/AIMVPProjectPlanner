import { DiagramsResponse as ApiDiagramsResponse } from '@/types/ai';
import { DiagramsResponse as ViewDiagramsResponse } from '@/components/SimpleDiagramsView';

export function transformDiagramsResponse(apiResponse: ApiDiagramsResponse): ViewDiagramsResponse {
  // We can extract explanations or just use the full explanation for all if extraction isn't available

  // Try to parse out the explanation sections if possible
  const explanation = apiResponse.explanation || "";

  // A simple parsing based on the format in the example
  let userFlowExplanation = "Shows how users navigate through the application.";
  let dataFlowExplanation = "Illustrates how data flows through the system.";
  let systemArchExplanation = "Shows the key technical components of the application.";

  if (explanation.includes("User Flow:")) {
    const userFlowMatch = explanation.match(/User Flow:([\s\S]*?)(?:Data Flow:|System Architecture:|$)/i);
    if (userFlowMatch && userFlowMatch[1]) userFlowExplanation = userFlowMatch[1].trim();
  }

  if (explanation.includes("Data Flow:")) {
    const dataFlowMatch = explanation.match(/Data Flow:([\s\S]*?)(?:User Flow:|System Architecture:|$)/i);
    if (dataFlowMatch && dataFlowMatch[1]) dataFlowExplanation = dataFlowMatch[1].trim();
  }

  if (explanation.includes("System Architecture:")) {
    const sysArchMatch = explanation.match(/System Architecture:([\s\S]*?)(?:User Flow:|Data Flow:|$)/i);
    if (sysArchMatch && sysArchMatch[1]) systemArchExplanation = sysArchMatch[1].trim();
  }

  // If no sections found, use the whole explanation
  if (!explanation.includes("User Flow:") && !explanation.includes("Data Flow:") && !explanation.includes("System Architecture:") && explanation.length > 0) {
    userFlowExplanation = explanation;
    dataFlowExplanation = explanation;
    systemArchExplanation = explanation;
  }

  return {
    userFlow: {
      diagram: apiResponse.userFlowDiagram,
      explanation: userFlowExplanation
    },
    dataFlow: {
      diagram: apiResponse.dataFlowDiagram,
      explanation: dataFlowExplanation
    },
    systemArchitecture: {
      diagram: apiResponse.systemArchitectureDiagram,
      explanation: systemArchExplanation
    }
  };
}
