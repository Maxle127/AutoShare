import { useState } from 'react';

type BookingData = {
  carId: number;
  startDate: string;
  endDate: string;
};

export function useBooking() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function createBooking(booking: BookingData) {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/bookings`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(booking),
        },
      );

      if (!response.ok) {
        throw new Error('Не вдалося створити бронювання');
      }

      return await response.json();
    } catch {
      setError('Помилка при створенні бронювання');
      return null;
    } finally {
      setLoading(false);
    }
  }

  return { createBooking, loading, error };
}
