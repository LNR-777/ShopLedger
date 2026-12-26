# ShopLedger

ShopLedger is a small point-of-sale application for retail and wholesale billing. It manages product stock, GST calculations, coupons, printable invoices and Khata customer credit balances.

## Technology

- Node.js and Express for the HTTP API and application server
- HTML, CSS and browser JavaScript for the POS interface
- JSON file storage for shop records
- `node:test` and `node:assert/strict` for automated tests

## Run locally

Install Node.js with support for the built-in test runner, then run

```sh
npm install
npm start
```

Open `http://localhost:3000` in a browser. Set `PORT` to use another port. Orders and settlements update `data/db.json`, so use a disposable copy for experiments.

Run the tests with

```sh
node --test
```

## Application structure

- `server.js` serves the UI, mounts API routes and renders printable invoices.
- `routes/` contains handlers for products, orders, customers and reports.
- `lib/` contains pricing, GST, coupons, stock, ledger, invoice and storage logic.
- `public/` contains the browser interface.
- `config.js` contains shop settings, GST slabs and coupon rules.
- `docs/architecture.svg` shows the application components and order flow.

## AI-assisted debugging case study

An AI coding agent helped investigate a discrepancy between checkout and printed invoice figures. The investigation compared the two calculation paths and identified different GST and coupon rules.

1. The agent wrote in-memory characterization tests for missing GST rates, percentage discounts and coupon caps.
2. A regression test demonstrated that a mixed-slab, capped-coupon invoice disagreed with checkout.
3. The invoice calculation was changed to reuse `pricing.computeTotals()`, preserving the existing invoice row format.
4. The tests were updated to reflect the corrected behavior. All five passed with `node --test`.
5. A temporary app copy was used to compare a rendered invoice with its recorded order. The original data checksum remained unchanged.

A second ticket addressed date range filtering and Khata settlements. Tests cover calendar ordering across month and year boundaries, ISO date picker inputs, malformed dates, and settlement amounts sent as strings by the browser form. Valid numeric text is converted before updating the ledger, while malformed, zero, and negative amounts leave the customer unchanged.

Run all invoice, date and settlement checks with `npm test`.

This workflow illustrates how an agent can assist with code navigation, hypothesis testing and a focused fix. The test output and recorded figures provide evidence for reviewing the change.

## Project limits

The application uses a synchronous JSON store and is intended as a small prototype. The test suite currently focuses on invoice calculations. A broader deployment would need a transactional data store and additional coverage of order and ledger workflows.
