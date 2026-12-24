import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import LoginPage from './LoginPage';
import { useAuth } from '../hooks/useAuth';

vi.mock('../hooks/useAuth', () => ({
  useAuth: vi.fn(),
}));

const loginMock = vi.fn();

function setup(options?: { loading?: boolean; error?: string }) {
  vi.mocked(useAuth).mockReturnValue({
    login: loginMock,
    loading: options?.loading ?? false,
    error: options?.error ?? '',
  });

  render(<LoginPage />);
}

function fillForm() {
  fireEvent.change(screen.getByLabelText('Електронна пошта'), {
    target: { value: 'max@gmail.com' },
  });

  fireEvent.change(screen.getByLabelText('Пароль'), {
    target: { value: '12345678' },
  });
}

describe('LoginPage', () => {
  beforeEach(() => {
    loginMock.mockReset();
  });

  it('відображає форму входу', () => {
    setup();

    expect(screen.getByLabelText('Електронна пошта')).toBeInTheDocument();
    expect(screen.getByLabelText('Пароль')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Увійти' })).toBeInTheDocument();
  });

  it('передає email і пароль у login', async () => {
    loginMock.mockResolvedValue({ user: { id: 1 } });
    setup();

    fillForm();
    fireEvent.click(screen.getByRole('button', { name: 'Увійти' }));

    await waitFor(() => {
      expect(loginMock).toHaveBeenCalledExactlyOnceWith(
        'max@gmail.com',
        '12345678',
      );
    });
  });

  it('показує повідомлення про успішний вхід', async () => {
    loginMock.mockResolvedValue({ user: { id: 1 } });
    setup();

    fillForm();
    fireEvent.click(screen.getByRole('button', { name: 'Увійти' }));

    expect(await screen.findByText('Вхід успішний')).toBeInTheDocument();
  });

  it('показує помилку авторизації', () => {
    setup({ error: 'Неправильна пошта або пароль' });

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Неправильна пошта або пароль',
    );
  });

  it('блокує кнопку під час авторизації', () => {
    setup({ loading: true });

    expect(screen.getByRole('button', { name: 'Вхід...' })).toBeDisabled();
  });
});
