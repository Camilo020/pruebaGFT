import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UserStore } from '../../../core/services/user-store.service';
import { TransactionItemComponent } from '../transaction-item/transaction-item.component';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { RUTAS } from '../../../core/constants/app.constants';

@Component({
  selector: 'app-transaction-history',
  standalone: true,
  imports: [RouterLink, TransactionItemComponent, EmptyStateComponent],
  templateUrl: './transaction-history.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TransactionHistoryComponent {
  protected readonly userStore = inject(UserStore);
  protected readonly rutas = RUTAS;
}
