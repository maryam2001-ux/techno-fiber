import { Component, computed, inject, signal } from '@angular/core';
import { interfaceCopy } from '../../../shared/i18n/interface-copy';
import { LocaleService } from '../../../shared/i18n/locale.service';
import { IconComponent } from '../../../shared/ui/icon.component';
import { RevealDirective } from '../../../shared/ui/reveal.directive';

/** How many partners sit on the inner ring; the rest go on the outer ring. */
const INNER_COUNT = 4;

@Component({
  selector: 'app-partners-strip',
  imports: [IconComponent, RevealDirective],
  templateUrl: './partners-strip.component.html',
})
export class PartnersStripComponent {
  protected readonly locale = inject(LocaleService);
  protected readonly ui = computed(() => interfaceCopy[this.locale.locale()]);
  protected readonly partnersPaused = signal(false);
  protected readonly partners = computed(() => this.locale.copy().clients.list);
  protected readonly rings = computed(() => {
    const list = this.partners();
    return [
      { name: 'inner', items: list.slice(0, INNER_COUNT) },
      { name: 'outer', items: list.slice(INNER_COUNT) },
    ];
  });
}
