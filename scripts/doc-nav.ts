/** The row of links at the top of every page in docs/. */
const PAGES = [
  ['overview', 'Overview', '../README.md'],
  ['gameplay', 'Gameplay', 'gameplay.md'],
  ['heroes', 'Heroes', 'heroes.md'],
  ['items', 'Items', 'items.md'],
  ['controls', 'Controls', 'controls.md'],
  ['multiplayer', 'Multiplayer', 'multiplayer.md'],
  ['architecture', 'Architecture', 'architecture.md'],
  ['development', 'Development', 'development.md'],
  ['credits', 'Credits', 'credits.md'],
] as const;

export function docNav(current: (typeof PAGES)[number][0]): string {
  const links = PAGES.map(([id, label, href]) => (id === current ? `<b>${label}</b>` : `<a href="${href}">${label}</a>`));
  return `<p align="center">\n  ${links.join(' ·\n  ')}\n</p>\n`;
}
