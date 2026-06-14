/**
 * useAuth hook tests
 */

import { renderHook, act, waitFor } from '@testing-library/react';
import { useAuth } from '@/hooks/useAuth';
import Cookies from 'js-cookie';

jest.mock('js-cookie');
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}));

describe('useAuth Hook', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    global.fetch = jest.fn();
  });

  it('initializes with null user and loading state', () => {
    Cookies.get.mockReturnValue(null);
    const { result } = renderHook(() => useAuth());
    
    expect(result.current.user).toBeNull();
    expect(result.current.isAuthenticated).toBe(false);
  });

  it('loads user data if token exists', async () => {
    Cookies.get.mockReturnValue('test-token');
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ username: 'testuser', email: 'test@example.com' }),
    });

    const { result } = renderHook(() => useAuth());
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });
    
    expect(result.current.user).toEqual({ username: 'testuser', email: 'test@example.com' });
  });

  it('performs login successfully', async () => {
    Cookies.get.mockReturnValue(null);
    Cookies.set.mockImplementation(() => {});
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ access_token: 'new-token', username: 'testuser' }),
    });

    const { result } = renderHook(() => useAuth());
    
    const loginResult = await act(async () => {
      return await result.current.login('testuser', 'password');
    });

    await waitFor(() => {
      expect(loginResult.success).toBe(true);
    });
    
    expect(Cookies.set).toHaveBeenCalledWith('auth_token', 'new-token');
  });

  it('handles login failure', async () => {
    Cookies.get.mockReturnValue(null);
    global.fetch.mockResolvedValueOnce({
      ok: false,
      status: 401,
    });

    const { result } = renderHook(() => useAuth());
    
    const loginResult = await act(async () => {
      return await result.current.login('testuser', 'wrongpassword');
    });

    expect(loginResult.success).toBe(false);
    expect(loginResult.error).toBeDefined();
  });

  it('performs logout', () => {
    Cookies.get.mockReturnValue('test-token');
    Cookies.remove.mockImplementation(() => {});
    
    const { result } = renderHook(() => useAuth());
    
    act(() => {
      result.current.logout();
    });

    expect(Cookies.remove).toHaveBeenCalledWith('auth_token');
  });
});
