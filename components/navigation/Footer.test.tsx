import { screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { Footer } from 'components/navigation/Footer'

import { renderWithProviders } from 'test/helpers'

describe('Footer', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2030-06-15T12:00:00Z'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })
  it('shows the copyright line with the current year', () => {
    renderWithProviders(<Footer />)
    expect(
      screen.getByText('Copyright © 2030 Stephania Nevado.')
    ).toBeInTheDocument()
    expect(screen.getByText('All rights reserved.')).toBeInTheDocument()
  })

  it('renders one social link per contact item that opens in a new tab', () => {
    renderWithProviders(<Footer />)
    const names = [
      'Go to my GitHub',
      'Go to my LinkedIn',
      'Go to my Instagram',
      'Go to my Facebook',
      'Send me a message',
    ]
    names.forEach((name) => {
      const link = screen.getByRole('link', { name })
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noreferrer')
    })
  })

  it('links the email item with a mailto address', () => {
    renderWithProviders(<Footer />)
    expect(
      screen.getByRole('link', { name: 'Send me a message' })
    ).toHaveAttribute('href', expect.stringMatching(/^mailto:/))
  })

  it('includes the theme toggle for small screens', () => {
    renderWithProviders(<Footer />)
    expect(
      screen.getByRole('button', { name: /switch theme/i })
    ).toBeInTheDocument()
  })

  it('translates the footer copy for the active locale', () => {
    renderWithProviders(<Footer />, { locale: 'es' })
    expect(
      screen.getByText('Todos los derechos reservados.')
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Ir a mi GitHub' })
    ).toBeInTheDocument()
  })
})
