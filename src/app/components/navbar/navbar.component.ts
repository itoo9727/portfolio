import { Component, HostListener, signal } from '@angular/core';
import { NAV_LINKS, PROFILE } from '../../data/portfolio.data';

@Component({ selector: 'app-navbar', standalone: true, templateUrl: './navbar.component.html', styleUrl: './navbar.component.scss' })
export class NavbarComponent {
  links = NAV_LINKS;
  initials = PROFILE.initials;
  open = signal(false);
  scrolled = signal(false);
  @HostListener('window:scroll') onScroll() { this.scrolled.set(window.scrollY > 20); }
  @HostListener('document:keydown.escape') onEsc() { this.open.set(false); }
  toggle() { this.open.update(v => !v); }
  close() { this.open.set(false); }
}
