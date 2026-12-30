import { act, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { ThemeProvider, useTheme } from 'components/ThemeProvider'


const Probe = () => {
  const { theme, resolvedTheme } = useTheme()
  return (
    <>
      <span data-testid="theme">{theme}</span>
      <span data-testid="resolved">{resolvedTheme}</span>
    </>
  )
}

const callListener = (listener: EventListenerOrEventListenerObject) => {
  const event = new Event('change')
  if (typeof listener === 'function') {
    listener(event)
    return
  }
  listener.handleEvent(event)
}

const mockSystemPreference = (initialDark: boolean) => {
  const listeners: EventListenerOrEventListenerObject[] = []
  let dark = initialDark
  vi.mocked(window.matchMedia).mockImplementation((query) => ({
    get matches() {
      return dark
    },
    media: query,
    onchange: null,
    addEventListener: (
      _type: string,
      listener: EventListenerOrEventListenerObject
    ) => {
      listeners.push(listener)
    },
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(() => true),
  }))
  return {
    setDark: (value: boolean) => {
      dark = value
    },
    fire: () => listeners.forEach(callListener),
    listenerCount: () => listeners.length,
  }
}

describe('ThemeProvider', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('throws when useTheme is used outside the provider', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<Probe />)).toThrow(
      'useTheme must be used within a ThemeProvider'
    )
  })

  it('defaults to the system theme when nothing is stored', () => {
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>
    )
    expect(screen.getByTestId('theme')).toHaveTextContent('system')
    expect(screen.getByTestId('resolved')).toHaveTextContent('light')
  })

  it('falls back to system when the stored value is not a valid theme', () => {
    window.localStorage.setItem('theme', 'purple')
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>
    )
    expect(screen.getByTestId('theme')).toHaveTextContent('system')
  })

  it('restores a stored dark theme and marks the document as dark', () => {
    window.localStorage.setItem('theme', 'dark')
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>
    )
    expect(screen.getByTestId('theme')).toHaveTextContent('dark')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('follows operating system changes while in system mode', () => {
    const system = mockSystemPreference(false)
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>
    )
    expect(screen.getByTestId('resolved')).toHaveTextContent('light')
    expect(system.listenerCount()).toBeGreaterThan(0)

    system.setDark(true)
    act(() => system.fire())

    expect(screen.getByTestId('resolved')).toHaveTextContent('dark')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('does not listen for system changes when a theme is chosen explicitly', () => {
    window.localStorage.setItem('theme', 'light')
    const system = mockSystemPreference(false)
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>
    )
    expect(system.listenerCount()).toBe(0)
  })
})
