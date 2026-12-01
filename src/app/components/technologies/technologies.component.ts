import { Component } from '@angular/core';
import { TECH_GROUPS } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal/reveal.directive';

@Component({ selector: 'app-technologies', standalone: true, imports: [RevealDirective], templateUrl: './technologies.component.html', styleUrl: './technologies.component.scss' })
export class TechnologiesComponent { groups = TECH_GROUPS; }
