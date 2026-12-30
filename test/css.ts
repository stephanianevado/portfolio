import type { Breakpoint} from 'components/Theme';
import { breakpointPx } from 'components/Theme'

const SCOPE_PATTERN = /^(box|text|grid)-/

const isStyleRule = (rule: CSSRule): rule is CSSStyleRule => rule.type === 1

const isMediaRule = (rule: CSSRule): rule is CSSMediaRule => rule.type === 4

const sheetRules = (): CSSRule[] => {
  const sheet = document.querySelector<HTMLStyleElement>(
    '#portfolio-scoped-styles'
  )?.sheet
  return sheet ? Array.from(sheet.cssRules) : []
}

const findStyle = (
  rules: CSSRule[],
  selector: string
): CSSStyleDeclaration | undefined =>
  rules.filter(isStyleRule).find((rule) => rule.selectorText === selector)
    ?.style

export const mediaQuery = (breakpoint: Breakpoint): string =>
  `(min-width: ${breakpointPx[breakpoint]}px)`

export const scopeClassOf = (element: Element): string => {
  const scope = Array.from(element.classList).find((name) =>
    SCOPE_PATTERN.test(name)
  )
  if (!scope) throw new Error('Element has no scoped class')
  return scope
}

export const hasRulesFor = (scope: string): boolean =>
  sheetRules().some((rule) => rule.cssText.includes(`.${scope}`))

export const scopedRules = (element: Element) => {
  const scope = scopeClassOf(element)
  const rules = sheetRules()
  return {
    base: findStyle(rules, `.${scope}`),
    hover: findStyle(rules, `.${scope}:hover`),
    media: (query: string): CSSStyleDeclaration | undefined => {
      const mediaRule = rules
        .filter(isMediaRule)
        .find((rule) => rule.media.mediaText === query)
      return mediaRule
        ? findStyle(Array.from(mediaRule.cssRules), `.${scope}`)
        : undefined
    },
  }
}
