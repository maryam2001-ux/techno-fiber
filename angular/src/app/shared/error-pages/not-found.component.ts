import { Component, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageSeoService } from '../../core/seo/page-seo.service';
import { LocaleService } from '../i18n/locale.service';
import { IconComponent } from '../ui/icon.component';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, IconComponent],
  template: `
    <section class="container section empty">
      <img src="/NotFound.svg" width="260" height="195" alt="" />
      <span class="eyebrow" dir="ltr">404</span>
      <h1>{{ locale.copy().NotFound.title }}</h1>
      <p class="lead">{{ locale.copy().NotFound.message }}</p>
      <a class="btn btn-primary" routerLink="/">{{ locale.copy().NotFound.goHome }}<span class="btn-icon"><app-icon name="arrow-up-right" /></span></a>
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
