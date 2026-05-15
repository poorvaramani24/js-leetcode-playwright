import fs from 'fs';
import path from 'path';

const rawName = process.argv[2];
if (!rawName) {
  console.log('Usage: npm run leetcode -- "two-sum"');
  process.exit(1);
}

const slug = rawName
  .trim()
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

const dir = path.join(process.cwd(), 'problems', slug);
if (fs.existsSync(dir)) {
  console.log(`Problem already exists: ${dir}`);
  process.exit(1);
}

fs.mkdirSync(dir, { recursive: true });

const functionName = slug.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

fs.writeFileSync(
  path.join(dir, `${slug}.js`),
`export function ${functionName}(...args) {
  // TODO: solve the problem
  return args;
}
`
);

fs.writeFileSync(
  path.join(dir, `${slug}.test.js`),
`import { test, expect } from '@playwright/test';
import { ${functionName} } from './${slug}.js';

test('${slug} works for a sample case', async () => {
  expect(${functionName}(1, 2)).toEqual([1, 2]);
});
`
);

console.log(`Created ${dir}`);
