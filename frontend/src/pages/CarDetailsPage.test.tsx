import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import CarDetailsPage from './CarDetailsPage';
import { useBooking } from '../hooks/useBooking';

vi.mock('../hooks/useBooking', () => ({
  useBooking: vi.fn(),
}));

const createBookingMock = vi.fn();

function setup(options?: { loading?: boolean; error?: string }) {
  vi.mocked(useBooking).mockReturnValue({
    createBooking: createBookingMock,
    loading: options?.loading ?? false,
    error: options?.error ?? '',
  });

  render(<CarDetailsPage />);
}

function fillDates(start: string, end: string) {
  fireEvent.change(screen.getByLabelText('Дата отримання'), {
    target: { value: start },
  });

  fireEvent.change(screen.getByLabelText('Дата повернення'), {
    target: { value: end },
  });
}

describe('CarDetailsPage', () => {
  beforeEach(() => {
    createBookingMock.mockReset();
    vi.spyOn(window, 'alert').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('відображає інформацію про автомобіль', () => {
    setup();

    expect(
      screen.getByRole('heading', { name: 'Skoda Octavia' }),
    ).toBeInTheDocument();

    expect(screen.getByText('2018 рік')).toBeInTheDocument();
    expect(screen.getByText('Автомат')).toBeInTheDocument();
    expect(screen.getByText('5 місць')).toBeInTheDocument();
  });

  it('не дозволяє бронювання без дат', () => {
    setup();

    fireEvent.click(screen.getByRole('button', { name: 'Забронювати' }));

    expect(window.alert).toHaveBeenCalledWith(
      'Будь ласка, введіть дати отримання та повернення автомобіля',
    );

    expect(createBookingMock).not.toHaveBeenCalled();
  });

  it('не дозволяє неправильний порядок дат', () => {
    setup();

    fillDates('25.12.2026', '24.12.2026');

    fireEvent.click(screen.getByRole('button', { name: 'Забронювати' }));

    expect(window.alert).toHaveBeenCalledWith(
      'Дата повернення повинна бути пізніше дати отримання',
    );

    expect(createBookingMock).not.toHaveBeenCalled();
  });

  it('успішно створює бронювання', async () => {
    createBookingMock.mockResolvedValue({ id: 1, status: 'pending' });
    setup();

    fillDates('24.12.2026', '25.12.2026');

    fireEvent.click(screen.getByRole('button', { name: 'Забронювати' }));

    await waitFor(() => {
      expect(createBookingMock).toHaveBeenCalledExactlyOnceWith({
        carId: 1,
        startDate: '2026-12-24',
        endDate: '2026-12-25',
      });
    });

    expect(await screen.findByText('Бронювання успішне!')).toBeInTheDocument();
  });

  it('показує помилку бронювання', () => {
    setup({ error: 'Автомобіль не знайдено' });

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Автомобіль не знайдено',
    );
  });

  it('блокує кнопку під час бронювання', () => {
    setup({ loading: true });

    expect(
      screen.getByRole('button', { name: 'Бронювання...' }),
    ).toBeDisabled();
  });
});
