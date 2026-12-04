import { subtotal } from './cart.js';

// Active coupons: code -> percent off.
const coupons = new Map([['WELCOME10', 10]]);

export function createCoupon(user, code, percent) {
  if (user.role === 'admin') {
    coupons.set(code, percent);
    return true;
  }
  return false;
}

export function applyCoupon(cart, code) {
  const percent = coupons.get(code);
  if (!percent) return cart;
  cart.coupon = { code, percent, base: subtotal(cart) };
  return cart;
}

export function total(cart) {
  if (!cart.coupon) return subtotal(cart);
  const discounted = cart.coupon.base - (cart.coupon.base * cart.coupon.percent) / 100;
  return Math.round(discounted);
}
