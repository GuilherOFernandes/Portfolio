import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-development-process',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './process.html',
  styleUrl: './process.scss',
})
export class DevelopmentProcess {
  protected readonly steps = [
    {
      id: 'analise',
      title: 'Análise',
      description: 'Defino o problema e identifico o que a primeira versão precisa entregar.',
    },
    {
      id: 'planejamento',
      title: 'Planejamento',
      description:
        'Divido o trabalho em partes menores e decido em que ordem implementar cada uma.',
    },
    {
      id: 'desenvolvimento',
      title: 'Desenvolvimento',
      description: 'Implemento a interface e os serviços que cada entrega exige.',
    },
    {
      id: 'validacao',
      title: 'Validação e evolução',
      description:
        'Testo os fluxos principais, reviso o código e uso o retorno para decidir o que ajustar.',
    },
  ] as const;
}
