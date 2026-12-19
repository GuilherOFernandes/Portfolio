import { TestBed } from '@angular/core/testing';
import { Footer } from './footer';

describe('Footer', () => {
  it('publica apenas a declaração de direitos autorais', async () => {
    const fixture = TestBed.createComponent(Footer);
    await fixture.whenStable();
    const footer = (fixture.nativeElement as HTMLElement).querySelector('footer');

    expect(footer?.textContent?.trim()).toBe(
      '© 2026 Guilherme Oliveira Fernandes. Todos os direitos reservados.',
    );
    expect(footer?.querySelector('a, button')).toBeNull();
  });
});
