# JS LeetCode Local Project (Playwright)

A simple local setup to practice JavaScript LeetCode problems with automated tests using Playwright Test.

## Setup

```bash
npm install
```

## Run tests

```bash
npm test
```

Headed mode:

```bash
npm run test:headed
```

Playwright UI:

```bash
npm run test:ui
```

## Create a new problem

```bash
npm run leetcode -- "two-sum"
```

This creates:

- `problems/two-sum/two-sum.js`
- `problems/two-sum/two-sum.test.js`

## Example workflow

1. Open the problem prompt on LeetCode.
2. Paste the function signature into the `.js` file.
3. Add test cases in the `.test.js` file.
4. Run `npm test`.
5. Iterate until all tests pass.

## Note

This setup uses Playwright Test only as a test runner for JavaScript functions. It does not launch a browser unless you later add browser-based tests.
