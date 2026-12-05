import { Component, input } from '@angular/core';
import { Button } from '../../atoms/button/button';

export type Tag = 'Novo' | 'Últimas unidades' | 'Mais vendido' | 'Edição limitada';

@Component({
	imports: [Button],
	selector: 'app-item-card',
	styleUrl: './item-card.scss',
	templateUrl: './item-card.html',
})
export class ItemCard {
	tag = input<Tag>();
}
