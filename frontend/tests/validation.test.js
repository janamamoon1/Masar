import test from 'node:test';
import assert from 'node:assert/strict';
import { validateEmail } from '../src/lib/validation.js';
import { requestPasswordReset } from '../src/services/authService.js';

test('empty address', () => {
  assert.equal(validateEmail('   '), 'emailErrorEmpty');
});
test('malformed address', () => {
  for (const value of ['student', 'student@', 'student@example', 'a b@example.com']) {
    assert.equal(validateEmail(value), 'emailErrorInvalid');
  }
});
test('valid email', () => {
  assert.equal(validateEmail(' student@university.example '), null);
});
test('mock service identifies simulated results', async () => {
  assert.deepEqual(await requestPasswordReset('student@example.com'), { ok: true, demo: true });
});
