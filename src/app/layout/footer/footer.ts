import { ChangeDetectionStrategy, Component } from '@angular/core';
import { profile } from '../../content/profile';
@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly name = profile.name;
  protected readonly handle = profile.handle;
}
