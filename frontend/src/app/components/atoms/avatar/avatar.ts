import { Component, input } from '@angular/core';

@Component({
	imports: [],
	selector: 'app-avatar',
	styles: `
		@use 'colors' as c;

		:host {
			display: block;
		}

		figcaption {
			display: flex;
			gap: .5rem;

			.photo {
				display: grid;
				place-items: center;
				width: 48px;
				height: 48px;
				border-radius: 100%;
				background-color: var(--background-color, c.$red-darker);
				color: c.$pearl;
				font-family: 'brand-serif';
				font-size: 20px;
			}

			.content {
				display: flex;
				flex-direction: column;
				justify-content: center;
				gap: .25rem;

				strong {
					line-height: .9;
				}
			}
		}
	`,
	template: `
		<figcaption>
			<span class="photo">
				{{ username()[0] }}
			</span>
			<span class="content">
				<strong> {{ username() }} </strong>
				<ng-content />
			</span>
		</figcaption>
	`,
})
export class Avatar {
	username = input.required<string>();
}
