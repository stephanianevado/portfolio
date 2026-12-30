import { describe, expect, it } from 'vitest'

import enMessages from 'messages/en.json'

import { contactItems, Id as ContactId } from 'utils/contactItems'
import { Id as NavId, items } from 'utils/items'
import { Id as SkillId, skillsItems } from 'utils/skillsItems'
import { Id as WorkId, workItems } from 'utils/workItems'

describe('navigation items', () => {
  it('has a root-relative href for every item', () => {
    Object.values(NavId).forEach((id) => {
      expect(items[id].href).toMatch(/^\/[a-z]+$/)
    })
  })

  it('has a matching nav label in the message catalog', () => {
    Object.values(NavId).forEach((id) => {
      expect(enMessages.nav).toHaveProperty(id.toLowerCase())
    })
  })
})

describe('contact items', () => {
  it('has an https or mailto href and an icon for every item', () => {
    Object.values(ContactId).forEach((id) => {
      expect(contactItems[id].href).toMatch(/^(https:\/\/|mailto:)/)
      expect(typeof contactItems[id].icon).toBe('function')
    })
  })

  it('has matching copy in the message catalog', () => {
    expect(Object.keys(enMessages.contactItems).sort()).toEqual(
      Object.values(ContactId).sort()
    )
  })
})

describe('skills items', () => {
  it('has matching copy for every skill in the message catalog', () => {
    expect(Object.keys(enMessages.skills.items).sort()).toEqual(
      Object.keys(skillsItems).sort()
    )
    expect(Object.keys(skillsItems).sort()).toEqual(
      Object.values(SkillId).sort()
    )
  })
})

describe('work items', () => {
  it('has an https href and an icon for every project', () => {
    Object.values(WorkId).forEach((id) => {
      expect(workItems[id].href).toMatch(/^https:\/\//)
      expect(typeof workItems[id].icon).toBe('function')
    })
  })

  it('has matching copy for every project in the message catalog', () => {
    expect(Object.keys(enMessages.work.items).sort()).toEqual(
      Object.values(WorkId).sort()
    )
  })
})
