import { Component } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { TechnologiesComponent } from './components/technologies/technologies.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, HeroComponent, AboutComponent, ExperienceComponent, TechnologiesComponent, ProjectsComponent, ContactComponent, FooterComponent],
  template: `
    <a class="sr-only" href="#sobre-mi">Saltar al contenido</a>
    <app-navbar />
    <main>
      <app-hero /><app-about /><app-experience /><app-technologies /><app-projects /><app-contact />
    </main>
    <app-footer />`,
})
export class AppComponent {}
