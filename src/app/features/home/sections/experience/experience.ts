import { ChangeDetectionStrategy, Component } from '@angular/core';
import { experiences } from '../../../../content/experiences';

@Component({
  selector: 'app-experience',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  protected readonly timeline = [...experiences].sort((first, second) =>
    first.period.start.iso.localeCompare(second.period.start.iso),
  );
}
