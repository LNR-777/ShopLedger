const test = require('node:test');
const assert = require('node:assert/strict');
const ledger = require('../lib/ledger');

function makeDatabase() {
  return {
    nextSettlementId: 501,
    settlements: [],
    customers: [{
      id: 7,
      name: 'Example Customer',
      openingBalance: 20,
      totalBilled: 100,
      totalSettled: 10,
      balance: 110
    }]
  };
}

test('settlement records a numeric amount and updates customer totals and balance', function () {
  const db = makeDatabase();

  const result = ledger.recordSettlement(db, 7, '25.50', 'upi', 'Paid today');

  assert.equal(result.ok, true);
  assert.equal(result.customer.totalSettled, 35.5);
  assert.equal(result.customer.balance, 84.5);
  assert.equal(result.settlement.amount, 25.5);
  assert.equal(result.settlement.id, 501);
  assert.equal(result.settlement.note, 'Paid today');
  assert.equal(db.settlements[0], result.settlement);
  assert.equal(db.nextSettlementId, 502);
});

test('invalid settlement amounts leave customer and settlement data unchanged', function () {
  for (const amount of ['', '12rupees', 0, -1, Infinity, NaN, null]) {
    const db = makeDatabase();
    const result = ledger.recordSettlement(db, 7, amount, 'cash', '');

    assert.equal(result.ok, false, String(amount));
    assert.equal(db.customers[0].totalSettled, 10, String(amount));
    assert.equal(db.customers[0].balance, 110, String(amount));
    assert.equal(db.settlements.length, 0, String(amount));
    assert.equal(db.nextSettlementId, 501, String(amount));
  }
});
