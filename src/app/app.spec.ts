import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { routes } from './app.routes';
import { App } from './app';

describe('Portfólio', () => {
  async function render() {
    TestBed.configureTestingModule({ imports: [App], providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/');
    await fixture.whenStable();
    return { root: fixture.nativeElement as HTMLElement, fixture };
  }
  it('identifica o titular e oferece destinos reais para a navegação', async () => {
    const { root } = await render();
    expect(root.querySelectorAll('h1')).toHaveLength(1);
    expect(root.querySelector('h1')?.textContent).toContain('Olá, eu sou Guilherme.');
    expect(root.querySelector('footer')?.textContent).toContain('Guilherme Oliveira Fernandes');
    const links = root.querySelectorAll<HTMLAnchorElement>('nav a');
    expect(links.length).toBe(7);
    expect(root.querySelectorAll('#projetos article')).toHaveLength(2);
    expect(root.querySelectorAll('#experiencias li')).toHaveLength(4);
    expect(root.querySelector('#processo h2')?.textContent).toContain(
      'Meu processo de desenvolvimento',
    );
    expect(
      Array.from(root.querySelectorAll('#processo h3'), (step) => step.textContent?.trim()),
    ).toEqual(['Análise', 'Planejamento', 'Desenvolvimento', 'Validação e evolução']);
    expect(root.querySelector('#processo a[href="#processo-analise"]')).toBeTruthy();
    links.forEach((link) => expect(root.querySelector(link.hash)).toBeTruthy());
    expect(root.querySelector('a[href="#"],a[href=""],a[href^="mailto:"]')).toBeNull();
  });
  it('oferece navegação na mesa e nos botões de apresentação', async () => {
    const { root } = await render();
    const links = Array.from(root.querySelectorAll<HTMLAnchorElement>('app-hero a'));
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '#projetos',
      'curriculo.pdf',
      '#tecnologias',
      '#projetos',
    ]);
    links
      .filter((link) => link.hash)
      .forEach((link) => expect(root.querySelector(link.hash)).toBeTruthy());
    expect(root.querySelector('app-hero img')?.getAttribute('alt')).toContain('pixel art');
  });
  it('oferece o download do currículo em PDF', async () => {
    const { root } = await render();
    const link = root.querySelector<HTMLAnchorElement>('app-hero a[href="curriculo.pdf"]');
    expect(link?.download).toBe('Curriculo_Guilherme_Oliveira_Fernandes_2026_atualizado.pdf');
    expect(link?.querySelector('svg')).toBeTruthy();
  });
  it('filtra as tecnologias e restaura a lista completa', async () => {
    const { root, fixture } = await render();
    const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('app-stack button'));
    const items = () =>
      Array.from(root.querySelectorAll('app-stack li'), (item) => item.textContent?.trim());
    const all = items();
    const backend = buttons.find((button) => button.textContent?.trim() === 'Backend')!;
    backend.click();
    await fixture.whenStable();
    expect(items()).toEqual(['Java', 'Spring Boot', 'Maven']);
    expect(backend.getAttribute('aria-pressed')).toBe('true');
    buttons[0].click();
    await fixture.whenStable();
    expect(items()).toEqual(all);
  });
  it('fecha o menu com Escape e devolve o foco', async () => {
    const { root, fixture } = await render();
    const button = root.querySelector<HTMLButtonElement>('header button')!;
    button.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    button.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(button);
  });
});
