/**
 * Section visibility.
 *
 * Set a section to `true` to show it on the page, or `false` to hide it.
 * Hidden sections are removed from the page AND from the top navigation.
 */
export const sectionsConfig = {
  intro: true, // 01 Intro (hero with the coffee character)
  experience: true, // 02 Experience
  capabilities: true, // 03 Capabilities
  approach: true, // 04 Approach
  'applied-ai': false, // 05 Applied AI
  projects: true, // 06 Engineering Lab
  contact: true, // 07 Contact
};

export type SectionId = keyof typeof sectionsConfig;

export const isSectionVisible = (id: string): boolean =>
  sectionsConfig[id as SectionId] ?? true;

/**
 * Section number ("01", "02", ...) based on its position among the VISIBLE
 * sections, in the order they are listed above. Hiding a section renumbers
 * the ones after it, so the numbers never skip.
 */
export const getSectionNumber = (id: SectionId): string => {
  const visible = (Object.keys(sectionsConfig) as SectionId[]).filter(isSectionVisible);
  const index = visible.indexOf(id);
  return String(index + 1).padStart(2, '0');
};
