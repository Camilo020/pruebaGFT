import { Injectable, signal } from '@angular/core';

export type TipoNotificacion = 'exito' | 'error';

export interface Notificacion {
  id: string;
  tipo: TipoNotificacion;
  mensaje: string;
}

/** Servicio para mostrar notificaciones toast al usuario */
@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly _notificaciones = signal<Notificacion[]>([]);

  readonly notificaciones = this._notificaciones.asReadonly();

  /** Muestra una notificacion de exito */
  mostrarExito(mensaje: string): void {
    this.agregarNotificacion('exito', mensaje);
  }

  /** Muestra una notificación de error */
  mostrarError(mensaje: string): void {
    this.agregarNotificacion('error', mensaje);
  }

  /** Elimina una notificacion por su ID */
  eliminarNotificacion(id: string): void {
    this._notificaciones.update((notifs) => notifs.filter((n) => n.id !== id));
  }

  private agregarNotificacion(tipo: TipoNotificacion, mensaje: string): void {
    const id = crypto.randomUUID();
    this._notificaciones.update((notifs) => [...notifs, { id, tipo, mensaje }]);
    setTimeout(() => this.eliminarNotificacion(id), 4000);
  }
}
