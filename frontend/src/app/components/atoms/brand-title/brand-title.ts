import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
	imports: [RouterLink],
	selector: 'app-brand-title',
	styles: `
		a {
			font-family: "brand-serif";
			font-size: var(--font-size, x-large);
			font-weight: 400;
			color: inherit;
		}
	`,
	template: `
		<a 
			routerLink="/"
		>Today Wild Club</a>
	`,
})
export class BrandTitle {
}
