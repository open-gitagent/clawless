// Run with node --test tests/provider-models.test.mjs on Node 24.
import assert from 'node:assert/strict';
import test from 'node:test';
import { PROVIDER_MODELS, isSelectableModel } from '../src/provider-models.ts';

test('the picker offers replacements known to the bundled GitClaw version', () => {
  assert.ok(PROVIDER_MODELS.openai.includes('openai:gpt-5.2'));
  assert.ok(PROVIDER_MODELS.google.includes('google:gemini-flash-latest'));
});

for (const model of [
  'openai:o3-mini', 'openai:gpt-4o', 'openai:gpt-4o-mini',
  'google:gemini-2.0-flash', 'google:gemini-2.5-pro',
]) {
  test(`cannot select or restore ${model}`, () => {
    const provider = model.split(':')[0];
    assert.ok(!PROVIDER_MODELS[provider].includes(model));
    assert.equal(isSelectableModel(provider, model), false);
  });
}

test('valid saved selections belong to the selected provider', () => {
  for (const [provider, models] of Object.entries(PROVIDER_MODELS)) {
    assert.ok(models.length);
    for (const model of models) {
      assert.equal(model.split(':')[0], provider);
      assert.ok(isSelectableModel(provider, model));
    }
  }
  assert.ok(isSelectableModel('anthropic', 'anthropic:claude-sonnet-4-6'));
  assert.equal(isSelectableModel('google', 'openai:gpt-5.2'), false);
  assert.equal(isSelectableModel('openai', ''), false);
  assert.equal(isSelectableModel('constructor', 'openai:gpt-5.2'), false);
});
