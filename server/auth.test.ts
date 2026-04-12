import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { setupAuth } from "./auth";
import type { Express } from "express";

// We need to hoist the mocks so they are registered before imports are evaluated.
vi.mock("express-session", () => ({
  default: vi.fn(() => "mock-session-middleware"),
}));

vi.mock("memorystore", () => {
  return {
    default: vi.fn(() => {
      // MemoryStore returns a class constructor
      return class MockMemoryStore {
        constructor() {}
      };
    }),
  };
});

vi.mock("passport", () => {
  return {
    default: {
      initialize: vi.fn(() => "mock-passport-initialize"),
      session: vi.fn(() => "mock-passport-session"),
      use: vi.fn(),
      serializeUser: vi.fn(),
      deserializeUser: vi.fn(),
      authenticate: vi.fn(),
    },
  };
});

vi.mock("passport-local", () => ({
  Strategy: vi.fn(),
}));

// Mock the storage layer to prevent real database interactions
vi.mock("./storage", () => ({
  storage: {
    getUserByUsername: vi.fn(),
    createUser: vi.fn(),
  },
}));

describe("setupAuth", () => {
  const mockApp = {
    use: vi.fn(),
    post: vi.fn(),
    get: vi.fn(),
  } as unknown as Express;

  beforeEach(() => {
    vi.clearAllMocks();
    delete process.env.ADMIN_USERNAME;
    delete process.env.ADMIN_PASSWORD;
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it("should configure session and passport middlewares", async () => {
    await setupAuth(mockApp);

    expect(mockApp.use).toHaveBeenCalledWith("mock-session-middleware");
    expect(mockApp.use).toHaveBeenCalledWith("mock-passport-initialize");
    expect(mockApp.use).toHaveBeenCalledWith("mock-passport-session");
  });

  it("should register authentication routes", async () => {
    await setupAuth(mockApp);

    expect(mockApp.post).toHaveBeenCalledWith("/api/register", expect.any(Function));
    expect(mockApp.post).toHaveBeenCalledWith("/api/login", expect.any(Function));
    expect(mockApp.post).toHaveBeenCalledWith("/api/logout", expect.any(Function));
    expect(mockApp.get).toHaveBeenCalledWith("/api/user", expect.any(Function));
  });

  it("should create an admin user when ADMIN_PASSWORD is set", async () => {
    process.env.ADMIN_PASSWORD = "test-admin-password";
    process.env.ADMIN_USERNAME = "admin";
    const { storage } = await import("./storage");

    // Simulate user not existing
    vi.mocked(storage.getUserByUsername).mockResolvedValue(undefined);

    await setupAuth(mockApp);

    expect(storage.getUserByUsername).toHaveBeenCalledWith("admin");
    expect(storage.createUser).toHaveBeenCalledWith({
      username: "admin",
      password: expect.any(String), // Password should be hashed
    });
  });

  it("should not create an admin user if it already exists", async () => {
    process.env.ADMIN_PASSWORD = "test-admin-password";
    process.env.ADMIN_USERNAME = "admin";
    const { storage } = await import("./storage");

    // Simulate user existing
    vi.mocked(storage.getUserByUsername).mockResolvedValue({
      id: 1,
      username: "admin",
      password: "hashed-password",
    });

    await setupAuth(mockApp);

    expect(storage.getUserByUsername).toHaveBeenCalledWith("admin");
    expect(storage.createUser).not.toHaveBeenCalled();
  });

  it("should not create an admin user if ADMIN_PASSWORD is not set", async () => {
    delete process.env.ADMIN_PASSWORD;
    const { storage } = await import("./storage");

    await setupAuth(mockApp);

    expect(storage.getUserByUsername).not.toHaveBeenCalled();
    expect(storage.createUser).not.toHaveBeenCalled();
  });
});
