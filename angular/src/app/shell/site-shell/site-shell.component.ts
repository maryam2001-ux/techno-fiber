import { Component, DestroyRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { site } from '../../config/site.config';
import { interfaceCopy } from '../../shared/i18n/interface-copy';
import { LocaleService } from '../../shared/i18n/locale.service';
import { ThemeService } from '../../shared/theme/theme.service';
import { IconComponent } from '../../shared/ui/icon.component';

@Component({
  selector: 'app-site-shell',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, IconComponent],
  templateUrl: './site-shell.component.html',
})
export class SiteShellComponent {
  protected readonly locale = inject(LocaleService);
  protected readonly theme = inject(ThemeService);
  protected readonly ui = computed(() => interfaceCopy[this.locale.locale()]);
  protected readonly site = site;
  protected readonly year = new Date().getFullYear();
  protected readonly menuOpen = signal(false);
  protected readonly scrolled = signal(false);

  private readonly router = inject(Router);
  private readonly path = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map(event => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );
  /** Header is see-through only while it sits on top of the home hero. */
  protected readonly clearHeader = computed(() =>
    this.path().split(/[?#]/)[0] === '/' && !this.scrolled() && !this.menuOpen(),
  );

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const update = () => this.scrolled.set(window.scrollY > 24);
      update();
      window.addEventListener('scroll', update, { passive: true });
      destroyRef.onDestroy(() => window.removeEventListener('scroll', update));
    });
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => this.menuOpen.set(false));
  }

  protected toggleLocale(): void {
    this.locale.set(this.locale.locale() === 'ar' ? 'en' : 'ar');
  }

  protected toTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
