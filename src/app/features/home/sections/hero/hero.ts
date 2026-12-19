import { Component, ChangeDetectionStrategy } from '@angular/core';
import { profile } from '../../../../content/profile';
import { Desk } from './desk/desk';

@Component({
  selector: 'app-hero',
  imports: [Desk],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly profile = profile;
}
