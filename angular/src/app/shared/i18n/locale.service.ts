import { DOCUMENT } from '@angular/common';
import { Injectable, afterNextRender, computed, inject, signal } from '@angular/core';
import ar from '../../../../../messages/ar.json';
import en from '../../../../../messages/en.json';

export type Locale = 'ar' | 'en';
export type Localized<T> = Record<Locale, T>;

@Injectable({ providedIn: 'root' })
export class LocaleService {
  private readonly document = inject(DOCUMENT);
  private readonly currentLocale = signal<Locale>('ar');
  readonly locale = this.currentLocale.asReadonly();
  readonly copy = computed(() => this.locale() === 'ar' ? ar : en);

  constructor() {
    afterNextRender(() => {
      if (this.document.cookie.split(';').some(cookie => cookie.trim() === 'locale=en')) {
        this.set('en');
      }
    });
  }

  set(locale: Locale): void {
    this.currentLocale.set(locale);
    this.document.documentElement.lang = locale;
    this.document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    this.document.cookie = `locale=${locale}; Path=/; Max-Age=31536000; SameSite=Lax`;
  }
}
