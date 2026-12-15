import { HeroDecoComponent } from '../../../shared/ui/hero-deco.component';
import { Component, computed, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageSeoService } from '../../../core/seo/page-seo.service';
import { interfaceCopy } from '../../../shared/i18n/interface-copy';
import { LocaleService } from '../../../shared/i18n/locale.service';
import { IconComponent } from '../../../shared/ui/icon.component';
import { RevealDirective } from '../../../shared/ui/reveal.directive';
import { PartnersStripComponent } from '../../home/partners-strip/partners-strip.component';

const aboutCopy = {
  ar: { history: 'تكنو فيبر منذ 1996', focus: 'قدراتنا التصنيعية', historyText: 'بدأنا التصنيع في مصر عام 1996. النهارده منتجاتنا بتخدم المصانع ومحطات المياه ومشروعات البنية التحتية والنقل.' },
  en: { history: 'Techno Fiber since 1996', focus: 'Manufacturing capabilities', historyText: 'We began manufacturing in Egypt in 1996. Today our products serve industrial sites, water plants, infrastructure, and transport projects.' },
} as const;

@Component({
  imports: [HeroDecoComponent, RouterLink, PartnersStripComponent, IconComponent, RevealDirective],
  templateUrl: './about-page.component.html',
})
export class AboutPageComponent {
  protected readonly locale = inject(LocaleService);
  protected readonly labels = computed(() => aboutCopy[this.locale.locale()]);
  protected readonly ui = computed(() => interfaceCopy[this.locale.locale()]);
  private readonly seo = inject(PageSeoService);

  constructor() {
    effect(() => {
      const copy = this.locale.copy();
      this.seo.set('/about', copy.Navbar.about, copy.about.intro, '/about/technofiber-fiberglass.webp');
    });
  }
}
