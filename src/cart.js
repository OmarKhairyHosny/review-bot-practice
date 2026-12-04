// A tiny shopping cart for a course store. Prices are in cents.
export function createCart() {
  return { items: [] };
}

export function addItem(cart, course) {
  // A course can be bought only once.
  if (cart.items.some((item) => item.id === course.id)) return cart;
  cart.items.push({ id: course.id, title: course.title, price: course.price });
  return cart;
}

export function removeItem(cart, courseId) {
  cart.items = cart.items.filter((item) => item.id !== courseId);
  return cart;
}

export function subtotal(cart) {
  return cart.items.reduce((sum, item) => sum + item.price, 0);
}
