import { Component, input } from '@angular/core';

export type Type = 'email' | 'text' | 'password'
export type Variant = 'thin' | 'light';

@Component({
	imports: [],
	selector: 'app-input',
	styles: `
		@use 'colors' as c;

		:host {
			display: block;

			--input-radius: 1rem;
		}

		.ipt {
			width: 100%;
			border-radius: var(--input-radius);

			font-size: inherit;
			border: 1px solid c.$muted;

			&--thin {
				background-color: transparent;
				color: c.$pearl;
				
				&::placeholder {
					color: c.$muted;
				}
			}

			&--light {
				background-color: white;
			}

			& input {
				width: 100%;
				font-size: inherit;
				padding: 1rem;
				border: none;
				outline: none;
			}
		}
	`,
	template: `
		<span>{{ label() }}</span>
		<div class="ipt">
			<input 
				[class.ipt--thin]="variant() === 'thin'"
				[class.ipt--light]="variant() === 'light'"
				[type]="type()"
				[placeholder]="placeholder()"
			>
		</div>
	`,
})
export class Input {
	label = input<string>();
	variant = input.required<Variant>();
	type = input.required<Type>();
	placeholder =  input<string>();
}
