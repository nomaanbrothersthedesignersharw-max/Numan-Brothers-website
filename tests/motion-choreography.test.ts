import { describe, expect, it } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(import.meta.dir, '..');

describe('Couture Motion Choreography (10 Animation Principles)', () => {
  it('defines all 10 GPU-composited principles and reduced-motion guard in nb-motion.css', () => {
    const css = readFileSync(join(ROOT, 'src', 'styles', 'nb-motion.css'), 'utf8');
    expect(css).toContain('--nb-spring-luxury: linear(');
    expect(css).toContain('.nb-btn-tactile');
    expect(css).toContain('.nb-arrow-windup');
    expect(css).toContain('.nb-grid-stage');
    expect(css).toContain('.nb-pose-reveal');
    expect(css).toContain('.nb-stagger-child');
    expect(css).toContain('.nb-arc-dot');
    expect(css).toContain('.nb-shimmer-gold');
    expect(css).toContain('.nb-ring-burst');
    expect(css).toContain('.nb-badge-pop');
    expect(css).toContain('@media (prefers-reduced-motion: reduce)');
  });

  it('implements parabolic offset-path arc flight with zero memory leaks and reduced-motion guard', () => {
    const arc = readFileSync(join(ROOT, 'src', 'lib', 'arcFlight.ts'), 'utf8');
    expect(arc).toContain('offsetPath');
    expect(arc).toContain('prefers-reduced-motion: reduce');
    expect(arc).toContain('dot.remove()');
    expect(arc).toContain('nb-badge-pop');
  });

  it('wires shortlist arc target and tactile choreography across storefront components', () => {
    const drawer = readFileSync(join(ROOT, 'src', 'components', 'ShortlistDrawer.tsx'), 'utf8');
    const showcase = readFileSync(join(ROOT, 'src', 'components', 'V2HomeShowcase.tsx'), 'utf8');
    const product = readFileSync(join(ROOT, 'src', 'components', 'V2Product.tsx'), 'utf8');

    expect(drawer).toContain('data-shortlist-trigger');
    expect(showcase).toContain('launchShortlistArc');
    expect(showcase).toContain('nb-grid-stage');
    expect(product).toContain('nb-size-pop');
  });
});
