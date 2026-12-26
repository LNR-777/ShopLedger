const test = require('node:test');
const assert = require('node:assert/strict');
const dates = require('../lib/dates');
const orders = require('../lib/orders');

test('order dates sort by calendar date across month and year boundaries', function () {
  const db = {
    orders: [
      { id: 4, date: '01/04/2025' },
      { id: 1, date: '31/12/2024' },
      { id: 3, date: '31/03/2025' },
      { id: 2, date: '01/01/2025' }
    ]
  };

  assert.deepEqual(orders.list(db, {}).map(order => order.id), [4, 3, 2, 1]);
});

test('date range filters accept ISO picker values and stored DD/MM/YYYY values', function () {
  const db = {
    orders: [
      { id: 4, date: '01/04/2025' },
      { id: 1, date: '31/12/2024' },
      { id: 3, date: '31/03/2025' },
      { id: 2, date: '01/01/2025' }
    ]
  };

  assert.deepEqual(orders.list(db, { from: '2025-01-01', to: '31/03/2025' })
    .map(order => order.id), [3, 2]);
});

test('invalid date boundaries return no results and invalid order dates do not enter a date range', function () {
  const db = {
    orders: [
      { id: 1, date: '31/02/2025' },
      { id: 2, date: '01/03/2025' }
    ]
  };

  assert.deepEqual(orders.list(db, { from: '2025-02-30' }), []);
  assert.deepEqual(orders.list(db, { from: '01/03/2025' }).map(order => order.id), [2]);
  assert.equal(dates.toSortableDateKey('29/02/2024'), '20240229');
  assert.equal(dates.toSortableDateKey('29/02/2025'), '');
});
