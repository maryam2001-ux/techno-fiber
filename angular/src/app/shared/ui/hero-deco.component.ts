import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Calm decorative layer for inner page banners: a slow violet aurora,
 * a fading dot field and a large frosted Techno Fiber mark.
 */
@Component({
  selector: 'app-hero-deco',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'hero-deco', 'aria-hidden': 'true' },
  template: `
    <span class="aurora a1"></span>
    <span class="aurora a2"></span>
    <span class="aurora a3"></span>
    <span class="deco-dots"></span>
    <span class="deco-mark"><img src="/brand/techno-fiber-dark.png" alt="" width="2172" height="724" loading="lazy" /></span>
  `,
})
export class HeroDecoComponent {}
