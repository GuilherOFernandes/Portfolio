import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { WEB3FORMS_ACCESS_KEY } from './web3forms.config';
import { Web3Forms } from './web3forms';

describe('Web3Forms', () => {
  const endpoint = 'https://api.web3forms.com/submit';
  const message = {
    email: 'pessoa@example.com',
    message: 'Olá, vamos conversar?',
    botcheck: false,
  };

  let service: Web3Forms;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: WEB3FORMS_ACCESS_KEY, useValue: 'chave-de-teste' },
      ],
    });
    service = TestBed.inject(Web3Forms);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('envia JSON por POST com a chave configurada e o e-mail do visitante como replyto', async () => {
    const result = firstValueFrom(service.send(message));
    const request = http.expectOne({ method: 'POST', url: endpoint });

    expect(request.request.headers.get('Accept')).toBe('application/json');
    expect(request.request.detectContentTypeHeader()).toBe('application/json');
    expect(request.request.timeout).toBe(15_000);
    expect(request.request.body).toEqual({
      ...message,
      subject: 'Contato pelo portfólio',
      access_key: 'chave-de-teste',
      replyto: message.email,
    });
    request.flush({ success: true });

    await expect(result).resolves.toBeUndefined();
  });

  it.each([{ success: false }, null])('exige confirmação de sucesso da API (%j)', async (body) => {
    const result = firstValueFrom(service.send(message));
    http.expectOne(endpoint).flush(body, { status: 200, statusText: 'OK' });

    await expect(result).rejects.toThrow();
  });

  it('propaga falhas HTTP para o formulário', async () => {
    const result = firstValueFrom(service.send(message));
    http
      .expectOne(endpoint)
      .flush({ success: false }, { status: 429, statusText: 'Too Many Requests' });

    await expect(result).rejects.toMatchObject({ status: 429 });
  });

  it('propaga falhas de rede para o formulário', async () => {
    const result = firstValueFrom(service.send(message));
    const failure = new ProgressEvent('error');
    http.expectOne(endpoint).error(failure);

    await expect(result).rejects.toMatchObject({ status: 0, error: failure });
    http.expectNone(endpoint);
  });
});
