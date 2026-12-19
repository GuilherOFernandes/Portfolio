import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  Injector,
  signal,
  viewChild,
} from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { technologies } from '../../../../content/technologies';
import { animateHeight, canAnimate } from '../../../../shared/motion/layout-motion';
@Component({
  selector: 'app-stack',
  imports: [NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './stack.html',
  styleUrl: './stack.scss',
})
export class Stack {
  private readonly injector = inject(Injector);
  private readonly results = viewChild.required<ElementRef<HTMLElement>>('results');
  private readonly grid = viewChild.required<ElementRef<HTMLUListElement>>('grid');
  private resize?: Animation;
  private reveal?: Animation;

  protected readonly categories = ['Todas', ...technologies.map((group) => group.name)];
  protected readonly filter = signal('Todas');
  protected readonly visible = computed(() =>
    technologies
      .filter((group) => this.filter() === 'Todas' || group.name === this.filter())
      .flatMap((group) => group.items),
  );

  constructor() {
    inject(DestroyRef).onDestroy(() => this.cancelAnimations());
  }

  protected select(category: string): void {
    if (this.filter() === category) return;

    const results = this.results().nativeElement;
    const previousHeight = results.getBoundingClientRect().height;
    this.cancelAnimations();
    this.filter.set(category);

    if (canAnimate(results)) {
      afterNextRender(
        () => {
          this.resize = animateHeight(results, previousHeight);
          this.reveal = this.grid().nativeElement.animate(
            [
              { opacity: 0.65, transform: 'translateY(5px)' },
              { opacity: 1, transform: 'none' },
            ],
            { duration: 280, easing: 'ease-out' },
          );
        },
        { injector: this.injector },
      );
    }
  }

  private cancelAnimations(): void {
    this.resize?.cancel();
    this.reveal?.cancel();
  }
}
