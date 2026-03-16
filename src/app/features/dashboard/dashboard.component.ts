import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UserStore } from '../../core/services/user-store.service';
import { CurrencyCopPipe } from '../../shared/pipes/currency-cop.pipe';
import { RUTAS } from '../../core/constants/app.constants';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, CurrencyCopPipe],
  templateUrl: './dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent {
  protected readonly userStore = inject(UserStore);
  protected readonly rutas = RUTAS;
}
