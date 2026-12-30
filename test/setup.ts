import '@testing-library/jest-dom/vitest'

import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

import { resetNavigationMock } from 'test/navigation-mock'

vi.mock('i18n/navigation', async () => {
  const { navigationMock } = await import('test/navigation-mock')
  return {
    usePathname: () => navigationMock.pathname(),
    useRouter: () => ({
      replace: navigationMock.replace,
      push: navigationMock.push,
    }),
  }
})

type MatchMediaMock = (query: string) => MediaQueryList

const matchMediaMock: MatchMediaMock = (query) => ({
  matches: false,
  media: query,
  onchange: null,
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
  addListener: vi.fn(),
  removeListener: vi.fn(),
  dispatchEvent: vi.fn(() => true),
})

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  configurable: true,
  value: vi.fn().mockImplementation(matchMediaMock),
})

afterEach(() => {
  cleanup()
  window.localStorage.clear()
  document.documentElement.classList.remove('dark')
  vi.mocked(window.matchMedia).mockImplementation(matchMediaMock)
  resetNavigationMock()
})
