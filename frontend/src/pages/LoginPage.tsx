import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import styles from './LoginPage.module.css';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [success, setSuccess] = useState(false);

  const { login, loading, error } = useAuth();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSuccess(false);

    const result = await login(email, password);

    if (result) {
      setSuccess(true);
    }
    await login(email, password);
  }

  return (
    <main className={styles.login}>
      <form className={styles.loginForm} onSubmit={handleSubmit}>
        <h1>Вхід до облікового запису</h1>

        <div className={styles.formField}>
          <label htmlFor="email">Електронна пошта</label>
          <input
            id="email"
            type="email"
            placeholder="example@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className={styles.formField}>
          <label htmlFor="password">Пароль</label>
          <input
            id="password"
            type="password"
            placeholder="Введіть пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className={styles.loginButton} disabled={loading}>
          {loading ? 'Вхід...' : 'Увійти'}
        </button>
        {error && <p role="alert">{error}</p>}
        {success && <p role="alert">Вхід успішний</p>}

        <div className={styles.register}>
          <p>Немає облікового запису?</p>
          <a href="#register">Зареєструватися</a>
        </div>
      </form>
    </main>
  );
}

export default LoginPage;
