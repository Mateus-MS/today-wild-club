import { Component, inject, input } from '@angular/core';
import { LocaleService } from '../../../../../core/i18n/locale.service';
import { Dropdown, DropdownOption } from '../../../../atoms/dropdown/dropdown';
import { Locale, LOCALES } from '../../../../../core/i18n/locale.types';
import { Toggler, TogglerOption } from '../../../../atoms/toggler/toggler';

export type Variant = 'toggler' | 'dropdown';

interface LocaleOption extends DropdownOption<Locale>, TogglerOption<Locale> {
	label: string;
}

const LOCALE_LABELS: Record<Locale, string> = {
	pt: 'Português',
	en: 'English',
	es: 'Español',
};

@Component({
	imports: [Dropdown, Toggler],
	selector: 'app-language-switcher',
	styles: `
		@use 'colors' as c;

		:host {
			display: inline-block;
		}

		.opt {
			display: flex;
			align-items: center;
			width: 100%;
			gap: .5rem;
			padding: .5rem;
			border-radius: 13px;

			span {
				color: var(--text-primary);
				font-weight: bold;
			}

			&:hover,
			&.selected {
				background-color: var(--bg-subtle);
			}
		}

		img {
			border-radius: 4px;
		}
	`,
	template: `
		@switch (variant()) {
			@case ('dropdown') {
				<app-dropdown [options]="locales" [(value)]="i18n.locale">
					<ng-template #selectedTemplate let-opt>
						<img [src]="'svgs/flags/' + opt.value + '.svg'" width="20" height="20" />
					</ng-template>

					<ng-template #optionTemplate let-opt let-selected="selected">
						<div class="opt" [class.selected]="selected">
							<img [src]="'svgs/flags/' + opt.value + '.svg'" width="20" height="20" />
							<span>{{ opt.label }}</span>
						</div>
					</ng-template>
				</app-dropdown>
			}
			@default {
				<app-toggler [(value)]="i18n.locale" [options]="locales">
					<ng-template #optionTemplate let-opt>
						{{ opt.value.toUpperCase() }}
					</ng-template>
				</app-toggler>
			}
		}
	`,
})
export class LanguageSwitcher  {
    readonly i18n = inject(LocaleService);
	readonly variant = input<Variant>();

	readonly locales: LocaleOption[] = LOCALES.map((value) => ({
		value,
		label: LOCALE_LABELS[value],
	}));
}
