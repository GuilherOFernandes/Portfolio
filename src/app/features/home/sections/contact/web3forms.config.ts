import { InjectionToken } from '@angular/core';

export const WEB3FORMS_ACCESS_KEY = new InjectionToken<string>('Web3Forms access key', {
  factory: () => '33ed6708-6e8c-47c3-a46d-1b587bd16836',
});
