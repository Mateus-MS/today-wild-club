import { Component } from '@angular/core';
import { Button } from '../../components/atoms/button/button';
import { Anchor } from '../../components/atoms/anchor/anchor';
import { ItemCard } from '../../components/organisms/item-card/item-card';

@Component({
	imports: [Button, Anchor, ItemCard],
	selector: 'app-home',
	styleUrl: './home.scss',
	templateUrl: './home.html',
})
export class Home {}
