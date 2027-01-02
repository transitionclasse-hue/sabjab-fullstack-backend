import test from 'node:test';
import assert from 'node:assert/strict';
import { EduSchoolItem } from '../src/models/education.js';
import { isSchoolCart } from '../src/utils/educationOrders.js';

test('school checkout rejects empty, malformed and mixed carts', async t => {
    const book = '0123456789abcdef01234567';
    const other = '0123456789abcdef01234568';
    t.mock.method(EduSchoolItem, 'distinct', async (field, filter) => {
        assert.equal(field, 'productRef');
        assert.equal(filter.isActive, true);
        return filter.productRef.$in.filter(id => id === book);
    });
    assert.equal(await isSchoolCart([]), false);
    assert.equal(await isSchoolCart([{ id: 'example-book' }]), false);
    assert.equal(await isSchoolCart([{ id: book }, { id: other }]), false);
    assert.equal(await isSchoolCart([{ id: book }, { id: book }]), true);
    assert.equal(await isSchoolCart([{ _id: book, id: book + '_Small' }]), true);
    assert.equal(await isSchoolCart([{ _id: other, id: book }]), false);
});
