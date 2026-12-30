import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Text, type TextTag } from 'components/common/text/Text'
import { Breakpoint } from 'components/Theme'

import {
  hasRulesFor,
  mediaQuery,
  scopeClassOf,
  scopedRules,
} from 'test/css'

const tags: TextTag[] = [
  'div',
  'span',
  'p',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'ul',
  'li',
  'label',
  'strong',
  'em',
]

describe('Text', () => {
  it.each(tags)('renders a <%s> element when as="%s"', (tag) => {
    render(
      <Text as={tag} id="text">
        content
      </Text>
    )
    expect(document.getElementById('text')?.tagName.toLowerCase()).toBe(tag)
  })

  it('renders a div by default', () => {
    render(<Text id="text">content</Text>)
    expect(document.getElementById('text')?.tagName).toBe('DIV')
  })

  it('renders its children', () => {
    render(<Text as="p">Hello world</Text>)
    expect(screen.getByText('Hello world')).toBeInTheDocument()
  })

  it('calls onClick when clicked', async () => {
    const onClick = vi.fn()
    const user = userEvent.setup()
    render(<Text onClick={onClick}>press</Text>)
    await user.click(screen.getByText('press'))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('maps variant and subStyle to font size and weight rules', () => {
    render(
      <Text variant="20px" subStyle={600}>
        sized
      </Text>
    )
    const { base } = scopedRules(screen.getByText('sized'))
    expect(base?.getPropertyValue('font-size')).toBe('20px')
    expect(base?.getPropertyValue('font-weight')).toBe('600')
  })

  it('emits a media query rule when breakpoints are provided', () => {
    render(
      <Text breakpoints={{ [Breakpoint.TABLET]: { variant: '24px' } }}>
        responsive
      </Text>
    )
    const { media } = scopedRules(screen.getByText('responsive'))
    expect(
      media(mediaQuery(Breakpoint.TABLET))?.getPropertyValue('font-size')
    ).toBe('24px')
  })

  it('emits a :hover rule when hover styles are provided', () => {
    render(<Text hover={{ color: 'red' }}>hover me</Text>)
    const { hover } = scopedRules(screen.getByText('hover me'))
    expect(hover?.getPropertyValue('color')).toBe('red')
  })

  it('removes its rules from the stylesheet on unmount', () => {
    const { unmount } = render(<Text variant="20px">sized</Text>)
    const scope = scopeClassOf(screen.getByText('sized'))
    expect(hasRulesFor(scope)).toBe(true)
    unmount()
    expect(hasRulesFor(scope)).toBe(false)
  })
})
