# Banking Expenditure Tracker – Testing with Vitest

A React banking app for tracking expenditures: **display**, **add**, **search**, and **sort** transactions, with a full Vitest test suite.

## Main functionalities

- **Display transactions** – List all transactions with description, amount, date, category.
- **Add transaction** – Form to submit new transactions (description, amount, category).
- **Search** – Filter transactions by description, category, amount, or date.
- **Sort** – Sort by date, amount, description, or category, ascending or descending.

## Setup

```bash
npm install
```

## Run the app

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## Run tests (browser UI)

To see test results **in the browser**:

```bash
npm run test:ui
```

This starts the **Vitest UI** and opens it in your browser. You can run all tests, watch mode, and see pass/fail and coverage there.

## Run tests (terminal)

```bash
npm run test        # watch mode
npm run test:run    # single run
```

## Test suite overview

| Area | Files | What’s tested |
|------|--------|----------------|
| **Display** | `TransactionList.test.tsx`, `App.test.tsx` | List rendering, empty state, initial data |
| **Add** | `AddTransactionForm.test.tsx`, `App.test.tsx` | Form submit, `onAdd` args, clearing inputs |
| **Search** | `transactions.test.ts` (filter), `SearchAndSort.test.tsx`, `App.test.tsx` | Filter by description/category/amount/date, search input behavior |
| **Sort** | `transactions.test.ts` (sort), `SearchAndSort.test.tsx`, `App.test.tsx` | Sort by field and order, no mutation |

## Tech stack

- React 18, TypeScript, Vite  
- Vitest, @testing-library/react, @testing-library/user-event, jsdom  
- @vitest/ui for browser-based test results  

## TDD workflow used

1. Identified features: display, add, search, sort.
2. Focused on search/filter and sort (utils + components), then display and add.
3. Wrote Vitest tests first or alongside implementation.
4. Ran tests, fixed failures, and repeated until all pass.
5. Used `npm run test:ui` to validate and debug in the browser.
