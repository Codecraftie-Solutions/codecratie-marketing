/**
 * The festive season greeting. It shows between these dates (Lagos time) and
 * switches itself off afterwards: pages are re-rendered at least hourly (see
 * `revalidate` in app/layout.tsx), so nothing needs removing by hand.
 */
export const festive = {
  start: "2026-12-15T00:00:00+01:00",
  end: "2027-01-07T00:00:00+01:00",
  message: "Merry Christmas and a happy New Year from all of us at Code-Craftie.",
  link: { href: "/start", label: "Planning something for 2027? Tell us about it" },
};

export function isFestive(now = new Date()) {
  return now >= new Date(festive.start) && now < new Date(festive.end);
}
