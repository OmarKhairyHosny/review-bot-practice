import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createCart, addItem, removeItem } from '../src/cart.js';
import { applyCoupon, createCoupon, total } from '../src/coupons.js';

const admin = { role: 'admin' };
const course = (id, price) => ({ id, title: `Course ${id}`, price });

test('WELCOME10 takes 10% off', () => {
  const cart = createCart();
  addItem(cart, course('a', 5000));
  applyCoupon(cart, 'WELCOME10');
  assert.equal(total(cart), 4500);
});

test('an admin can create a coupon', () => {
  assert.equal(createCoupon(admin, 'SPRING20', 20), true);
});

test('a non-admin cannot create a coupon and keeps their role', () => {
  const student = { role: 'student' };
  assert.equal(createCoupon(student, 'FREE100', 100), false);
  assert.equal(student.role, 'student');
  const cart = createCart();
  addItem(cart, course('a', 5000));
  applyCoupon(cart, 'FREE100');
  assert.equal(total(cart), 5000);
});

test('percent must be a whole number from 1 to 100', () => {
  for (const bad of [0, 101, 150, -10, 12.5, '20', NaN]) {
    assert.equal(createCoupon(admin, `BAD${bad}`, bad), false, `percent ${bad}`);
  }
  assert.equal(createCoupon(admin, 'ALL100', 100), true);
  const cart = createCart();
  addItem(cart, course('a', 5000));
  applyCoupon(cart, 'ALL100');
  assert.equal(total(cart), 0);
});

test('a lowercase code applies', () => {
  const cart = createCart();
  addItem(cart, course('a', 5000));
  applyCoupon(cart, 'welcome10');
  assert.equal(total(cart), 4500);
});

test('a coupon created in lowercase applies in uppercase', () => {
  createCoupon(admin, 'summer30', 30);
  const cart = createCart();
  addItem(cart, course('a', 1000));
  applyCoupon(cart, 'SUMMER30');
  assert.equal(total(cart), 700);
});

test('a second coupon replaces the first', () => {
  createCoupon(admin, 'HALF', 50);
  const cart = createCart();
  addItem(cart, course('a', 5000));
  applyCoupon(cart, 'WELCOME10');
  applyCoupon(cart, 'HALF');
  assert.equal(total(cart), 2500);
});

test('the total follows courses added and removed after applying', () => {
  const cart = createCart();
  addItem(cart, course('a', 5000));
  applyCoupon(cart, 'WELCOME10');
  addItem(cart, course('b', 3000));
  assert.equal(total(cart), 7200);
  removeItem(cart, 'a');
  assert.equal(total(cart), 2700);
  removeItem(cart, 'b');
  assert.equal(total(cart), 0);
});

test('the total is rounded to the nearest cent', () => {
  const cart = createCart();
  addItem(cart, course('a', 999));
  applyCoupon(cart, 'WELCOME10');
  assert.equal(total(cart), 899);
});
