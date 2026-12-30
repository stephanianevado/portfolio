import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import AppWrapper from 'components/AppWrapper'

import { renderWithProviders } from 'test/helpers'

describe('AppWrapper', () => {
  it('renders its children inside the main landmark', () => {
    renderWithProviders(
      <AppWrapper>
        <p>Page content</p>
      </AppWrapper>
    )
    expect(screen.getByRole('main')).toContainElement(
      screen.getByText('Page content')
    )
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main')
  })

  it('wraps the page with the header and footer', () => {
    renderWithProviders(
      <AppWrapper>
        <p>Page content</p>
      </AppWrapper>
    )
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })
})
