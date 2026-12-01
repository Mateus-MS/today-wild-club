import { Component } from '@angular/core';
import { BrandTitle } from '../../atoms/brand-title/brand-title';
import { Anchor } from '../../atoms/anchor/anchor';
import { Button } from '../../atoms/button/button';

@Component({
	imports: [BrandTitle, Anchor, Button],
	selector: 'app-header',
	styleUrl: './header.scss',
	templateUrl: './header.html',
})
export class Header {}
