import { TestBed } from '@angular/core/testing';
import { Desk } from './desk';

describe('Desk', () => {
  it('descreve a mesa e oferece atalhos com nomes acessíveis', async () => {
    const fixture = TestBed.createComponent(Desk);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const links = [...root.querySelectorAll<HTMLAnchorElement>('a')];

    expect(root.querySelector('img')?.alt).toContain('Mesa em pixel art com dois monitores');
    expect(links.map((link) => [link.hash, link.getAttribute('aria-label')])).toEqual([
      ['#tecnologias', 'Ver tecnologias'],
      ['#projetos', 'Ver projetos'],
    ]);
  });
});
