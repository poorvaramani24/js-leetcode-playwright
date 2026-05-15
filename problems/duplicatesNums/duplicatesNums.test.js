import { test, expect } from '@playwright/test';
import { duplicatesNums } from './duplicatesNums.js';

test('duplicates works for a sample case', async () => {
  expect(duplicatesNums([1,2,3,1])).toEqual(true);
});
