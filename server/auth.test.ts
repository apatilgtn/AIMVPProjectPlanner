import { describe, it, expect, vi } from 'vitest';

vi.mock('passport', () => ({
  default: {
    initialize: vi.fn(),
    session: vi.fn(),
    use: vi.fn(),
    serializeUser: vi.fn(),
    deserializeUser: vi.fn(),
  },
}));

vi.mock('express-session', () => ({
  default: vi.fn(),
}));

vi.mock('memorystore', () => ({
  default: () => vi.fn(),
}));

vi.mock('@shared/schema', () => ({
  User: {},
  insertUserSchema: {
    safeParse: vi.fn(),
  },
}));

vi.mock('./storage', () => ({
  storage: {
    getUserByUsername: vi.fn(),
    createUser: vi.fn(),
    getUser: vi.fn(),
  },
}));

import { isAuthenticated } from './auth';

describe('isAuthenticated middleware', () => {
  it('should call next() if the user is authenticated', () => {
    const req = {
      isAuthenticated: vi.fn().mockReturnValue(true),
    } as any;
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
      send: vi.fn(),
    } as any;
    const next = vi.fn();

    isAuthenticated(req, res, next);

    expect(req.isAuthenticated).toHaveBeenCalled();
    expect(next).toHaveBeenCalled();
    expect(res.status).not.toHaveBeenCalled();
    expect(res.json).not.toHaveBeenCalled();
    expect(res.send).not.toHaveBeenCalled();
  });

  it('should return 401 if the user is not authenticated', () => {
    const req = {
      isAuthenticated: vi.fn().mockReturnValue(false),
    } as any;
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
      send: vi.fn(),
    } as any;
    const next = vi.fn();

    isAuthenticated(req, res, next);

    expect(req.isAuthenticated).toHaveBeenCalled();
    expect(next).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Authentication required"
    });
  });
});
