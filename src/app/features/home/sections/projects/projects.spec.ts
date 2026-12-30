import { TestBed } from '@angular/core/testing';
import { Projects } from './projects';

describe('Projects', () => {
  it('exibe os quatro projetos e oferece apenas o link público cadastrado', async () => {
    const fixture = TestBed.createComponent(Projects);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const cards = [...root.querySelectorAll('article')];

    expect(cards.map((card) => card.querySelector('h3')?.textContent?.trim())).toEqual([
      'Rita Lopes Transfer & Tour',
      'Sistema de Gestão de Investimentos — Dimensa',
      'CCLI — Portal do Aluno (V1)',
      'Intranet 2 — IFCE',
    ]);
    expect(cards[1].querySelector('p')?.textContent).toContain(
      'Atuei por meio da Galdinos Consultoria em Tecnologia, prestando serviços terceirizados para a Dimensa.',
    );
    const dimensaCover = cards[1].querySelector('img');
    expect(dimensaCover?.getAttribute('src')).toBe('art/dimensa.webp');
    expect(dimensaCover?.matches('.logo, .screenshot')).toBe(false);
    expect(cards[1].querySelector('small')?.textContent?.trim()).toBe('Corporativo');
    expect(cards[3].querySelector('.technology-badges')?.textContent?.trim()).toBe('Angular');
    expect(
      [...root.querySelectorAll<HTMLAnchorElement>('article a')].map((link) => link.href),
    ).toEqual(['https://ritalopestransfertour.pt/']);
  });

  it('abre a ampliação e navega pelas capas em ciclo com as setas', async () => {
    const fixture = TestBed.createComponent(Projects);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const dialog = root.querySelector('dialog')!;

    // jsdom exposes the open state. The real modal and its focus behavior are tested in Chrome.
    if (typeof dialog.showModal !== 'function') {
      dialog.showModal = () => {
        dialog.open = true;
      };
      dialog.close = () => {
        dialog.open = false;
        dialog.dispatchEvent(new Event('close'));
      };
    }

    root.querySelector<HTMLButtonElement>('article button')!.click();
    await fixture.whenStable();
    expect(dialog.open).toBe(true);
    expect(dialog.querySelector('h3')?.textContent).toBe('Rita Lopes Transfer & Tour');
    const navigate = async (key: string) => {
      dialog.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
      await fixture.whenStable();
    };
    await navigate('ArrowLeft');
    expect(dialog.querySelector('h3')?.textContent).toBe('Intranet 2 — IFCE');
    expect(dialog.querySelector('img')?.alt).toContain('Tela de login');
    await navigate('ArrowRight');
    expect(dialog.querySelector('h3')?.textContent).toBe('Rita Lopes Transfer & Tour');

    dialog.querySelector<HTMLButtonElement>('button[autofocus]')!.click();
    await fixture.whenStable();
    expect(dialog.open).toBe(false);
  });
});
