import { Component, input } from '@angular/core';

export type ButtonVariant = 'heavy' | 'light' | 'thin' | 'text';

@Component({
	imports: [],
	selector: 'app-button',
	styles: `
		@use 'colors' as c;
		@use 'utilities/transitions' as t;
        @use 'utilities/theme' as theme;

		:host {
			display: block;
		}

		.btn{
			display: flex;
			align-items: center;
			justify-content: center;
			gap: .25rem;

			border-width: 1px;
			border-style: solid;
			border-radius: 1000px;
			cursor: pointer;
			padding: var(--v-pad, .5rem) var(--h-pad, 1rem);
			font-family: 'brand-sans-serif';
			font-size: inherit;
			font-weight: 600;
			text-wrap: nowrap;
			height: 100%;

			&--text {
				background-color: transparent;
				border-color: transparent;
				color: inherit;
				padding: 0px;
				@include t.transition-colors();

				&:hover{
					color: var(--text-hover-color, var(--text-primary));
				}
			}

			&--thin {
				background-color: var(--background-color, transparent);
				border-color: var(--main-color, var(--border-color));
				color: var(--main-color, var(--text-primary));
				@include t.transition-colors();

				&:hover{
					color: var(--text-hover-color, var(--bg-surface));
					background-color: var(--background-hover-color, var(--main-color, var(--text-primary)));
				}
			}

			&--light {
				background-color: var(--background-color, c.$pearl);
				border-color: c.$pearl;
				color: c.$ink;
				@include t.transition-colors();

				&:hover{
					background-color: var(--background-hover-color, c.$rose);
				}
			}

			&--heavy {
				background-color: var(--background-color, c.$red);
				border-color: var(--background-color, c.$red);
				color: var(--text-color, c.$pearl);
				@include t.transition-colors();

				&:hover{
					border-color: var(--background-hover-color, c.$red-dark);
					background-color: var(--background-hover-color, c.$red-dark);
				}
			}
		}
	`,
	template: `
		<button
			class="btn"
			[class.btn--thin]="variant() === 'thin'"
			[class.btn--light]="variant() === 'light'"
			[class.btn--heavy]="variant() === 'heavy'"
			[class.btn--text]="variant() === 'text'"
		>
			<ng-content />
		</button>
	`,
})
export class Button {
	variant = input.required<ButtonVariant>();
}
