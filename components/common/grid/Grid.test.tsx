import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Grid } from 'components/common/grid/Grid'
import { Breakpoint } from 'components/Theme'

import {
  hasRulesFor,
  mediaQuery,
  scopeClassOf,
  scopedRules,
} from 'test/css'

describe('Grid', () => {
  it('renders a div by default', () => {
    render(<Grid id="grid">content</Grid>)
    expect(document.getElementById('grid')?.tagName).toBe('DIV')
  })

  it('renders a section when as="section"', () => {
    render(
      <Grid as="section" id="grid">
        content
      </Grid>
    )
    expect(document.getElementById('grid')?.tagName).toBe('SECTION')
  })

  it('registers display: grid and column templates', () => {
    render(<Grid columns="repeat(2, 1fr)">content</Grid>)
    const { base } = scopedRules(screen.getByText('content'))
    expect(base?.getPropertyValue('display')).toBe('grid')
    expect(base?.getPropertyValue('grid-template-columns')).toBe(
      'repeat(2, 1fr)'
    )
  })

  it('emits a media query rule when breakpoints are provided', () => {
    render(
      <Grid breakpoints={{ [Breakpoint.LAPTOP]: { columns: '1fr 1fr 1fr' } }}>
        content
      </Grid>
    )
    const { media } = scopedRules(screen.getByText('content'))
    expect(
      media(mediaQuery(Breakpoint.LAPTOP))?.getPropertyValue(
        'grid-template-columns'
      )
    ).toBe('1fr 1fr 1fr')
  })

  it('removes its rules from the stylesheet on unmount', () => {
    const { unmount } = render(<Grid columns="1fr">content</Grid>)
    const scope = scopeClassOf(screen.getByText('content'))
    expect(hasRulesFor(scope)).toBe(true)
    unmount()
    expect(hasRulesFor(scope)).toBe(false)
  })
})
