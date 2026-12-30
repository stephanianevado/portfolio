import { act, render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import * as icons from 'components/icons/icons'

const { Line, GitHub } = icons

describe('icons', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('renders an svg for every exported icon', () => {
    Object.values(icons).forEach((Component) => {
      if (typeof Component !== 'function') return
      const { container, unmount } = render(<Component />)
      expect(container.querySelector('svg')).toBeInTheDocument()
      unmount()
    })
  })

  it('scales numeric sizes and accepts string sizes', () => {
    const { container, rerender } = render(<GitHub size={6} />)
    expect(container.querySelector('svg')).toHaveAttribute('width', '24')
    rerender(<GitHub size="2rem" />)
    expect(container.querySelector('svg')).toHaveAttribute('width', '2rem')
  })

  describe('Line', () => {
    it('defaults to 1280 when there is no main element', () => {
      const { container } = render(<Line />)
      expect(container.querySelector('svg')).toHaveAttribute('width', '1280')
    })

    it('matches the width of #main and follows resizes', () => {
      const main = document.createElement('div')
      main.id = 'main'
      document.body.appendChild(main)
      let width = 500
      Object.defineProperty(main, 'offsetWidth', { get: () => width })
      const { container } = render(<Line />)
      expect(container.querySelector('svg')).toHaveAttribute('width', '500')
      width = 800
      act(() => {
        window.dispatchEvent(new Event('resize'))
      })
      expect(container.querySelector('svg')).toHaveAttribute('width', '800')
    })
  })
})
