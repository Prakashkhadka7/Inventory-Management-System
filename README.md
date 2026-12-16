# Inventory Management System

[![CI](https://github.com/Prakashkhadka7/Inventory-Management-System/actions/workflows/ci.yml/badge.svg)](https://github.com/Prakashkhadka7/Inventory-Management-System/actions/workflows/ci.yml)

An Angular + Ionic app for running a shop's inventory: stock items, sales, customers, suppliers, due books and profit/loss. It talks to a REST API.

## Getting started

Needs Node 20.

```bash
npm ci
npm start
```

Angular 12 needs `NODE_OPTIONS=--openssl-legacy-provider` on Node 17 or later. Set it before `npm start` or any build.

## Automated tests

Every pull request runs two CI jobs. A failing test blocks the merge.

| Job | What it checks | Run it locally |
| --- | --- | --- |
| Lint and unit tests | ESLint, then Jest tests for login, the session, the route guard, the HTTP interceptors and the date pipe | `npm run lint` and `npm test` |
| End-to-end tests | Playwright opens the production build in Chromium and tests the login flows | `npm run e2e:build` then `npm run e2e` |

### Unit tests (Jest)

Specs sit next to the code they test (`*.spec.ts`). They mock the API with Angular's `HttpClientTestingModule`, so they run in seconds without a backend. Shared mocks are in `src/testing/`.

```bash
npm test              # run once
npm run test:coverage # with a coverage report in coverage/
```

### End-to-end tests (Playwright)

The tests in `e2e/` serve the production build and stub every call to the REST API (`e2e/api-mock.ts`), so they never touch real data. They cover:

- a logged-out user being sent to the login page
- a successful login that opens the dashboard
- a failed login that shows the API's error
- an empty password that never reaches the API

If a test fails in CI, open the `playwright-report` artifact on the run. It has a screenshot and a step-by-step trace.
