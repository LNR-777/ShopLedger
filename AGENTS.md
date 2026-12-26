# Repository Guidelines

## Project Structure & Module Organization

ShopLedger is a Node.js and Express point-of-sale, Khata credit ledger, and GST invoicing application. `server.js` serves the browser UI and mounts the API routers. `config.js` contains shop details, GST slabs, coupon definitions, and inventory defaults. Keep HTTP handlers in `routes/` and reusable business logic in `lib/`. Browser assets live in `public/`, with JavaScript in `public/js/` and styles in `public/css/`. `data/db.json` contains the persistent shop data. The architecture diagram is in `docs/architecture.svg`.

## Development Commands

- `npm install` installs the dependencies declared in `package.json`.
- `npm start` runs `server.js` on port 3000 by default. Set `PORT` to use another port.
- `npm test` runs the built-in Node.js test suite.

The application has no separate build script. Local order and settlement operations write to `data/db.json`; use a disposable copy of the repository when experimenting with shop data.

## Coding Style & Naming

Match the existing JavaScript style. Use two-space indentation, single-quoted strings, semicolons, and CommonJS `require` and `exports`. Use camelCase for functions and variables and lowercase filenames such as `pricing.js`. Keep route handlers focused on request handling and call `lib/` functions for business rules. No formatter or linter is configured in `package.json`.

## Testing Guidelines

Tests use the built-in `node:test` runner. There is no coverage threshold. Name tests descriptively, such as `pricing.test.js`, and run them with `npm test`. Cover GST slabs, coupon limits, rounding, stock changes, Khata balances, and date boundaries.

## Commits & Pull Requests

Use short, descriptive commit subjects that name the change, such as `Fix order date range sorting`. In pull requests, summarize the behavior changed, list checks performed, and link related issues when available. Include screenshots for visible UI or invoice changes.
