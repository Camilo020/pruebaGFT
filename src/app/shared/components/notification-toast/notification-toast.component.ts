import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-notification-toast',
  standalone: true,
  templateUrl: './notification-toast.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotificationToastComponent {
  protected readonly notificationService = inject(NotificationService);

  protected cerrarNotificacion(id: string): void {
    this.notificationService.eliminarNotificacion(id);
  }
}
