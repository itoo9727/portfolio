import { Component } from '@angular/core';
import { EXPERIENCE, REFERENCE } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal/reveal.directive';

@Component({ selector: 'app-experience', standalone: true, imports: [RevealDirective], templateUrl: './experience.component.html', styleUrl: './experience.component.scss' })
export class ExperienceComponent { e = EXPERIENCE; ref = REFERENCE; }
