import { vi } from 'vitest'

export const navigationMock = {
  pathname: vi.fn<() => string>(() => '/'),
  replace: vi.fn(),
  push: vi.fn(),
}

export const resetNavigationMock = () => {
  navigationMock.pathname.mockReset()
  navigationMock.replace.mockReset()
  navigationMock.push.mockReset()
}
