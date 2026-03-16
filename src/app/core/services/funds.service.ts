import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import {
  Fondo,
  FondoSuscrito,
  MetodoNotificacion,
  SuscripcionResponse,
  CancelacionResponse,
} from '../models/fund.model';
import { UserStore } from './user-store.service';
import { getFondosMock } from '../../../mocks/handlers/funds.handler';
import {
  suscribirFondoMock,
  cancelarSuscripcionMock,
} from '../../../mocks/handlers/subscriptions.handler';

/** Servicio para gestionar los fondos de inversión */
@Injectable({ providedIn: 'root' })
export class FundsService {
  private readonly userStore = inject(UserStore);

  /** Obtiene la lista de fondos disponibles desde el mock */
  getFondos(): Observable<Fondo[]> {
    return getFondosMock();
  }

  /** Suscribe al usuario a un fondo con el monto real invertido y actualiza el store */
  suscribirFondo(fondo: Fondo, metodo: MetodoNotificacion, monto: number): Observable<SuscripcionResponse> {
    return suscribirFondoMock(fondo.id).pipe(
      tap((respuesta) => {
        if (respuesta.success) {
          const fondoSuscrito: FondoSuscrito = {
            fondoId: fondo.id,
            nombre: fondo.nombre,
            montoMinimo: fondo.montoMinimo,
            montoInvertido: monto,
            categoria: fondo.categoria,
            fechaSuscripcion: new Date(),
            metodoNotificacion: metodo,
          };
          this.userStore.agregarSuscripcion(fondoSuscrito);
        }
      }),
    );
  }

  /** Cancela la suscripcion a un fondo y actualiza el estado en el store */
  cancelarSuscripcion(fondoId: number): Observable<CancelacionResponse> {
    return cancelarSuscripcionMock(fondoId).pipe(
      tap((respuesta) => {
        if (respuesta.success) {
          this.userStore.cancelarSuscripcion(fondoId);
        }
      }),
    );
  }
}
