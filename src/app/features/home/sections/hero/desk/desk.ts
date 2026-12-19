import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-desk',
  imports: [NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<img
      ngSrc="art/mesa.jpg"
      width="1536"
      height="1024"
      priority
      alt="Mesa em pixel art com dois monitores, um com código e outro com a interface de uma aplicação"
    />
    <a class="code" href="#tecnologias" aria-label="Ver tecnologias"><span>Tecnologias ↓</span></a>
    <a class="preview" href="#projetos" aria-label="Ver projetos"><span>Projetos ↓</span></a>
    <i class="lamp" aria-hidden="true"></i>
    <i class="keys" aria-hidden="true"></i>`,
  styleUrl: './desk.scss',
})
export class Desk {}
