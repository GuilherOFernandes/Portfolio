import { ChangeDetectionStrategy, Component } from '@angular/core';
import { contacts } from '../../content/profile';
@Component({
  selector: 'app-social-links',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@for (link of links; track link.label) {
    <a [href]="link.href">{{ link.label }} <span aria-hidden="true">↗</span></a>
  }`,
  styles: `
    :host {
      display: inline-flex;
      gap: 2rem;
    }
    a {
      padding-block: 0.3em;
      border-bottom: 1px solid;
    }
  `,
})
export class SocialLinks {
  protected readonly links = contacts;
}
