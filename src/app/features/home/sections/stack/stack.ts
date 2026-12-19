import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { technologies } from '../../../../content/technologies';
@Component({
  selector: 'app-stack',
  imports: [NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './stack.html',
  styleUrl: './stack.scss',
})
export class Stack {
  protected readonly categories = ['Todas', ...technologies.map((group) => group.name)];
  protected readonly filter = signal('Todas');
  protected readonly visible = computed(() =>
    technologies
      .filter((group) => this.filter() === 'Todas' || group.name === this.filter())
      .flatMap((group) => group.items),
  );
}
