import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import LightSaber from 'components/animations/LightSaber'

import { renderWithProviders } from 'test/helpers'

describe('LightSaber', () => {
  const play = vi.fn()
  const sources: string[] = []

  beforeEach(() => {
    play.mockReset()
    sources.length = 0
    vi.stubGlobal(
      'Audio',
      class {
        constructor(src: string) {
          sources.push(src)
        }
        play = play
      }
    )
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('plays the on sounds when activated', async () => {
    const user = userEvent.setup()
    renderWithProviders(<LightSaber />)
    await user.click(screen.getByRole('button', { name: /toggle lightsaber/i }))
    expect(sources).toEqual(['/audios/saber-on.mp3', '/audios/vader.mp3'])
    expect(play).toHaveBeenCalledTimes(2)
  })

  it('plays the off sound when deactivated', async () => {
    const user = userEvent.setup()
    renderWithProviders(<LightSaber />)
    const button = screen.getByRole('button', { name: /toggle lightsaber/i })
    await user.click(button)
    sources.length = 0
    await user.click(button)
    expect(sources).toEqual(['/audios/saber-off.mp3'])
  })
})
