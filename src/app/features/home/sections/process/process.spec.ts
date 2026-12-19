import { TestBed } from '@angular/core/testing';
import { DevelopmentProcess } from './process';

describe('DevelopmentProcess', () => {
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
    expect(document.activeElement).toBe(root.querySelector('.advance'));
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
