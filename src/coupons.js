import { subtotal } from './cart.js';

// Active coupons: code (upper case) -> percent off.
const coupons = new Map([['WELCOME10', 10]]);

const normalize = (code) => String(code).toUpperCase();

export function createCoupon(user, code, percent) {
  if (user?.role !== 'admin') return false;
  if (!Number.isInteger(percent) || percent < 1 || percent > 100) return false;
  coupons.set(normalize(code), percent);
  return true;
}

export function applyCoupon(cart, code) {
  const key = normalize(code);
  const percent = coupons.get(key);
  if (!percent) return cart;
  cart.coupon = { code: key, percent };
  return cart;
}

export function total(cart) {
  const sum = subtotal(cart);
  if (!cart.coupon) return sum;
  const discounted = sum - (sum * cart.coupon.percent) / 100;
  return Math.max(0, Math.round(discounted));
}
