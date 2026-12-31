import { expect, test } from 'vitest'
import { removeOneFromStock } from './stock'

test('removes one item from stock', () => {
  expect(removeOneFromStock(5)).toBe(4)
})

test('does not go below zero', () => {
  expect(removeOneFromStock(0)).toBe(0)
})
