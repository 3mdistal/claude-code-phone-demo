import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cartTotal, subtotal } from '../src/checkout.js';

const cart = [
  { name: 'Mug', price: 12, quantity: 2 },
  { name: 'Tea', price: 8.5, quantity: 4 },
];

test('subtotal adds up every item', () => {
  assert.equal(subtotal(cart), 58);
});

test('no discount code leaves the total alone', () => {
  assert.equal(cartTotal(cart), 58);
});

test('SAVE10 takes 10 percent off', () => {
  assert.equal(cartTotal(cart, 'SAVE10'), 52.2);
});

test('SAVE25 takes 25 percent off', () => {
  assert.equal(cartTotal(cart, 'SAVE25'), 43.5);
});
