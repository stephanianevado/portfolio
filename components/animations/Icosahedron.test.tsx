import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import Icosahedron from 'components/animations/Icosahedron'

import { renderWithProviders } from 'test/helpers'

const TOOLTIP = /I created this animation using pure CSS/

describe('Icosahedron', () => {
  it('reveals the tooltip on hover', async () => {
    const user = userEvent.setup()
    const { container } = renderWithProviders(<Icosahedron />)
    expect(screen.queryByText(TOOLTIP)).not.toBeInTheDocument()
    const faces = container.querySelectorAll('div > div > div > div > div')
    await user.hover(faces[0])
    expect(screen.getByText(TOOLTIP)).toBeInTheDocument()
  })
})
