import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeEmail } from '../src/signup/signup.mjs';

test('normalizes emails', () => {
  assert.equal(normalizeEmail(' USER@Example.COM '), 'user@example.com');
});
