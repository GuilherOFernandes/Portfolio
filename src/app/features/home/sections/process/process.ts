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
  viewChildren,
} from '@angular/core';
import {
  animateCollapse,
  animateHeight,
  canAnimate,
} from '../../../../shared/motion/layout-motion';
import { processSteps } from './process-steps';

@Component({
  selector: 'app-development-process',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './process.html',
  styleUrl: './process.scss',
  host: { '[class.restarting]': 'restarting()' },
})
export class DevelopmentProcess {
  private readonly injector = inject(Injector);
  private readonly destroyRef = inject(DestroyRef);
  private readonly timeline = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly focusTarget = viewChild.required<ElementRef<HTMLElement>>('focusTarget');
  private readonly rows = viewChildren<ElementRef<HTMLElement>>('row');
  private expansion?: Animation;

  protected readonly restarting = signal(false);
  protected readonly lastIndex = processSteps.length - 1;
  protected readonly activeIndex = signal(0);
  protected readonly visibleSteps = computed(() => processSteps.slice(0, this.activeIndex() + 1));
  protected readonly atLastStep = computed(() => this.activeIndex() === this.lastIndex);

  constructor() {
    this.destroyRef.onDestroy(() => this.expansion?.cancel());
  }

  protected advance(index: number): void {
    if (index !== this.activeIndex() || this.atLastStep()) return;

    const previousHeight = this.timeline.getBoundingClientRect().height;
    this.expansion?.cancel();
    this.activeIndex.set(index + 1);
    this.focusStep(previousHeight);
  }

  protected async restart(): Promise<void> {
    if (this.restarting()) return;

    this.expansion?.cancel();
    const [first, ...remaining] = this.rows().map(({ nativeElement }) => nativeElement);
    if (canAnimate(first)) {
      this.restarting.set(true);
      first.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

      const animations = remaining.map(animateCollapse);
      const removeCleanup = this.destroyRef.onDestroy(() => {
        animations.forEach((animation) => animation.cancel());
      });
      await Promise.allSettled(animations.map((animation) => animation.finished));
      if (this.destroyRef.destroyed) return;
      removeCleanup();
    }

    this.activeIndex.set(0);
    this.restarting.set(false);
    this.focusStep();
  }

  private focusStep(previousHeight?: number): void {
    afterNextRender(
      () => {
        const target = this.focusTarget().nativeElement;
        target.focus({ preventScroll: true });

        this.expansion =
          previousHeight === undefined ? undefined : animateHeight(this.timeline, previousHeight);
        if (!this.expansion) {
          target.scrollIntoView?.({ block: 'nearest' });
          return;
        }

        void this.expansion.finished.then(
          () => {
            if (target.ownerDocument.activeElement === target) {
              target.scrollIntoView({ block: 'nearest' });
            }
          },
          () => {}, // A following interaction can cancel the expansion.
        );
      },
      { injector: this.injector },
    );
  }
}
