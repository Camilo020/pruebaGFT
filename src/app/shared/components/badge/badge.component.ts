import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { CategoriaFondo } from '../../../core/models/fund.model';

@Component({
  selector: 'app-badge',
  standalone: true,
  templateUrl: './badge.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BadgeComponent {
  texto = input.required<string>();
  categoria = input<CategoriaFondo | undefined>(undefined);

  protected readonly clases = computed(() => {
    const base = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wide';
    if (this.categoria() === 'FPV') {
      return `${base} bg-blue-100 text-blue-800`;
    }
    if (this.categoria() === 'FIC') {
      return `${base} bg-amber-100 text-amber-800`;
    }
    return `${base} bg-gray-100 text-gray-800`;
  });
}
