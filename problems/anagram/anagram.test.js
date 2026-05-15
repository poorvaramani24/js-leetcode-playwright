import { test, expect } from '@playwright/test';
import { anagram } from './anagram.js';

test('anagram works for a sample case', async () => {
  expect(anagram("listen","silent")).toEqual(true);
});

test('anagram does not work for a sample case', async () => {
  expect(anagram("listen","silentt")).toEqual(false);
});
