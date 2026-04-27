import { DiagramsResponse } from '@/types/ai';

export interface DiagramsResponseView {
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

export function transformDiagramsResponse(response: DiagramsResponse): DiagramsResponseView {
  // Extract explanations using a simple parser (assuming "User Flow:", "Data Flow:", "System Architecture:" prefixes)
  let userFlowExplanation = "Explanation not available";
  let dataFlowExplanation = "Explanation not available";
  let systemArchitectureExplanation = "Explanation not available";

  if (response.explanation) {
    const lines = response.explanation.split('\n');
    let currentSection = '';
    let currentText = '';

    for (const line of lines) {
      if (line.toLowerCase().startsWith('user flow:')) {
        if (currentSection) {
          if (currentSection === 'userFlow') userFlowExplanation = currentText.trim();
          else if (currentSection === 'dataFlow') dataFlowExplanation = currentText.trim();
          else if (currentSection === 'systemArchitecture') systemArchitectureExplanation = currentText.trim();
        }
        currentSection = 'userFlow';
        currentText = line.substring('user flow:'.length).trim() + '\n';
      } else if (line.toLowerCase().startsWith('data flow:')) {
        if (currentSection) {
          if (currentSection === 'userFlow') userFlowExplanation = currentText.trim();
          else if (currentSection === 'dataFlow') dataFlowExplanation = currentText.trim();
          else if (currentSection === 'systemArchitecture') systemArchitectureExplanation = currentText.trim();
        }
        currentSection = 'dataFlow';
        currentText = line.substring('data flow:'.length).trim() + '\n';
      } else if (line.toLowerCase().startsWith('system architecture:')) {
        if (currentSection) {
          if (currentSection === 'userFlow') userFlowExplanation = currentText.trim();
          else if (currentSection === 'dataFlow') dataFlowExplanation = currentText.trim();
          else if (currentSection === 'systemArchitecture') systemArchitectureExplanation = currentText.trim();
        }
        currentSection = 'systemArchitecture';
        currentText = line.substring('system architecture:'.length).trim() + '\n';
      } else if (currentSection) {
        currentText += line + '\n';
      }
    }

    // Save the last section
    if (currentSection) {
      if (currentSection === 'userFlow') userFlowExplanation = currentText.trim();
      else if (currentSection === 'dataFlow') dataFlowExplanation = currentText.trim();
      else if (currentSection === 'systemArchitecture') systemArchitectureExplanation = currentText.trim();
    }

    // If we didn't find sections, just use the whole text for all
    if (!currentSection) {
      userFlowExplanation = response.explanation;
      dataFlowExplanation = response.explanation;
      systemArchitectureExplanation = response.explanation;
    }
  }

  return {
    userFlow: {
      diagram: response.userFlowDiagram,
      explanation: userFlowExplanation
    },
    dataFlow: {
      diagram: response.dataFlowDiagram,
      explanation: dataFlowExplanation
    },
    systemArchitecture: {
      diagram: response.systemArchitectureDiagram,
      explanation: systemArchitectureExplanation
    }
  };
}