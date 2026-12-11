import { Component, computed, contentChild, effect, ElementRef, inject, input, model, signal, TemplateRef } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

export interface DropdownOption<T> {
	value: T;
}

interface OptionContext<O> {
	$implicit: O;
	selected: boolean;
}

interface SelectedContext<O> {
	$implicit: O | undefined;
}

@Component({
	imports: [NgTemplateOutlet],
	selector: 'app-dropdown',
	host: {
		"[class.opened]": "open()"
	},
	styles: `
		:host {
			display: block;
			color: var(--text-primary);
			position: relative;
			height: 100%;
			width: max-content;

			&.opened {
				.trigger {
					background-color: var(--bg-subtle);
				}
				
				.chevron {
					transform: rotate(180deg);
				}

				.dropdown {
					transform: translateY(0px);
					opacity: 1;
					pointer-events: auto;
					visibility: visible;
				}
			}
		}

		.trigger {
			color: inherit;
			border: 1px solid var(--border-color);

			display: flex;
			align-items: center;
			gap: .5rem;
			padding: .5rem 1rem;
			border-radius: 100px;

			height: 100%;

			cursor: pointer;

			transition: 
				background-color var(--theme-transition),
				border var(--theme-transition),
				color var(--theme-transition);

			&:hover {
				background-color: var(--bg-subtle);
			}
		}

		.chevron {
			flex-shrink: 0;
			color: inherit;
			transition: 
				transform .250s ease,
				color var(--theme-transition);
		}

		.dropdown {
			display: flex;
			gap: .5rem;

			flex-direction: column;
			position: absolute;
			top: calc(100% + .5rem);
			left: 0px;
			border-radius: 1rem;

			padding: .5rem;

			background-color: var(--bg-background);
			border: 1px solid var(--border-color);

			transform: translateY(-20px);
			opacity: 0;
			pointer-events: none;
			visibility: hidden;

			transition: 
				opacity 200ms ease-out,
				transform 200ms ease-out,
				visibility 100ms ease-out,
				background-color var(--theme-transition),
				border var(--theme-transition);

			& * {
				cursor: pointer;
			}
		}

		.option{
			width: 100%;
		}
	`,
	template: `
		<button class="trigger" (click)="toggle()">
			@if (selectedTemplate(); as tpl) {
				<ng-container
					*ngTemplateOutlet="tpl; context: { $implicit: selectedOption() }"
				/>
			}

			<svg class="chevron" aria-hidden="true" focusable="false" width="20" height="20">
				<use href="svgs/icons.svg#icon-chevron"></use>
			</svg>
		</button>

		<ul class="dropdown">
			@for (opt of options(); track opt.value) {
				<li>
					<button class="option" (click)="choose(opt)">
						@if (optionTemplate(); as tpl) {
							<ng-container 
								*ngTemplateOutlet="tpl; context: {$implicit: opt, selected: opt.value === value()}"
							/>
						}
					</button>
				</li>
			}
		</ul>
	`,
})
export class Dropdown<T = unknown, O extends DropdownOption<T> = DropdownOption<T>> {
	readonly options = input.required<O[]>();
	readonly value = model.required<T>();
	readonly open = signal(false);

	
	readonly selectedTemplate = contentChild<TemplateRef<SelectedContext<O>>>('selectedTemplate')
	readonly selectedOption = computed(() =>
		this.options().find((o) => o.value === this.value()),
	);

	readonly optionTemplate = contentChild<TemplateRef<OptionContext<O>>>('optionTemplate')
	private readonly hostRef = inject<ElementRef<HTMLElement>>(ElementRef);

	constructor() {
		effect((onCleanup) => {
			if (!this.open()) return;

			const handler = (event: MouseEvent) => {
				if (!this.hostRef.nativeElement.contains(event.target as Node)) {
					this.open.set(false);
				}
			};

			document.addEventListener('click', handler);
			onCleanup(() => document.removeEventListener('click', handler));
		});
	}

	toggle() {
		this.open.update((o) => !o);
	}

	choose(opt: O) {
		this.value.set(opt.value);
		this.open.set(false);
	}
}
