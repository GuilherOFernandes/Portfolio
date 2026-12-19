import { TestBed } from '@angular/core/testing';
import { Hero } from './hero';

describe('Hero', () => {
  it('identifica o titular e oferece acesso aos projetos e ao download do currículo', async () => {
    const fixture = TestBed.createComponent(Hero);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const download = root.querySelector<HTMLAnchorElement>('a[download]');

    expect(root.querySelector('h1')?.textContent).toContain('Olá, eu sou Guilherme.');
    expect(root.querySelector('.title')?.textContent).toBe('Desenvolvedor Full Stack');
    expect(root.querySelector('.actions a[href="#projetos"]')?.textContent).toContain(
      'Ver projetos',
    );
    expect(download?.getAttribute('href')).toBe('curriculo.pdf');
    expect(download?.download).toBe('Curriculo_Guilherme_Oliveira_Fernandes_2026_atualizado.pdf');
    expect(download?.getAttribute('aria-label')).toBe('Baixar currículo em PDF');
  });
});
