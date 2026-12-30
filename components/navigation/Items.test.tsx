import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Items } from 'components/navigation/Items'

import { renderWithProviders } from 'test/helpers'
import { navigationMock } from 'test/navigation-mock'

describe('Items', () => {
  it('renders one link per navigation item', () => {
    renderWithProviders(<Items />)
    expect(screen.getByText('About')).toBeInTheDocument()
    expect(screen.getByText('Skills')).toBeInTheDocument()
    expect(screen.getByText('Work')).toBeInTheDocument()
    expect(screen.getByText('Contact')).toBeInTheDocument()
  })

  it('prefixes hrefs with the active locale', () => {
    renderWithProviders(<Items />, { locale: 'es' })
    expect(screen.getByText('Sobre mí').closest('a')).toHaveAttribute(
      'href',
      '/es/about'
    )
    expect(screen.getByText('Habilidades').closest('a')).toHaveAttribute(
      'href',
      '/es/skills'
    )
  })

  it('marks the current route as active (underlined)', () => {
    navigationMock.pathname.mockReturnValue('/skills')
    renderWithProviders(<Items />)
    const active = screen.getByText('Skills')
    expect(active).toHaveStyle({ textDecoration: 'underline' })
  })

  it('does not underline routes that are not the current path', () => {
    navigationMock.pathname.mockReturnValue('/skills')
    renderWithProviders(<Items />)
    const inactive = screen.getByText('About')
    expect(inactive).toHaveStyle({ textDecoration: 'none' })
  })
})
