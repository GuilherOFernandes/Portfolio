import { TestBed } from '@angular/core/testing';
import { Experience } from './experience';

describe('Experience', () => {
  it('renderiza o histórico em ordem crescente pela data de início', async () => {
    const fixture = TestBed.createComponent(Experience);
    await fixture.whenStable();
    const entries = [...(fixture.nativeElement as HTMLElement).querySelectorAll('.timeline > li')];

    expect(entries.map((entry) => entry.querySelector('h3')?.textContent?.trim())).toEqual([
      'Núcleo de Desenvolvimento de Software (NDS)',
      'LabVicia',
      'Galdinos Consultoria em Tecnologia',
      'Desenvolvedor Full Stack Freelancer',
    ]);
    expect(entries.map((entry) => entry.querySelector('time')?.dateTime)).toEqual([
      '2025-08',
      '2026-03',
      '2026-04',
      '2026-10',
    ]);
    expect(
      entries.every((entry) => !!entry.querySelector('.contribution')?.textContent?.trim()),
    ).toBe(true);
    const galdinos = entries[2];
    expect(galdinos.querySelector('h4')?.textContent).toBe(
      'Sistema de Gestão de Investimentos — Dimensa',
    );
    expect(galdinos.querySelector('.contribution')?.textContent).toContain(
      'Atuei pela Galdinos Consultoria em Tecnologia, prestando serviços terceirizados para a Dimensa',
    );
  });

  it('diferencia o período do projeto CCLI do vínculo com o laboratório', async () => {
    const fixture = TestBed.createComponent(Experience);
    await fixture.whenStable();
    const entry = (fixture.nativeElement as HTMLElement).querySelector(
      '.timeline > li:nth-child(2)',
    )!;

    expect(entry.querySelector('.period')?.textContent).toContain('até o momento');
    expect(entry.querySelector('.engagement')?.textContent).toContain('Voluntariado');
    expect(entry.querySelector('h4')?.textContent).toBe('CCLI — Portal do Aluno (V1)');
    expect(
      [...entry.querySelectorAll<HTMLTimeElement>('.project-period time')].map(
        (month) => month.dateTime,
      ),
    ).toEqual(['2026-03', '2026-09']);
  });
});
