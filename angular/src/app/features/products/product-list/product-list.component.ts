import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PageSeoService } from '../../../core/seo/page-seo.service';
import { LocaleService } from '../../../shared/i18n/locale.service';
import { NotFoundComponent } from '../../../shared/error-pages/not-found.component';
import { catalog } from '../data/products.data';

@Component({
  imports: [RouterLink, NotFoundComponent],
  templateUrl: './product-list.component.html',
})
export class ProductListComponent {
  protected readonly locale = inject(LocaleService);
  protected readonly categories = Object.entries(catalog);
  private readonly route = inject(ActivatedRoute);
  private readonly params = toSignal(this.route.paramMap, { requireSync: true });
  private readonly seo = inject(PageSeoService);
  protected readonly category = computed(() => this.params().get('category'));
  protected readonly items = computed(() => {
    const key = this.category();
    return key && Object.hasOwn(catalog, key) ? catalog[key] : undefined;
  });

  protected readonly categoryCopy = computed(() =>
    this.locale.copy().ProductSlugPage.categories as Record<string, { title: string; items?: { desc: string } }>,
  );

  constructor() {
    effect(() => {
      const key = this.category();
      const copy = this.locale.copy();
      if (!key) {
        this.seo.set('/products', copy.ProductsPreview.title, copy.ProductsPreview.subtitle);
      } else if (this.items()) {
        this.seo.set('/products/' + key, this.categoryCopy()[key].title, this.categoryCopy()[key].items?.desc ?? copy.ProductsPreview.subtitle);
      }
    });
  }
}
