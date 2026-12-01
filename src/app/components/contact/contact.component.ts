import { Component } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal/reveal.directive';

@Component({ selector: 'app-contact', standalone: true, imports: [RevealDirective], templateUrl: './contact.component.html', styleUrl: './contact.component.scss' })
export class ContactComponent { p = PROFILE; }
