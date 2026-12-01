import { Component } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';

@Component({ selector: 'app-hero', standalone: true, templateUrl: './hero.component.html', styleUrl: './hero.component.scss' })
export class HeroComponent { p = PROFILE; }
