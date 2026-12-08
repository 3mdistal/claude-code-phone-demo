// Cart math for a tiny demo store.

const DISCOUNTS = {
  SAVE10: 10, // percent off
  SAVE25: 25,
};

export function subtotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function cartTotal(items, discountCode) {
  const before = subtotal(items);
  const percent = DISCOUNTS[discountCode] ?? 0;
  // Bug: subtracts the percentage as dollars instead of taking a percentage off.
  const total = before - percent;
  return Math.round(total * 100) / 100;
}
