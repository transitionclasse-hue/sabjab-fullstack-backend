import { EduSchoolItem } from '../models/education.js';

// Validate the same inventory IDs used by payment and order creation.
export async function isSchoolCart(items) {
    if (!Array.isArray(items) || !items.length) return false;
    const ids = new Set();
    for (const item of items) {
        const id = item?._id || item?.id;
        if (typeof id !== 'string' || !/^[a-f0-9]{24}$/i.test(id)) return false;
        ids.add(id.toLowerCase());
    }
    const linked = await EduSchoolItem.distinct('productRef', {
        isActive: true, productRef: { $in: [...ids] },
    });
    return linked.length === ids.size;
}
