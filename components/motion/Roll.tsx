/**
 * A label that rolls up to a fresh copy of itself on hover, like a slot
 * machine. The copy is drawn by CSS from the attribute, so screen readers
 * hear the label once.
 */
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll" data-roll={children}>
      <span className="roll-in">{children}</span>
    </span>
  );
}
