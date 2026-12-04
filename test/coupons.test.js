import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createCart, addItem } from '../src/cart.js';
import { applyCoupon, createCoupon, total } from '../src/coupons.js';

test('WELCOME10 takes 10% off', () => {
  const cart = createCart();
  addItem(cart, { id: 'a', title: 'Course a', price: 5000 });
  applyCoupon(cart, 'WELCOME10');
  assert.equal(total(cart), 4500);
});

test('an admin can create a coupon', () => {
  assert.equal(createCoupon({ role: 'admin' }, 'SPRING20', 20), true);
});
