import { Component, input } from '@angular/core';

export type ButtonVariant = 'heavy' | 'light';

@Component({
	imports: [],
	selector: 'app-button',
	styles: `
		@use 'colors' as c;
		@use 'utilities/transitions' as t;

		:host {
			display: block;
		}

		.btn{
			border-width: 1px;
			border-style: solid;
			border-radius: 1000px;
			cursor: pointer;
			padding: .5rem 1rem;
			font-family: 'brand-sans-serif';
			font-size: inherit;
			font-weight: 600;
			text-wrap: nowrap;
			height: 100%;

			&--light {
				background-color: var(--background-color, c.$pearl);
				border-color: c.$ink;
				color: c.$ink;
				@include t.transition-colors();

				&:hover{
					color: c.$pearl;
					background-color: var(--background-hover-color, c.$ink);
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
			[class.btn--light]="variant() === 'light'"
			[class.btn--heavy]="variant() === 'heavy'"
		>
			<ng-content />
		</button>
	`,
})
export class Button {
	variant = input.required<ButtonVariant>();
}
