import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'

import { LocaleSwitcher } from 'components/LocaleSwitcher'

import { routing } from 'i18n/routing'

import { renderWithProviders } from 'test/helpers'
import { navigationMock } from 'test/navigation-mock'

const openSwitcher = async (name: RegExp) => {
  const user = userEvent.setup()
  await user.click(screen.getByRole('button', { name }))
  return user
}

describe('LocaleSwitcher', () => {
  beforeEach(() => {
    navigationMock.pathname.mockReturnValue('/skills')
  })

  it('shows a different flag on the trigger for each locale', () => {
    const flags = routing.locales.map((locale) => {
      const { unmount } = renderWithProviders(<LocaleSwitcher />, { locale })
      const flag = screen.getByRole('button').textContent ?? ''
      unmount()
      return flag
    })
    flags.forEach((flag) => expect(flag).not.toBe(''))
    expect(new Set(flags).size).toBe(routing.locales.length)
  })

  it('opens a listbox on click revealing all locales', async () => {
    renderWithProviders(<LocaleSwitcher />)
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    await openSwitcher(/switch language/i)
    expect(screen.getByRole('listbox')).toBeInTheDocument()
    expect(screen.getByRole('option', { name: /english/i })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: /español/i })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: /svenska/i })).toBeInTheDocument()
  })

  it('marks the active locale with aria-selected', async () => {
    renderWithProviders(<LocaleSwitcher />, { locale: 'sv' })
    await openSwitcher(/byt språk/i)
    expect(screen.getByRole('option', { name: /svenska/i })).toHaveAttribute(
      'aria-selected',
      'true'
    )
    expect(screen.getByRole('option', { name: /english/i })).toHaveAttribute(
      'aria-selected',
      'false'
    )
  })

  it('calls router.replace with the new locale when a different option is chosen', async () => {
    renderWithProviders(<LocaleSwitcher />, { locale: 'en' })
    const user = await openSwitcher(/switch language/i)
    await user.click(screen.getByRole('option', { name: /español/i }))
    expect(navigationMock.replace).toHaveBeenCalledWith('/skills', {
      locale: 'es',
    })
  })

  it('does not call router.replace when the active locale is re-selected', async () => {
    renderWithProviders(<LocaleSwitcher />, { locale: 'en' })
    const user = await openSwitcher(/switch language/i)
    await user.click(screen.getByRole('option', { name: /english/i }))
    expect(navigationMock.replace).not.toHaveBeenCalled()
  })

  it('closes the listbox after a locale is chosen', async () => {
    renderWithProviders(<LocaleSwitcher />, { locale: 'en' })
    const user = await openSwitcher(/switch language/i)
    await user.click(screen.getByRole('option', { name: /español/i }))
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('closes the listbox when the Escape key is pressed', async () => {
    renderWithProviders(<LocaleSwitcher />)
    const user = await openSwitcher(/switch language/i)
    expect(screen.getByRole('listbox')).toBeInTheDocument()
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('closes the listbox when the user clicks outside of it', async () => {
    renderWithProviders(<LocaleSwitcher />)
    const user = await openSwitcher(/switch language/i)
    expect(screen.getByRole('listbox')).toBeInTheDocument()
    await user.click(document.body)
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('keeps the listbox open when clicking inside the switcher', async () => {
    renderWithProviders(<LocaleSwitcher />)
    const user = await openSwitcher(/switch language/i)
    await user.click(screen.getByRole('listbox'))
    expect(screen.getByRole('listbox')).toBeInTheDocument()
  })

  it('opens below and aligned left by default', async () => {
    renderWithProviders(<LocaleSwitcher />)
    await openSwitcher(/switch language/i)
    const listbox = screen.getByRole('listbox')
    expect(listbox).toHaveAttribute('data-placement', 'down')
    expect(listbox).toHaveAttribute('data-align', 'left')
  })

  it('opens above and aligned right when placement and align are set', async () => {
    renderWithProviders(<LocaleSwitcher placement="up" align="right" />)
    await openSwitcher(/switch language/i)
    const listbox = screen.getByRole('listbox')
    expect(listbox).toHaveAttribute('data-placement', 'up')
    expect(listbox).toHaveAttribute('data-align', 'right')
  })
})
