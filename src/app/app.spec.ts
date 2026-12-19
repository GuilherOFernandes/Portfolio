import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  it('renderiza a página inicial pela rota lazy', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelectorAll('main h1')).toHaveLength(1);
    expect(root.querySelector('app-home')).not.toBeNull();
    expect(root.querySelector('footer')).not.toBeNull();
  });

  it('redireciona uma rota desconhecida para a página inicial', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/pagina-inexistente');
    await fixture.whenStable();

    expect(router.url).toBe('/');
    expect((fixture.nativeElement as HTMLElement).querySelector('main')).not.toBeNull();
  });
});
