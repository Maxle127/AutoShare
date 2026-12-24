describe('AutoShare — каталог автомобілів', () => {
  it('шукає автомобілі за містом', () => {
    cy.visit('http://localhost:5173/');

    cy.contains('Оренда автомобілів у Закарпатті').should('be.visible');

    cy.get('#city').type('Хуст');

    cy.contains('button', 'Знайти авто').click();

    cy.contains('Renault Trafic').should('be.visible');
    cy.contains('Skoda Octavia').should('not.exist');
  });
});

describe('AutoShare — авторизація', () => {
  it('дозволяє увійти з правильними даними', () => {
    cy.visit('http://localhost:5173/login');

    cy.get('#email').type('max@gmail.com');
    cy.get('#password').type('12345678');

    cy.contains('button', 'Увійти').click();

    cy.contains('Вхід успішний').should('be.visible');
  });

  it('показує помилку при неправильному паролі', () => {
    cy.visit('http://localhost:5173/login');

    cy.get('#email').type('max@gmail.com');
    cy.get('#password').type('wrong123');

    cy.contains('button', 'Увійти').click();

    cy.contains('Помилка при вході в систему').should('be.visible');
  });
});

describe('AutoShare — бронювання', () => {
  it('успішно бронює автомобіль', () => {
    cy.visit('http://localhost:5173/cars/1');

    cy.get('#pickup-date').type('24.12.2026');
    cy.get('#return-date').type('25.12.2026');

    cy.contains('button', 'Забронювати').click();

    cy.contains('Бронювання успішне!').should('be.visible');
  });

  it('не дозволяє бронювання без дат', () => {
    cy.visit('http://localhost:5173/cars/1');

    cy.on('window:alert', (message) => {
      expect(message).to.equal(
        'Будь ласка, введіть дати отримання та повернення автомобіля',
      );
    });

    cy.contains('button', 'Забронювати').click();
  });

  it('не дозволяє повернути автомобіль раніше отримання', () => {
    cy.visit('http://localhost:5173/cars/1');

    cy.get('#pickup-date').type('25.12.2026');
    cy.get('#return-date').type('24.12.2026');

    cy.on('window:alert', (message) => {
      expect(message).to.equal(
        'Дата повернення повинна бути пізніше дати отримання',
      );
    });

    cy.contains('button', 'Забронювати').click();
  });
});
