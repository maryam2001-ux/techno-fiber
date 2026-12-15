import { Localized } from '../../../shared/i18n/locale.service';

export interface Product {
  readonly slug: string;
  readonly img: readonly string[];
  readonly title: Localized<string>;
  readonly description: Localized<string>;
  readonly features: Localized<readonly string[]>;
  readonly details: Record<string, Localized<string>>;
  readonly documents?: readonly { name: string; link: string }[];
}
