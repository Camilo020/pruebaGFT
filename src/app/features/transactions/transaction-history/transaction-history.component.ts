import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UserStore } from '../../../core/services/user-store.service';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { CurrencyCopPipe } from '../../../shared/pipes/currency-cop.pipe';
import { RUTAS } from '../../../core/constants/app.constants';

@Component({
  selector: 'app-transaction-history',
  standalone: true,
  imports: [RouterLink, EmptyStateComponent, CurrencyCopPipe],
  templateUrl: './transaction-history.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TransactionHistoryComponent {
  protected readonly userStore = inject(UserStore);
  protected readonly rutas = RUTAS;

  /** Formatea una fecha al formato DD/MM/YYYY HH:mm:ss */
  protected formatearFecha(fecha: Date): string {
    const dd = String(fecha.getDate()).padStart(2, '0');
    const mm = String(fecha.getMonth() + 1).padStart(2, '0');
    const yyyy = fecha.getFullYear();
    const hh = String(fecha.getHours()).padStart(2, '0');
    const min = String(fecha.getMinutes()).padStart(2, '0');
    const ss = String(fecha.getSeconds()).padStart(2, '0');
    return `${dd}/${mm}/${yyyy} ${hh}:${min}:${ss}`;
  }
}
