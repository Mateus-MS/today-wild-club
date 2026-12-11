import { Component, input } from '@angular/core';
import { Button } from '../../atoms/button/button';

export type Tag = 'Novo' | 'Últimas unidades' | 'Mais vendido' | 'Edição limitada';

export type ItemCardProps = {
	imageLink: string;
	title: string;
	category?: string;
	price?: string;
}

@Component({
	imports: [Button],
	selector: 'app-item-card',
	styleUrl: './item-card.scss',
	templateUrl: './item-card.html',
})
export class ItemCard {
	tag = input<Tag>();
	includeActions = input<boolean>(true);
	props = input.required<ItemCardProps>();
}
