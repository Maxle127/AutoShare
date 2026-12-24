import styles from './CatalogPage.module.css';
import { useState } from 'react';
import { useCars } from '../hooks/useCars';

const cars = [
  { name: 'Skoda Octavia', city: 'Ужгород', price: 1200, category: 'sedan' },
  { name: 'Volkswagen Golf', city: 'Мукачево', price: 1100, category: 'sedan' },
  { name: 'Toyota RAV4', city: 'Ужгород', price: 1800, category: 'suv' },
  { name: 'Renault Trafic', city: 'Хуст', price: 2000, category: 'minivan' },
];

function CatalogPage() {
  const [city, setCity] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [searchResults, setSearchResults] = useState<typeof cars | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string[]>([]);
  const {
    cars: serverCars,
    loading: carsLoading,
    error: carsError,
  } = useCars();
  const visibleCars =
    searchResults ?? (serverCars.length > 0 ? serverCars : cars);

  function handleSearch() {
    const filteredCars = (serverCars.length > 0 ? serverCars : cars).filter(
      (car) => {
        const matchesCity = car.city
          .toLowerCase()
          .includes(city.trim().toLowerCase());
        const matchesMinPrice = !minPrice || car.price >= Number(minPrice);
        const matchesMaxPrice = !maxPrice || car.price <= Number(maxPrice);

        const matchesCategory =
          selectedCategory.length === 0 ||
          selectedCategory.includes(car.category);
        return (
          matchesCity && matchesMinPrice && matchesMaxPrice && matchesCategory
        );
      },
    );

    setSearchResults(filteredCars);
  }

  function toggleCategory(category: string) {
    setSelectedCategory((previous) =>
      previous.includes(category)
        ? previous.filter((item) => item !== category)
        : [...previous, category],
    );
  }

  return (
    <main className={styles.catalog}>
      <section className={styles.banner}>
        <h1>Оренда автомобілів у Закарпатті</h1>
        <p>Авто від місцевих власників для ваших подорожей</p>
      </section>

      <form className={styles.searchForm}>
        <div>
          <label htmlFor="city">Місто</label>
          <input
            id="city"
            type="text"
            placeholder="Ужгород"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="start-date">Дата отримання</label>
          <input
            id="start-date"
            type="text"
            placeholder="10.10.2026"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="end-date">Дата повернення</label>
          <input
            id="end-date"
            type="text"
            placeholder="12.10.2026"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>
        <div>
          <button type="button" onClick={handleSearch}>
            Знайти авто
          </button>
        </div>
      </form>

      <section className={styles.catalogContent}>
        <form className={styles.filterForm}>
          <h2>Фільтри</h2>
          <h3>Категорія</h3>

          <div>
            <input
              id="sedan"
              type="checkbox"
              checked={selectedCategory.includes('sedan')}
              onChange={() => toggleCategory('sedan')}
            />
            <label htmlFor="sedan">Легкові</label>
          </div>
          <div>
            <input
              id="suv"
              type="checkbox"
              checked={selectedCategory.includes('suv')}
              onChange={() => toggleCategory('suv')}
            />
            <label htmlFor="suv">Позашляховики</label>
          </div>
          <div>
            <input
              id="minivan"
              type="checkbox"
              checked={selectedCategory.includes('minivan')}
              onChange={() => toggleCategory('minivan')}
            />
            <label htmlFor="minivan">Мінівени</label>
          </div>

          <h3>Ціна за добу</h3>

          <div className={styles.priceRange}>
            <div>
              <label htmlFor="min-price">Від</label>
              <input
                id="min-price"
                type="number"
                placeholder="0 грн"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="max-price">До</label>
              <input
                id="max-price"
                type="number"
                placeholder="3000 грн"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </div>
          </div>
        </form>

        {carsLoading && <p>Завантаження автомобілів...</p>}
        {carsError && <p role="alert">{carsError}</p>}

        <section className={styles.carList}>
          {visibleCars.map((car) => (
            <div className={styles.carCard} key={car.name}>
              <div className={styles.carImage}></div>
              <div className={styles.carInfo}>
                <div>
                  <h3>{car.name}</h3>
                  <p>{car.city}</p>
                </div>
                <div className={styles.carPrice}>
                  <p>{car.price.toLocaleString('uk-UA')} грн / доба</p>
                  <button type="button">Переглянути</button>
                </div>
              </div>
            </div>
          ))}
        </section>
      </section>
    </main>
  );
}

export default CatalogPage;
