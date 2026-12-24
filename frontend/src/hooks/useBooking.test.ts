import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useBooking } from './useBooking';

describe('useBooking', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('успішно створює бронювання', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        id: 1,
        carId: 1,
        startDate: '2026-12-24',
        endDate: '2026-12-25',
        status: 'pending',
      }),
    });

    vi.stubGlobal('fetch', fetchMock);

    const { result } = renderHook(() => useBooking());

    let bookingResult;

    await act(async () => {
      bookingResult = await result.current.createBooking({
        carId: 1,
        startDate: '2026-12-24',
        endDate: '2026-12-25',
      });
    });

    expect(fetchMock).toHaveBeenCalledOnce();
    expect(bookingResult).toBeTruthy();
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeFalsy();
  });

  it('обробляє помилку бронювання', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({
        message: 'Некоректні дати оренди',
      }),
    });

    vi.stubGlobal('fetch', fetchMock);

    const { result } = renderHook(() => useBooking());

    await act(async () => {
      await result.current.createBooking({
        carId: 1,
        startDate: '2026-12-25',
        endDate: '2026-12-24',
      });
    });

    expect(fetchMock).toHaveBeenCalledOnce();
    expect(result.current.error).toBeTruthy();
    expect(result.current.loading).toBe(false);
  });
});
