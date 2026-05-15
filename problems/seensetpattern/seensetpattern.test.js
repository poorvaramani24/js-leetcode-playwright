import { test, expect } from '@playwright/test';
import { seensetpattern } from './seensetpattern.js';

test('seensetpattern works for a sample case', async () => {
  expect(seensetpattern([2, 5, 1, 2, 3, 5])).toEqual(2);
});
