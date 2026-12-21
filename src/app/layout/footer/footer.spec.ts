import { TestBed } from '@angular/core/testing';
import { Footer } from './footer';

describe('Footer', () => {
  it('exibe os direitos autorais e a identidade digital', async () => {
    const fixture = TestBed.createComponent(Footer);
    await fixture.whenStable();
    const footer = (fixture.nativeElement as HTMLElement).querySelector('footer');

    expect(
      [...footer!.querySelectorAll('p')].map((paragraph) => paragraph.textContent?.trim()),
    ).toEqual([
      '© 2026 Guilherme Oliveira Fernandes. Todos os direitos reservados.',
      'GuilherOFernandes',
    ]);
    expect(footer?.querySelector('a, button')).toBeNull();
  });
});
