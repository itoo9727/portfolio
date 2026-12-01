import { Component } from '@angular/core';
import { PROJECTS } from '../../data/portfolio.data';
import { ProjectCardComponent } from '../project-card/project-card.component';
import { RevealDirective } from '../../shared/reveal/reveal.directive';

@Component({ selector: 'app-projects', standalone: true, imports: [ProjectCardComponent, RevealDirective], templateUrl: './projects.component.html', styleUrl: './projects.component.scss' })
export class ProjectsComponent { projects = PROJECTS; }
