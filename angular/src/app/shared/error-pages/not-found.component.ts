import { Component, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageSeoService } from '../../core/seo/page-seo.service';
import { LocaleService } from '../i18n/locale.service';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section class="container section empty">
      <img src="/NotFound.svg" width="240" height="180" alt="" />
      <h1>{{ locale.copy().NotFound.title }}</h1>
      <p>{{ locale.copy().NotFound.message }}</p>
      <a class="button" routerLink="/">{{ locale.copy().NotFound.goHome }}</a>
    </section>
  `,
})
export class NotFoundComponent {
  protected readonly locale = inject(LocaleService);
  private readonly seo = inject(PageSeoService);

  constructor() {
    effect(() => {
      const copy = this.locale.copy().NotFound;
      this.seo.set('/404', copy.title, copy.message);
    });
  }
}
