import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type VarianteBoton = 'primary' | 'secondary' | 'danger' | 'outline';

@Component({
  selector: 'app-button',
  standalone: true,
  templateUrl: './button.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent {
  variante = input<VarianteBoton>('primary');
  deshabilitado = input<boolean>(false);
  cargando = input<boolean>(false);
  tipo = input<'button' | 'submit' | 'reset'>('button');

  protected readonly clasesBase = computed(() => {
    const base = 'inline-flex items-center justify-center px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
    const variantes: Record<VarianteBoton, string> = {
      primary: 'bg-btg-primary text-white hover:bg-blue-900 focus:ring-btg-primary',
      secondary: 'bg-btg-accent text-gray-900 hover:bg-yellow-500 focus:ring-btg-accent',
      danger: 'bg-btg-error text-white hover:bg-red-700 focus:ring-btg-error',
      outline: 'border-2 border-btg-primary text-btg-primary hover:bg-blue-50 focus:ring-btg-primary',
    };
    return `${base} ${variantes[this.variante()]}`;
  });
}
