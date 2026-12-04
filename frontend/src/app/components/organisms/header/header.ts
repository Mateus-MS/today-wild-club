import { AfterViewInit, Component, ElementRef, inject, OnDestroy } from '@angular/core';
import { BrandTitle } from '../../atoms/brand-title/brand-title';
import { Anchor } from '../../atoms/anchor/anchor';
import { Button } from '../../atoms/button/button';

@Component({
	imports: [BrandTitle, Anchor, Button],
	selector: 'app-header',
	styleUrl: './header.scss',
	templateUrl: './header.html',
})
export class Header implements AfterViewInit, OnDestroy {
	private el = inject(ElementRef);
	private observer!: ResizeObserver;

	ngAfterViewInit(): void {
		this.observer = new ResizeObserver((entries) => {
			const target = entries[0].target as HTMLElement;
			const height = target.getBoundingClientRect().height;
			document.documentElement.style.setProperty('--header-total-height', `${height}px`);
		});

		this.observer.observe(this.el.nativeElement);
	}

	ngOnDestroy(): void {
		this.observer?.disconnect();
	}
}
