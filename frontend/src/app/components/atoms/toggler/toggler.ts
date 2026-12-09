import { Component, contentChild, effect, ElementRef, inject, input, model, OnDestroy, signal, TemplateRef, viewChildren } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

export interface TogglerOption<T> {
	value: T;
}

interface OptionContext<O> {
	$implicit: O;
	selected: boolean;
}

@Component({
	imports: [NgTemplateOutlet],
	selector: 'app-toggler',
    host: {
        '[style.--thumb-x.px]': 'thumbX()',
		'[style.--thumb-width.px]': 'thumbWidth()',
    },
	styles: `
		@use 'colors' as c;
		@use 'utilities/theme' as theme;

		:host {
            --thumb-x: 0px;
			--thumb-width: 0px;

            display: inline-flex;
            align-items: center;

            background-color: white;
            border-radius: 100px;
            padding: 3px;
            border: 1px solid c.$silver;

            position: relative;

            box-sizing: border-box;

            transition: border-color var(--theme-transition);

            @include theme.on-dark-mode {
                background-color: c.$field;
			}
        }

        .thumb {    
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            left: var(--thumb-x);
            width: var(--thumb-width);
            height: 80%;

            display: block;
            background-color: c.$red;
            z-index: 0;
            border-radius: 100px;

			transition:
				left 300ms cubic-bezier(0.22, 1, 0.36, 1),
				width 300ms cubic-bezier(0.22, 1, 0.36, 1),
				opacity 150ms ease,
				background-color 200ms ease;
        }

        .option {
			appearance: none;
			background: none;
			border: 0;
			font: inherit;

			display: grid;
			place-items: center;
			padding: 0.25rem 0.7rem;
			cursor: pointer;
			z-index: 1;
			color: var(--text-primary);
			transition: color var(--theme-transition);

			@include theme.on-dark-mode {
				color: c.$pearl;
			}

			&.selected {
				color: c.$pearl;
			}
		}
	`,
	template: `
        <span class="thumb" aria-hidden="true"></span>

		@for (opt of options(); track opt.value) {
			<button
				#optionEl
				type="button"
				class="option"
				[class.selected]="opt.value === value()"
				(click)="value.set(opt.value)"
			>
				@if (optionTemplate(); as tpl) {
					<ng-container
						*ngTemplateOutlet="tpl; context: { $implicit: opt, selected: opt.value === value() }"
					/>
				}
			</button>
		}
	`,
})
export class Toggler<T = unknown, O extends TogglerOption<T> = TogglerOption<T>> implements OnDestroy {
    private readonly hostRef = inject<ElementRef<HTMLElement>>(ElementRef);
	private readonly resizeObserver = new ResizeObserver(() => this.syncThumb());

	readonly value = model.required<T>();
	readonly options = input.required<O[]>();

	readonly optionTemplate = contentChild<TemplateRef<OptionContext<O>>>('optionTemplate');
	private readonly optionEls = viewChildren<ElementRef<HTMLElement>>('optionEl');

	readonly thumbX = signal(0);
	readonly thumbWidth = signal(0);

	constructor() {
		effect(() => {
			this.value();
			const els = this.optionEls();

			this.resizeObserver.disconnect();
			this.resizeObserver.observe(this.hostRef.nativeElement);
			els.forEach((el) => this.resizeObserver.observe(el.nativeElement));

			this.syncThumb();
		});
	}

	ngOnDestroy(): void {
		this.resizeObserver.disconnect();
	}

	private syncThumb(): void {
		const index = this.options().findIndex((o) => o.value === this.value());
		const optionEl = this.optionEls()[index]?.nativeElement;
		if (!optionEl) return;

		const hostEl = this.hostRef.nativeElement;
		const hostRect = hostEl.getBoundingClientRect();
		const optionRect = optionEl.getBoundingClientRect();

		this.thumbX.set(Math.max(0, optionRect.left - hostRect.left - hostEl.clientLeft));
		this.thumbWidth.set(Math.max(0, optionRect.width));
	}
}
