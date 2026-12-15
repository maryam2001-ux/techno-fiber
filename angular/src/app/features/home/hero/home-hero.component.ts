import { Component, computed, afterNextRender, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { interfaceCopy } from '../../../shared/i18n/interface-copy';
import { LocaleService } from '../../../shared/i18n/locale.service';
import { IconComponent } from '../../../shared/ui/icon.component';
import { heroSlides } from './hero-slides';

@Component({
  selector: 'app-home-hero',
  imports: [RouterLink, IconComponent],
  templateUrl: './home-hero.component.html',
})
export class HomeHeroComponent {
  protected readonly locale = inject(LocaleService);
  protected readonly ui = computed(() => interfaceCopy[this.locale.locale()]);
  protected readonly slides = heroSlides;
  protected readonly index = signal(0);
  protected readonly active = computed(() => this.slides[this.index()]);
  /** Autoplay runs in the browser only, and never with reduced motion. */
  protected readonly autoplay = signal(false);
  protected readonly paused = signal(false);
  protected readonly hovering = signal(false);

  constructor() {
    afterNextRender(() => {
      this.autoplay.set(!matchMedia('(prefers-reduced-motion: reduce)').matches);
    });
  }

  protected pad(value: number): string {
    return String(value).padStart(2, '0');
  }

  protected go(index: number): void {
    const count = this.slides.length;
    this.index.set((index + count) % count);
  }

  /** The active thumb's progress bar finishing is the autoplay clock. */
  protected next(): void {
    this.go(this.index() + 1);
  }

  protected handleThumbKey(event: KeyboardEvent): void {
    const forward = this.locale.locale() === 'ar' ? 'ArrowLeft' : 'ArrowRight';
    const backward = forward === 'ArrowLeft' ? 'ArrowRight' : 'ArrowLeft';
    if (event.key !== forward && event.key !== backward) return;
    const target = event.target;
    if (!(target instanceof HTMLButtonElement)) return;
    event.preventDefault();
    const buttons = Array.from(target.parentElement?.querySelectorAll('button') ?? []);
    const offset = event.key === forward ? 1 : -1;
    const nextIndex = (buttons.indexOf(target) + offset + buttons.length) % buttons.length;
    this.go(nextIndex);
    buttons[nextIndex].focus();
  }
}
