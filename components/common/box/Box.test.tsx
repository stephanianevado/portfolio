import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Box, type BoxTag } from 'components/common/box/Box'
import { Breakpoint } from 'components/Theme'

import {
  hasRulesFor,
  mediaQuery,
  scopeClassOf,
  scopedRules,
} from 'test/css'

const tags: BoxTag[] = [
  'div',
  'a',
  'header',
  'main',
  'footer',
  'section',
  'nav',
  'ul',
  'li',
]

describe('Box', () => {
  it.each(tags)('renders a <%s> element when as="%s"', (tag) => {
    render(
      <Box as={tag} id="box">
        content
      </Box>
    )
    expect(document.getElementById('box')?.tagName.toLowerCase()).toBe(tag)
  })

  it('renders a div by default', () => {
    render(<Box id="box">content</Box>)
    expect(document.getElementById('box')?.tagName).toBe('DIV')
  })

  it('forwards href, target and rel when rendered as an anchor', () => {
    render(
      <Box as="a" href="/about" target="_blank" rel="noreferrer">
        link
      </Box>
    )
    const link = screen.getByRole('link', { name: 'link' })
    expect(link).toHaveAttribute('href', '/about')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noreferrer')
  })

  it('forwards aria-label, className and consumer style', () => {
    render(
      <Box
        id="box"
        aria-label="Labelled box"
        className="custom"
        style={{ color: 'red' }}>
        content
      </Box>
    )
    const box = screen.getByLabelText('Labelled box')
    expect(box).toHaveClass('custom')
    expect(box).toHaveStyle({ color: 'rgb(255, 0, 0)' })
  })

  it('calls onClick when clicked', async () => {
    const onClick = vi.fn()
    const user = userEvent.setup()
    render(<Box onClick={onClick}>press</Box>)
    await user.click(screen.getByText('press'))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('registers base styles in the shared scoped stylesheet', () => {
    render(<Box direction="row">content</Box>)
    const { base } = scopedRules(screen.getByText('content'))
    expect(base?.getPropertyValue('flex-direction')).toBe('row')
    expect(base?.getPropertyValue('display')).toBe('flex')
  })

  it('emits a media query rule for each breakpoint', () => {
    render(
      <Box breakpoints={{ [Breakpoint.LAPTOP]: { direction: 'row' } }}>
        content
      </Box>
    )
    const { media } = scopedRules(screen.getByText('content'))
    expect(
      media(mediaQuery(Breakpoint.LAPTOP))?.getPropertyValue('flex-direction')
    ).toBe('row')
    expect(media(mediaQuery(Breakpoint.TABLET))).toBeUndefined()
  })

  it('emits a :hover rule when hover styles are provided', () => {
    render(<Box hover={{ opacity: 0.5 }}>content</Box>)
    const { hover } = scopedRules(screen.getByText('content'))
    expect(hover?.getPropertyValue('opacity')).toBe('0.5')
  })

  it('does not emit a :hover rule when no hover styles are provided', () => {
    render(<Box>content</Box>)
    expect(scopedRules(screen.getByText('content')).hover).toBeUndefined()
  })

  it('removes its rules from the stylesheet on unmount', () => {
    const { unmount } = render(<Box direction="row">content</Box>)
    const scope = scopeClassOf(screen.getByText('content'))
    expect(hasRulesFor(scope)).toBe(true)
    unmount()
    expect(hasRulesFor(scope)).toBe(false)
  })
})
