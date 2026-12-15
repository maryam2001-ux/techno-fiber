import { Component, computed, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { site } from '../../../config/site.config';
import { PageSeoService } from '../../../core/seo/page-seo.service';
import { LocaleService } from '../../../shared/i18n/locale.service';
import { catalog } from '../../products/data/products.data';

@Component({
  imports: [RouterLink],
  templateUrl: './home-page.component.html',
})
export class HomePageComponent {
  protected readonly locale = inject(LocaleService);
  protected readonly site = site;
  protected readonly slideIndex = signal(0);
  protected readonly slide = computed(() => this.locale.copy().Hero.slides[this.slideIndex()]);
  protected readonly featured = Object.entries(catalog).slice(0, 3).map(([category, items]) => ({
    category, item: items[0],
  }));
  private readonly seo = inject(PageSeoService);

  constructor() {
    effect(() => {
      const { title, description } = this.locale.copy().seo;
      this.seo.set('/', title, description);
    });
  }

  moveSlide(offset: number): void {
    const count = this.locale.copy().Hero.slides.length;
    this.slideIndex.update(index => (index + offset + count) % count);
  }
}
