import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

/**
 * Fades + lifts an element in when it scrolls into view.
 * Browser only; anything already on screen at first paint is left alone,
 * so server-rendered content never flashes.
 *
 *   <div appReveal [revealDelay]="120">…</div>
 */
@Directive({ selector: '[appReveal]' })
export class RevealDirective {
  readonly revealDelay = input(0);

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') return;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const box = element.getBoundingClientRect();
      if (box.top < innerHeight * 0.92 && box.bottom > 0) return;

      element.style.setProperty('--reveal-delay', `${this.revealDelay()}ms`);
      element.classList.add('reveal-pending');
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          element.classList.add('reveal-in');
          element.classList.remove('reveal-pending');
          observer.disconnect();
          element.addEventListener('transitionend', () => element.classList.remove('reveal-in'), { once: true });
        }
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      observer.observe(element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
