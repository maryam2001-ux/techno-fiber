import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { site } from '../../config/site.config';
import { LocaleService } from '../../shared/i18n/locale.service';

@Component({
  imports: [RouterLink, RouterOutlet],
  templateUrl: './site-shell.component.html',
})
export class SiteShellComponent {
  protected readonly locale = inject(LocaleService);
  protected readonly site = site;
  protected readonly menuOpen = signal(false);
}
