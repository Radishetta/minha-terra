// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import ProductList from './ProductList'

vi.mock('../lib/supabaseClient', () => ({
  supabase: {
    from: () => ({
      select: () => ({
        order: async () => ({
          data: [
            {
              id: 1,
              name: 'Classic Tee',
              price: 15,
              product_variants: [
                { id: 1, size: 'M', color: 'black', stock: 2 },
              ],
            },
          ],
          error: null,
        }),
      }),
    }),
  },
}))

test('shows each variant with its stock', async () => {
  render(<ProductList />)
  expect(await screen.findByText('M / black: 2')).toBeDefined()
})
