import { Component, inject } from '@angular/core';
import { Button } from '../../components/atoms/button/button';
import { Anchor } from '../../components/atoms/anchor/anchor';
import { ItemCard } from '../../components/organisms/item-card/item-card';
import { RatingComponent } from '../../components/atoms/rating/rating.component';
import { Avatar } from '../../components/atoms/avatar/avatar';
import { ThemeService } from '../../core/theme/theme.service';

@Component({
	imports: [Button, Anchor, ItemCard, RatingComponent, Avatar],
	selector: 'app-home',
	styleUrls: [
		'./scss/main.scss', 
		'./scss/hero.scss', 
		'./scss/highlights.scss',
		'./scss/proof.scss',
		'./scss/manifesto.scss',
		'./scss/promise.scss',
		'./scss/card.scss',
	],
	templateUrl: './home.html',
})
export class Home {
	readonly themeService = inject(ThemeService);
}
