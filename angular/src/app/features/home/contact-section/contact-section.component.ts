import { Component, computed, inject } from '@angular/core';
import { site } from '../../../config/site.config';
import { interfaceCopy } from '../../../shared/i18n/interface-copy';
import { LocaleService } from '../../../shared/i18n/locale.service';
import { IconComponent } from '../../../shared/ui/icon.component';
import { RevealDirective } from '../../../shared/ui/reveal.directive';

@Component({
  selector: 'app-contact-section',
  imports: [IconComponent, RevealDirective],
  templateUrl: './contact-section.component.html',
})
export class ContactSectionComponent {
  protected readonly locale = inject(LocaleService);
  protected readonly ui = computed(() => interfaceCopy[this.locale.locale()]);
  protected readonly site = site;
}
