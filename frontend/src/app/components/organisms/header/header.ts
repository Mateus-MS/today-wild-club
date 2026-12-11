import { AfterViewInit, Component, computed, ElementRef, inject, OnDestroy, signal, viewChild } from '@angular/core';
import { BrandTitle } from '../../atoms/brand-title/brand-title';
import { Anchor } from '../../atoms/anchor/anchor';
import { Button } from '../../atoms/button/button';
import { MenuDrawer } from './parts/menu-drawer/menu-drawer';
import { SearchDrawer } from './parts/search-drawer/search-drawer';
import { ThemeToggler } from './parts/theme-toggler/theme-toggler';
import { LanguageSwitcher } from './parts/language-switcher/language-switcher';
import { LocaleService } from '../../../core/i18n/locale.service';
import { HEADER_COPY } from './header.copy';
import { Drawer } from '../../atoms/drawer/drawer';

type DrawerName = 'menu' | 'search';
type DrawerRef = { open(): void; close(): void };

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

	private menuDrawer = viewChild.required<MenuDrawer>('menuDrawer');
	private searchDrawer = viewChild.required<SearchDrawer>('searchDrawer');

	private readonly drawers: Record<DrawerName, () => DrawerRef> = {
		menu: this.menuDrawer,
		search: this.searchDrawer,
	};

	readonly activeDrawer = signal<DrawerName | null>(null);

	toggleDrawer(name: DrawerName): void {
		this.showDrawer(this.activeDrawer() === name ? null : name);
	}

	openDrawer(name: DrawerName): void {
		this.showDrawer(name);
	}

	onDrawerClosed(name: DrawerName): void {
		if (this.activeDrawer() === name) this.activeDrawer.set(null);
	}

	private showDrawer(active: DrawerName | null): void {
		this.activeDrawer.set(active);

		for (const [name, drawer] of Object.entries(this.drawers) as [DrawerName, () => DrawerRef][]) {
			name === active ? drawer().open() : drawer().close();
		}
	}
}
