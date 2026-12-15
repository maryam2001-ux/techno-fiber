import { Component, computed, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageSeoService } from '../../../core/seo/page-seo.service';
import { interfaceCopy } from '../../../shared/i18n/interface-copy';
import { LocaleService } from '../../../shared/i18n/locale.service';
import { IconComponent } from '../../../shared/ui/icon.component';
import { RevealDirective } from '../../../shared/ui/reveal.directive';
import { ContactSectionComponent } from '../contact-section/contact-section.component';
import { HomeHeroComponent } from '../hero/home-hero.component';
import { PartnersStripComponent } from '../partners-strip/partners-strip.component';
import { ProductShowcaseComponent } from '../product-showcase/product-showcase.component';

@Component({
  imports: [RouterLink, IconComponent, RevealDirective, HomeHeroComponent, PartnersStripComponent, ProductShowcaseComponent, ContactSectionComponent],
  templateUrl: './home-page.component.html',
})
export class HomePageComponent {
  protected readonly locale = inject(LocaleService);
  protected readonly ui = computed(() => interfaceCopy[this.locale.locale()]);
  private readonly seo = inject(PageSeoService);

  constructor() {
    effect(() => {
      const { title, description } = this.locale.copy().seo;
      this.seo.set('/', title, description);
    });
  }
}
