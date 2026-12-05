import { Component, computed, input } from '@angular/core';

@Component({
	selector: 'app-rating',
	styles: `
		:host {
			display: inline-block;
		}
		
		.stars {
			--size: 1.25rem;
			--gap: .25rem;

			display: inline-flex;
			align-items: center;
			gap: var(--gap);
				
			span {
				display: block;
  				width: var(--size);
  				height: var(--size);

				--local-fill: clamp(0%, calc((var(--rating) - var(--i)) * 100%), 100%);

				-webkit-mask: url("/svgs/icons/star.svg") center / contain no-repeat;
				mask: url("/svgs/icons/star.svg") center / contain no-repeat;
					
				background: linear-gradient(
					to right,
					var(--star-color, #b8832a) var(--local-fill),
					var(--empty-color, #625660) var(--local-fill)
				);
			}
		}
	`,
	template: `
		<div 
			class="stars"
			[style.--rating] = "rating()"
		>
			@for(index of indexes(); track index){
				<span [style.--i]="index" ></span>
			}
		</div>
	`,
})
export class RatingComponent {
	readonly maxRating = input<number>(5);
	readonly rating = input.required<number>();

	readonly indexes = computed(() => {
		return Array.from(
			{ length: Math.max(0, this.maxRating()) }, 
			(_, i) => i
		);
	});
}
