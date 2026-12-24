import { renderHook, act, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useAuth } from './useAuth';

describe('useAuth', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('успішно авторизує користувача', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        message: 'Вхід успішний',
        user: { id: 1, email: 'max@gmail.com' },
      }),
    });

    vi.stubGlobal('fetch', fetchMock);

    const { result } = renderHook(() => useAuth());

    let loginResult;

    await act(async () => {
      loginResult = await result.current.login('max@gmail.com', '12345678');
    });

    expect(fetchMock).toHaveBeenCalledOnce();
    expect(loginResult).toBeTruthy();
    expect(result.current.error).toBe('');
    expect(result.current.loading).toBe(false);
  });

  it('помилка при неправильному паролі', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({ message: 'Неправильна пошта або пароль' }),
      }),
    );

    const { result } = renderHook(() => useAuth());

    await act(async () => {
      await result.current.login('max@gmail.com', 'wrong');
    });

    await waitFor(() => {
      expect(result.current.error).toBeTruthy();
    });

    expect(result.current.loading).toBe(false);
  });
});
