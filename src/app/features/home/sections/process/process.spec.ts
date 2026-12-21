import { TestBed } from '@angular/core/testing';
import { afterEach, vi } from 'vitest';
import { DevelopmentProcess } from './process';

describe('DevelopmentProcess', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('revela as quatro etapas em sequência e restaura a análise com foco', async () => {
    const fixture = TestBed.createComponent(DevelopmentProcess);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const headings = () => [...root.querySelectorAll('h3')].map((step) => step.textContent?.trim());
    const titles = ['Análise', 'Planejamento', 'Desenvolvimento', 'Validação e evolução'];

    expect(headings()).toEqual(titles.slice(0, 1));
    expect(root.querySelector('.feedback')).toBeNull();
    for (let next = 1; next < titles.length; next++) {
      root.querySelector<HTMLButtonElement>('.advance')!.click();
      await fixture.whenStable();
      expect(headings()).toEqual(titles.slice(0, next + 1));
      expect(root.querySelector('[aria-current="step"] h3')?.textContent?.trim()).toBe(
        titles[next],
      );
    }

    expect(document.activeElement?.textContent?.trim()).toBe(titles[3]);
    root.querySelector<HTMLButtonElement>('.feedback button')!.click();
    await fixture.whenStable();
    expect(headings()).toEqual(titles.slice(0, 1));
    expect(root.querySelector('.feedback')).toBeNull();
    expect(document.activeElement).toBe(root.querySelector('h3'));
  });

  it('acompanha a descida com uma única etapa ativa e mantém o progresso até reiniciar', async () => {
    const fixture = TestBed.createComponent(DevelopmentProcess);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const titles = ['Análise', 'Planejamento', 'Desenvolvimento', 'Validação e evolução'];
    const headings = () => [...root.querySelectorAll('h3')].map((step) => step.textContent?.trim());
    const currentStep = () => root.querySelector<HTMLElement>('[aria-current="step"]')!;
    const firstRect = vi.spyOn(currentStep(), 'getBoundingClientRect');
    firstRect.mockReturnValue(new DOMRect(0, window.innerHeight, 450, 120));
    const scroll = async (position: number) => {
      vi.stubGlobal('scrollY', position);
      window.dispatchEvent(new Event('scroll'));
      await fixture.whenStable();
    };

    await scroll(100);
    expect(headings()).toEqual(titles.slice(0, 1));
    firstRect.mockReturnValue(new DOMRect(0, 140, 450, 120));
    await scroll(50);
    expect(headings()).toEqual(titles.slice(0, 1));

    for (let next = 1; next < titles.length; next++) {
      await scroll(200 * next);
      expect(headings()).toEqual(titles.slice(0, next + 1));
      expect(currentStep().querySelector('h3')?.textContent?.trim()).toBe(titles[next]);
      expect(root.querySelectorAll('.done')).toHaveLength(next);
      expect(root.querySelectorAll('.advance')).toHaveLength(next === titles.length - 1 ? 0 : 1);

      if (next < titles.length - 1) {
        vi.spyOn(currentStep(), 'getBoundingClientRect').mockReturnValue(
          new DOMRect(0, 140, 450, 120),
        );
        await scroll(200 * next + 12);
        expect(headings()).toEqual(titles.slice(0, next + 1));
      }
    }

    await scroll(0);
    expect(headings()).toEqual(titles);
    root.querySelector<HTMLButtonElement>('.feedback button')!.click();
    await fixture.whenStable();
    expect(headings()).toEqual(titles.slice(0, 1));
    expect(root.querySelector('.done')).toBeNull();
    expect(root.querySelectorAll('.advance')).toHaveLength(1);

    await scroll(24);
    expect(headings()).toEqual(titles.slice(0, 1));
    await scroll(200);
    expect(headings()).toEqual(titles.slice(0, 2));
    expect(document.activeElement).toBe(root.querySelector('h3'));
  });

  it('mantém o botão com foco e permite retomar a rolagem após acioná-lo', async () => {
    const fixture = TestBed.createComponent(DevelopmentProcess);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const button = root.querySelector<HTMLButtonElement>('.advance')!;
    const row = root.querySelector<HTMLElement>('[aria-current="step"]')!;
    vi.spyOn(row, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 140, 450, 120));

    button.focus();
    vi.stubGlobal('scrollY', 100);
    window.dispatchEvent(new Event('scroll'));
    await fixture.whenStable();

    expect(document.activeElement).toBe(button);
    expect(root.querySelectorAll('h3')).toHaveLength(1);
    button.click();
    await fixture.whenStable();
    expect(root.querySelectorAll('h3')).toHaveLength(2);
    const planning = root.querySelector<HTMLElement>('[aria-current="step"]')!;
    expect(document.activeElement).toBe(planning.querySelector('h3'));

    vi.spyOn(planning, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 140, 450, 120));
    vi.stubGlobal('scrollY', 300);
    window.dispatchEvent(new Event('scroll'));
    await fixture.whenStable();
    expect(root.querySelectorAll('h3')).toHaveLength(3);
    expect(document.activeElement).toBe(planning.querySelector('h3'));
  });

  it('ignora um segundo clique no mesmo botão antes da atualização da tela', async () => {
    const fixture = TestBed.createComponent(DevelopmentProcess);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const button = root.querySelector<HTMLButtonElement>('.advance')!;

    button.click();
    button.click();
    await fixture.whenStable();

    expect([...root.querySelectorAll('h3')].map((heading) => heading.textContent?.trim())).toEqual([
      'Análise',
      'Planejamento',
    ]);
  });
});
