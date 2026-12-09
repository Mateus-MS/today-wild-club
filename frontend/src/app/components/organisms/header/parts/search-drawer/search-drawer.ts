import { Component, viewChild } from '@angular/core';
import { Drawer } from '../../../drawer/drawer';

@Component({
	imports: [Drawer],
	selector: 'app-search-drawer',
	styles: `
		@use 'colors' as c;

		.search-content {
			position: absolute;
			top: 0;
			left: 0;
			width: 100%;
			height: 20%;
			background-color: c.$pearl;
			transform: translateY(-100%);
			transition: transform 0.25s ease;

			app-drawer[data-open="true"] & {
				transform: translateY(0);
			}
		}
	`,
	template: `
		<app-drawer>
			<ul class="search-content">
				
			</ul>
		</app-drawer>
	`,
})
export class SearchDrawer  {
	private drawer = viewChild.required(Drawer);

	open(): void {
		this.drawer().open();
	}

	close(): void {
		this.drawer().close();
	}

	toggle(): void {
		this.drawer().toggle();
	}
}
