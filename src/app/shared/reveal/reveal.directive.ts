import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';

/** Anima el elemento al entrar en el viewport. Uso: <div appReveal [revealDelay]="100"> */
@Directive({ selector: '[appReveal]', standalone: true })
export class RevealDirective implements OnInit, OnDestroy {
  revealDelay = input(0);
  private el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private io?: IntersectionObserver;

  ngOnInit() {
    const el = this.el;
    el.classList.add('reveal');
    el.style.transitionDelay = `${this.revealDelay()}ms`;
    if (typeof IntersectionObserver === 'undefined') { el.classList.add('reveal--in'); return; }
    this.io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('reveal--in'); this.io?.disconnect(); }
    }, { threshold: 0.15 });
    this.io.observe(el);
  }
  ngOnDestroy() { this.io?.disconnect(); }
}
