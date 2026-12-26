/**
 * Christmas season look (Allan, 2026-12-26): a greeting bar, one parol in the home hero, a footer greeting.
 * Filipino season: on until Three Kings (6 Jan). It switches itself off in the browser at END (the inline script in
 * Layout.astro), so removing it needs no deploy; any build after END leaves the markup out entirely.
 * To run it again next year, move both dates.
 */
export const SEASON = {
  start: '2026-12-16T00:00:00+08:00',
  end: '2027-01-07T00:00:00+08:00',
};
export const SEASON_BUILT = Date.now() < Date.parse(SEASON.end);
