import { TestBed } from '@angular/core/testing';
import { Home } from './home';

describe('Home', () => {
  it('mantém a sequência das seções e o destino de todos os links internos do menu', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const sections = [...root.querySelectorAll('main > section')];

    expect(sections.map((section) => section.id)).toEqual([
      'processo',
      'projetos',
      'experiencias',
      'tecnologias',
      'contato',
    ]);
    expect(
      sections.map((section) => section.querySelector('h2 small')?.textContent?.trim()),
    ).toEqual(['01 /', '02 /', '03 /', '04 /', '05 /']);
    for (const section of sections) {
      expect(section.querySelector('h2')?.id).toBe(section.getAttribute('aria-labelledby'));
    }

    const nav = [...root.querySelectorAll<HTMLAnchorElement>('header nav a')];
    expect(nav.map((link) => link.hash)).toEqual([
      '#inicio',
      ...sections.map((section) => '#' + section.id),
    ]);
    nav.forEach((link) => expect(root.querySelector(link.hash)).not.toBeNull());
    expect(root.querySelector<HTMLAnchorElement>('a.skip')?.hash).toBe('#inicio');
    expect(root.querySelector('a[href="#"], a[href=""]')).toBeNull();
  });

  it('exibe a citação e seu autor entre Tecnologias e Contato', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const quote = root.querySelector('#tecnologias + figure:has(+ #contato)');

    expect(quote?.querySelector('blockquote')?.textContent ?? '').toMatch(
      /“O progresso é impossível sem mudança;.*não conseguem mudar nada\.”/s,
    );
    expect(quote?.querySelector('figcaption')?.textContent).toContain('George Bernard Shaw');
  });
});
