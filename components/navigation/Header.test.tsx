import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { Header } from 'components/navigation/Header'

import { renderWithProviders } from 'test/helpers'

describe('Header', () => {
  it('links the logo to the current locale home page', () => {
    renderWithProviders(<Header />, { locale: 'sv' })
    expect(screen.getByAltText('svg logo').closest('a')).toHaveAttribute(
      'href',
      '/sv'
    )
  })

  it('renders the navigation links', () => {
    renderWithProviders(<Header />)
    expect(screen.getByText('About')).toBeInTheDocument()
    expect(screen.getByText('Skills')).toBeInTheDocument()
    expect(screen.getByText('Work')).toBeInTheDocument()
    expect(screen.getByText('Contact')).toBeInTheDocument()
  })

  it('renders the theme toggle, language switcher and resume link', () => {
    renderWithProviders(<Header />)
    expect(
      screen.getByRole('button', { name: /switch theme/i })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /switch language/i })
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /resume/i })).toHaveAttribute(
      'href',
      '/documents/cv.pdf'
    )
  })

  it('does not show the mobile menu until the hamburger is pressed', () => {
    renderWithProviders(<Header />)
    expect(
      screen.queryByRole('button', { name: /close navigation menu/i })
    ).not.toBeInTheDocument()
  })

  it('opens the mobile menu from the hamburger and closes it again', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Header />)
    await user.click(
      screen.getByRole('button', { name: /open navigation menu/i })
    )
    const close = screen.getByRole('button', {
      name: /close navigation menu/i,
    })
    expect(close).toBeInTheDocument()
    await user.click(close)
    expect(
      screen.queryByRole('button', { name: /close navigation menu/i })
    ).not.toBeInTheDocument()
  })

  it('translates the header copy for the active locale', () => {
    renderWithProviders(<Header />, { locale: 'es' })
    expect(screen.getByText('Sobre mí')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'CV' })).toBeInTheDocument()
  })
})
