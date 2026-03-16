import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { SuscripcionResponse, CancelacionResponse } from '../../app/core/models/fund.model';

/** Simula POST /api/suscripciones */
export const suscribirFondoMock = (fondoId: number): Observable<SuscripcionResponse> =>
  of({ success: true, fondoId }).pipe(delay(350));

/** Simula DELETE /api/suscripciones/:id */
export const cancelarSuscripcionMock = (fondoId: number): Observable<CancelacionResponse> =>
  of({ success: true, fondoId }).pipe(delay(350));
