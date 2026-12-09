import { DOCUMENT } from '@angular/common';
import { inject, Injectable, OnDestroy } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ScrollLockService implements OnDestroy {
	private document = inject(DOCUMENT);
	private lockCount = 0;

	lock(): void {
		this.lockCount++;

		if (this.lockCount > 1) {
			return;
		}

		this.document.documentElement.classList.add('no-scroll');
	}

	unlock(): void {
		if (this.lockCount === 0) {
			return;
		}

		this.lockCount--;

		if (this.lockCount === 0) {
			this.forceUnlock();
		}
	}

	forceUnlock(): void {
		this.lockCount = 0;

		this.document.documentElement.classList.remove('no-scroll');
	}

	ngOnDestroy(): void {
		this.forceUnlock();
	}
}