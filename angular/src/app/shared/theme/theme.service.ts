import { DOCUMENT } from '@angular/common';
import { Injectable, afterNextRender, inject, signal } from '@angular/core';

export type Theme = 'light' | 'dark';
const STORAGE_KEY = 'tf-theme';

/**
 * Light / dark theme. The first paint is set by the inline script in
 * index.html (saved choice, else the OS preference) so there is no flash;
 * this service picks that value up and owns every later change.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly current = signal<Theme>('light');
  readonly theme = this.current.asReadonly();

  constructor() {
    afterNextRender(() => {
      const initial = this.document.documentElement.dataset['theme'];
      this.current.set(initial === 'dark' ? 'dark' : 'light');
    });
  }

  /** Toggle, with a circular reveal from the clicked point where supported. */
  toggle(event?: MouseEvent): void {
    const next: Theme = this.current() === 'dark' ? 'light' : 'dark';
    const root = this.document.documentElement;
    const apply = () => {
      this.current.set(next);
      root.dataset['theme'] = next;
      try { localStorage.setItem(STORAGE_KEY, next); } catch { /* private mode */ }
    };

    const view = this.document.defaultView;
    const reduced = view?.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = (this.document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } }).startViewTransition;
    if (!start || reduced || !view) { apply(); return; }

    if (event) {
      root.style.setProperty('--wipe-x', `${event.clientX}px`);
      root.style.setProperty('--wipe-y', `${event.clientY}px`);
    }
    root.classList.add('theme-switching');
    start.call(this.document, apply).finished.finally(() => root.classList.remove('theme-switching'));
  }
}
