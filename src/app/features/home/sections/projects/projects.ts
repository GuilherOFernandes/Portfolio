import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { type Project, projects } from '../../../../content/projects';
@Component({
  selector: 'app-projects',
  imports: [NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly projects = projects;
  protected readonly galleryProjects = projects.filter((project) => project.cover);
  protected readonly selected = signal<Project | null>(null);

  protected openCover(project: Project, dialog: HTMLDialogElement): void {
    this.selected.set(project);
    dialog.showModal();
  }

  protected step(direction: -1 | 1): void {
    const project = this.selected();
    const count = this.galleryProjects.length;
    if (!project || count < 2) return;

    const index = this.galleryProjects.indexOf(project);
    this.selected.set(this.galleryProjects[(index + direction + count) % count]);
  }
}
