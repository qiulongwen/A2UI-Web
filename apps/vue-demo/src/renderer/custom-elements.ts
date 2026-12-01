/**
 * Basic-catalog widgets are hyphenated custom elements (`a2ui-basic-text`,
 * `a2ui-card`, …). Vue must treat every `a2ui-*` tag as a custom element
 * so it does not resolve the tag as a Vue component.
 */
export function isA2uiCustomElement(tag: string): boolean {
  return tag.startsWith('a2ui-');
}
