import { Component } from '@angular/core';
import { Input } from '../../atoms/input/input';
import { Button } from '../../atoms/button/button';

@Component({
	imports: [Input, Button],
	selector: 'app-footer',
	styleUrl: './footer.scss',
	templateUrl: './footer.html',
})
export class Footer {}
