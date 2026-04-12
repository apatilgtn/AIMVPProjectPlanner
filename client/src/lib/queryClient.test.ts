import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { apiRequest } from './queryClient';

describe('apiRequest', () => {
  beforeEach(() => {
    global.fetch = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should support (method, url) signature', async () => {
    const mockData = { id: 1, name: 'Test' };
    const mockResponse = {
      ok: true,
      json: vi.fn().mockResolvedValue(mockData),
    };
    (global.fetch as any).mockResolvedValue(mockResponse);

    const result = await apiRequest('GET', '/api/test');

    expect(global.fetch).toHaveBeenCalledWith('/api/test', {
      method: 'GET',
      headers: {},
      body: undefined,
      credentials: 'include',
    });
    expect(result).toEqual(mockData);
  });

  it('should support (method, url, data) signature', async () => {
    const mockData = { success: true };
    const mockResponse = {
      ok: true,
      json: vi.fn().mockResolvedValue(mockData),
    };
    (global.fetch as any).mockResolvedValue(mockResponse);

    const requestData = { foo: 'bar' };
    const result = await apiRequest('POST', '/api/test', requestData);

    expect(global.fetch).toHaveBeenCalledWith('/api/test', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestData),
      credentials: 'include',
    });
    expect(result).toEqual(mockData);
  });

  it('should support (url, options) signature', async () => {
    const mockData = { success: true };
    const mockResponse = {
      ok: true,
      json: vi.fn().mockResolvedValue(mockData),
    };
    (global.fetch as any).mockResolvedValue(mockResponse);

    const requestData = { foo: 'bar' };
    const result = await apiRequest('/api/test', {
      method: 'POST',
      data: requestData,
    });

    expect(global.fetch).toHaveBeenCalledWith('/api/test', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestData),
      credentials: 'include',
    });
    expect(result).toEqual(mockData);
  });

  it('should return raw response if json parsing fails', async () => {
    const mockResponse = {
      ok: true,
      json: vi.fn().mockRejectedValue(new Error('Invalid JSON')),
    };
    (global.fetch as any).mockResolvedValue(mockResponse);

    const result = await apiRequest('GET', '/api/test');

    expect(result).toBe(mockResponse);
  });

  it('should throw an error with response text if response is not ok', async () => {
    const mockResponse = {
      ok: false,
      status: 400,
      text: vi.fn().mockResolvedValue('Bad Request Error'),
    };
    (global.fetch as any).mockResolvedValue(mockResponse);

    await expect(apiRequest('GET', '/api/test')).rejects.toThrow('400: Bad Request Error');
  });

  it('should throw an error with statusText if text is empty and response is not ok', async () => {
    const mockResponse = {
      ok: false,
      status: 404,
      statusText: 'Not Found',
      text: vi.fn().mockResolvedValue(''),
    };
    (global.fetch as any).mockResolvedValue(mockResponse);

    await expect(apiRequest('GET', '/api/test')).rejects.toThrow('404: Not Found');
  });
});
