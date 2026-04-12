import { describe, it, expect, vi, beforeEach } from 'vitest';

const mocks = vi.hoisted(() => ({
  createMock: vi.fn(),
}));

vi.mock('@anthropic-ai/sdk', () => {
  return {
    default: class MockAnthropic {
      messages = {
        create: mocks.createMock
      };
    }
  };
});

import { generateFlowDiagram } from './anthropic';

describe('anthropic service - generateFlowDiagram', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should return fallback diagrams when Anthropic API throws an error', async () => {
    const mockData = {
      projectName: 'Test Project',
      industry: 'Tech',
      targetAudience: 'Developers',
      problemStatement: 'Hard to test',
      keyBenefits: ['Saves time'],
      features: []
    };

    mocks.createMock.mockRejectedValueOnce(new Error('Anthropic API Error'));

    const result = await generateFlowDiagram(mockData);

    expect(result.success).toBe(true);
    expect(result.data?.userFlowDiagram).toContain('flowchart LR');
    expect(result.data?.dataFlowDiagram).toContain('flowchart LR');
    expect(result.data?.systemArchitectureDiagram).toContain('flowchart LR');
    expect(result.data?.explanation).toContain('Anthropic API Error');
  });
});
