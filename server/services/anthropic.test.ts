import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('@anthropic-ai/sdk', () => {
  const mockCreate = vi.fn();
  return {
    default: class MockAnthropic {
      messages = {
        create: mockCreate
      };
    },
    mockCreate
  };
});

import { generateMvpPlan } from './anthropic';

describe('generateMvpPlan', () => {
  let mockCreate: any;

  beforeEach(async () => {
    vi.clearAllMocks();

    // Silence console.error for tests
    vi.spyOn(console, 'error').mockImplementation(() => {});

    // Get the mock function that was exposed
    const mockModule = await import('@anthropic-ai/sdk');
    mockCreate = (mockModule as any).mockCreate;
  });

  const validResponseData = {
    executiveSummary: "A comprehensive summary",
    problemStatement: "The main problem",
    targetAudience: "Developers",
    valueProposition: "Value prop",
    mvpScope: "Scope",
    keyFeatures: ["Feature 1"],
    successCriteria: "Success",
    potentialChallenges: "Challenges",
    nextSteps: "Next"
  };

  const requestData = {
    projectName: "Test Project",
    industry: "Tech",
    targetAudience: "Developers",
    problemStatement: "Testing is hard",
    keyBenefits: ["Faster tests"],
  };

  it('should successfully generate MVP plan from valid response', async () => {
    mockCreate.mockResolvedValueOnce({
      content: [
        {
          type: "text",
          text: "```json\n" + JSON.stringify(validResponseData) + "\n```",
        },
      ],
    });

    const result = await generateMvpPlan(requestData);

    expect(result.success).toBe(true);
    expect(result.data).toBeDefined();
    expect(result.data?.executiveSummary).toBe("A comprehensive summary");
    expect(mockCreate).toHaveBeenCalledTimes(1);

    // Verify that prompt includes our project data
    const callArg = mockCreate.mock.calls[0][0];
    expect(callArg.messages[0].content).toContain(requestData.projectName);
    expect(callArg.messages[0].content).toContain(requestData.problemStatement);
  });

  it('should handle invalid JSON from Anthropic', async () => {
    mockCreate.mockResolvedValueOnce({
      content: [
        {
          type: "text",
          text: "This is not JSON at all",
        },
      ],
    });

    const result = await generateMvpPlan(requestData);

    expect(result.success).toBe(false);
    expect(result.error).toBeDefined();
    expect(mockCreate).toHaveBeenCalledTimes(1);
    expect(console.error).toHaveBeenCalled();
  });

  it('should handle Anthropic SDK errors', async () => {
    mockCreate.mockRejectedValueOnce(new Error("Anthropic API Error"));

    const result = await generateMvpPlan(requestData);

    expect(result.success).toBe(false);
    expect(result.error).toBe("Anthropic API Error");
    expect(mockCreate).toHaveBeenCalledTimes(1);
    expect(console.error).toHaveBeenCalled();
  });
});
