import { describe, it, expect, vi, beforeEach } from 'vitest';
import { generatePlanHandler } from './ai';
import { generateMvpPlan } from '../services/anthropic';
import { Request, Response } from 'express';

vi.mock('../services/anthropic', () => ({
  generateMvpPlan: vi.fn(),
  generateFeatureIdeas: vi.fn(),
  generateMilestones: vi.fn(),
  generateKpis: vi.fn(),
  generateFlowDiagram: vi.fn(),
}));

describe('aiRouter - generate-plan', () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let statusMock: any;
  let jsonMock: any;

  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.clearAllMocks();
    jsonMock = vi.fn().mockReturnThis();
    statusMock = vi.fn().mockReturnValue({ json: jsonMock });
    mockResponse = {
      status: statusMock,
      json: jsonMock,
    };
  });

  it('should return 400 if required fields are missing', async () => {
    mockRequest = {
      body: {
        projectName: 'Test Project',
        // Missing other fields
      },
    };

    await generatePlanHandler(mockRequest as Request, mockResponse as Response);

    expect(statusMock).toHaveBeenCalledWith(400);
    expect(jsonMock).toHaveBeenCalledWith({
      success: false,
      error: 'Missing required fields',
    });
  });

  it('should return 400 if any required fields are individually missing', async () => {
    const requiredFields = ['projectName', 'industry', 'targetAudience', 'problemStatement', 'keyBenefits'];

    for (const missingField of requiredFields) {
      const body: Record<string, any> = {
        projectName: 'Test Project',
        industry: 'Tech',
        targetAudience: 'Developers',
        problemStatement: 'Hard to test',
        keyBenefits: ['Saves time'],
      };

      delete body[missingField];

      mockRequest = { body };

      statusMock.mockClear();
      jsonMock.mockClear();

      await generatePlanHandler(mockRequest as Request, mockResponse as Response);

      expect(statusMock).toHaveBeenCalledWith(400);
      expect(jsonMock).toHaveBeenCalledWith({
        success: false,
        error: 'Missing required fields'
      });
    }
  });

  it('should return 400 if any required string field is empty string', async () => {
    const stringFields = ['projectName', 'industry', 'targetAudience', 'problemStatement'];

    for (const emptyField of stringFields) {
      const body: Record<string, any> = {
        projectName: 'Test Project',
        industry: 'Tech',
        targetAudience: 'Developers',
        problemStatement: 'Hard to test',
        keyBenefits: ['Saves time'],
      };

      body[emptyField] = '';

      mockRequest = { body };

      statusMock.mockClear();
      jsonMock.mockClear();

      await generatePlanHandler(mockRequest as Request, mockResponse as Response);

      expect(statusMock).toHaveBeenCalledWith(400);
      expect(jsonMock).toHaveBeenCalledWith({
        success: false,
        error: 'Missing required fields'
      });
    }
  });

  it('should return 500 if generateMvpPlan throws an error', async () => {
    mockRequest = {
      body: {
        projectName: 'Test Project',
        industry: 'Tech',
        targetAudience: 'Developers',
        problemStatement: 'Hard to test',
        keyBenefits: ['Saves time'],
      },
    };

    const errorMessage = 'AI service unavailable';
    // Force an error to be thrown to trigger the catch block in the route handler
    (generateMvpPlan as any).mockImplementationOnce(() => {
      throw new Error(errorMessage);
    });

    await generatePlanHandler(mockRequest as Request, mockResponse as Response);

    expect(statusMock).toHaveBeenCalledWith(500);
    expect(jsonMock).toHaveBeenCalledWith({
      success: false,
      error: errorMessage,
    });
  });

  it('should return 200 and data on success', async () => {
    const mockData = { executiveSummary: 'Successful plan' };
    mockRequest = {
      body: {
        projectName: 'Test Project',
        industry: 'Tech',
        targetAudience: 'Developers',
        problemStatement: 'Hard to test',
        keyBenefits: ['Saves time'],
      },
    };

    (generateMvpPlan as any).mockResolvedValue({
      success: true,
      data: mockData,
    });

    await generatePlanHandler(mockRequest as Request, mockResponse as Response);

    expect(jsonMock).toHaveBeenCalledWith({
      success: true,
      data: mockData,
    });
  });
});
