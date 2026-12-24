import { useEffect, useState } from 'react';

export type Car = {
  id: number;
  name: string;
  city: string;
  price: number;
  category: string;
};

export function useCars() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadCars() {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/cars`,
        );

        if (!response.ok) {
          throw new Error(`Не вдалось отримати автомобілі`);
        }

        const data: Car[] = await response.json();
        setCars(data);
      } catch {
        setError('Помилка при завантаженні автомобілів');
      } finally {
        setLoading(false);
      }
    }

    loadCars();
  }, []);

  return { cars, loading, error };
}
