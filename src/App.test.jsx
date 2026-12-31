// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import App from './App'

afterEach(cleanup)

test('shows the brand name', () => {
  render(<App />)

  const heading = screen.getByRole('heading', { level: 1 })

  expect(heading.textContent).toBe('Miña Terra')
})

test('sshow the subtitle', () => {
  render(<App />)

  expect(screen.getAllByText('Ropa y accesorios')).toBeDefined()
})
