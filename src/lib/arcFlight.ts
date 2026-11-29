/**
 * Lightweight (<1.2 kB) parabolic arc flight helper (Principle #7: Moving in Arcs
 * + Principle #10: Exaggerated Feedback).
 * Spawns a GPU-composited champagne-gold spark from the clicked Bookmark button
 * along a curved SVG offset-path to the floating Shortlist trigger pill, then
 * triggers a tactile catch-pop animation and cleans itself up.
 */

export function launchShortlistArc(sourceEl: HTMLElement | null): void {
  if (typeof window === 'undefined' || !sourceEl) return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

  const target = document.querySelector<HTMLElement>('[data-shortlist-trigger]');
  const startRect = sourceEl.getBoundingClientRect();
  const startX = startRect.left + startRect.width / 2;
  const startY = startRect.top + startRect.height / 2;

  const endX = target
    ? target.getBoundingClientRect().left + target.getBoundingClientRect().width / 2
    : window.innerWidth - 72;
  const endY = target
    ? target.getBoundingClientRect().top + target.getBoundingClientRect().height / 2
    : window.innerHeight - 40;

  // Parabolic arc control point lifted above the midpoint
  const midX = (startX + endX) / 2;
  const midY = Math.min(startY, endY) - Math.min(180, Math.max(70, Math.abs(endX - startX) * 0.28));

  const dot = document.createElement('span');
  dot.className = 'nb-arc-dot';
  dot.setAttribute('aria-hidden', 'true');
  dot.style.left = '0px';
  dot.style.top = '0px';
  dot.style.offsetPath = `path("M ${startX.toFixed(1)} ${startY.toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}")`;
  dot.style.animation = 'nb-arc-flight 520ms cubic-bezier(0.22, 1, 0.36, 1) forwards';

  document.body.appendChild(dot);

  window.setTimeout(() => {
    dot.remove();
    const pill = document.querySelector<HTMLElement>('[data-shortlist-trigger]');
    if (pill) {
      pill.classList.remove('nb-badge-pop');
      // Force reflow on the single pill only to replay the catch pulse
      void pill.offsetWidth;
      pill.classList.add('nb-badge-pop');
    }
  }, 530);
}
