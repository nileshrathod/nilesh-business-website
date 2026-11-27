import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { resolveStoredTheme } from './ThemeContext';

describe('Theme preference resolution', () => {
  it('defaults to light mode when no saved preference exists', () => {
    assert.equal(resolveStoredTheme(null), 'light');
    assert.equal(resolveStoredTheme(undefined), 'light');
    assert.equal(resolveStoredTheme(''), 'light');
  });

  it('respects explicitly saved dark and light preferences', () => {
    assert.equal(resolveStoredTheme('dark'), 'dark');
    assert.equal(resolveStoredTheme('light'), 'light');
  });

  it('falls back safely to light mode for unexpected values', () => {
    assert.equal(resolveStoredTheme('system'), 'light');
    assert.equal(resolveStoredTheme('invalid'), 'light');
  });
});
