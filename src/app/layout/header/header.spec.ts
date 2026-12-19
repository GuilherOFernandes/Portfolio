import { TestBed } from '@angular/core/testing';
import { Header } from './header';

describe('Header', () => {
  it('expande o menu e devolve o foco ao botão ao pressionar Escape', async () => {
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const menu = root.querySelector<HTMLButtonElement>('button')!;
    const nav = root.querySelector('nav')!;

    expect(menu.getAttribute('aria-controls')).toBe(nav.id);
    expect(menu.getAttribute('aria-expanded')).toBe('false');
    menu.click();
    await fixture.whenStable();
    expect(nav.classList.contains('open')).toBe(true);
    expect(menu.getAttribute('aria-expanded')).toBe('true');

    nav.querySelector('a')!.focus();
    nav.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();
    expect(menu.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(menu);
  });

  it('fecha o menu e marca o destino selecionado como atual', async () => {
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const menu = root.querySelector<HTMLButtonElement>('button')!;
    const target = root.querySelector<HTMLAnchorElement>('nav a[href="#projetos"]')!;
    target.addEventListener('click', (event) => event.preventDefault(), { once: true });

    menu.click();
    target.click();
    await fixture.whenStable();

    expect(menu.getAttribute('aria-expanded')).toBe('false');
    expect(root.querySelector('nav a[aria-current="location"]')).toBe(target);
  });

  it('fecha o menu quando o foco sai do cabeçalho', async () => {
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const menu = root.querySelector<HTMLButtonElement>('button')!;
    menu.click();
    await fixture.whenStable();
    expect(menu.getAttribute('aria-expanded')).toBe('true');

    menu.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: document.body }));
    await fixture.whenStable();

    expect(menu.getAttribute('aria-expanded')).toBe('false');
  });
});
