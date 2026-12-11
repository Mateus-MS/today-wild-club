import { Component, output, viewChild } from '@angular/core';
import { Button } from '../../../../atoms/button/button';
import { ItemCard } from '../../../item-card/item-card';
import { Drawer } from '../../../../atoms/drawer/drawer';

@Component({
	imports: [Drawer, Button, ItemCard],
	selector: 'app-search-drawer',
	styles: `
		@use 'colors' as c;
		@use 'utilities/breakpoints' as b;
		@use 'utilities/visibility' as v;

		.search-content {
			position: absolute;
			top: 0;
			left: 0;
			width: 100%;
			max-height: calc(100dvh - var(--header-total-height));
			overflow-y: auto;
			overscroll-behavior: contain;
			-webkit-overflow-scrolling: touch;
			transform: translateY(-100%);
			transition: 
				transform var(--theme-transition);

			app-drawer[data-open="true"] & {
				transform: translateY(0);
			}
		}

		.search-wrapper{
			width: 100%;
			padding: 1rem var(--gut);

			display: flex;
			align-items: center;
			gap: 1rem;
			height: fit-content;
			position: sticky;
			top: 0px;
			z-index: 2;
			background-color: var(--bg-background);
			border-bottom: 1px solid var(--border-color);

			transition: 
				border-color var(--theme-transition),
				background-color var(--theme-transition);
		}

		.search-bar{
			width: 100%;
			height: 100%;
			display: flex;
			align-items: stretch;
			border-radius: 999px;
			padding: .5rem;
			min-width: 0;
			background-color: var(--bg-surface);

			border: 1px solid var(--border-color);

			transition: 
				border var(--theme-transition),
				background-color var(--theme-transition);

			&:focus-within {
				border-color: var(--text-primary);
				transition: border var(--theme-transition);
			}

			> svg {
				align-self: center;
				flex: none;
				margin: 0px .5rem;
				color: var(--text-primary);
			}

			input {
				font-size: 1.1rem;
				flex: 1;
				min-width: 0;
				background-color: transparent;
				border: none;
				outline: none;
				text-overflow: ellipsis;
			}

			app-button {
				margin-left: auto;
			}
		}

		.search-close {
			color: var(--text-primary);

			svg {
				@include v.hide-on-mobile();
			}
		}

		.search-button-content{
			display: flex;
			align-items: center;
			gap: .5rem;

			span {
				@include v.hide-on-mobile();
			}
		}

		.suggestions-wrapper {
			display: grid;
			gap: 1rem;
			padding: 1rem var(--gut);
			grid-template-columns: minmax(0, 1fr);
			background-color: var(--bg-background);
			grid-template-areas:
				"recents"
				"trendings"
				"featureds";

			transition: background-color var(--theme-transition);

			@include b.on-desktop {
				grid-template-columns: 1fr 1fr;
				grid-template-rows: auto 1fr;
				padding: 2rem var(--gut);
				gap: 2rem;

				grid-template-areas: 
					"recents featureds"
					"trendings featureds";
			}
		}

		.suggestions-holder {
			min-width: 0;

			.suggestions-header {
				display: flex;
				justify-content: space-between;
				margin-bottom: .5rem;
				
				h4 {
					color: var(--text-primary);
					transition: color var(--theme-transition);
					font-family: "brand-sans-serif";
					font-weight: bolder;
				}
			}
		}

		.suggestions-container {
			display: flex;
			gap: .5rem;
			flex-wrap: wrap;
		}

		.suggestion-content {
			display: flex;
			gap: .5rem;
			align-items: center;
		}

		.recents {
			grid-area: recents;
		}

		.recents-clean {
			color: c.$red;
		}
		
		.trendings {
			grid-area: trendings;
		}
		
		.featureds {
			grid-area: featureds;
		}

		.featureds-container {
			display: flex;
			gap: .5rem;
			min-height: 0;

			overflow-x: auto;
			scroll-snap-type: x mandatory;
			overscroll-behavior-x: contain;
			-webkit-overflow-scrolling: touch;
			scrollbar-width: none;

			margin: 0 calc(var(--gut) * -1);
			padding: 0 var(--gut);
			scroll-padding: 0 var(--gut);

			&::-webkit-scrollbar {
				display: none;
			}

			app-item-card {
				flex: 0 0 calc(50% - .25rem);
				scroll-snap-align: start;
			}

			@include b.on-desktop {
				display: grid;
				grid-template-columns: repeat(4, 1fr);
				overflow: visible;
				scroll-snap-type: none;
				margin: 0;
				padding: 0;

				app-item-card {
					flex: initial;
				}
			}
		}
	`,
	template: `
		<app-drawer (closed)="closed.emit()">
			<div class="search-content">
				<div class="search-wrapper">
					<div class="search-bar">
						<svg aria-hidden="true" focusable="false" width="20" height="20">
							<use href="svgs/icons.svg#icon-search"></use>
						</svg>
						<input placeholder="Buscar peças, colares, anéis..." />
						<app-button variant="heavy">
							<div class="search-button-content">
								<span>Buscar</span>
								<svg aria-hidden="true" focusable="false" width="20" height="20">
									<use href="svgs/icons.svg#icon-arrow"></use>
								</svg>
							</div>
						</app-button>
					</div>
					<app-button class="search-close" variant="text" (click)="close()">
						<span>Fechar</span>
						<svg aria-hidden="true" focusable="false" width="15" height="15">
							<use href="svgs/icons.svg#icon-close"></use>
						</svg>
					</app-button>
				</div>

				<div class="suggestions-wrapper">
					<div class="suggestions-holder recents">
						<div class="suggestions-header">
							<h4>Buscas recentes</h4>
							<app-button class="recents-clean" variant="text">
								<span>Limpar</span>
								<svg aria-hidden="true" focusable="false" width="15" height="15">
									<use href="svgs/icons.svg#icon-close"></use>
								</svg>
							</app-button>
						</div>
						<div class="suggestions-container">
							@for(search of recentSearchs; track search) {
								<app-button variant="thin" style="--background-color: var(--bg-background);">
									<div class="suggestion-content">
										<span>
											{{ search }}
										</span>
										<svg aria-hidden="true" focusable="false" width="15" height="15">
											<use href="svgs/icons.svg#icon-close"></use>
										</svg>
									</div>
								</app-button>
							}
						</div>
					</div>
					<div class="suggestions-holder trendings">
						<div class="suggestions-header">
							<h4>Em alta</h4>
						</div>
						<div class="suggestions-container">
							@for(search of trendingSearchs; track search) {
								<app-button variant="thin" style="--background-color: var(--bg-background);">
									<div class="suggestion-content">
										<svg aria-hidden="true" focusable="false" width="15" height="15" style="color: var(--color-red);">
											<use href="svgs/icons.svg#icon-trending"></use>
										</svg>
										<span>
											{{ search }}
										</span>
									</div>
								</app-button>
							}
						</div>
					</div>
					<div class="suggestions-holder featureds">
						<div class="suggestions-header">
							<h4>Em destaque</h4>
						</div>

						<div class="featureds-container">
							<app-item-card 
								[includeActions]="false" 
								[props]='{
									imageLink: "imgs/necklace-1.jpg",
									title: "Gargantilha herança",
								}'
							/>
							<app-item-card 
								[includeActions]="false" 
								[props]='{
									imageLink: "imgs/necklace-1.jpg",
									title: "Gargantilha herança",
								}'
							/>
							<app-item-card 
								[includeActions]="false" 
								[props]='{
									imageLink: "imgs/necklace-1.jpg",
									title: "Gargantilha herança",
								}'
							/>
							<app-item-card 
								[includeActions]="false" 
								[props]='{
									imageLink: "imgs/necklace-1.jpg",
									title: "Gargantilha herança",
								}'
							/>
						</div>
					</div>
				</div>
			</div>
		</app-drawer>
	`,
})
export class SearchDrawer {
	private drawer = viewChild.required(Drawer);
	readonly closed = output<void>();

	recentSearchs: string[] = ["Pérolas", "Anel"];
	trendingSearchs: string[] = ["Pérolas", "Anéis", "Brincos", "Gargantilhas"];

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
