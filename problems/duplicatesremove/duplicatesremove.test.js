import { test, expect } from '@playwright/test';
import { duplicatesremove } from './duplicatesremove.js';

test('duplicatesremove works for a sample case', async () => {
  expect(duplicatesremove("programming")).toEqual("progamin");
});
