import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
	imports: [RouterLink],
	selector: 'app-brand-title',
	styles: `
		@use 'colors' as c;

		a {
			font-family: "brand-serif";
			color: c.$ink;
			font-size: x-large;
			font-weight: 400;
		}
	`,
	template: `
		<a routerLink="/">Today Wild Club</a>
	`,
})
export class BrandTitle {}
