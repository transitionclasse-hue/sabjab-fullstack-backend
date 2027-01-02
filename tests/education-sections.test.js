import test from 'node:test';
import assert from 'node:assert/strict';
import Fastify from 'fastify';
import jwt from 'jsonwebtoken';
import PricingConfig from '../src/models/pricingConfig.js';
import { pricingRoutes } from '../src/routes/pricing.js';

test('bookstore is opt-in and only a manager can change it independently of board selection', async t => {
  const app = Fastify();
  t.after(() => app.close());
  await app.register(pricingRoutes);
  let config = null;
  t.mock.method(PricingConfig, 'findOne', () => ({
    select(fields) {
      assert.ok(fields.includes('eduShowBookstore'));
      return { lean: async () => config };
    },
  }));
  t.mock.method(PricingConfig, 'findOneAndUpdate', async (filter, update) => {
    assert.deepEqual(filter, { key: 'primary' });
    config = { ...config, ...update.$set };
    return config;
  });
  t.mock.method(jwt, 'verify', () => ({ role: 'Manager', userId: 'm' }));
  const get = async () => (await app.inject({ url: '/edu/sections' })).json();
  const put = (payload, auth = true) => app.inject({ url: '/manager/edu/sections', method: 'PUT', payload,
    headers: auth ? { authorization: 'Bearer manager' } : {} });
  assert.equal((await get()).showBookstore, false);
  assert.equal((await put({ showBookstore: true }, false)).statusCode, 401);
  assert.equal((await put({ showBookstore: 'false' })).statusCode, 400);
  assert.equal((await put({ showBookstore: true })).statusCode, 200);
  await put({ hidden: ['NEET'] });
  assert.equal((await get()).showBookstore, true);
  await put({ showBookstore: false });
  assert.deepEqual(config, { eduShowBookstore: false, eduHiddenSections: ['NEET'] });
});
