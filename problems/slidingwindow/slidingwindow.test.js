import { test, expect } from '@playwright/test';
import { slidingwindow } from './slidingwindow.js';

test('slidingwindow works for a sample case', async () => {
  expect(slidingwindow([2,1,5,1,3,2],3)).toEqual(9);
});
