import { Component } from '@angular/core';
import { Input } from '../../atoms/input/input';
import { Button } from '../../atoms/button/button';
import { BrandTitle } from '../../atoms/brand-title/brand-title';
import { Anchor } from '../../atoms/anchor/anchor';

@Component({
	imports: [Input, Button, BrandTitle, Anchor],
	selector: 'app-footer',
	styleUrl: './footer.scss',
	templateUrl: './footer.html',
})
export class Footer {}
