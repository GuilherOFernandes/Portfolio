import { TestBed } from '@angular/core/testing';
import { Contact } from './contact';

describe('Contact', () => {
  afterEach(() => vi.restoreAllMocks());

  it('renderiza os links diretos de contato e os nomes das redes', async () => {
    const fixture = TestBed.createComponent(Contact);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;

    expect(
      [...root.querySelectorAll('address a')].map((link) => link.getAttribute('href')),
    ).toEqual(['mailto:gui.olivernandes@gmail.com', 'tel:+5585994301471']);
    expect(
      [...root.querySelectorAll('.socials a')].map((link) => [
        link.getAttribute('aria-label'),
        link.getAttribute('href'),
      ]),
    ).toEqual([
      ['LinkedIn', 'https://www.linkedin.com/in/guilherme-oliveira-fernandes-ab5206289/'],
      ['GitHub', 'https://github.com/GuilherOFernandes'],
    ]);
  });

  it('foca o primeiro campo inválido e impede a abertura de um rascunho vazio', async () => {
    const fixture = TestBed.createComponent(Contact);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const input = root.querySelector('input')!;
    const dispatch = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
    root.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
    await fixture.whenStable();

    expect(dispatch).not.toHaveBeenCalled();
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.getAttribute('aria-describedby')).toBe('contact-email-error');
    expect(document.activeElement).toBe(input);
    expect(root.querySelector('#contact-email-error')?.textContent).toContain(
      'Informe um e-mail válido.',
    );
  });

  it('rejeita uma mensagem composta apenas por espaços', async () => {
    const fixture = TestBed.createComponent(Contact);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const email = root.querySelector('input')!;
    const message = root.querySelector('textarea')!;
    const dispatch = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});

    email.value = 'pessoa@example.com';
    email.dispatchEvent(new Event('input', { bubbles: true }));
    message.value = '   ';
    message.dispatchEvent(new Event('input', { bubbles: true }));
    root.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
    await fixture.whenStable();

    expect(dispatch).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(message);
    expect(root.querySelector('#contact-message-error')?.textContent).toContain(
      'Escreva uma mensagem.',
    );
    expect(root.querySelector('#contact-email-error')).toBeNull();
  });

  it('encaminha os campos válidos em um único rascunho de e-mail', async () => {
    const fixture = TestBed.createComponent(Contact);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const drafts: URL[] = [];
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (
      this: HTMLAnchorElement,
    ) {
      drafts.push(new URL(this.href));
    });

    const email = root.querySelector('input')!;
    const message = root.querySelector('textarea')!;
    email.value = 'pessoa@example.com';
    email.dispatchEvent(new Event('input', { bubbles: true }));
    message.value = 'Olá, vamos conversar? Quero falar sobre Angular & Java.';
    message.dispatchEvent(new Event('input', { bubbles: true }));
    root.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
    await fixture.whenStable();

    expect(drafts).toHaveLength(1);
    expect(drafts[0].protocol).toBe('mailto:');
    expect(drafts[0].pathname).toBe('gui.olivernandes@gmail.com');
    expect(drafts[0].searchParams.get('subject')).toBe('Contato pelo portfólio');
    expect(drafts[0].searchParams.get('body')).toBe(
      'Olá, vamos conversar? Quero falar sobre Angular & Java.\r\n\r\nE-mail para resposta: pessoa@example.com',
    );
  });
});
