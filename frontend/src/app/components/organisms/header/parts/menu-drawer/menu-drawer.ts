import { Component, computed, inject, viewChild } from '@angular/core';
import { Drawer } from '../../../../atoms/drawer/drawer';
import { Anchor } from '../../../../atoms/anchor/anchor';
import { Button } from '../../../../atoms/button/button';
import { LocaleService } from '../../../../../core/i18n/locale.service';
import { MENU_DRAWER_COPY } from './menu-drawer.copy';
import { ThemeToggler } from '../theme-toggler/theme-toggler';
import { ThemeService } from '../../../../../core/theme/theme.service';
import { LanguageSwitcher } from '../language-switcher/language-switcher';

@Component({
	imports: [Drawer, Anchor, Button, ThemeToggler, LanguageSwitcher],
	selector: 'app-menu-drawer',
	styles: `
		@use 'colors' as c;
        @use 'utilities/theme' as theme;
        @use 'utilities/visibility' as v;

        :host {
            @include v.hide-on-desktop();
        }

		.content {
			position: absolute;
			top: 0;
			left: 0;
            min-width: 75%;
            max-width: 100%;
			height: 100%;
			background-color: var(--bg-background);
			transform: translateX(-100%);
			transition: 
                transform .3s ease, 
                background-color var(--theme-transition);

            display: flex;
            flex-direction: column;
            gap: 1rem;
            padding: 2rem 1.5rem;

			app-drawer[data-open="true"] & {
				transform: translateX(0);
			}
		}

        .links-holder {
            display: flex;
            flex-direction: column;
            gap: 1rem;
            color: var(--text-primary);
        }

        .authenticate_actions{
            display: flex;
            gap: .5rem;
            justify-content: space-between;

            app-button {
                font-size: .9rem;
            }
        }

        .actions-holder {
            margin-top: auto;
            display: flex;
            flex-direction: column;
            gap: .5rem;
        
            .switcher {
                display: flex;
                align-items: center;
                gap: .25rem;

                color: var(--text-primary);
                transition: color var(--theme-transition);

                svg {
                    width: 20px;
                    height: 20px;
                }

                span {
                    display: block;
                    margin-right: .5rem;
                    font-family: 'brand-sans-serif';
                    font-size: .9rem;
                }
                
                app-language-switcher, app-theme-toggler {
                    font-family: 'brand-sans-serif';
                    font-size: .85rem;
                    font-weight: bold;
                    margin-left: auto;
                }
            }
        }
	`,
	template: `
		<app-drawer>
			<div class="content">
				<ul class="links-holder">
                    <li><app-anchor [label]="copy().shopLabel" redirectTo="shop" style="--text-color: var(--text-primary);" /></li>
                    <li><app-anchor [label]="copy().necklacesLabel" redirectTo="shop" style="--text-color: var(--text-primary);" /></li>
                    <li><app-anchor [label]="copy().ringsLabel" redirectTo="shop" style="--text-color: var(--text-primary);" /></li>
                </ul>

                <div class="actions-holder">
                    <div class="switcher">
                        <svg aria-hidden="true" focusable="false" width="20" height="20">
                            <use href="svgs/icons.svg#icon-lang"></use>
                        </svg>
                        <span>{{ copy().languageLabel }}</span>

                        <app-language-switcher variant="toggler" />
                    </div>
                    
                    
                    <div class="switcher">
                        @if(themeService.isDark()){
                            <svg aria-hidden="true" focusable="false" width="20" height="20">
                                <use href="svgs/icons.svg#icon-moon"></use>
                            </svg>
                            <span>{{ copy().darkModeLabel }}</span>
                        } @else {
                            <svg aria-hidden="true" focusable="false" width="20" height="20">
                                <use href="svgs/icons.svg#icon-sun"></use>
                            </svg>
                            <span>{{ copy().lightModeLabel }}</span>
                        }

                        <app-theme-toggler variant="toggler" />
                    </div>
                </div>

                <hr>

                <div class="authenticate_actions">
                    <app-button variant="thin">
                        <span>{{ copy().signInLabel }}</span>
                    </app-button>
                    <app-button variant="heavy">
                        <span>{{ copy().signUpLabel }}</span>
                    </app-button>
                </div>
			</div>
		</app-drawer>
	`,
})
export class MenuDrawer  {
    readonly i18n = inject(LocaleService);
    readonly copy = computed(() => MENU_DRAWER_COPY[this.i18n.locale()]);

    readonly themeService = inject(ThemeService);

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
