import test from 'node:test';
import assert from 'node:assert/strict';
import * as mod from '../index.mjs';

test('datacloud-ts-graceful-drain', async () => {
  const g = mod.createDrainGate(); assert.equal(g.enter(), true); g.leave(); assert.equal(g.startDrain(), true);
});
