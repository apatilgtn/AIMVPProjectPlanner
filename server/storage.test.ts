import { describe, it, expect, vi, beforeEach } from 'vitest';
import { DatabaseStorage } from './storage';
import { projects } from '@shared/schema';

const { mockInsert, mockValues, mockReturning } = vi.hoisted(() => {
  const mockReturning = vi.fn();
  const mockValues = vi.fn(() => ({ returning: mockReturning }));
  const mockInsert = vi.fn(() => ({ values: mockValues }));
  return { mockInsert, mockValues, mockReturning };
});

vi.mock('./db', () => ({
  db: {
    insert: mockInsert,
  },
}));

describe('DatabaseStorage', () => {
  let storage: DatabaseStorage;

  beforeEach(() => {
    vi.clearAllMocks();
    // Re-instantiate storage to ensure clean state if it had any state
    storage = new DatabaseStorage();
  });

  describe('createProject', () => {
    it('should create a project successfully', async () => {
      const insertProject = {
        name: 'Test Project',
        industry: 'Tech',
        audience: 'Developers',
        userId: 1,
      };

      const expectedProject = {
        ...insertProject,
        id: 1,
        lastUpdated: new Date(),
        keyBenefits: [],
        currentStep: 'projectInfo',
      };

      mockReturning.mockResolvedValue([expectedProject]);

      const result = await storage.createProject(insertProject);

      expect(mockInsert).toHaveBeenCalledWith(projects);
      // The implementation adds lastUpdated: new Date()
      // We check that values() was called with insertProject + lastUpdated
      expect(mockValues).toHaveBeenCalledWith(expect.objectContaining({
        ...insertProject,
        lastUpdated: expect.any(Date),
      }));
      expect(result).toEqual(expectedProject);
    });

    it('should throw an error if database insertion fails', async () => {
       const insertProject = {
        name: 'Test Project',
        industry: 'Tech',
        audience: 'Developers',
        userId: 1,
      };

      const error = new Error('Database error');
      mockReturning.mockRejectedValue(error);

      await expect(storage.createProject(insertProject)).rejects.toThrow('Database error');
    });
  });
});
