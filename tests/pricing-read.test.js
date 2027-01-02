import test from 'node:test';
import assert from 'node:assert/strict';
import PricingConfig from '../src/models/pricingConfig.js';
import { getPricingConfig, getEduSections } from '../src/controllers/pricing.js';

const reply = { header() { return this; }, send: value => value };

test('pricing reads use defaults without writing a missing config and respect stored fees', async t => {
  const read = t.mock.method(PricingConfig, 'findOne', async () => null);
  const defaults = await getPricingConfig({}, reply);
  assert.equal(defaults.baseDeliveryFee, 20);
  read.mock.mockImplementation(async () => new PricingConfig({ baseDeliveryFee: 0 }));
  assert.equal((await getPricingConfig({}, reply)).baseDeliveryFee, 0);
});

test('education settings include the footer style without returning pricing fields', async t => {
  t.mock.method(PricingConfig, 'findOne', () => ({
    select(fields) {
      assert.ok(fields.includes('eduFooterStyle'));
      return { lean: async () => ({ eduHiddenSections: ['NEET'], eduFooterStyle: 'minimal', baseDeliveryFee: 30 }) };
    },
  }));
  const result = await getEduSections({}, reply);
  assert.equal(result.eduFooterStyle, 'minimal');
  assert.deepEqual(result.hidden, ['NEET']);
  assert.equal(result.baseDeliveryFee, undefined);
});
