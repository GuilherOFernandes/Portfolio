import { NgOptimizedImage } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  signal,
  afterNextRender,
  inject,
  DOCUMENT,
} from '@angular/core';
@Component({
  selector: 'app-header',
  imports: [NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.html',
  styleUrl: './header.scss',
  host: { '(window:scroll)': 'updateActive()' },
})
export class Header {
  private readonly document = inject(DOCUMENT);
  protected readonly links = [
    ['inicio', 'Início'],
    ['processo', 'Processo'],
    ['projetos', 'Projetos'],
    ['experiencias', 'Experiências'],
    ['tecnologias', 'Tecnologias'],
    ['formacao', 'Formação'],
    ['contato', 'Contato'],
  ] as const;
  protected readonly opened = signal(false);
  protected readonly active = signal<string>('inicio');
  constructor() {
    afterNextRender(() => this.updateActive());
  }
  protected closeOutside(event: FocusEvent, bar: HTMLElement) {
    if (event.relatedTarget instanceof Node && !bar.contains(event.relatedTarget))
      this.opened.set(false);
  }
  protected updateActive() {
    const root = this.document.documentElement;
    const end = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
    let id: string = 'inicio';
    for (const [key] of this.links) {
      const target = this.document.getElementById(key);
      if (target && target.getBoundingClientRect().top <= window.innerHeight * 0.32) id = key;
    }
    const requested = window.location.hash.slice(1);
    const course = this.document.getElementById('formacao');
    const atCourse = requested === 'formacao' && course && course.getBoundingClientRect().top >= 0;
    this.active.set(end ? (atCourse ? 'formacao' : 'contato') : id);
  }
}
