import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createCart, addItem, removeItem, subtotal } from '../src/cart.js';

const course = (id, price) => ({ id, title: `Course ${id}`, price });

test('a course is added once', () => {
  const cart = createCart();
  addItem(cart, course('a', 2900));
  addItem(cart, course('a', 2900));
  assert.equal(cart.items.length, 1);
});

test('subtotal sums the prices and drops removed courses', () => {
  const cart = createCart();
  addItem(cart, course('a', 2900));
  addItem(cart, course('b', 4900));
  removeItem(cart, 'a');
  assert.equal(subtotal(cart), 4900);
});
