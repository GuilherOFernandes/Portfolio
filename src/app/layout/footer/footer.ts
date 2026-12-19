import { ChangeDetectionStrategy, Component } from '@angular/core';
import { profile } from '../../content/profile';
import { SocialLinks } from '../../shared/social-links/social-links';
@Component({
  selector: 'app-footer',
  imports: [SocialLinks],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<footer>
    <span>© {{ name }}</span
    ><app-social-links /><a href="#inicio">Voltar ao início ↑</a>
  </footer>`,
  styles: `
    footer {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem;
      border-top: 1px solid var(--rule);
      padding: 2rem 0 3rem;
    }
    app-social-links {
      font-size: 1rem;
      gap: 1.2rem;
    }
  `,
})
export class Footer {
  protected readonly name = profile.name;
}
