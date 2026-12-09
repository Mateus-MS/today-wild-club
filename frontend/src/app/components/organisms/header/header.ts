import { AfterViewInit, Component, computed, ElementRef, inject, OnDestroy } from '@angular/core';
import { BrandTitle } from '../../atoms/brand-title/brand-title';
import { Anchor } from '../../atoms/anchor/anchor';
import { Button } from '../../atoms/button/button';
import { Drawer } from '../drawer/drawer';
import { MenuDrawer } from './parts/menu-drawer/menu-drawer';
import { SearchDrawer } from './parts/search-drawer/search-drawer';
import { ThemeToggler } from './parts/theme-toggler/theme-toggler';
import { LanguageSwitcher } from './parts/language-switcher/language-switcher';
import { LocaleService } from '../../../core/i18n/locale.service';
import { HEADER_COPY } from './header.copy';

@Component({
	imports: [BrandTitle, Anchor, Button, Drawer, SearchDrawer, MenuDrawer, ThemeToggler, LanguageSwitcher],
	selector: 'app-header',
	styleUrl: './header.scss',
	templateUrl: './header.html',
})
export class Header implements AfterViewInit, OnDestroy {
	private el = inject(ElementRef);
	private observer!: ResizeObserver;

	readonly i18n = inject(LocaleService);
    readonly copy = computed(() => HEADER_COPY[this.i18n.locale()]);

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
