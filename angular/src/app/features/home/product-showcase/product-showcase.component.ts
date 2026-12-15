import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { interfaceCopy } from '../../../shared/i18n/interface-copy';
import { LocaleService } from '../../../shared/i18n/locale.service';
import { CATEGORY_ICONS, IconComponent, IconName } from '../../../shared/ui/icon.component';
import { RevealDirective } from '../../../shared/ui/reveal.directive';
import { catalog } from '../../products/data/products.data';

@Component({
  selector: 'app-product-showcase',
  imports: [RouterLink, IconComponent, RevealDirective],
  templateUrl: './product-showcase.component.html',
})
export class ProductShowcaseComponent {
  protected readonly locale = inject(LocaleService);
  protected readonly ui = computed(() => interfaceCopy[this.locale.locale()]);
  protected readonly featured = Object.entries(catalog).map(([category, items]) => ({
    category, item: items[0], count: items.length,
    icon: (CATEGORY_ICONS[category] ?? 'layers') as IconName,
  }));
  protected readonly featuredIndex = signal(0);
  protected readonly selected = computed(() => this.featured[this.featuredIndex()]);
  protected readonly categoryCopy = computed(() =>
    this.locale.copy().ProductSlugPage.categories as Record<string, { title: string }>,
  );

  protected pad(value: number): string {
    return String(value).padStart(2, '0');
  }

  protected moveFeatured(offset: number): void {
    const count = this.featured.length;
    this.featuredIndex.update(index => (index + offset + count) % count);
  }
}
