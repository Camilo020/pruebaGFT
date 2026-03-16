import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { Fondo } from '../../../core/models/fund.model';
import { CurrencyCopPipe } from '../../../shared/pipes/currency-cop.pipe';
import { BadgeComponent } from '../../../shared/components/badge/badge.component';

@Component({
  selector: 'app-fund-card',
  standalone: true,
  imports: [CurrencyCopPipe, BadgeComponent],
  templateUrl: './fund-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FundCardComponent {
  fondo = input.required<Fondo>();
  estaSubscrito = input.required<boolean>();
  saldoDisponible = input.required<number>();

  Suscribir = output<Fondo>();
  Cancelar = output<Fondo>();

  /** Indica si el usuario puede suscribirse al fondo */
  protected readonly puedeSubscribirse = computed(
    () => !this.estaSubscrito() && this.saldoDisponible() >= this.fondo().montoMinimo,
  );

  /** Mensaje explicando que el botón esta deshabilitado */
  protected readonly mensajeDeshabilitado = computed(() => {
    if (this.estaSubscrito()) return 'Ya estás suscrito a este fondo';
    if (this.saldoDisponible() < this.fondo().montoMinimo) {
      return `Saldo insuficiente. Necesitas ${new CurrencyCopPipe().transform(this.fondo().montoMinimo)}`;
    }
    return '';
  });

  protected suscribirse(): void {
    this.Suscribir.emit(this.fondo());
  }

  protected cancelar(): void {
    this.Cancelar.emit(this.fondo());
  }
}
