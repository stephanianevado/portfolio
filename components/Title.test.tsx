import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Title } from 'components/Title'

import { renderWithProviders } from 'test/helpers'

describe('Title', () => {
  it('renders the header as an h1', () => {
    renderWithProviders(<Title header="Skills" subHeader="MY EXPERIENCE" />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Skills'
    )
  })

  it('renders the sub header as an h2', () => {
    renderWithProviders(<Title header="Skills" subHeader="MY EXPERIENCE" />)
    const subHeader = screen.getByRole('heading', { level: 2 })
    expect(subHeader).toHaveTextContent('MY EXPERIENCE')
  })

  it('still renders the sub header when no header is given', () => {
    renderWithProviders(<Title subHeader="WELCOME" />)
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      'WELCOME'
    )
  })
})
