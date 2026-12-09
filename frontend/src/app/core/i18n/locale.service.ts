import { Injectable } from '@angular/core';
import { Locale, LOCALES } from './locale.types';
import { persistedSignal } from '../storage/persisted-signal';

@Injectable({ providedIn: 'root' })
export class LocaleService {
	readonly locale = persistedSignal<Locale>({
		key: 'app_locale',
		allowed: LOCALES,
		fallback: () => 'pt',
		onChange: (locale) => {
			if (typeof document !== 'undefined') {
				document.documentElement.lang = locale;
			}
		},
	});

	setLocale(next: Locale): void {
		this.locale.set(next);
	}
}