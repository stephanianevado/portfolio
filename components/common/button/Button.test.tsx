import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Button, Mode } from 'components/common/button/Button'

import { renderWithProviders } from 'test/helpers'

const StubIcon = () => <svg data-testid="stub-icon" />

const positionOf = (parent: Element, child: Element): number => {
  const nodes = Array.from(parent.children)
  const index = nodes.indexOf(child)
  if (index !== -1) return index
  for (let i = 0; i < nodes.length; i += 1) {
    if (nodes[i].contains(child)) return i
  }
  return -1
}

describe('Button', () => {
  it('renders its children in a native <button> by default', () => {
    renderWithProviders(<Button>Click me</Button>)
    const button = screen.getByRole('button', { name: 'Click me' })
    expect(button.tagName).toBe('BUTTON')
    expect(button).toHaveAttribute('type', 'button')
  })

  it('renders as an anchor when as="a" is provided', () => {
    renderWithProviders(
      <Button as="a" href="/documents/cv.pdf" target="_blank">
        Resume
      </Button>
    )
    const link = screen.getByRole('link', { name: 'Resume' })
    expect(link).toHaveAttribute('href', '/documents/cv.pdf')
    expect(link).toHaveAttribute('target', '_blank')
  })

  it('renders the icon before the label when iconPosition="left"', () => {
    renderWithProviders(
      <Button icon={StubIcon} iconPosition="left">
        <span data-testid="label">Label</span>
      </Button>
    )
    const button = screen.getByRole('button')
    const icon = screen.getByTestId('stub-icon')
    const label = screen.getByTestId('label')
    expect(positionOf(button, icon)).toBeLessThan(positionOf(button, label))
  })

  it('renders the icon after the label when iconPosition="right"', () => {
    renderWithProviders(
      <Button icon={StubIcon} iconPosition="right">
        <span data-testid="label">Label</span>
      </Button>
    )
    const button = screen.getByRole('button')
    const icon = screen.getByTestId('stub-icon')
    const label = screen.getByTestId('label')
    expect(positionOf(button, label)).toBeLessThan(positionOf(button, icon))
  })

  it('applies the alternative mode styling (fixed width)', () => {
    renderWithProviders(
      <Button
        mode={Mode.ALTERNATIVE}
        icon={StubIcon}
        iconPosition="left"
        color="#fff">
        Alt
      </Button>
    )
    expect(screen.getByRole('button')).toHaveStyle({ width: '160px' })
  })

  it('does not fire onClick when disabled', async () => {
    const onClick = vi.fn()
    renderWithProviders(
      <Button onClick={onClick} disabled>
        Off
      </Button>
    )
    const button = screen.getByRole('button', { name: 'Off' })
    expect(button).toBeDisabled()
    const user = userEvent.setup()
    await user.click(button)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('fires onClick when enabled', async () => {
    const onClick = vi.fn()
    renderWithProviders(<Button onClick={onClick}>Go</Button>)
    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: 'Go' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })
  it('applies the hover background and shadow, then restores them on leave', async () => {
    const user = userEvent.setup()
    renderWithProviders(
      <Button bg="rgb(255, 0, 0)" bgHover="rgb(0, 0, 255)">
        Hover
      </Button>
    )
    const button = screen.getByRole('button', { name: 'Hover' })
    expect(button).toHaveStyle({ backgroundColor: 'rgb(255, 0, 0)' })
    await user.hover(button)
    expect(button).toHaveStyle({ backgroundColor: 'rgb(0, 0, 255)' })
    expect(button.style.boxShadow).not.toBe('')
    await user.unhover(button)
    expect(button).toHaveStyle({ backgroundColor: 'rgb(255, 0, 0)' })
    expect(button.style.boxShadow).toBe('')
  })

  it('does not apply the hover style when disabled', async () => {
    const user = userEvent.setup()
    renderWithProviders(
      <Button disabled bg="rgb(255, 0, 0)" bgHover="rgb(0, 0, 255)">
        Disabled
      </Button>
    )
    const button = screen.getByRole('button', { name: 'Disabled' })
    await user.hover(button)
    expect(button).toHaveStyle({ backgroundColor: 'rgb(255, 0, 0)' })
  })

  it('shows a not-allowed cursor when disabled', () => {
    renderWithProviders(<Button disabled>Off</Button>)
    expect(screen.getByRole('button', { name: 'Off' })).toHaveStyle({
      cursor: 'not-allowed',
    })
  })

  it('expands vertical and horizontal padding into a four-sided value', () => {
    renderWithProviders(
      <Button paddingVertical={2} paddingHorizontal={3}>
        Padded
      </Button>
    )
    expect(screen.getByRole('button', { name: 'Padded' })).toHaveStyle({
      padding: '8px 12px 8px 12px',
    })
  })

  it('uses a single padding value when no per-side padding is set', () => {
    renderWithProviders(<Button padding={5}>Uniform</Button>)
    expect(screen.getByRole('button', { name: 'Uniform' })).toHaveStyle({
      padding: '20px',
    })
  })

  it('falls back to the default padding when none is provided', () => {
    renderWithProviders(<Button>Default</Button>)
    expect(screen.getByRole('button', { name: 'Default' })).toHaveStyle({
      padding: '16px 24px',
    })
  })
})
