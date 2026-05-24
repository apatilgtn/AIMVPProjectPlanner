import { DiagramsResponse } from '@/types/ai';

export function transformDiagramsResponse(diagrams: DiagramsResponse) {
  return {
    userFlow: {
      diagram: diagrams.userFlowDiagram,
      explanation: extractExplanation(diagrams.explanation, 'User Flow'),
    },
    dataFlow: {
      diagram: diagrams.dataFlowDiagram,
      explanation: extractExplanation(diagrams.explanation, 'Data Flow'),
    },
    systemArchitecture: {
      diagram: diagrams.systemArchitectureDiagram,
      explanation: extractExplanation(diagrams.explanation, 'System Architecture'),
    },
  };
}

function extractExplanation(fullExplanation: string, section: string): string {
  if (!fullExplanation) return '';

  const sections = fullExplanation.split(/\n\n|\r\n\r\n/);
  const matchingSection = sections.find(s => s.toLowerCase().includes(section.toLowerCase()));

  if (matchingSection) {
    // Remove the prefix like "User Flow:" or "User Flow Diagram:"
    return matchingSection.replace(new RegExp(`^.*?${section}.*?:\\s*`, 'i'), '').trim();
  }

  return '';
}
