# review-bot-practice

A tiny course-store cart, used to practice a two-model pull request review bot. Prices are in cents. Run the tests with `npm test` (Node 22 or newer).

## Discount codes

Admins create coupons with `createCoupon`; shoppers apply one per cart with `applyCoupon`. See `src/coupons.js`.
Codes are case-insensitive, and a coupon takes 1 to 100 percent off.
