import { Component } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';

@Component({ selector: 'app-footer', standalone: true, templateUrl: './footer.component.html', styleUrl: './footer.component.scss' })
export class FooterComponent { p = PROFILE; year = new Date().getFullYear(); }
