import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
	imports: [RouterLink],
	selector: 'app-anchor',
	styles: `
		@use 'colors' as c;
		@use 'utilities/transitions' as u;

		a {
			font-family: 'brand-sans-serif';
			color: var(--text-color, c.$ink);
			font-weight: 500;
			letter-spacing: 1px;
			cursor: pointer;

			&::after {
				content: '';
				display: block;
				height: 2px;
				width: 0%;
				background-color: var(--line-color, c.$red);

				@include u.transition-size();
			}
			
			&:hover{
				&::after{
					width: 100%;
				}
			}
		}
	`,
	template: `
		<a [routerLink]="redirectTo()">
			{{ label() }}
		</a>
	`,
})
export class Anchor {
	label = input<string>();
	redirectTo = input<string>();
}
