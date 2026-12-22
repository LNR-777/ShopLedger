const test = require('node:test');
const assert = require('node:assert/strict');
const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');

test('Invoice matches checkout for capped coupons and mixed HSN slabs', function () {
  const items = [
    { id: 1, name: 'Rice', price: 1120, qty: 1, hsn: '1006' },
    { id: 2, name: 'Ghee', price: 1120, qty: 1, hsn: '0405' }
  ];
  const checkout = pricing.computeTotals(items, 'SAVE10');
  const actual = invoice.computeInvoiceFigures({ items, coupon: 'SAVE10' });
  assert.deepEqual([actual.subtotal, actual.discount, actual.tax, actual.total],
    [2240, 150, 177.65, 2267.65]);
  assert.deepEqual([actual.subtotal, actual.discount, actual.tax, actual.cgst, actual.sgst, actual.total],
    [checkout.subtotal, checkout.discount, checkout.tax, checkout.cgst, checkout.sgst, checkout.total]);
  assert.deepEqual(actual.rows.map(row => [row.gstPercent, row.lineTax]),
    checkout.lines.map(line => [line.gstPercent, line.tax]));
});

test('CURRENT BEHAVIOUR: #1001 resolves missing rates from HSN', function () {
  const items = [
    { id: 1, name: 'Rice', price: 640, qty: 1, hsn: '1006' },
    { id: 2, name: 'Ghee', price: 500, qty: 1, hsn: '0405' }
  ];
  const actual = invoice.computeInvoiceFigures({ items, coupon: '' });
  const checkout = pricing.computeTotals(items, '');
  assert.deepEqual(actual.rows.map(row => row.gstPercent), [5, 12]);
  assert.deepEqual(checkout.lines.map(line => line.gstPercent), [5, 12]);
  assert.deepEqual([actual.subtotal, actual.discount, actual.tax, actual.total], [1140, 0, 92, 1232]);
  assert.deepEqual([checkout.subtotal, checkout.discount, checkout.tax, checkout.total], [1140, 0, 92, 1232]);
});

test('CURRENT BEHAVIOUR: #1002 discounts before tax', function () {
  const items = [{ id: 3, name: 'Spices', price: 1000, qty: 1, hsn: '0904', gstRate: 12 }];
  const actual = invoice.computeInvoiceFigures({ items, coupon: 'SAVE10' });
  const checkout = pricing.computeTotals(items, 'SAVE10');
  assert.deepEqual([actual.subtotal, actual.discount, actual.tax, actual.total], [1000, 100, 108, 1008]);
  assert.deepEqual([checkout.discount, checkout.tax, checkout.total], [100, 108, 1008]);
});

test('CURRENT BEHAVIOUR: #1004 respects the SAVE10 cap', function () {
  const items = [{ id: 4, name: 'Tea', price: 1120, qty: 2, hsn: '0902', gstRate: 18 }];
  const actual = invoice.computeInvoiceFigures({ items, coupon: 'SAVE10' });
  const checkout = pricing.computeTotals(items, 'SAVE10');
  assert.deepEqual([actual.subtotal, actual.discount, actual.tax, actual.total], [2240, 150, 376.2, 2466.2]);
  assert.deepEqual([checkout.discount, checkout.tax, checkout.total], [150, 376.2, 2466.2]);
});

test('CURRENT BEHAVIOUR: #1008 matches checkout with explicit 18% rates', function () {
  const items = [
    { id: 5, name: 'Tea', price: 600, qty: 1, hsn: '0902', gstRate: 18 },
    { id: 6, name: 'Coffee', price: 300, qty: 2, hsn: '0901', gstRate: 18 }
  ];
  const actual = invoice.computeInvoiceFigures({ items, coupon: '' });
  const checkout = pricing.computeTotals(items, '');
  assert.deepEqual([actual.subtotal, actual.discount, actual.tax, actual.cgst, actual.sgst, actual.total],
    [1200, 0, 216, 108, 108, 1416]);
  assert.deepEqual([checkout.subtotal, checkout.discount, checkout.tax, checkout.total], [1200, 0, 216, 1416]);
});
