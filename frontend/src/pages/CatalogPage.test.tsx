import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import CatalogPage from './CatalogPage';
import { useCars } from '../hooks/useCars';

vi.mock('../hooks/useCars', () => ({
  useCars: vi.fn(),
}));

const mockCars = [
  {
    id: 1,
    name: 'Skoda Octavia',
    city: 'Ужгород',
    price: 1200,
    category: 'sedan',
  },
  {
    id: 2,
    name: 'Volkswagen Golf',
    city: 'Мукачево',
    price: 1100,
    category: 'sedan',
  },
  { id: 3, name: 'Toyota RAV4', city: 'Ужгород', price: 1800, category: 'suv' },
  {
    id: 4,
    name: 'Renault Trafic',
    city: 'Хуст',
    price: 2000,
    category: 'minivan',
  },
];

function setup() {
  vi.mocked(useCars).mockReturnValue({
    cars: mockCars,
    loading: false,
    error: '',
  });

  render(<CatalogPage />);
}

describe('CatalogPage', () => {
  it('відображає всі автомобілі', () => {
    setup();

    expect(screen.getByText('Skoda Octavia')).toBeInTheDocument();
    expect(screen.getByText('Volkswagen Golf')).toBeInTheDocument();
    expect(screen.getByText('Toyota RAV4')).toBeInTheDocument();
    expect(screen.getByText('Renault Trafic')).toBeInTheDocument();
  });

  it('шукає автомобіль за містом', () => {
    setup();

    fireEvent.change(screen.getByLabelText('Місто'), {
      target: { value: 'Хуст' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Знайти авто' }));

    expect(screen.getByText('Renault Trafic')).toBeInTheDocument();
    expect(screen.queryByText('Skoda Octavia')).not.toBeInTheDocument();
  });

  it('фільтрує автомобілі за мінімальною ціною', () => {
    setup();

    fireEvent.change(screen.getByLabelText('Від'), {
      target: { value: '1800' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Знайти авто' }));

    expect(screen.getByText('Toyota RAV4')).toBeInTheDocument();
    expect(screen.getByText('Renault Trafic')).toBeInTheDocument();
    expect(screen.queryByText('Skoda Octavia')).not.toBeInTheDocument();
    expect(screen.queryByText('Volkswagen Golf')).not.toBeInTheDocument();
  });

  it('фільтрує автомобілі за максимальною ціною', () => {
    setup();

    fireEvent.change(screen.getByLabelText('До'), {
      target: { value: '1200' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Знайти авто' }));

    expect(screen.getByText('Skoda Octavia')).toBeInTheDocument();
    expect(screen.getByText('Volkswagen Golf')).toBeInTheDocument();
    expect(screen.queryByText('Toyota RAV4')).not.toBeInTheDocument();
  });

  it('фільтрує автомобілі за категорією', () => {
    setup();

    fireEvent.click(screen.getByLabelText('Позашляховики'));
    fireEvent.click(screen.getByRole('button', { name: 'Знайти авто' }));

    expect(screen.getByText('Toyota RAV4')).toBeInTheDocument();
    expect(screen.queryByText('Skoda Octavia')).not.toBeInTheDocument();
    expect(screen.queryByText('Renault Trafic')).not.toBeInTheDocument();
  });

  it('може зняти вибрану категорію', () => {
    setup();

    fireEvent.click(screen.getByLabelText('Позашляховики'));
    fireEvent.click(screen.getByLabelText('Позашляховики'));
    fireEvent.click(screen.getByRole('button', { name: 'Знайти авто' }));

    expect(screen.getByText('Skoda Octavia')).toBeInTheDocument();
    expect(screen.getByText('Toyota RAV4')).toBeInTheDocument();
    expect(screen.getByText('Renault Trafic')).toBeInTheDocument();
  });
});
