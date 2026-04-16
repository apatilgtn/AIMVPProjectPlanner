import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import UserFlowDiagram from './UserFlowDiagram';
import DataFlowDiagram from './DataFlowDiagram';
import SystemArchitectureDiagram from './SystemArchitectureDiagram';

import { DiagramsResponse } from '@/types/ai';

interface SimpleDiagramsViewProps {
  diagrams: DiagramsResponse;
  className?: string;
}

const SimpleDiagramsView: React.FC<SimpleDiagramsViewProps> = ({ diagrams, className = '' }) => {
  const extractExplanation = (text: string, type: string) => {
    if (!text) return `${type} information not available`;
    const parts = text.split('\n\n');
    const part = parts.find(p => p.startsWith(type));
    if (part) {
      return part.replace(`${type}:`, '').trim();
    }
    return text;
  };

  const userFlowExplanation = extractExplanation(diagrams.explanation, 'User Flow');
  const dataFlowExplanation = extractExplanation(diagrams.explanation, 'Data Flow');
  const systemArchExplanation = extractExplanation(diagrams.explanation, 'System Architecture');
  
  return (
    <div className={className}>
      <Card>
        <CardHeader>
          <CardTitle>User Flow</CardTitle>
          <CardDescription>How users will interact with your MVP</CardDescription>
        </CardHeader>
        <CardContent>
          <UserFlowDiagram 
            explanation={userFlowExplanation} 
            className="w-full" 
          />
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Data Flow</CardTitle>
          <CardDescription>How data moves through your MVP</CardDescription>
        </CardHeader>
        <CardContent>
          <DataFlowDiagram 
            explanation={dataFlowExplanation} 
            className="w-full" 
          />
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>System Architecture</CardTitle>
          <CardDescription>Technical structure of your MVP</CardDescription>
        </CardHeader>
        <CardContent>
          <SystemArchitectureDiagram 
            explanation={systemArchExplanation} 
            className="w-full" 
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default SimpleDiagramsView;