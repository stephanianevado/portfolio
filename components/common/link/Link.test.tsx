import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import type { MouseEvent } from 'react'

import { Link } from 'components/common/link/Link'

import { renderWithProviders } from 'test/helpers'

describe('Link', () => {
  it('renders an anchor with its label, href and target', () => {
    renderWithProviders(
      <Link color="#f00" href="https://example.com" target="_blank">
        Example
      </Link>
    )
    const link = screen.getByRole('link', { name: 'Example' })
    expect(link).toHaveAttribute('href', 'https://example.com')
    expect(link).toHaveAttribute('target', '_blank')
  })

  it('underlines the link with the given color', () => {
    renderWithProviders(
      <Link color="red" href="/x">
        Colored
      </Link>
    )
    const { textDecoration } = screen.getByRole('link', {
      name: 'Colored',
    }).style
    expect(textDecoration).toContain('underline')
    expect(textDecoration).toContain('red')
  })

  it('calls onClick when clicked', async () => {
    const onClick = vi.fn((event: MouseEvent<HTMLAnchorElement>) =>
      event.preventDefault()
    )
    const user = userEvent.setup()
    renderWithProviders(
      <Link color="#000" href="/x" onClick={onClick}>
        Press
      </Link>
    )
    await user.click(screen.getByRole('link', { name: 'Press' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('blocks pointer events and shows a not-allowed cursor when disabled', () => {
    renderWithProviders(
      <Link color="#000" href="/x" disabled>
        Off
      </Link>
    )
    const link = screen.getByRole('link', { name: 'Off' })
    expect(link).toHaveStyle({ pointerEvents: 'none', cursor: 'not-allowed' })
  })

  it('applies padding props using the 4px multiplier', () => {
    renderWithProviders(
      <Link
        color="#000"
        href="/x"
        padding={2}
        paddingVertical={3}
        paddingHorizontal={4}>
        Padded
      </Link>
    )
    const link = screen.getByRole('link', { name: 'Padded' })
    expect(link).toHaveStyle({
      paddingTop: '12px',
      paddingBottom: '12px',
      paddingLeft: '16px',
      paddingRight: '16px',
    })
  })
})
