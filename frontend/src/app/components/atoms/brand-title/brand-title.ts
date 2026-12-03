import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export type Variant = 'dark' | 'light';

@Component({
	imports: [RouterLink],
	selector: 'app-brand-title',
	styles: `
		@use 'colors' as c;

		.a {
			font-family: "brand-serif";
			font-size: var(--font-size, x-large);
			font-weight: 400;

			&--light {
				color: c.$pearl;
			}

			&--dark {
				color: c.$ink;
			}
		}
	`,
	template: `
		<a 
			routerLink="/"
			class="a"
			[class.a--light]="variant() === 'light'"
			[class.a--dark]="variant() === 'dark'"
		>Today Wild Club</a>
	`,
})
export class BrandTitle {
	variant = input.required<Variant>();
}
