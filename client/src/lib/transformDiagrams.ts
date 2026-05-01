import { DiagramsResponse } from '@/types/ai';
import { DiagramsResponse as SimpleDiagramsResponse } from '@/components/SimpleDiagramsView';

export function transformDiagramsResponse(diagrams: DiagramsResponse): SimpleDiagramsResponse {
  // Split explanation by section if it contains "User Flow:", "Data Flow:", etc.
  // This is a naive split based on the sample data structure
  const explanation = diagrams.explanation || '';

  // Extract explanations
  const extractSection = (title: string, nextTitle: string | null) => {
    const startIdx = explanation.indexOf(title);
    if (startIdx === -1) return '';

    let endIdx = explanation.length;
    if (nextTitle) {
      const nextIdx = explanation.indexOf(nextTitle);
      if (nextIdx !== -1) {
        endIdx = nextIdx;
      }
    }

    return explanation.substring(startIdx, endIdx).replace(title, '').trim();
  };

  let userFlowExp = extractSection('User Flow:', 'Data Flow:');
  let dataFlowExp = extractSection('Data Flow:', 'System Architecture:');
  let sysArchExp = extractSection('System Architecture:', null);

  // Fallback if the sections aren't named explicitly like that
  if (!userFlowExp && !dataFlowExp && !sysArchExp) {
    userFlowExp = explanation;
    dataFlowExp = explanation;
    sysArchExp = explanation;
  }

  return {
    userFlow: {
      diagram: diagrams.userFlowDiagram,
      explanation: userFlowExp || explanation
    },
    dataFlow: {
      diagram: diagrams.dataFlowDiagram,
      explanation: dataFlowExp || explanation
    },
    systemArchitecture: {
      diagram: diagrams.systemArchitectureDiagram,
      explanation: sysArchExp || explanation
    }
  };
}
