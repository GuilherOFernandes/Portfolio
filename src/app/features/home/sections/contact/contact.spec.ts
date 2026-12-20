import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Contact } from './contact';
import { WEB3FORMS_ACCESS_KEY } from './web3forms.config';

describe('Contact', () => {
  const endpoint = 'https://api.web3forms.com/submit';
  const message = {
    email: 'pessoa@example.com',
    message: 'Olá, vamos conversar?',
  };
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: WEB3FORMS_ACCESS_KEY, useValue: 'chave-de-teste' },
      ],
    });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  async function render() {
    const fixture = TestBed.createComponent(Contact);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const form = root.querySelector('form')!;
    const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
    const field = (name: string) =>
      form.querySelector<HTMLInputElement | HTMLTextAreaElement>(`#contact-${name}`)!;

    function enter(name: string, value: string) {
      const input = field(name);
      input.value = value;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }

    function fillForm() {
      for (const [name, value] of Object.entries(message)) {
        enter(name, value);
      }
    }

    return { fixture, root, form, button, field, enter, fillForm };
  }

  it('renderiza os links de contato e exibe apenas os campos de e-mail e mensagem', async () => {
    const { root, form, button } = await render();

    expect(
      [...root.querySelectorAll('address a')].map((link) => link.getAttribute('href')),
    ).toEqual(['mailto:gui.olivernandes@gmail.com', 'tel:+5585994301471']);
    expect(
      [...root.querySelectorAll('.socials a')].map((link) => link.getAttribute('aria-label')),
    ).toEqual(['LinkedIn', 'GitHub']);
    expect(button.textContent?.trim()).toBe('Enviar mensagem');
    expect(
      [...form.querySelectorAll('input:not([hidden]), textarea')].map((field) => field.id),
    ).toEqual(['contact-email', 'contact-message']);
    expect(form.textContent).not.toContain('Web3Forms');
    expect(form.querySelector('a')).toBeNull();
  });

  it('bloqueia o formulário vazio e foca o primeiro campo inválido', async () => {
    const { fixture, form, button, field } = await render();
    button.click();
    await fixture.whenStable();

    http.expectNone(endpoint);
    expect(form.querySelectorAll('[aria-invalid="true"]')).toHaveLength(2);
    expect(field('email').getAttribute('aria-describedby')).toBe('contact-email-error');
    expect(document.activeElement).toBe(field('email'));
  });

  it.each([
    ['email', 'pessoa', 'Informe um e-mail válido.'],
    ['message', '   ', 'Escreva uma mensagem.'],
  ])('bloqueia e identifica o campo %s inválido', async (name, value, error) => {
    const { fixture, form, button, field, enter, fillForm } = await render();
    fillForm();
    enter(name, value);
    button.click();
    await fixture.whenStable();

    http.expectNone(endpoint);
    expect(field(name).getAttribute('aria-invalid')).toBe('true');
    expect(field(name).getAttribute('aria-describedby')).toBe(`contact-${name}-error`);
    expect(form.querySelector(`#contact-${name}-error`)?.textContent).toBe(error);
    expect(document.activeElement).toBe(field(name));
  });

  it('mantém os dados durante o envio, bloqueia duplicatas e limpa somente após sucesso', async () => {
    const { fixture, root, form, button, field, enter, fillForm } = await render();
    fillForm();
    enter('message', `  ${message.message}  `);
    button.click();
    // Um segundo evento antes da atualização do botão também deve ser ignorado.
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await fixture.whenStable();

    const request = http.expectOne({ method: 'POST', url: endpoint });
    expect(request.request.body).toMatchObject({ ...message, botcheck: false });
    expect(form.getAttribute('aria-busy')).toBe('true');
    expect(button.disabled).toBe(true);
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Enviando mensagem');
    expect(field('message').readOnly).toBe(true);
    expect(field('message').value).toBe(`  ${message.message}  `);

    request.flush({ success: true });
    await fixture.whenStable();

    expect(form.getAttribute('aria-busy')).toBeNull();
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Mensagem enviada');
    expect(button.disabled).toBe(false);
    expect(field('message').readOnly).toBe(false);
    for (const name of Object.keys(message)) {
      expect(field(name).value).toBe('');
    }
  });

  it.each([
    { failure: 'queda de conexão', event: 'error' },
    { failure: 'tempo limite excedido', event: 'timeout' },
  ])('preserva a mensagem e permite reenviar após $failure', async ({ event }) => {
    const { fixture, root, form, button, field, fillForm } = await render();
    fillForm();
    button.click();
    const request = http.expectOne({ method: 'POST', url: endpoint });
    await fixture.whenStable();
    expect(button.disabled).toBe(true);

    request.error(new ProgressEvent(event));
    await fixture.whenStable();

    http.expectNone(endpoint);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Não foi possível enviar');
    expect(root.querySelector('[role="status"]')?.textContent?.trim()).toBe('');
    expect(form.getAttribute('aria-busy')).toBeNull();
    expect(button.disabled).toBe(false);
    for (const [name, value] of Object.entries(message)) {
      expect(field(name).value).toBe(value);
      expect(field(name).readOnly).toBe(false);
    }

    button.click();
    const retry = http.expectOne({ method: 'POST', url: endpoint });
    expect(retry.request.body).toEqual(request.request.body);
    retry.flush({ success: true });
    await fixture.whenStable();

    expect(root.querySelector('[role="alert"]')?.textContent?.trim()).toBe('');
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Mensagem enviada');
    expect(field('message').value).toBe('');
  });

  it('bloqueia requisições com o honeypot marcado e aceita o formulário quando desmarcado', async () => {
    const { fixture, root, form, button, field, fillForm } = await render();
    fillForm();
    const honeypot = form.querySelector<HTMLInputElement>('input[name="botcheck"]')!;
    expect(honeypot.hidden).toBe(true);
    honeypot.checked = true;
    honeypot.dispatchEvent(new Event('change', { bubbles: true }));
    button.click();
    await fixture.whenStable();

    http.expectNone(endpoint);
    expect(root.querySelector('[role="status"]')?.textContent?.trim()).toBe('');
    expect(field('message').value).toBe(message.message);

    honeypot.checked = false;
    honeypot.dispatchEvent(new Event('change', { bubbles: true }));
    button.click();
    const request = http.expectOne({ method: 'POST', url: endpoint });
    expect(request.request.body).toMatchObject({ ...message, botcheck: false });
    request.flush({ success: true });
    await fixture.whenStable();
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Mensagem enviada');
  });
});
