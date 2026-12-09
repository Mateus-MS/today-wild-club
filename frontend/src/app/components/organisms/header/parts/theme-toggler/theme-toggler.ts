import { Component, computed, inject, input } from '@angular/core';
import { ThemeService } from '../../../../../core/theme/theme.service';
import { Toggler, TogglerOption } from '../../../../atoms/toggler/toggler';
import { ThemeMode, THEMES } from '../../../../../core/theme/theme.types';

export type Variant = 'toggler' | 'button';

interface ThemeOption extends TogglerOption<ThemeMode> {
	icon: string;
}

const THEME_ICONS: Record<ThemeMode, string> = {
	light: 'icon-sun',
	dark: 'icon-moon',
};

@Component({
	imports: [Toggler],
	selector: 'app-theme-toggler',
	styles: `
		:host {
			display: flex;
		}

		.theme-btn {
			position: relative;
			width: 2.375rem;
			height: 2.375rem;
			border-radius: 50%;
			border: 1px solid var(--border-color);
			background: transparent;
			color: inherit;
			cursor: pointer;
			transition: border-color 0.2s, background-color 0.2s;
		}
		.theme-btn:hover {
			background: var(--bg-subtle);
		}
		.theme-btn svg {
			position: absolute;
			inset: 0;
			margin: auto;
			transition: opacity 0.25s, transform 0.35s;
		}
		.theme-btn .sun { 
            opacity: 0; 
            transform: rotate(-90deg) scale(0.5); 
        }

		.theme-btn[data-theme='light'] .moon { 
            opacity: 0; 
            transform: rotate(90deg) scale(0.5); 
        }
		.theme-btn[data-theme='light'] .sun { 
            opacity: 1; 
            transform: none; 
        }
	`,
	template: `
		@switch (variant()) {
			@case ('button') {
				<button
					class="theme-btn"
					[attr.data-theme]="themeService.theme()"
					(click)="toggle()"
				>
					<svg class="moon" aria-hidden="true" focusable="false" width="20" height="20">
						<use href="svgs/icons.svg#icon-moon"></use>
					</svg>
					<svg class="sun" aria-hidden="true" focusable="false" width="20" height="20">
						<use href="svgs/icons.svg#icon-sun"></use>
					</svg>
				</button>
			}
			@default {
				<app-toggler [(value)]="themeService.theme" [options]="themes">
					<ng-template #optionTemplate let-opt>
						<svg aria-hidden="true" focusable="false" width="20" height="20">
							<use [attr.href]="'svgs/icons.svg#' + opt.icon"></use>
						</svg>
					</ng-template>
				</app-toggler>
			}
		}
	`,
})
export class ThemeToggler {
	readonly themeService = inject(ThemeService);

	readonly variant = input<Variant>('toggler');

	readonly themes: ThemeOption[] = THEMES.map((value) => ({
		value,
		icon: THEME_ICONS[value],
	}));

	toggle() {
		this.themeService.theme.set(this.themeService.theme() === 'dark' ? 'light' : 'dark');
	}
}