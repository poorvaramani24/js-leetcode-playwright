import { test, expect } from '@playwright/test';
import { frequencycounting } from './frequencycounting.js';

test('frequencycounting works for a sample case', async () => {
  expect(frequencycounting('aabbcde')).toEqual('c');
});
