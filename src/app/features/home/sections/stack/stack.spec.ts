import { TestBed } from '@angular/core/testing';
import { Stack } from './stack';

describe('Stack', () => {
  it('filtra a grade, anuncia a quantidade e restaura o catálogo', async () => {
    const fixture = TestBed.createComponent(Stack);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const buttons = [...root.querySelectorAll<HTMLButtonElement>('button')];
    const labels = () => [...root.querySelectorAll('li')].map((item) => item.textContent?.trim());
    const initial = labels();
    expect(initial).toContain('Angular');
    expect(initial).toContain('Git');
    const backend = buttons.find((button) => button.textContent?.trim() === 'Backend')!;

    backend.focus();
    backend.click();
    await fixture.whenStable();
    expect(labels()).toEqual(['Java', 'Spring Boot', 'Maven']);
    expect(backend.getAttribute('aria-pressed')).toBe('true');
    expect(document.activeElement).toBe(backend);
    expect(root.querySelector('[role="status"]')?.textContent).toContain('3 tecnologias');

    buttons[0].click();
    await fixture.whenStable();
    expect(labels()).toEqual(initial);
    expect(buttons[0].getAttribute('aria-pressed')).toBe('true');
  });
});
