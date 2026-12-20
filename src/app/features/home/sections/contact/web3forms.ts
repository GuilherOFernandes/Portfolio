import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { WEB3FORMS_ACCESS_KEY } from './web3forms.config';

export interface ContactMessage {
  email: string;
  message: string;
  botcheck: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class Web3Forms {
  private readonly http = inject(HttpClient);
  private readonly accessKey = inject(WEB3FORMS_ACCESS_KEY);

  send(message: ContactMessage): Observable<void> {
    return this.http
      .post<{ success: boolean }>(
        'https://api.web3forms.com/submit',
        {
          ...message,
          subject: 'Contato pelo portfólio',
          access_key: this.accessKey,
          replyto: message.email,
        },
        {
          headers: { Accept: 'application/json' },
          redirect: 'error',
          timeout: 15_000,
          transferCache: false,
        },
      )
      .pipe(
        map((response) => {
          if (response?.success !== true) {
            throw new Error('O Web3Forms não confirmou o envio.');
          }
        }),
      );
  }
}
