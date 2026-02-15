import { describe, it, expect } from 'vitest';
import { insertFeatureSchema } from './schema';

describe('insertFeatureSchema', () => {
  it('should validate a valid feature object with all fields', () => {
    const validFeature = {
      projectId: 1,
      name: 'Test Feature',
      description: 'A test feature',
      priority: 'High',
      difficulty: 'Easy',
      includeInMvp: true,
    };
    const result = insertFeatureSchema.safeParse(validFeature);
    expect(result.success).toBe(true);
  });

  it('should validate a valid feature object with only required fields', () => {
    const validFeature = {
      projectId: 1,
      name: 'Test Feature',
      priority: 'High',
      difficulty: 'Easy',
    };
    const result = insertFeatureSchema.safeParse(validFeature);
    expect(result.success).toBe(true);
  });

  it('should fail validation when projectId is missing', () => {
    const invalidFeature = {
      name: 'Test Feature',
      priority: 'High',
      difficulty: 'Easy',
    };
    const result = insertFeatureSchema.safeParse(invalidFeature);
    expect(result.success).toBe(false);
  });

  it('should fail validation when name is missing', () => {
    const invalidFeature = {
      projectId: 1,
      priority: 'High',
      difficulty: 'Easy',
    };
    const result = insertFeatureSchema.safeParse(invalidFeature);
    expect(result.success).toBe(false);
  });

  it('should fail validation when priority is missing', () => {
    const invalidFeature = {
      projectId: 1,
      name: 'Test Feature',
      difficulty: 'Easy',
    };
    const result = insertFeatureSchema.safeParse(invalidFeature);
    expect(result.success).toBe(false);
  });

  it('should fail validation when difficulty is missing', () => {
    const invalidFeature = {
      projectId: 1,
      name: 'Test Feature',
      priority: 'High',
    };
    const result = insertFeatureSchema.safeParse(invalidFeature);
    expect(result.success).toBe(false);
  });

  it('should fail validation when types are incorrect', () => {
    const invalidFeature = {
      projectId: '1', // string instead of number
      name: 'Test Feature',
      priority: 'High',
      difficulty: 'Easy',
    };
    const result = insertFeatureSchema.safeParse(invalidFeature);
    expect(result.success).toBe(false);
  });
});
