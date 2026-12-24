import { useState } from 'react';

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function login(email: string, password: string) {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/login`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, password }),
        },
      );

      if (!response.ok) {
        throw new Error('Не вдалося увійти в систему');
      }

      const data = await response.json();
      return data;
    } catch {
      setError('Помилка при вході в систему');
      return null;
    } finally {
      setLoading(false);
    }
  }

  return { login, loading, error };
}
