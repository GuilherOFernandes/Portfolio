import { ChangeDetectionStrategy, Component, signal, computed } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { projects } from '../../../../content/projects';
@Component({
  selector: 'app-projects',
  imports: [NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly projects = projects;
  protected readonly index = signal(0);
  protected readonly selected = computed(() => projects[this.index()]);
  protected step(direction: number) {
    this.index.update((i) => (i + direction + projects.length) % projects.length);
  }
}
