import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { UserStore } from './core/services/user-store.service';
import { NotificationToastComponent } from './shared/components/notification-toast/notification-toast.component';
import { CurrencyCopPipe } from './shared/pipes/currency-cop.pipe';
import { RUTAS } from './core/constants/app.constants';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NotificationToastComponent, CurrencyCopPipe],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly userStore = inject(UserStore);
  protected readonly rutas = RUTAS;
}
