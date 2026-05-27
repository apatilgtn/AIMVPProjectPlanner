import { describe, it, expect, vi, beforeEach } from 'vitest';
import { generateMvpPlan } from './anthropic';
import Anthropic from '@anthropic-ai/sdk';

vi.mock('@anthropic-ai/sdk', () => {
  const mockCreate = vi.fn();
  return {
    default: class MockAnthropic {
      messages = {
        create: mockCreate
      }
    },
    __mockCreate: mockCreate // expose for testing
  };
});

describe('anthropic service - error handling in callAnthropicAndParseJSON', () => {
  let mockCreate: any;

  beforeEach(async () => {
    vi.clearAllMocks();
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const { __mockCreate } = await import('@anthropic-ai/sdk') as any;
    mockCreate = __mockCreate;
  });

  it('should handle Error instances thrown by the Anthropic SDK gracefully', async () => {
    const errorMessage = 'Anthropic API Rate Limit Exceeded';
    mockCreate.mockRejectedValueOnce(new Error(errorMessage));

    const mockData = {
      projectName: 'Test',
      industry: 'Tech',
      targetAudience: 'Devs',
      problemStatement: 'Testing is hard',
      keyBenefits: ['Saves time']
    };

    // We trigger callAnthropicAndParseJSON indirectly via generateMvpPlan
    const result = await generateMvpPlan(mockData);

    expect(result).toEqual({
      success: false,
      error: errorMessage
    });
    expect(mockCreate).toHaveBeenCalled();
  });

  it('should return "Unknown error occurred" when a non-Error object is thrown', async () => {
    // Throw a string instead of an Error object
    mockCreate.mockRejectedValueOnce('Some string error');

    const mockData = {
      projectName: 'Test',
      industry: 'Tech',
      targetAudience: 'Devs',
      problemStatement: 'Testing is hard',
      keyBenefits: ['Saves time']
    };

    const result = await generateMvpPlan(mockData);

    // The catch block in callAnthropicAndParseJSON turns non-Error objects into 'Unknown error occurred'
    expect(result).toEqual({
      success: false,
      error: 'Unknown error occurred'
    });
    expect(mockCreate).toHaveBeenCalled();
  });
});
