import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Transaccion } from '../../../core/models/transaction.model';
import { CurrencyCopPipe } from '../../../shared/pipes/currency-cop.pipe';

@Component({
  selector: 'app-transaction-item',
  standalone: true,
  imports: [CurrencyCopPipe],
  templateUrl: './transaction-item.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TransactionItemComponent {
  transaccion = input.required<Transaccion>();

  /** Formatea la fecha en formato DD/MM/YYYY HH:mm:ss */
  protected readonly fechaFormateada = computed(() => {
    const fecha = this.transaccion().fecha;
    const dia = String(fecha.getDate()).padStart(2, '0');
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const anio = fecha.getFullYear();
    const horas = String(fecha.getHours()).padStart(2, '0');
    const minutos = String(fecha.getMinutes()).padStart(2, '0');
    const segundos = String(fecha.getSeconds()).padStart(2, '0');
    return `${dia}/${mes}/${anio} ${horas}:${minutos}:${segundos}`;
  });

  protected readonly esApertura = computed(() => this.transaccion().tipo === 'apertura');
}
