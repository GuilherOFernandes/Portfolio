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

const scrollDistanceBetweenSteps = 120;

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
  private readonly advanceButton = viewChild<ElementRef<HTMLButtonElement>>('advanceButton');
  private readonly headings = viewChildren<ElementRef<HTMLHeadingElement>>('heading');
  private readonly rows = viewChildren<ElementRef<HTMLElement>>('row');
  private expansion?: Animation;
  private remainingScrollDistance = 0;

  protected readonly restarting = signal(false);
  private readonly lastIndex = processSteps.length - 1;
  protected readonly activeIndex = signal(0);
  protected readonly visibleSteps = computed(() => processSteps.slice(0, this.activeIndex() + 1));
  protected readonly atLastStep = computed(() => this.activeIndex() === this.lastIndex);

  constructor() {
    this.destroyRef.onDestroy(() => this.expansion?.cancel());

    afterNextRender(() => {
      const viewport = this.timeline.ownerDocument.defaultView;
      if (!viewport) return;

      let previousScrollY = viewport.scrollY;
      const onScroll = () => {
        const distance = viewport.scrollY - previousScrollY;
        previousScrollY = viewport.scrollY;
        if (distance > 0) this.revealOnScroll(viewport.innerHeight, distance);
      };

      viewport.addEventListener('scroll', onScroll, { passive: true });
      this.destroyRef.onDestroy(() => viewport.removeEventListener('scroll', onScroll));
    });
  }

  protected advance(index: number): void {
    if (index !== this.activeIndex() || this.atLastStep()) return;
    this.openNextStep(index, true);
  }

  protected async restart(): Promise<void> {
    if (this.restarting()) return;

    this.expansion?.cancel();
    this.restarting.set(true);
    this.remainingScrollDistance = scrollDistanceBetweenSteps;

    const animate = canAnimate(this.timeline);
    const section = this.timeline.closest('section') ?? this.timeline;
    section.scrollIntoView?.({ behavior: animate ? 'smooth' : 'instant', block: 'start' });

    if (animate) {
      const animations = this.rows()
        .slice(1)
        .map(({ nativeElement }) => animateCollapse(nativeElement));
      const removeCleanup = this.destroyRef.onDestroy(() => {
        animations.forEach((animation) => animation.cancel());
      });
      await Promise.allSettled(animations.map((animation) => animation.finished));
      if (this.destroyRef.destroyed) return;
      removeCleanup();
    }

    this.activeIndex.set(0);
    afterNextRender(
      () => {
        this.headings()[0].nativeElement.focus({ preventScroll: true });
        this.restarting.set(false);
      },
      { injector: this.injector },
    );
  }

  private revealOnScroll(viewportHeight: number, distance: number): void {
    if (this.atLastStep() || this.restarting() || this.expansion?.playState === 'running') return;
    if (this.advanceButton()?.nativeElement === this.timeline.ownerDocument.activeElement) return;

    const index = this.activeIndex();
    const row = this.rows()[index]?.nativeElement;
    if (!row) return;

    const { bottom } = row.getBoundingClientRect();
    if (bottom <= 0 || bottom > viewportHeight * 0.85) return;

    this.remainingScrollDistance = Math.max(0, this.remainingScrollDistance - distance);
    if (this.remainingScrollDistance === 0) this.openNextStep(index, false);
  }

  private openNextStep(index: number, moveFocus: boolean): void {
    const previousHeight = this.timeline.getBoundingClientRect().height;
    this.expansion?.cancel();
    this.remainingScrollDistance = scrollDistanceBetweenSteps;
    this.activeIndex.set(index + 1);

    afterNextRender(
      () => {
        this.expansion = animateHeight(this.timeline, previousHeight);
        if (!moveFocus) return;

        const target = this.headings()[index + 1].nativeElement;
        target.focus({ preventScroll: true });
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
