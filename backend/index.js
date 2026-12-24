const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3001;
const bcrypt = require('bcryptjs');

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'AutoShare API працює' });
});

const cars = [
    {id: 1, name: 'Skoda Octavia', city: 'Ужгород', price: 1200, category: 'sedan'},
    {id: 2, name: 'Wolkswagen Golf', city: 'Мукачево', price: 1100, category: 'sedan'},
    {id: 3, name: 'Toyota RAV4', city: 'Ужгород', price: 1800, category: 'suv'},
    {id: 4, name: 'Renault Trafic', city: 'Хуст', price: 2000, category: 'minivan'},
];

const users = [
  {
    id: 1,
    email: 'max@gmail.com',
    passwordHash: bcrypt.hashSync('12345678', 8),
  },
];

app.get('/api/cars', (req, res) => {
  res.json(cars);
});


const bookings = [];

app.post('/api/bookings', (req, res) => {
  const { carId, startDate, endDate } = req.body;

  if (!carId || !startDate || !endDate) {
    return res.status(400).json({
      message: 'Заповніть усі поля бронювання',
    });
  }

  const car = cars.find((item) => item.id === Number(carId));

  if (!car) {
    return res.status(404).json({
      message: 'Автомобіль не знайдено',
    });
  }

  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(startDate) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(endDate) ||
    !Number.isFinite(Date.parse(startDate)) ||
    !Number.isFinite(Date.parse(endDate)) ||
    endDate <= startDate
  ) {
    return res.status(400).json({
      message: 'Некоректні дати оренди',
    });
  }

  const booking = {
    id: bookings.length + 1,
    carId: car.id,
    startDate,
    endDate,
    status: 'pending',
  };

  bookings.push(booking);

  return res.status(201).json(booking);
});


app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body ?? {};

  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({
      message: 'Введіть електронну пошту та пароль',
    });
  }

  const user = users.find(
    (item) => item.email.toLowerCase() === email.trim().toLowerCase(),
  );

  const validPassword = user
    ? await bcrypt.compare(password, user.passwordHash)
    : false;

  if (!validPassword) {
    return res.status(401).json({
      message: 'Неправильна пошта або пароль',
    });
  }

  return res.status(200).json({
    message: 'Вхід успішний',
    user: {
      id: user.id,
      email: user.email,
    },
  });
});


app.listen(PORT, () => {
  console.log(`Сервер запущено на http://localhost:${PORT}`);
});