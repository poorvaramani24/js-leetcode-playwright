import { test, expect } from '@playwright/test';
import { twoSum } from './two-sum.js';

test('finds matching indices', async () => {
  expect(twoSum([2, 7, 11, 15], 9)).toEqual([0, 1]);
});

test('handles later matches', async () => {
  expect(twoSum([3, 2, 4], 6)).toEqual([1, 2]);
});

test('returns empty array when no match exists', async () => {
  expect(twoSum([1, 2, 3], 10)).toEqual([]);
});
