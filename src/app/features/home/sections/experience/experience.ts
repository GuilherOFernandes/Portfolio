import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { experiencePlaces } from '../../../../content/profile';

@Component({
  selector: 'app-experience',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  protected readonly places = experiencePlaces;
  protected readonly active = signal(0);
  protected readonly lines = computed(() => {
    const index = this.active();
    return Array.from({ length: 28 }, (_, i) => ({
      i,
      radius: [15, 76, 6, 42][index],
      transform: `rotate(${i * (index + 1) * 2 + index * 32}deg) translateX(${index === 2 ? i : 0}px)`,
    }));
  });
}
