import { Component, inject, OnDestroy, output, signal, Signal } from '@angular/core';
import { ScrollLockService } from '../../../services/scrollLockService.service';

@Component({
	imports: [],
	selector: 'app-drawer',
	host: {
		'[attr.data-open]': 'opened()',
	},
	styles: `
		:host {
			width: 100dvw;
			height: calc(100dvh - var(--header-total-height));
			position: absolute;
			top: var(--header-total-height);
			overflow: hidden;
			z-index: 98;

			visibility: hidden;
			pointer-events: none;
			transition: visibility 0.25s ease;
		
			&[data-open="true"] {
				visibility: visible;
				pointer-events: auto;

				.dropshadow {
					opacity: 1;
				}
			}
		}

		aside {
			width: 100%;
			height: 100%;
			position: relative;

			.dropshadow {
				position: absolute;
				inset: 0;
				width: 100%;
				height: 100%;
				opacity: 0;
				background-color: rgba(0, 0, 0, 0.445);
				transition: opacity 0.25s ease;
				backdrop-filter: blur(1px);
			}
		}
	`,
	template: `
		<aside>
			<div class="dropshadow" (click)="close()"></div>
			<ng-content />
		</aside>
	`,
})
export class Drawer implements OnDestroy {
	private scrollLock = inject(ScrollLockService);

	protected opened = signal<boolean>(false);
	readonly closed = output<void>();

	open() {
		this.opened.set(true);
		this.scrollLock.lock();
	}

	close(): void {
		if (!this.opened()) return;
		this.opened.set(false);
		this.scrollLock.unlock();
		this.closed.emit();
	}

	toggle() {
		this.opened.set(!this.opened());

		if(this.opened()) {
			this.scrollLock.lock();
		} else {
			this.scrollLock.unlock();
		}
	}

	ngOnDestroy(): void {
		if (this.opened()) {
			this.scrollLock.unlock();
		}
	}
}
