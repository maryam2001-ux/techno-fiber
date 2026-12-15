import { KeyValuePipe } from '@angular/common';
import { Component, computed, effect, inject, linkedSignal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { site } from '../../../config/site.config';
import { PageSeoService } from '../../../core/seo/page-seo.service';
import { LocaleService } from '../../../shared/i18n/locale.service';
import { NotFoundComponent } from '../../../shared/error-pages/not-found.component';
import { catalog } from '../data/products.data';

const specificationLabels: Record<string, { ar: string; en: string }> = {
  dimensions: { ar: 'الأبعاد', en: 'Dimensions' },
  materials: { ar: 'الخامات', en: 'Materials' },
  applications: { ar: 'الاستخدامات', en: 'Applications' },
  standards: { ar: 'المعايير', en: 'Standards' },
  warranty: { ar: 'الضمان', en: 'Warranty' },
  installation: { ar: 'التركيب', en: 'Installation' },
};

@Component({
  imports: [RouterLink, KeyValuePipe, NotFoundComponent],
  templateUrl: './product-detail.component.html',
})
export class ProductDetailComponent {
  protected readonly locale = inject(LocaleService);
  protected readonly site = site;
  protected readonly specificationLabels = specificationLabels;
  private readonly route = inject(ActivatedRoute);
  private readonly params = toSignal(this.route.paramMap, { requireSync: true });
  private readonly seo = inject(PageSeoService);
  protected readonly category = computed(() => this.params().get('category') ?? '');
  protected readonly item = computed(() => {
    const key = this.category();
    return Object.hasOwn(catalog, key)
      ? catalog[key].find(item => item.slug === this.params().get('item'))
      : undefined;
  });
  protected readonly photo = linkedSignal(() => this.item()?.img[0]);

  constructor() {
    effect(() => {
      const item = this.item();
      if (item) {
        const language = this.locale.locale();
        this.seo.set(
          `/products/${this.category()}/${item.slug}`,
          item.title[language], item.description[language], item.img[0],
        );
      }
    });
  }
}
