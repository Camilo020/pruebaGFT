import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  templateUrl: './empty-state.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmptyStateComponent {
  titulo = input<string>('Sin resultados');
  descripcion = input<string>('No hay datos para mostrar.');
  icono = input<string>('📋');
}
