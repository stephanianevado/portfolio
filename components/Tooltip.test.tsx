import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { Tooltip } from 'components/Tooltip'

import { renderWithProviders } from 'test/helpers'

describe('Tooltip', () => {
  it('renders its children and hides the tooltip text by default', () => {
    renderWithProviders(
      <Tooltip text="Built with pure CSS">
        <span>target</span>
      </Tooltip>
    )
    expect(screen.getByText('target')).toBeInTheDocument()
    expect(screen.queryByText(/built with pure css/i)).not.toBeInTheDocument()
  })

  it('shows the tooltip text while hovered', async () => {
    const user = userEvent.setup()
    renderWithProviders(
      <Tooltip text="Built with pure CSS">
        <span>target</span>
      </Tooltip>
    )
    await user.hover(screen.getByText('target'))
    expect(screen.getByText(/built with pure css/i)).toBeInTheDocument()
  })

  it('hides the tooltip again when the pointer leaves', async () => {
    const user = userEvent.setup()
    renderWithProviders(
      <Tooltip text="Built with pure CSS">
        <span>target</span>
      </Tooltip>
    )
    await user.hover(screen.getByText('target'))
    await user.unhover(screen.getByText('target'))
    expect(screen.queryByText(/built with pure css/i)).not.toBeInTheDocument()
  })
})
